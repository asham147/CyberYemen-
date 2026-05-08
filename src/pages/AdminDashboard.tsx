import { useAppStore } from "../store";
import { ShieldAlert, Users, Server, Container } from "lucide-react";
import { Link } from "react-router-dom";

export default function AdminDashboard() {
  const { role } = useAppStore();

  if (role !== 'Admin') {
    return (
      <div className="flex items-center justify-center h-[calc(100vh-4rem)]">
        <div className="text-center p-8 border border-neon-red/30 bg-neon-red/10 rounded-lg max-w-md">
          <ShieldAlert className="text-neon-red mx-auto mb-4" size={48} />
          <h2 className="text-xl font-bold text-neon-red font-mono mb-2">ACCESS DENIED</h2>
          <p className="text-text-dim text-sm">Privilege escalation attempt logged. Administrator role required for this sector.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto p-4 md:p-8 mt-4 space-y-6">
      <div className="flex justify-between items-end mb-8 border-b border-border-dim pb-4">
        <div>
          <h1 className="text-3xl font-bold font-mono tracking-widest uppercase flex items-center gap-3">
            <ShieldAlert className="text-neon-green" size={32} />
            Sector Command
          </h1>
          <p className="text-text-dim text-sm mt-2">Node Admin privileges active.</p>
        </div>
        <div className="text-right">
          <div className="text-xs text-text-dim uppercase">Active Users</div>
          <div className="text-2xl font-mono text-neon-green">1,402</div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-panel border border-border-dim rounded-lg p-6">
          <div className="flex items-center gap-3 text-text-dim mb-4">
            <Users size={20} />
            <h3 className="font-mono text-sm uppercase">User Management</h3>
          </div>
          <div className="text-3xl font-mono mb-2">4,812</div>
          <p className="text-xs text-text-dim">Total registered trainees across all events.</p>
          <button className="mt-4 w-full py-2 bg-dark-bg border border-border-dim hover:border-neon-green/50 hover:text-neon-green transition-colors text-sm font-mono rounded">
            Manage Roles
          </button>
        </div>

        <div className="bg-panel border border-border-dim rounded-lg p-6">
          <div className="flex items-center gap-3 text-text-dim mb-4">
            <Server size={20} />
            <h3 className="font-mono text-sm uppercase">Active Challenges</h3>
          </div>
          <div className="text-3xl font-mono mb-2">24</div>
          <p className="text-xs text-text-dim">Currently enabled challenges in rotation.</p>
          <Link to="/admin/challenges" className="mt-4 w-full py-2 bg-dark-bg border border-border-dim hover:border-neon-green/50 hover:text-neon-green transition-colors text-sm font-mono rounded text-center inline-block">
            Challenge Editor
          </Link>
        </div>

        <div className="bg-panel border border-border-dim rounded-lg p-6">
          <div className="flex items-center gap-3 text-text-dim mb-4">
            <Container size={20} />
            <h3 className="font-mono text-sm uppercase">Docker Instances</h3>
          </div>
          <div className="text-3xl font-mono mb-2">142</div>
          <p className="text-xs text-text-dim">Running containers consuming network bandwidth.</p>
          <button className="mt-4 w-full py-2 bg-dark-bg border border-border-dim hover:border-neon-green/50 hover:text-neon-green transition-colors text-sm font-mono rounded">
            View Infrastructure
          </button>
        </div>
      </div>

      <div className="bg-panel border border-border-dim rounded-lg p-6 mt-6">
        <h3 className="font-mono text-sm uppercase text-text-dim mb-4">System Alerts</h3>
        <div className="bg-black/50 border border-border-dim p-4 font-mono text-sm space-y-2 max-h-64 overflow-y-auto">
          <div className="text-neon-green">[OK] Automated backup successful 04:00 AM</div>
          <div className="text-yellow-500">[WARN] High CPU load detected on Docker Worker Node 02</div>
          <div className="text-neon-red">[ALERT] Possible flag bruteforce attempt detected from IP 192.168.1.45. Rate limiting applied.</div>
          <div className="text-neon-green">[OK] Challenge 'Heap Layout 101' initialized successfully</div>
        </div>
      </div>
    </div>
  );
}
