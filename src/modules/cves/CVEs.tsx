import { useState } from 'react';
import { Search, AlertTriangle, CheckCircle, XCircle, ExternalLink, Flame } from 'lucide-react';
import Topbar from '../../layouts/Topbar';
import SeverityBadge from '../../components/SeverityBadge';
import cveData from '../../data/cves.json';

export default function CVEs() {
  const [search, setSearch] = useState('');
  const [filterSeverity, setFilterSeverity] = useState('All');

  const filtered = cveData.filter((cve) => {
    const matchSearch =
      cve.id.toLowerCase().includes(search.toLowerCase()) ||
      cve.title.toLowerCase().includes(search.toLowerCase()) ||
      cve.description.toLowerCase().includes(search.toLowerCase()) ||
      cve.affectedProducts.some((p) => p.toLowerCase().includes(search.toLowerCase()));
    const matchSeverity = filterSeverity === 'All' || cve.severity === filterSeverity;
    return matchSearch && matchSeverity;
  });

  const counts = {
    Critical: cveData.filter((c) => c.severity === 'Critical').length,
    High: cveData.filter((c) => c.severity === 'High').length,
    Medium: cveData.filter((c) => c.severity === 'Medium').length,
  };

  return (
    <div className="flex flex-col min-h-screen">
      <Topbar title="CVE Database" subtitle={`${cveData.length} vulnerabilities tracked · ${cveData.filter((c) => c.exploitedInWild).length} actively exploited in wild`} />

      <div className="flex-1 p-6">
        {/* Summary Cards */}
        <div className="grid grid-cols-3 gap-4 mb-6">
          {[
            { label: 'Critical CVEs', count: counts.Critical, color: 'text-red-400', bg: 'bg-red-500/10 border-red-500/20' },
            { label: 'High Severity', count: counts.High, color: 'text-orange-400', bg: 'bg-orange-500/10 border-orange-500/20' },
            { label: 'Medium Severity', count: counts.Medium, color: 'text-yellow-400', bg: 'bg-yellow-500/10 border-yellow-500/20' },
          ].map((s) => (
            <div key={s.label} className={`card border ${s.bg} text-center`}>
              <p className={`text-3xl font-bold ${s.color}`}>{s.count}</p>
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
              placeholder="Search CVE ID, title, product..."
              className="input-dark pl-9 w-full"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
          <div className="flex gap-2">
            {['All', 'Critical', 'High', 'Medium', 'Low'].map((s) => (
              <button
                key={s}
                onClick={() => setFilterSeverity(s)}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
                  filterSeverity === s ? 'bg-cyan-500 text-white' : 'bg-[#1e2a40] text-slate-400 hover:text-white'
                }`}
              >
                {s}
              </button>
            ))}
          </div>
        </div>

        {/* CVE Cards */}
        <div className="space-y-3">
          {filtered.map((cve) => (
            <div key={cve.id} className="card hover:border-slate-600 transition-colors">
              <div className="flex flex-col md:flex-row md:items-start gap-4">
                {/* Left: CVSS Score */}
                <div className="flex-shrink-0 flex flex-col items-center justify-center w-20 h-20 rounded-xl border-2 bg-[#111827]"
                  style={{
                    borderColor: cve.cvss >= 9 ? '#ef4444' : cve.cvss >= 7 ? '#f97316' : cve.cvss >= 4 ? '#f59e0b' : '#22c55e',
                  }}
                >
                  <p className="text-2xl font-bold text-white">{cve.cvss}</p>
                  <p className="text-[10px] text-slate-500">CVSS</p>
                </div>

                {/* Middle: Content */}
                <div className="flex-1">
                  <div className="flex items-start gap-3 mb-2 flex-wrap">
                    <span className="font-mono text-cyan-400 font-bold text-sm">{cve.id}</span>
                    <SeverityBadge level={cve.severity} />
                    {cve.exploitedInWild && (
                      <span className="flex items-center gap-1 badge-critical">
                        <Flame className="w-3 h-3" /> Exploited in Wild
                      </span>
                    )}
                    {cve.exploitAvailable && !cve.exploitedInWild && (
                      <span className="badge-high">Exploit Available</span>
                    )}
                  </div>
                  <h3 className="text-white font-semibold text-sm mb-1">{cve.title}</h3>
                  <p className="text-slate-400 text-xs leading-relaxed line-clamp-2">{cve.description}</p>

                  {/* Affected Products */}
                  <div className="flex flex-wrap gap-1 mt-2">
                    {cve.affectedProducts.map((p) => (
                      <span key={p} className="text-[10px] px-1.5 py-0.5 rounded bg-[#1e2a40] text-slate-400 border border-[#2a3a55]">{p}</span>
                    ))}
                  </div>
                </div>

                {/* Right: Meta */}
                <div className="flex-shrink-0 space-y-2 text-xs min-w-[160px]">
                  <div className="flex items-center gap-2">
                    {cve.patchStatus === 'Patched' ? (
                      <CheckCircle className="w-3.5 h-3.5 text-green-400" />
                    ) : cve.patchStatus === 'No Patch' ? (
                      <XCircle className="w-3.5 h-3.5 text-red-400" />
                    ) : (
                      <AlertTriangle className="w-3.5 h-3.5 text-yellow-400" />
                    )}
                    <span className={cve.patchStatus === 'Patched' ? 'text-green-400' : cve.patchStatus === 'No Patch' ? 'text-red-400' : 'text-yellow-400'}>
                      {cve.patchStatus}
                    </span>
                  </div>
                  <div className="text-slate-500">Published: <span className="text-slate-400">{cve.publishedDate}</span></div>
                  {cve.patchDate && <div className="text-slate-500">Patched: <span className="text-slate-400">{cve.patchDate}</span></div>}
                  <div className="text-slate-500">CWE: <span className="text-cyan-400 font-mono">{cve.cwe}</span></div>
                  {cve.threatActors.length > 0 && (
                    <div>
                      <span className="text-slate-500">Used by: </span>
                      <span className="text-orange-400">{cve.threatActors.join(', ')}</span>
                    </div>
                  )}
                  <a
                    href={cve.references[0]}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-1 text-cyan-400 hover:text-cyan-300"
                  >
                    <ExternalLink className="w-3 h-3" /> Advisory
                  </a>
                </div>
              </div>
            </div>
          ))}
          {filtered.length === 0 && (
            <div className="text-center py-16 text-slate-500">No CVEs found matching your criteria.</div>
          )}
        </div>
      </div>
    </div>
  );
}
