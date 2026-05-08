import { useTranslation } from "react-i18next";
import { Link } from "react-router-dom";
import { Shield, Target, Award, TerminalSquare } from "lucide-react";
import { motion } from "framer-motion";

export default function Landing() {
  const { t } = useTranslation();

  return (
    <div className="flex flex-col items-center justify-center min-h-[calc(100vh-4rem)] p-6 relative overflow-hidden">
      {/* Background decorations */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-neon-green/5 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-64 h-64 bg-cyan-500/5 rounded-full blur-[100px] pointer-events-none" />

      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-center z-10 max-w-3xl"
      >
        <h1 className="text-5xl md:text-7xl font-bold mb-6 tracking-tight text-text-main">
          <span className="text-neon-green">{t('appName')}</span>
        </h1>
        <p className="text-xl md:text-2xl text-text-dim mb-2 font-mono">
          {t('logoSec')} 
        </p>
        <p className="text-lg md:text-xl text-text-dim mb-10 max-w-2xl mx-auto">
          {t('hero.subtitle')}
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link 
            to="/challenges" 
            className="w-full sm:w-auto px-8 py-3 bg-neon-green/10 text-neon-green border border-neon-green border-dashed hover:bg-neon-green/20 hover:border-solid transition-all font-mono uppercase tracking-wider flex items-center justify-center gap-2"
          >
            <TerminalSquare size={18} /> {t('hero.cta1')}
          </Link>
          <Link 
            to="/leaderboard" 
            className="w-full sm:w-auto px-8 py-3 bg-card-bg text-text-main border border-border-dim hover:border-text-dim transition-all font-mono uppercase tracking-wider flex items-center justify-center gap-2"
          >
            <Award size={18} /> {t('hero.cta2')}
          </Link>
        </div>
      </motion.div>

      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 0.4 }}
        className="mt-24 grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl w-full z-10"
      >
        {[
          { icon: <Shield className="text-neon-green" size={32} />, title: "Isolated Labs", desc: "Dynamic docker instances per challenge." },
          { icon: <Target className="text-neon-green" size={32} />, title: "Live Real-Time", desc: "Instant scoring and websocket ranking updates." },
          { icon: <Award className="text-neon-green" size={32} />, title: "CTF Ready", desc: "Built for team competitions & progress tracking." },
        ].map((feat, i) => (
          <div key={i} className="p-6 bg-card-bg border border-border-dim rounded-lg hover:border-neon-green/30 transition-colors">
            <div className="mb-4">{feat.icon}</div>
            <h3 className="text-lg font-bold text-text-main mb-2">{feat.title}</h3>
            <p className="text-text-dim text-sm">{feat.desc}</p>
          </div>
        ))}
      </motion.div>
    </div>
  );
}
