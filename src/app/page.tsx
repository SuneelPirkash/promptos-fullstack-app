'use client';

import { useEffect, useState } from 'react';

interface ITEMItem {
  id: string;
  title: string;
  status: string;
  created_at: string;
}

export default function HomePage() {
  const [items, setItems] = useState<ITEMItem[]>([]);
  const [newTitle, setNewTitle] = useState('');
  const [loading, setLoading] = useState(true);
  const [source, setSource] = useState<string>('');

  const fetchItems = async () => {
    try {
      const res = await fetch('/api/items');
      const json = await res.json();
      setItems(json.data || []);
      setSource(json.source || 'api');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchItems();
  }, []);

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim()) return;
    const res = await fetch('/api/items', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ title: newTitle.trim(), status: 'active' }),
    });
    if (res.ok) {
      setNewTitle('');
      fetchItems();
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-white tracking-tight">PromptOS App</h1>
          <p className="text-xs text-slate-400 mt-1">
            Live Next.js Serverless API Route synchronized with PostgreSQL & Supabase.
          </p>
        </div>
        <span className="text-[11px] font-mono px-2.5 py-1 rounded-full border border-emerald-500/30 bg-emerald-500/10 text-emerald-400">
          Source: {source}
        </span>
      </div>

      {/* Input Form */}
      <form onSubmit={handleCreate} className="flex gap-2">
        <input
          type="text"
          value={newTitle}
          onChange={(e) => setNewTitle(e.target.value)}
          placeholder="Enter new item title..."
          className="flex-1 bg-slate-900 border border-slate-800 rounded-xl px-4 py-2.5 text-xs text-white focus:outline-none focus:border-blue-500"
        />
        <button
          type="submit"
          className="px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-semibold text-xs transition"
        >
          Add item
        </button>
      </form>

      {/* List Display */}
      <div className="border border-slate-800 rounded-xl bg-slate-900/60 overflow-hidden divide-y divide-slate-800">
        {loading ? (
          <div className="p-6 text-center text-xs text-slate-500">Loading records...</div>
        ) : items.length === 0 ? (
          <div className="p-6 text-center text-xs text-slate-500">No records found. Create one above!</div>
        ) : (
          items.map((it) => (
            <div key={it.id} className="p-4 flex items-center justify-between text-xs">
              <span className="font-medium text-slate-200">{it.title}</span>
              <div className="flex items-center gap-3">
                <span className="px-2 py-0.5 rounded bg-slate-800 text-slate-400 text-[10px] uppercase font-mono">
                  {it.status}
                </span>
                <span className="text-slate-500 text-[10px] font-mono">
                  {new Date(it.created_at).toLocaleDateString()}
                </span>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
