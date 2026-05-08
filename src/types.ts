export interface Challenge {
  id: string;
  title: string;
  description: string;
  difficulty: "Easy" | "Medium" | "Hard" | "Insane";
  category: string;
  points: number;
  solves: number;
  tags: string[];
  docker_image: string | null;
  is_active: boolean;
}

export interface LeaderboardEntry {
  rank: number;
  username: string;
  score: number;
  avatar: string;
  badges: number;
}

export interface UserProfile {
  id: number;
  username: string;
  email: string;
  role: string;
  total_score: number;
  global_rank: number;
  challenges_solved: number;
}
