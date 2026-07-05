import { useState } from 'react';
import { Search, Eye, Trash2 } from 'lucide-react';

export default function HistoryTable({ items, onDelete, onPreview }) {
  const [searchTerm, setSearchTerm] = useState('');
  const [toneFilter, setToneFilter] = useState('All');
  const [lengthFilter, setLengthFilter] = useState('All');

  // Filter history based on inputs
  const filteredItems = items.filter((item) => {
    const matchesSearch = 
      (item.customer_name || '').toLowerCase().includes(searchTerm.toLowerCase()) ||
      (item.product_name || '').toLowerCase().includes(searchTerm.toLowerCase()) ||
      (item.company_name || '').toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesTone = toneFilter === 'All' || item.tone === toneFilter;
    const matchesLength = lengthFilter === 'All' || item.email_length === lengthFilter;

    return matchesSearch && matchesTone && matchesLength;
  });

  return (
    <div className="space-y-6">
      {/* Filtering Control Bar */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-slate-900/30 p-4 rounded-xl border border-slate-900">
        <div className="relative flex-grow max-w-md">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-500" />
          <input
            type="text"
            placeholder="Search by customer, product, or company..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full bg-slate-950 border border-slate-800/80 rounded-xl pl-10 pr-4 py-2.5 text-slate-200 placeholder-slate-600 focus:outline-none focus:border-indigo-500 text-sm"
          />
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <div className="flex items-center space-x-2">
            <span className="text-xs text-slate-500 font-semibold uppercase tracking-wider">Tone:</span>
            <select
              value={toneFilter}
              onChange={(e) => setToneFilter(e.target.value)}
              className="bg-slate-950 border border-slate-800/80 rounded-xl px-3 py-2 text-slate-300 text-xs font-medium focus:outline-none focus:border-indigo-500 cursor-pointer"
            >
              <option value="All">All Tones</option>
              <option value="Professional">Professional</option>
              <option value="Friendly">Friendly</option>
              <option value="Casual">Casual</option>
            </select>
          </div>

          <div className="flex items-center space-x-2">
            <span className="text-xs text-slate-500 font-semibold uppercase tracking-wider">Length:</span>
            <select
              value={lengthFilter}
              onChange={(e) => setLengthFilter(e.target.value)}
              className="bg-slate-950 border border-slate-800/80 rounded-xl px-3 py-2 text-slate-300 text-xs font-medium focus:outline-none focus:border-indigo-500 cursor-pointer"
            >
              <option value="All">All Lengths</option>
              <option value="Short">Short</option>
              <option value="Medium">Medium</option>
              <option value="Long">Long</option>
            </select>
          </div>
        </div>
      </div>

      {/* Database Results */}
      {filteredItems.length === 0 ? (
        <div className="glass-panel p-12 rounded-2xl border border-slate-900 text-center">
          <p className="text-slate-400 font-medium">No campaign history matches your filters.</p>
        </div>
      ) : (
        <div className="overflow-x-auto rounded-xl border border-slate-900 shadow-xl bg-slate-950/20">
          <table className="w-full border-collapse text-left text-sm text-slate-300">
            <thead>
              <tr className="border-b border-slate-900 bg-slate-950/80 font-semibold text-slate-400">
                <th className="px-6 py-4">Customer & Company</th>
                <th className="px-6 py-4">Product Name</th>
                <th className="px-6 py-4">Tone & Length</th>
                <th className="px-6 py-4">Created Date</th>
                <th className="px-6 py-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-900/60">
              {filteredItems.map((item) => (
                <tr key={item.id} className="hover:bg-slate-900/30 transition-colors group">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex flex-col">
                      <span className="font-bold text-slate-200">{item.customer_name}</span>
                      <span className="text-xs text-slate-500">{item.company_name}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-slate-300">
                    {item.product_name}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center space-x-1.5">
                      <span className="px-2 py-0.5 rounded bg-indigo-500/10 text-indigo-400 border border-indigo-500/20 text-[10px] font-bold">
                        {item.tone}
                      </span>
                      <span className="px-2 py-0.5 rounded bg-slate-800 text-slate-400 border border-slate-700/50 text-[10px] font-bold">
                        {item.email_length}
                      </span>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-slate-500 font-mono text-xs">
                    {new Date(item.created_at).toLocaleDateString(undefined, {
                      year: 'numeric',
                      month: 'short',
                      day: 'numeric',
                      hour: '2-digit',
                      minute: '2-digit'
                    })}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-right text-sm">
                    <div className="flex justify-end items-center space-x-2">
                      <button
                        type="button"
                        onClick={() => onPreview(item)}
                        className="p-2 hover:bg-slate-900 rounded-lg text-slate-400 hover:text-white transition-all hover:scale-105 active:scale-95"
                        title="View Email Sandbox"
                      >
                        <Eye className="h-4 w-4" />
                      </button>
                      <button
                        type="button"
                        onClick={() => onDelete(item.id)}
                        className="p-2 hover:bg-rose-500/10 rounded-lg text-slate-500 hover:text-rose-400 transition-all hover:scale-105 active:scale-95"
                        title="Delete Entry"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
