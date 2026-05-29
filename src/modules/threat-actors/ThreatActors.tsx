import { useState } from 'react';
import { Search, ChevronRight, Globe, Target, Calendar, Zap } from 'lucide-react';
import Topbar from '../../layouts/Topbar';
import SeverityBadge from '../../components/SeverityBadge';
import ThreatActorDetail from './ThreatActorDetail';
import threatActors from '../../data/threatActors.json';

export default function ThreatActors() {
  const [search, setSearch] = useState('');
  const [selected, setSelected] = useState<typeof threatActors[0] | null>(null);

  const filtered = threatActors.filter((ta) =>
    ta.name.toLowerCase().includes(search.toLowerCase()) ||
    ta.aliases.some((a) => a.toLowerCase().includes(search.toLowerCase())) ||
    ta.origin.toLowerCase().includes(search.toLowerCase())
  );

  if (selected) {
    return <ThreatActorDetail actor={selected} onBack={() => setSelected(null)} />;
  }

  return (
    <div className="flex flex-col min-h-screen">
      <Topbar title="Threat Actors" subtitle={`${threatActors.length} tracked APT groups & nation-state actors`} />

      <div className="flex-1 p-6">
        {/* Search & Filters */}
        <div className="flex items-center gap-3 mb-6">
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
            <input
              type="text"
              placeholder="Search actors, aliases, origin..."
              className="input-dark pl-9 w-full"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
          <div className="text-slate-500 text-sm">{filtered.length} results</div>
        </div>

        {/* Actor Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-4">
          {filtered.map((actor) => (
            <div
              key={actor.id}
              className="card hover:border-cyan-500/30 cursor-pointer transition-all group"
              onClick={() => setSelected(actor)}
            >
              {/* Header */}
              <div className="flex items-start justify-between mb-3">
                <div className="flex items-center gap-2">
                  <span className="text-2xl">{actor.flag}</span>
                  <div>
                    <h3 className="text-white font-bold text-base group-hover:text-cyan-400 transition-colors">{actor.name}</h3>
                    <p className="text-slate-500 text-xs">{actor.aliases[0]}</p>
                  </div>
                </div>
                <SeverityBadge level={actor.riskLevel} />
              </div>

              {/* Meta */}
              <div className="grid grid-cols-2 gap-2 mb-3 text-xs">
                <div className="flex items-center gap-1.5 text-slate-400">
                  <Globe className="w-3.5 h-3.5 text-slate-500" />
                  {actor.origin}
                </div>
                <div className="flex items-center gap-1.5 text-slate-400">
                  <Target className="w-3.5 h-3.5 text-slate-500" />
                  {actor.motivation}
                </div>
                <div className="flex items-center gap-1.5 text-slate-400">
                  <Calendar className="w-3.5 h-3.5 text-slate-500" />
                  {actor.active}
                </div>
                <div className="flex items-center gap-1.5 text-slate-400">
                  <Zap className="w-3.5 h-3.5 text-slate-500" />
                  {actor.ttps.length} TTPs
                </div>
              </div>

              {/* Targets */}
              <div className="flex flex-wrap gap-1 mb-3">
                {actor.targets.slice(0, 4).map((t) => (
                  <span key={t} className="text-[10px] px-1.5 py-0.5 rounded bg-[#1e2a40] text-slate-400 border border-[#2a3a55]">{t}</span>
                ))}
                {actor.targets.length > 4 && (
                  <span className="text-[10px] px-1.5 py-0.5 rounded bg-[#1e2a40] text-slate-500">+{actor.targets.length - 4}</span>
                )}
              </div>

              {/* Footer */}
              <div className="flex items-center justify-between pt-3 border-t border-[#1e2a40]">
                <span className="text-xs text-slate-500">
                  Last seen: <span className="text-slate-400">{actor.recentActivity}</span>
                </span>
                <ChevronRight className="w-4 h-4 text-slate-500 group-hover:text-cyan-400 transition-colors" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
