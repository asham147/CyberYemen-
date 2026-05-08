import express from "express";
import { createServer as createViteServer } from "vite";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // === MOCK DJANGO DRF ENDPOINTS ===
  // Mock Challenges Data
  let challengesData = [
    {
      id: "CHL-001",
      title: "SQL Injection 101",
      description: "Exploit the login form to bypass authentication.",
      difficulty: "Easy",
      category: "Web Security",
      points: 50,
      solves: 120,
      tags: ["web", "sqli"],
      docker_image: "cyberyemen/sqli-easy:latest",
      is_active: true
    },
    {
      id: "CHL-002",
      title: "Buffer Overflow Basics",
      description: "Gain code execution by overflowing the buffer in the provided executable.",
      difficulty: "Medium",
      category: "Binary Exploitation",
      points: 150,
      solves: 45,
      tags: ["pwn", "bof"],
      docker_image: "cyberyemen/bof-medium:latest",
      is_active: true
    },
    {
      id: "CHL-003",
      title: "Network Forensics: Data Exfiltration",
      description: "Analyze the PCAP file and find out what data was stolen.",
      difficulty: "Hard",
      category: "Forensics",
      points: 300,
      solves: 12,
      tags: ["pcap", "forensics"],
      docker_image: null,
      is_active: true
    },
    {
      id: "CHL-004",
      title: "Reverse Engineering the Malware",
      description: "Unpack and reverse the binary to find the hidden flag.",
      difficulty: "Insane",
      category: "Reverse Engineering",
      points: 500,
      solves: 2,
      tags: ["re", "malware"],
      docker_image: null,
      is_active: true
    }
  ];

  // Mock Challenges API
  app.get("/api/v1/challenges", (req, res) => {
    res.json({
      count: challengesData.length,
      results: challengesData
    });
  });

  app.post("/api/v1/challenges", (req, res) => {
    const newChl = {
      ...req.body,
      id: `CHL-${String(challengesData.length + 1).padStart(3, '0')}`,
      solves: 0
    };
    challengesData.push(newChl);
    res.json(newChl);
  });

  app.put("/api/v1/challenges/:id", (req, res) => {
    const idx = challengesData.findIndex(c => c.id === req.params.id);
    if (idx !== -1) {
      challengesData[idx] = { ...challengesData[idx], ...req.body, id: req.params.id };
      res.json(challengesData[idx]);
    } else {
      res.status(404).json({ error: "Not found" });
    }
  });

  app.delete("/api/v1/challenges/:id", (req, res) => {
    challengesData = challengesData.filter(c => c.id !== req.params.id);
    res.json({ success: true });
  });

  app.post("/api/v1/challenges/:id/submit", (req, res) => {
    const { flag } = req.body;
    if (flag === "cyberyemen{t3st_fl4g_1337}") {
      res.json({ status: "success", message: "Correct flag! You earned points." });
    } else {
      res.status(400).json({ status: "error", message: "Incorrect flag. Try again." });
    }
  });

  app.post("/api/v1/instances/", (req, res) => {
    const { challengeId } = req.body;
    res.json({
      status: "success",
      instance_id: `inst_${Math.floor(Math.random() * 10000)}`,
      ip: "10.10.x.x",
      port: Math.floor(Math.random() * (65535 - 10000) + 10000),
      expires_in: 3600 // 1 hour
    });
  });

  app.post("/api/v1/instances/:instanceId/terminate", (req, res) => {
    res.json({ status: "success", message: "Instance terminated." });
  });

  // Mock Leaderboard API
  app.get("/api/v1/leaderboard", (req, res) => {
    res.json({
      results: [
        { rank: 1, username: "c1ph3r", score: 1500, avatar: "/avatars/1.png", badges: 5 },
        { rank: 2, username: "m4lw4r3", score: 1450, avatar: "/avatars/2.png", badges: 4 },
        { rank: 3, username: "n00b_h4ck3r", score: 1100, avatar: "/avatars/3.png", badges: 2 },
        { rank: 4, username: "yemen_sec", score: 950, avatar: "/avatars/4.png", badges: 3 },
        { rank: 5, username: "root_access", score: 800, avatar: "/avatars/5.png", badges: 1 },
      ]
    });
  });

  // Mock User Profile
  app.get("/api/v1/user/profile", (req, res) => {
    res.json({
      id: 1,
      username: "attacker_01",
      email: "attacker@cyberyemen.com",
      role: "User",
      total_score: 450,
      global_rank: 42,
      challenges_solved: 8
    });
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(__dirname, 'dist');
    app.use(express.static(distPath));
    app.get('*all', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
