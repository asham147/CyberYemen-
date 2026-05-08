# CyberYemen - Architecture & Deployment Guide

## Overview
This platform prototype includes the full **React (Next.js-ready)** frontend required for CyberYemen, styled with Tailwind CSS, utilizing a dark neon-green cyberpunk theme. It features internationalization (Arabic/English) out of the box and state management for active Docker challenge instances and scoring.

Since the interactive preview environment runs pure Node.js, we simulated the Django Backend API using Express as an integration prototype layer. Below is the blueprint to migrate this strictly onto your Django and PostgreSQL backend, utilizing Docker for isolated lab instances.

## 1. Django REST Framework Models & PostgreSQL Schema

### User/Trainee Model
```python
from django.contrib.auth.models import AbstractUser
from django.db import models

class User(AbstractUser):
    ROLE_CHOICES = (
        ('admin', 'Admin'),
        ('moderator', 'Moderator'),
        ('trainee', 'Trainee')
    )
    role = models.CharField(max_length=20, choices=ROLE_CHOICES, default='trainee')
    total_score = models.IntegerField(default=0)
    avatar = models.ImageField(upload_to='avatars/', null=True, blank=True)
    
    # Tracking
    is_banned = models.BooleanField(default=False)
    ip_address_history = models.JSONField(default=list)

    def __str__(self):
        return self.username
```

### Challenge Model
```python
class Challenge(models.fields.Model):
    DIFFICULTY_CHOICES = (
        ('Easy', 'Easy'),
        ('Medium', 'Medium'),
        ('Hard', 'Hard'),
        ('Insane', 'Insane')
    )
    title = models.CharField(max_length=200)
    description = models.TextField()
    category = models.CharField(max_length=100) # Web, Crypto, Pwn, etc.
    points = models.IntegerField()
    difficulty = models.CharField(max_length=20, choices=DIFFICULTY_CHOICES)
    
    # Flag setup (Can use static or regex strings)
    flag_type = models.CharField(max_length=20, default='static')
    flag_data = models.CharField(max_length=255) 
    
    # Infrastructure
    docker_image = models.CharField(max_length=255, null=True, blank=True)
    
    is_active = models.BooleanField(default=True)
    created_at = models.DateTimeField(auto_now_add=True)
```

### Submission/Solve Model
To track solves, scoring, and detect cheating (rate-limiting & IP monitoring):
```python
class Submission(models.Model):
    user = models.ForeignKey(User, on_delete=models.CASCADE)
    challenge = models.ForeignKey(Challenge, on_delete=models.CASCADE)
    submitted_flag = models.CharField(max_length=255)
    is_correct = models.BooleanField(default=False)
    ip_address = models.GenericIPAddressField()
    timestamp = models.DateTimeField(auto_now_add=True)
```

### Challenge Instances (Docker Lifecycle)
```python
class ActiveInstance(models.Model):
    user = models.ForeignKey(User, on_delete=models.CASCADE)
    challenge = models.ForeignKey(Challenge, on_delete=models.CASCADE)
    container_id = models.CharField(max_length=100, unique=True)
    assigned_port = models.IntegerField(unique=True)
    expires_at = models.DateTimeField()
```

## 2. Docker Execution & Infrastructure Layer

We use the Docker Engine API within the Django App (via `docker-py` module) or an external Golang microservice.

When a user calls **"Spawn Instance"**:
```python
import docker
import random
from datetime import timedelta
from django.utils import timezone

client = docker.from_env()

def spawn_challenge(user, challenge):
    # Free up existing instance if any
    ActiveInstance.objects.filter(user=user).delete() # cleanup logic not shown for brevity
    
    host_port = random.randint(10000, 65000)
    
    # Boot isolated container
    container = client.containers.run(
        challenge.docker_image,
        detach=True,
        ports={'80/tcp': host_port},
        mem_limit="256m",
        memswap_limit="256m",
        network_mode="bridge",
        read_only=True, # Prevent writes to root filesystem
    )
    
    ActiveInstance.objects.create(
        user=user,
        challenge=challenge,
        container_id=container.id,
        assigned_port=host_port,
        expires_at=timezone.now() + timedelta(hours=1)
    )
    return host_port
```

## 3. Deployment Stack Configuration

**Nginx Reverse Proxy Config (nginx.conf)**
```nginx
server {
    listen 80;
    server_name cyberyemen.com;

    location / {
        proxy_pass http://frontend:3000;
    }

    location /api/ {
        proxy_pass http://backend:8000;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        
        # Anti-Cheat: Rate Limiting
        limit_req zone=api burst=5 nodelay;
    }
}
```

**Docker-Compose Architecture (docker-compose.yml)**
```yaml
version: '3.8'
services:
  frontend:
    build: ./frontend
    ports: ["3000:3000"]
    
  backend:
    build: ./backend
    ports: ["8000:8000"]
    depends_on:
      - db
      - redis
      
  db:
    image: postgres:15
    environment:
      POSTGRES_DB: cyberyemen
      POSTGRES_USER: root
      POSTGRES_PASSWORD: secretpassword
    volumes:
      - postgres_data:/var/lib/postgresql/data

  redis:
    image: redis:alpine # Used for Celery, caching and Websocket (Channels)
```

## Anti-Cheat Mechanisms built into REST Endpoints
1. Validate `time_between_solves` in Django.
2. If `request.user.role == 'trainee'`, compare `request.META.get('REMOTE_ADDR')` to previously known IPs. Flag if impossible geolocation jumps occur.
3. Use a Celery worker to sweep through `ActiveInstance` objects where `expires_at < timezone.now()` and call `container.stop()`.
