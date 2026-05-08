import React, { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { Challenge } from "../types";
import { Terminal, Copy, Check, Play, SquareTerminal } from "lucide-react";
import clsx from "clsx";

export default function Challenges() {
  const { t } = useTranslation();
  const [challenges, setChallenges] = useState<Challenge[]>([]);
  const [activeInstance, setActiveInstance] = useState<{id: string, instance_id: string, ip: string, port: number} | null>(null);
  const [copying, setCopying] = useState<string | null>(null);
  const [flag, setFlag] = useState("");
  const [submitResult, setSubmitResult] = useState<{status: 'success'|'error', msg: string} | null>(null);

  useEffect(() => {
    fetch("/api/v1/challenges")
      .then(res => res.json())
      .then(data => setChallenges(data.results));
  }, []);

  const spawnInstance = (chId: string) => {
    fetch("/api/v1/instances/", {
      method: "POST",
      headers: {"Content-Type": "application/json"},
      body: JSON.stringify({ challengeId: chId })
    }).then(res => res.json()).then(data => {
      setActiveInstance({ id: chId, instance_id: data.instance_id, ip: data.ip, port: data.port });
    });
  };

  const copyToClipboard = (text: string, type: string) => {
    navigator.clipboard.writeText(text);
    setCopying(type);
    setTimeout(() => setCopying(null), 2000);
  };

  const submitFlag = (chId: string, e: React.FormEvent) => {
    e.preventDefault();
    fetch(`/api/v1/challenges/${chId}/submit`, {
      method: "POST",
      headers: {"Content-Type": "application/json"},
      body: JSON.stringify({ flag })
    }).then(res => res.json()).then(data => {
      setSubmitResult({ status: data.status, msg: data.message });
      setTimeout(() => setSubmitResult(null), 3000);
      if(data.status === 'success') setFlag("");
    });
  };

  const getDifficultyColor = (diff: string) => {
    switch(diff) {
      case 'Easy': return 'text-green-400 border-green-400/30 bg-green-400/10';
      case 'Medium': return 'text-yellow-400 border-yellow-400/30 bg-yellow-400/10';
      case 'Hard': return 'text-orange-400 border-orange-400/30 bg-orange-400/10';
      case 'Insane': return 'text-red-500 border-red-500/30 bg-red-500/10';
      default: return 'text-gray-400 border-gray-400/30 bg-gray-400/10';
    }
  };

  return (
    <div className="max-w-7xl mx-auto p-4 md:p-8 mt-4">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold font-mono text-white inline-flex items-center gap-3">
          <Terminal className="text-neon-green"/> {t('challenges.title')}
        </h1>
        <div className="w-64">
          <input 
            type="text" 
            placeholder={t('challenges.search')} 
            className="w-full bg-card-bg border border-border-dim rounded px-4 py-2 text-sm font-mono focus:outline-none focus:border-neon-green/50 transition-colors"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {challenges.map(ch => (
          <div key={ch.id} className="dashboard-card overflow-hidden flex flex-col relative group p-0">
            {/* Top Bar */}
            <div className="border-b border-border-dim p-4 flex justify-between items-start bg-[rgba(10,17,26,0.3)]">
              <div>
                <h3 className="text-xl font-bold text-text-main mb-2">{ch.title}</h3>
                <div className="flex items-center gap-2 text-xs font-mono">
                  <span className={clsx("px-2 py-1 rounded border", getDifficultyColor(ch.difficulty))}>
                    {ch.difficulty}
                  </span>
                  <span className="px-2 py-1 rounded border border-border-dim text-text-dim">
                    {ch.category}
                  </span>
                </div>
              </div>
              <div className="text-right">
                <div className="text-neon-green font-mono font-bold text-lg">{ch.points} pts</div>
                <div className="text-xs text-text-dim font-mono mt-1">{ch.solves} {t('challenges.solves')}</div>
              </div>
            </div>

            {/* Description */}
            <div className="p-4 flex-1 text-sm text-text-dim">
              {ch.description}
              
              <div className="mt-4 flex flex-wrap gap-2 text-xs opacity-70">
                {ch.tags.map(tag => <span key={tag}>#{tag}</span>)}
              </div>
            </div>

            {/* Server Spawn / Actions */}
            <div className="p-4 border-t border-border-dim bg-[rgba(10,17,26,0.3)] flex flex-col gap-4">
              {ch.docker_image ? (
                activeInstance?.id === ch.id ? (
                  <div className="bg-black/50 border border-border-dim rounded p-3 text-sm font-mono flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <span className="w-2 h-2 rounded-full bg-neon-green animate-pulse shadow-[0_0_10px_var(--color-neon-green)]" />
                      <span className="text-text-main">{activeInstance.ip}:{activeInstance.port}</span>
                    </div>
                    <button 
                      onClick={() => copyToClipboard(`${activeInstance.ip}:${activeInstance.port}`, `ip-${ch.id}`)}
                      className="text-text-dim hover:text-text-main"
                    >
                      {copying === `ip-${ch.id}` ? <Check size={16} className="text-neon-green"/> : <Copy size={16} />}
                    </button>
                  </div>
                ) : (
                  <button 
                    onClick={() => spawnInstance(ch.id)}
                    className="flex items-center justify-center gap-2 w-full py-2 bg-panel border border-border-dim hover:border-neon-green/50 hover:text-neon-green transition-colors text-sm font-mono rounded"
                  >
                    <Play size={16}/> {t('challenges.spawn')}
                  </button>
                )
              ) : (
                <div className="text-xs text-text-dim font-mono italic text-center py-2">
                  [Static Challenge - No instance required]
                </div>
              )}

              {/* Flag Submit */}
              <form onSubmit={(e) => submitFlag(ch.id, e)} className="flex gap-2">
                <input 
                  type="text" 
                  value={flag}
                  onChange={(e) => setFlag(e.target.value)}
                  placeholder={t('challenges.flagPlaceholder')}
                  required
                  className="flex-1 bg-black border border-border-dim px-3 py-2 text-sm font-mono rounded focus:outline-none focus:border-neon-green/50 text-text-main"
                />
                <button type="submit" className="bg-neon-green/20 text-neon-green border border-neon-green px-4 py-2 text-sm font-mono rounded hover:bg-neon-green hover:text-black transition-colors flex items-center gap-2 uppercase">
                  <SquareTerminal size={16}/> Submit
                </button>
              </form>

              {/* Result Notice */}
              {submitResult && (
                <div className={clsx("text-xs font-mono px-3 py-2 rounded border", submitResult.status === 'success' ? "bg-green-500/10 text-green-400 border-green-500/30" : "bg-neon-red/10 text-neon-red border-neon-red/30")}>
                  {submitResult.msg}
                </div>
              )}

            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
