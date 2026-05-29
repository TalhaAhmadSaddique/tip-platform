import { useState } from 'react';
import { Search, Globe, Link, Hash, ExternalLink } from 'lucide-react';
import Topbar from '../../layouts/Topbar';
import SeverityBadge from '../../components/SeverityBadge';
import iocData from '../../data/iocs.json';

type Tab = 'ips' | 'domains' | 'hashes' | 'urls';

const TABS: { key: Tab; label: string; icon: typeof Globe; count: number }[] = [
  { key: 'ips', label: 'IP Addresses', icon: Globe, count: iocData.ips.length },
  { key: 'domains', label: 'Domains', icon: Link, count: iocData.domains.length },
  { key: 'hashes', label: 'File Hashes', icon: Hash, count: iocData.hashes.length },
  { key: 'urls', label: 'URLs', icon: ExternalLink, count: iocData.urls.length },
];

export default function IOCs() {
  const [activeTab, setActiveTab] = useState<Tab>('ips');
  const [search, setSearch] = useState('');

  const items = iocData[activeTab] as {
    id: string; value: string; type: string; category: string;
    confidence: number; severity: string; firstSeen: string; lastSeen: string;
    tags: string[]; source: string; reports: number;
    country?: string; asn?: string; registrar?: string; fileName?: string; fileSize?: string;
  }[];

  const filtered = items.filter((i) =>
    i.value.toLowerCase().includes(search.toLowerCase()) ||
    i.category.toLowerCase().includes(search.toLowerCase()) ||
    i.tags.some((t) => t.toLowerCase().includes(search.toLowerCase()))
  );

  const total = iocData.ips.length + iocData.domains.length + iocData.hashes.length + iocData.urls.length;

  return (
    <div className="flex flex-col min-h-screen">
      <Topbar title="IOC Database" subtitle={`${total} total indicators of compromise across all categories`} />

      <div className="flex-1 p-6">
        {/* Tab Bar */}
        <div className="flex gap-2 mb-6 flex-wrap">
          {TABS.map(({ key, label, icon: Icon, count }) => (
            <button
              key={key}
              onClick={() => { setActiveTab(key); setSearch(''); }}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all border ${
                activeTab === key
                  ? 'bg-cyan-500/10 text-cyan-400 border-cyan-500/30'
                  : 'text-slate-400 border-[#1e2a40] hover:text-white hover:border-slate-600'
              }`}
            >
              <Icon className="w-4 h-4" />
              {label}
              <span className={`px-1.5 py-0.5 rounded text-xs ${activeTab === key ? 'bg-cyan-500/20 text-cyan-400' : 'bg-[#1e2a40] text-slate-500'}`}>
                {count}
              </span>
            </button>
          ))}
        </div>

        {/* Search */}
        <div className="relative mb-4 max-w-md">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
          <input
            type="text"
            placeholder={`Search ${activeTab}...`}
            className="input-dark pl-9 w-full"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        {/* Table */}
        <div className="card overflow-hidden p-0">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-[#1e2a40] bg-[#111827]">
                  <th className="text-left text-slate-400 font-semibold px-4 py-3 text-xs uppercase tracking-wider">Value</th>
                  <th className="text-left text-slate-400 font-semibold px-4 py-3 text-xs uppercase tracking-wider">Category</th>
                  <th className="text-left text-slate-400 font-semibold px-4 py-3 text-xs uppercase tracking-wider">Severity</th>
                  <th className="text-left text-slate-400 font-semibold px-4 py-3 text-xs uppercase tracking-wider">Confidence</th>
                  <th className="text-left text-slate-400 font-semibold px-4 py-3 text-xs uppercase tracking-wider">Source</th>
                  <th className="text-left text-slate-400 font-semibold px-4 py-3 text-xs uppercase tracking-wider">First Seen</th>
                  <th className="text-left text-slate-400 font-semibold px-4 py-3 text-xs uppercase tracking-wider">Tags</th>
                  <th className="text-left text-slate-400 font-semibold px-4 py-3 text-xs uppercase tracking-wider">Reports</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((item, i) => (
                  <tr
                    key={item.id}
                    className={`border-b border-[#1e2a40] hover:bg-[#111827] transition-colors ${i % 2 === 0 ? '' : 'bg-[#0a0f1c]'}`}
                  >
                    <td className="px-4 py-3">
                      <div>
                        <code className="text-cyan-400 text-xs font-mono break-all">{item.value}</code>
                        {'fileName' in item && item.fileName && (
                          <p className="text-slate-500 text-[10px] mt-0.5">{item.fileName} · {item.fileSize}</p>
                        )}
                        {'country' in item && item.country && (
                          <p className="text-slate-500 text-[10px] mt-0.5">{item.country} · {item.asn}</p>
                        )}
                      </div>
                    </td>
                    <td className="px-4 py-3 text-slate-300 text-xs whitespace-nowrap">{item.category}</td>
                    <td className="px-4 py-3"><SeverityBadge level={item.severity} size="sm" /></td>
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-2">
                        <div className="w-16 h-1.5 bg-[#1e2a40] rounded-full overflow-hidden">
                          <div
                            className={`h-full rounded-full ${item.confidence >= 90 ? 'bg-red-500' : item.confidence >= 75 ? 'bg-orange-500' : 'bg-yellow-500'}`}
                            style={{ width: `${item.confidence}%` }}
                          />
                        </div>
                        <span className="text-xs text-slate-400 font-mono">{item.confidence}%</span>
                      </div>
                    </td>
                    <td className="px-4 py-3 text-xs text-slate-400 whitespace-nowrap">{item.source}</td>
                    <td className="px-4 py-3 text-xs text-slate-400 font-mono whitespace-nowrap">{item.firstSeen}</td>
                    <td className="px-4 py-3">
                      <div className="flex flex-wrap gap-1">
                        {item.tags.slice(0, 3).map((tag) => (
                          <span key={tag} className="text-[10px] px-1.5 py-0.5 rounded bg-[#1e2a40] text-slate-400">{tag}</span>
                        ))}
                      </div>
                    </td>
                    <td className="px-4 py-3 text-xs text-slate-400 text-center font-mono font-bold">{item.reports}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            {filtered.length === 0 && (
              <div className="text-center py-12 text-slate-500">No IOCs found matching your search.</div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
