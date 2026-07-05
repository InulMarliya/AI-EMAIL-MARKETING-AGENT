import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { getHistory } from '../services/api';
import { Mail, PlusCircle, BarChart2, Clock, Sparkles, LogOut } from 'lucide-react';

export default function Dashboard() {
  const { user, logout } = useAuth();
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    getHistory()
      .then((data) => setHistory(Array.isArray(data) ? data : []))
      .catch(() => setHistory([]))
      .finally(() => setLoading(false));
  }, []);

  const recentItems = history.slice(0, 4);
  const latestTone = history.length > 0 ? history[0].tone : '—';

  return (
    <div className="space-y-8">
      {/* Welcome hero */}
      <div className="glass-panel rounded-2xl p-8 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-6">
        <div>
          <p className="text-xs font-bold text-indigo-400 uppercase tracking-widest mb-1">Dashboard</p>
          <h1 className="text-3xl font-extrabold text-slate-100 tracking-tight">
            Welcome back, {user?.name} 👋
          </h1>
          <p className="mt-2 text-sm text-slate-400">
            Track your campaign history, launch new emails, or review recent drafts.
          </p>
        </div>
        <div className="flex items-center gap-3 shrink-0">
          <Link
            to="/generate"
            className="flex items-center gap-2 px-5 py-2.5 bg-gradient-to-r from-indigo-600 to-violet-600 hover:from-indigo-500 hover:to-violet-500 text-white text-sm font-semibold rounded-xl transition-all shadow-lg shadow-indigo-500/20 hover:-translate-y-0.5"
          >
            <PlusCircle className="h-4 w-4" />
            New Campaign
          </Link>
          <button
            type="button"
            onClick={logout}
            className="flex items-center gap-2 px-4 py-2.5 bg-slate-900 border border-slate-800 hover:bg-slate-800 text-slate-400 hover:text-white text-sm font-medium rounded-xl transition-all"
          >
            <LogOut className="h-4 w-4" />
            Sign out
          </button>
        </div>
      </div>

      {/* Stats row */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
        <div className="glass-panel rounded-2xl p-6 flex items-center gap-4">
          <div className="p-3 bg-indigo-500/10 border border-indigo-500/20 rounded-xl text-indigo-400">
            <Mail className="h-6 w-6" />
          </div>
          <div>
            <p className="text-xs text-slate-500 font-semibold uppercase tracking-wider">Total Campaigns</p>
            <p className="text-3xl font-extrabold text-slate-100 mt-0.5">
              {loading ? '—' : history.length}
            </p>
          </div>
        </div>

        <div className="glass-panel rounded-2xl p-6 flex items-center gap-4">
          <div className="p-3 bg-violet-500/10 border border-violet-500/20 rounded-xl text-violet-400">
            <Sparkles className="h-6 w-6" />
          </div>
          <div>
            <p className="text-xs text-slate-500 font-semibold uppercase tracking-wider">Latest Tone</p>
            <p className="text-3xl font-extrabold text-slate-100 mt-0.5">
              {loading ? '—' : latestTone}
            </p>
          </div>
        </div>

        <div className="glass-panel rounded-2xl p-6 flex items-center gap-4">
          <div className="p-3 bg-emerald-500/10 border border-emerald-500/20 rounded-xl text-emerald-400">
            <BarChart2 className="h-6 w-6" />
          </div>
          <div>
            <p className="text-xs text-slate-500 font-semibold uppercase tracking-wider">Recent (shown)</p>
            <p className="text-3xl font-extrabold text-slate-100 mt-0.5">
              {loading ? '—' : Math.min(history.length, 4)}
            </p>
          </div>
        </div>
      </div>

      {/* Recent campaigns */}
      <div className="glass-panel rounded-2xl overflow-hidden">
        <div className="px-6 py-5 border-b border-slate-900 flex items-center justify-between">
          <div>
            <h3 className="text-base font-bold text-slate-200 flex items-center gap-2">
              <Clock className="h-4 w-4 text-indigo-400" />
              Recent Campaigns
            </h3>
            <p className="text-xs text-slate-500 mt-0.5">Your 4 most recently generated emails.</p>
          </div>
          <Link
            to="/history"
            className="text-xs text-indigo-400 hover:text-indigo-300 font-medium transition-colors"
          >
            View all &rarr;
          </Link>
        </div>

        {loading ? (
          <div className="px-6 py-12 flex justify-center">
            <div className="h-8 w-8 rounded-full border-2 border-indigo-500 border-t-transparent animate-spin" />
          </div>
        ) : recentItems.length === 0 ? (
          <div className="px-6 py-12 text-center">
            <p className="text-slate-500 text-sm">No campaigns yet.</p>
            <Link to="/generate" className="mt-3 inline-block text-sm text-indigo-400 hover:text-indigo-300 font-medium transition-colors">
              Generate your first email &rarr;
            </Link>
          </div>
        ) : (
          <div className="divide-y divide-slate-900/60">
            {recentItems.map((item) => (
              <div key={item.id} className="px-6 py-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 hover:bg-slate-900/30 transition-colors">
                <div className="flex flex-col">
                  <span className="font-semibold text-slate-200 text-sm">{item.customer_name}</span>
                  <span className="text-xs text-slate-500">{item.company_name} · {item.product_name}</span>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <span className="px-2 py-0.5 rounded bg-indigo-500/10 text-indigo-400 border border-indigo-500/20 text-[10px] font-bold">
                    {item.tone}
                  </span>
                  <span className="px-2 py-0.5 rounded bg-slate-800 text-slate-400 border border-slate-700/50 text-[10px] font-bold">
                    {item.email_length}
                  </span>
                  <span className="text-xs text-slate-600 font-mono">
                    {new Date(item.created_at).toLocaleDateString(undefined, {
                      month: 'short',
                      day: 'numeric',
                    })}
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
