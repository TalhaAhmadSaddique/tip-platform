import { useState } from 'react';
import { Search, Eye, ShoppingBag, Database, Key, Zap, AlertOctagon, MessageSquare } from 'lucide-react';
import Topbar from '../../layouts/Topbar';
import SeverityBadge from '../../components/SeverityBadge';
import darkwebData from '../../data/darkweb.json';

const typeIcons: Record<string, typeof Eye> = {
  'Data Leak': Database,
  'Malware Sale': ShoppingBag,
  'Credential Dump': Key,
  'Ransomware Blog': AlertOctagon,
  'Zero-Day Sale': Zap,
  'Hacker Forum Post': MessageSquare,
  'DDoS Service': Eye,
};

const typeColors: Record<string, string> = {
  'Data Leak': 'text-red-400 bg-red-500/10 border-red-500/20',
  'Malware Sale': 'text-orange-400 bg-orange-500/10 border-orange-500/20',
  'Credential Dump': 'text-yellow-400 bg-yellow-500/10 border-yellow-500/20',
  'Ransomware Blog': 'text-red-400 bg-red-500/10 border-red-500/20',
  'Zero-Day Sale': 'text-purple-400 bg-purple-500/10 border-purple-500/20',
  'Hacker Forum Post': 'text-cyan-400 bg-cyan-500/10 border-cyan-500/20',
  'DDoS Service': 'text-blue-400 bg-blue-500/10 border-blue-500/20',
};

export default function DarkWeb() {
  const [search, setSearch] = useState('');
  const [filterType, setFilterType] = useState('All');

  const types = ['All', ...Array.from(new Set(darkwebData.map((d) => d.type)))];

  const filtered = darkwebData.filter((item) => {
    const matchSearch =
      item.title.toLowerCase().includes(search.toLowerCase()) ||
      item.summary.toLowerCase().includes(search.toLowerCase()) ||
      item.tags.some((t) => t.toLowerCase().includes(search.toLowerCase()));
    const matchType = filterType === 'All' || item.type === filterType;
    return matchSearch && matchType;
  });

  return (
    <div className="flex flex-col min-h-screen">
      <Topbar title="Dark Web Monitor" subtitle="Live feed from dark web sources, forums, and ransomware blogs" />

      <div className="flex-1 p-6">
        {/* Alert Banner */}
        <div className="mb-6 p-4 rounded-xl bg-red-500/10 border border-red-500/20 flex items-center gap-3">
          <AlertOctagon className="w-5 h-5 text-red-400 shrink-0" />
          <div>
            <p className="text-red-400 font-semibold text-sm">2 Critical Alerts Today</p>
            <p className="text-slate-400 text-xs mt-0.5">Pakistani Government database leak and banking sector IAB listing detected. Immediate review recommended.</p>
          </div>
        </div>

        {/* Summary Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-6">
          {[
            { label: 'Data Leaks', count: darkwebData.filter((d) => d.type === 'Data Leak').length, color: 'text-red-400' },
            { label: 'Malware Sales', count: darkwebData.filter((d) => d.type === 'Malware Sale').length, color: 'text-orange-400' },
            { label: 'Ransomware Posts', count: darkwebData.filter((d) => d.type === 'Ransomware Blog').length, color: 'text-purple-400' },
            { label: 'Total Alerts', count: darkwebData.length, color: 'text-cyan-400' },
          ].map((s) => (
            <div key={s.label} className="card text-center">
              <p className={`text-2xl font-bold ${s.color}`}>{s.count}</p>
              <p className="text-slate-400 text-xs mt-1">{s.label}</p>
            </div>
          ))}
        </div>

        {/* Filters */}
        <div className="flex items-center gap-3 mb-4 flex-wrap">
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
            <input
              type="text"
              placeholder="Search dark web feed..."
              className="input-dark pl-9 w-full"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
          <div className="flex gap-2 flex-wrap">
            {types.map((t) => (
              <button
                key={t}
                onClick={() => setFilterType(t)}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
                  filterType === t ? 'bg-cyan-500 text-white' : 'bg-[#1e2a40] text-slate-400 hover:text-white'
                }`}
              >
                {t}
              </button>
            ))}
          </div>
        </div>

        {/* Feed */}
        <div className="space-y-3">
          {filtered.map((item) => {
            const Icon = typeIcons[item.type] ?? Eye;
            const colorClass = typeColors[item.type] ?? 'text-slate-400 bg-slate-500/10 border-slate-500/20';

            return (
              <div key={item.id} className="card hover:border-slate-600 transition-colors">
                <div className="flex items-start gap-4">
                  {/* Icon */}
                  <div className={`p-2.5 rounded-lg border shrink-0 ${colorClass}`}>
                    <Icon className={`w-4 h-4 ${colorClass.split(' ')[0]}`} />
                  </div>

                  {/* Content */}
                  <div className="flex-1">
                    <div className="flex items-start justify-between gap-3 flex-wrap">
                      <div className="flex items-center gap-2 flex-wrap">
                        <span className={`text-xs font-semibold px-2 py-0.5 rounded border ${colorClass}`}>{item.type}</span>
                        <SeverityBadge level={item.riskLevel} size="sm" />
                        {item.verified && (
                          <span className="text-[10px] px-1.5 py-0.5 rounded bg-green-500/20 text-green-400 border border-green-500/30 font-semibold">✓ Verified</span>
                        )}
                      </div>
                      <span className="text-slate-500 text-xs font-mono">{item.date}</span>
                    </div>

                    <h3 className="text-white font-semibold text-sm mt-2 mb-1">{item.title}</h3>
                    <p className="text-slate-400 text-xs leading-relaxed">{item.summary}</p>

                    {/* Meta Row */}
                    <div className="flex flex-wrap items-center gap-4 mt-3 pt-3 border-t border-[#1e2a40] text-xs">
                      <div className="text-slate-500">Source: <span className="text-slate-300">{item.source}</span></div>
                      <div className="text-slate-500">Actor: <span className="text-orange-400">{item.actor}</span></div>
                      {item.recordCount && <div className="text-slate-500">Records: <span className="text-slate-300">{item.recordCount}</span></div>}
                      <div className="text-slate-500">Price: <span className={item.price === 'Free' || item.price === 'Free (Published)' ? 'text-red-400' : 'text-yellow-400'}>{item.price}</span></div>
                    </div>

                    {/* Tags */}
                    <div className="flex flex-wrap gap-1 mt-2">
                      {item.tags.map((tag) => (
                        <span key={tag} className="text-[10px] px-1.5 py-0.5 rounded bg-[#1e2a40] text-slate-500">{tag}</span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
