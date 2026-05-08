import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { motion } from "framer-motion";
import { UserProfile } from "../types";
import { Trophy, Target, Star, Activity, UserCog } from "lucide-react";
import { useAppStore, UserRole } from "../store";

export default function Dashboard() {
  const { t } = useTranslation();
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const { role, setRole } = useAppStore();

  useEffect(() => {
    fetch("/api/v1/user/profile")
      .then(res => res.json())
      .then(data => setProfile(data));
  }, []);

  if (!profile) return <div className="p-8 text-center text-neon-green font-mono">Loading user config...</div>;

  return (
    <div className="max-w-7xl mx-auto p-4 md:p-8 space-y-8 mt-4">
      <div className="flex flex-col md:flex-row gap-8 items-start">
        
        {/* Profile Card */}
        <div className="w-full md:w-1/3 dashboard-card">
          <div className="flex items-center gap-4 mb-6">
            <div className="w-16 h-16 rounded border border-neon-green bg-dark-bg flex items-center justify-center relative shadow-[0_0_15px_rgba(0,255,65,0.2)]">
              <span className="text-2xl font-mono text-neon-green">{profile.username.charAt(0).toUpperCase()}</span>
            </div>
            <div className="flex-1">
              <h2 className="text-xl font-bold font-mono text-text-main flex items-center gap-2">
                @{profile.username}
              </h2>
              <div className="flex items-center gap-2 mt-1">
                <UserCog size={14} className="text-text-dim" />
                <select
                  value={role}
                  onChange={(e) => setRole(e.target.value as UserRole)}
                  className="bg-transparent border-none text-sm text-neon-green font-mono focus:ring-0 focus:outline-none p-0 cursor-pointer"
                >
                  <option value="Trainee" className="bg-panel text-text-main">Trainee</option>
                  <option value="Moderator" className="bg-panel text-text-main">Moderator</option>
                  <option value="Admin" className="bg-panel text-text-main">Admin</option>
                </select>
              </div>
            </div>
          </div>
          
          <div className="space-y-4">
            <div className="flex justify-between items-center pb-2 border-b border-border-dim">
              <span className="text-text-dim flex items-center gap-2"><Trophy size={16}/> {t('stats.rank')}</span>
              <span className="text-text-main font-mono text-xl">#{profile.global_rank}</span>
            </div>
            <div className="flex justify-between items-center pb-2 border-b border-border-dim">
              <span className="text-text-dim flex items-center gap-2"><Star size={16}/> {t('stats.score')}</span>
              <span className="text-neon-green font-mono text-xl">{profile.total_score} pts</span>
            </div>
            <div className="flex justify-between items-center pb-2 border-b border-border-dim">
              <span className="text-text-dim flex items-center gap-2"><Target size={16}/> {t('stats.solved')}</span>
              <span className="text-text-main font-mono text-xl">{profile.challenges_solved}</span>
            </div>
          </div>
        </div>

        {/* Activity Heatmap Mock */}
        <div className="w-full md:w-2/3 dashboard-card h-full">
          <h3 className="text-lg font-bold text-text-main mb-6 flex items-center gap-2">
            <Activity className="text-neon-green" /> Recent Activity
          </h3>
          <div className="grid grid-cols-12 gap-2 h-40 opacity-70">
            {Array.from({length: 12*4}).map((_, i) => (
              <motion.div 
                key={i} 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: i * 0.01 }}
                className="rounded-sm"
                style={{
                  backgroundColor: Math.random() > 0.7 ? 'var(--color-neon-green)' : 'var(--color-border-dim)',
                  opacity: Math.random() > 0.7 ? Math.random() + 0.2 : 1
                }}
              />
            ))}
          </div>
          <p className="text-xs text-text-dim font-mono mt-4 text-center">Commits & Solves over the last 30 days</p>
        </div>
      </div>
    </div>
  );
}
