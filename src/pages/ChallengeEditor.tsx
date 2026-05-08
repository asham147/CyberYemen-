import { useEffect, useState } from "react";
import { Challenge } from "../types";
import { ShieldAlert, Plus, Edit2, Trash2, Save, X, ToggleLeft, ToggleRight } from "lucide-react";
import { useAppStore } from "../store";

export default function ChallengeEditor() {
  const { role } = useAppStore();
  const [challenges, setChallenges] = useState<Challenge[]>([]);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [formData, setFormData] = useState<Partial<Challenge>>({});

  const loadChallenges = () => {
    fetch("/api/v1/challenges")
      .then(res => res.json())
      .then(data => setChallenges(data.results));
  };

  useEffect(() => {
    loadChallenges();
  }, []);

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

  const handleEdit = (ch: Challenge) => {
    setEditingId(ch.id);
    setFormData(ch);
  };

  const handleCreateNew = () => {
    setEditingId('new');
    setFormData({
      title: "",
      description: "",
      difficulty: "Easy",
      category: "",
      points: 100,
      tags: [],
      docker_image: "",
      is_active: true
    });
  };

  const handleSave = () => {
    const isNew = editingId === 'new';
    const url = isNew ? "/api/v1/challenges" : `/api/v1/challenges/${editingId}`;
    const method = isNew ? "POST" : "PUT";

    fetch(url, {
      method,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(formData)
    })
      .then(res => res.json())
      .then(() => {
        setEditingId(null);
        loadChallenges();
      });
  };

  const handleDelete = (id: string) => {
    if (!confirm("Delete this challenge?")) return;
    fetch(`/api/v1/challenges/${id}`, { method: "DELETE" })
      .then(() => loadChallenges());
  };

  const toggleActive = (ch: Challenge) => {
    fetch(`/api/v1/challenges/${ch.id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ is_active: !ch.is_active })
    }).then(() => loadChallenges());
  };

  return (
    <div className="max-w-7xl mx-auto p-4 md:p-8 mt-4 space-y-6">
      <div className="flex justify-between items-end mb-8 border-b border-border-dim pb-4">
        <div>
          <h1 className="text-3xl font-bold font-mono tracking-widest uppercase flex items-center gap-3 text-text-main">
            <Edit2 className="text-neon-green" size={32} />
            Challenge Editor
          </h1>
          <p className="text-text-dim text-sm mt-2">Create and modify system challenges.</p>
        </div>
        <button 
          onClick={handleCreateNew}
          className="flex items-center gap-2 bg-neon-green/20 text-neon-green border border-neon-green px-4 py-2 hover:bg-neon-green hover:text-black transition-colors font-mono uppercase text-sm rounded"
        >
          <Plus size={16} /> New Challenge
        </button>
      </div>

      <div className="dashboard-card p-0 overflow-hidden">
        <table className="w-full text-left font-mono text-sm">
          <thead className="bg-[rgba(10,17,26,0.3)] border-b border-border-dim text-text-dim">
            <tr>
              <th className="p-4">ID</th>
              <th className="p-4">Title</th>
              <th className="p-4">Category</th>
              <th className="p-4">Difficulty</th>
              <th className="p-4 text-right">Points</th>
              <th className="p-4 text-center">Status</th>
              <th className="p-4 text-right">Actions</th>
            </tr>
          </thead>
          <tbody>
            {challenges.map(ch => (
              <tr key={ch.id} className="border-b border-border-dim hover:bg-black/20 text-text-main">
                <td className="p-4 text-text-dim">{ch.id}</td>
                <td className="p-4 font-bold">{ch.title}</td>
                <td className="p-4">{ch.category}</td>
                <td className="p-4">{ch.difficulty}</td>
                <td className="p-4 text-right text-neon-green">{ch.points}</td>
                <td className="p-4 text-center">
                  <button onClick={() => toggleActive(ch)} className="text-text-main hover:text-neon-green transition-colors">
                    {ch.is_active ? <ToggleRight className="text-neon-green inline" size={24} /> : <ToggleLeft className="text-text-dim inline" size={24} />}
                  </button>
                </td>
                <td className="p-4 text-right">
                  <button onClick={() => handleEdit(ch)} className="text-text-dim hover:text-neon-green mx-2 transition-colors inline-block">
                    <Edit2 size={16} />
                  </button>
                  <button onClick={() => handleDelete(ch.id)} className="text-text-dim hover:text-neon-red transition-colors inline-block">
                    <Trash2 size={16} />
                  </button>
                </td>
              </tr>
            ))}
            {challenges.length === 0 && (
              <tr>
                <td colSpan={7} className="p-8 text-center text-text-dim py-12 italic">
                  No challenges found. Create one.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {editingId && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-panel border border-border-dim p-6 rounded-lg w-full max-w-2xl max-h-[90vh] overflow-y-auto">
            <div className="flex justify-between items-center mb-6 border-b border-border-dim pb-4">
              <h2 className="text-xl font-bold font-mono text-text-main uppercase tracking-widest text-neon-green">
                {editingId === 'new' ? 'New Challenge' : `Edit ${editingId}`}
              </h2>
              <button onClick={() => setEditingId(null)} className="text-text-dim hover:text-neon-red">
                <X size={24} />
              </button>
            </div>

            <div className="space-y-4 font-mono text-sm">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-text-dim mb-1 uppercase text-xs">Title</label>
                  <input type="text" value={formData.title || ''} onChange={e => setFormData({...formData, title: e.target.value})} className="w-full bg-dark-bg border border-border-dim rounded p-2 text-text-main focus:border-neon-green outline-none" />
                </div>
                <div>
                  <label className="block text-text-dim mb-1 uppercase text-xs">Category</label>
                  <input type="text" value={formData.category || ''} onChange={e => setFormData({...formData, category: e.target.value})} className="w-full bg-dark-bg border border-border-dim rounded p-2 text-text-main focus:border-neon-green outline-none" />
                </div>
              </div>

              <div>
                <label className="block text-text-dim mb-1 uppercase text-xs">Description</label>
                <textarea value={formData.description || ''} onChange={e => setFormData({...formData, description: e.target.value})} rows={3} className="w-full bg-dark-bg border border-border-dim rounded p-2 text-text-main focus:border-neon-green outline-none resize-none" />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-text-dim mb-1 uppercase text-xs">Difficulty</label>
                  <select value={formData.difficulty || 'Easy'} onChange={e => setFormData({...formData, difficulty: e.target.value as any})} className="w-full bg-dark-bg border border-border-dim rounded p-2 text-text-main focus:border-neon-green outline-none">
                    <option value="Easy">Easy</option>
                    <option value="Medium">Medium</option>
                    <option value="Hard">Hard</option>
                    <option value="Insane">Insane</option>
                  </select>
                </div>
                <div>
                  <label className="block text-text-dim mb-1 uppercase text-xs">Points</label>
                  <input type="number" value={formData.points || 0} onChange={e => setFormData({...formData, points: parseInt(e.target.value)})} className="w-full bg-dark-bg border border-border-dim rounded p-2 text-text-main focus:border-neon-green outline-none" />
                </div>
              </div>

              <div>
                <label className="block text-text-dim mb-1 uppercase text-xs">Docker Image (Optional)</label>
                <input type="text" value={formData.docker_image || ''} onChange={e => setFormData({...formData, docker_image: e.target.value})} placeholder="e.g. cyberyemen/chal1:latest" className="w-full bg-dark-bg border border-border-dim rounded p-2 text-text-main focus:border-neon-green outline-none" />
              </div>

              <div>
                <label className="block text-text-dim mb-1 uppercase text-xs">Tags (comma separated)</label>
                <input type="text" value={formData.tags?.join(', ') || ''} onChange={e => setFormData({...formData, tags: e.target.value.split(',').map(s => s.trim()).filter(Boolean)})} className="w-full bg-dark-bg border border-border-dim rounded p-2 text-text-main focus:border-neon-green outline-none" />
              </div>
              
              <div className="flex items-center gap-2 mt-4 pt-4 border-t border-border-dim">
                <input type="checkbox" id="isActive" checked={formData.is_active || false} onChange={e => setFormData({...formData, is_active: e.target.checked})} className="accent-neon-green" />
                <label htmlFor="isActive" className="text-text-main uppercase text-xs cursor-pointer">Active / Visible</label>
              </div>

              <div className="flex justify-end pt-4 gap-4">
                <button onClick={() => setEditingId(null)} className="px-4 py-2 border border-border-dim rounded text-text-dim hover:text-text-main transition-colors uppercase">Cancel</button>
                <button onClick={handleSave} className="px-4 py-2 border border-neon-green bg-neon-green/20 text-neon-green rounded hover:bg-neon-green hover:text-black transition-colors uppercase flex items-center gap-2">
                  <Save size={16} /> Save
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
