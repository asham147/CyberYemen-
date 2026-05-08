import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { LeaderboardEntry } from "../types";
import { Trophy } from "lucide-react";
import clsx from "clsx";

export default function Leaderboard() {
  const { t } = useTranslation();
  const [entries, setEntries] = useState<LeaderboardEntry[]>([]);

  useEffect(() => {
    fetch("/api/v1/leaderboard")
      .then(res => res.json())
      .then(data => setEntries(data.results));
  }, []);

  return (
    <div className="max-w-5xl mx-auto p-4 md:p-8 mt-4">
      <div className="flex items-center gap-3 mb-8 justify-center">
        <Trophy className="text-yellow-400" size={32} />
        <h1 className="text-3xl font-bold font-mono text-text-main tracking-widest uppercase">
          {t('leaderboard.title')}
        </h1>
      </div>

      <div className="dashboard-card p-0 overflow-hidden">
        <table className="w-full text-left font-mono text-sm">
          <thead className="bg-[#0a111a]/50 border-b border-border-dim text-text-dim">
            <tr>
              <th className="p-4 w-20 text-center">#</th>
              <th className="p-4">{t('leaderboard.hacker')}</th>
              <th className="p-4 w-32 text-right">{t('leaderboard.score')}</th>
            </tr>
          </thead>
          <tbody>
            {entries.map((entry, idx) => (
              <tr 
                key={entry.username} 
                className={clsx(
                  "border-b border-border-dim hover:bg-dark-bg/50 transition-colors",
                  idx === 0 ? "text-yellow-400 font-bold bg-yellow-400/5 hover:bg-yellow-400/10" : "text-text-main",
                  idx === 1 ? "text-gray-300" : "", // silver
                  idx === 2 ? "text-amber-600" : "" // bronze
                )}
              >
                <td className="p-4 text-center">
                  <span className={clsx(
                    "w-8 h-8 rounded-full inline-flex items-center justify-center font-bold",
                    idx === 0 ? "bg-yellow-400/20" : idx === 1 ? "bg-gray-400/20 text-white" : idx === 2 ? "bg-amber-600/20" : ""
                  )}>
                    {entry.rank}
                  </span>
                </td>
                <td className="p-4">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 bg-dark-bg border border-border-dim rounded flex items-center justify-center text-xs">
                      {entry.username.charAt(0).toUpperCase()}
                    </div>
                    {entry.username}
                  </div>
                </td>
                <td className="p-4 text-right tracking-wider">
                  {entry.score}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
