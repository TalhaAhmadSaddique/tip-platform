import { useState } from 'react';
import { ArrowLeft, Globe, Target, Shield, Wrench, Flag, ExternalLink } from 'lucide-react';
import Topbar from '../../layouts/Topbar';
import SeverityBadge from '../../components/SeverityBadge';
import MitreHeatmap from './MitreHeatmap';

interface Actor {
  id: string;
  name: string;
  aliases: string[];
  origin: string;
  flag: string;
  motivation: string;
  type: string;
  active: string;
  riskLevel: string;
  targets: string[];
  description: string;
  recentActivity: string;
  campaigns: string[];
  tools: string[];
  ttps: { techniqueId: string; name: string; tactic: string; score: number }[];
}

interface Props {
  actor: Actor;
  onBack: () => void;
}

const TABS = ['Overview', 'MITRE ATT&CK', 'Campaigns', 'Tools & Malware'];

export default function ThreatActorDetail({ actor, onBack }: Props) {
  const [tab, setTab] = useState('Overview');

  return (
    <div className="flex flex-col min-h-screen">
      <Topbar title={actor.name} subtitle={`${actor.flag} ${actor.origin} · ${actor.type}`} />

      <div className="flex-1 p-6">
        {/* Back Button */}
        <button onClick={onBack} className="flex items-center gap-2 text-slate-400 hover:text-white text-sm mb-6 transition-colors group">
          <ArrowLeft className="w-4 h-4 group-hover:-translate-x-0.5 transition-transform" />
          Back to Threat Actors
        </button>

        {/* Hero Card */}
        <div className="card mb-6">
          <div className="flex flex-col md:flex-row md:items-center gap-6">
            <div className="flex items-center gap-4">
              <div className="text-5xl">{actor.flag}</div>
              <div>
                <div className="flex items-center gap-3 mb-1">
                  <h2 className="text-white text-2xl font-bold">{actor.name}</h2>
                  <SeverityBadge level={actor.riskLevel} />
                </div>
                <p className="text-slate-400 text-sm">Also known as: {actor.aliases.join(', ')}</p>
              </div>
            </div>
            <div className="md:ml-auto grid grid-cols-2 gap-x-8 gap-y-2 text-sm">
              <div className="flex items-center gap-2 text-slate-400"><Globe className="w-4 h-4 text-cyan-400" /><span>Origin:</span><span className="text-white">{actor.origin}</span></div>
              <div className="flex items-center gap-2 text-slate-400"><Target className="w-4 h-4 text-orange-400" /><span>Motivation:</span><span className="text-white">{actor.motivation}</span></div>
              <div className="flex items-center gap-2 text-slate-400"><Shield className="w-4 h-4 text-purple-400" /><span>Type:</span><span className="text-white">{actor.type}</span></div>
              <div className="flex items-center gap-2 text-slate-400"><Flag className="w-4 h-4 text-green-400" /><span>Active:</span><span className="text-white">{actor.active}</span></div>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="flex gap-1 mb-6 bg-[#0d1426] p-1 rounded-xl w-fit border border-[#1e2a40]">
          {TABS.map((t) => (
            <button
              key={t}
              onClick={() => setTab(t)}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                tab === t
                  ? 'bg-cyan-500 text-white shadow-lg shadow-cyan-500/20'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              {t}
            </button>
          ))}
        </div>

        {/* Tab Content */}
        {tab === 'Overview' && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
            <div className="card lg:col-span-2">
              <h3 className="text-white font-semibold mb-3">Description</h3>
              <p className="text-slate-400 text-sm leading-relaxed">{actor.description}</p>

              <h3 className="text-white font-semibold mt-5 mb-3">Target Sectors</h3>
              <div className="flex flex-wrap gap-2">
                {actor.targets.map((t) => (
                  <span key={t} className="px-3 py-1 rounded-full text-xs bg-[#1e2a40] text-slate-300 border border-[#2a3a55]">{t}</span>
                ))}
              </div>
            </div>

            <div className="space-y-4">
              <div className="card">
                <h3 className="text-white font-semibold text-sm mb-3">Quick Stats</h3>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between"><span className="text-slate-500">TTPs</span><span className="text-white font-semibold">{actor.ttps.length}</span></div>
                  <div className="flex justify-between"><span className="text-slate-500">Campaigns</span><span className="text-white font-semibold">{actor.campaigns.length}</span></div>
                  <div className="flex justify-between"><span className="text-slate-500">Tools</span><span className="text-white font-semibold">{actor.tools.length}</span></div>
                  <div className="flex justify-between"><span className="text-slate-500">Last Activity</span><span className="text-cyan-400 text-xs">{actor.recentActivity}</span></div>
                </div>
              </div>

              <div className="card">
                <h3 className="text-white font-semibold text-sm mb-3">Top Techniques</h3>
                <div className="space-y-1.5">
                  {actor.ttps.sort((a, b) => b.score - a.score).slice(0, 4).map((ttp) => (
                    <div key={ttp.techniqueId} className="flex items-center justify-between">
                      <div>
                        <span className="text-cyan-400 text-xs font-mono">{ttp.techniqueId}</span>
                        <p className="text-slate-400 text-[11px]">{ttp.name}</p>
                      </div>
                      <span className={`text-xs font-bold ${ttp.score >= 90 ? 'text-red-400' : ttp.score >= 75 ? 'text-orange-400' : 'text-yellow-400'}`}>{ttp.score}%</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {tab === 'MITRE ATT&CK' && (
          <div className="card">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h3 className="text-white font-semibold">MITRE ATT&CK® Navigator</h3>
                <p className="text-slate-500 text-xs mt-0.5">Technique coverage heatmap for {actor.name}</p>
              </div>
              <a
                href={`https://mitre-attack.github.io/attack-navigator/`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1.5 btn-ghost text-xs"
              >
                <ExternalLink className="w-3.5 h-3.5" />
                Open Navigator
              </a>
            </div>
            <MitreHeatmap ttps={actor.ttps} />
          </div>
        )}

        {tab === 'Campaigns' && (
          <div className="card">
            <h3 className="text-white font-semibold mb-4">Known Campaigns</h3>
            <div className="space-y-3">
              {actor.campaigns.map((campaign, i) => (
                <div key={i} className="flex items-center gap-3 p-3 rounded-lg bg-[#111827] border border-[#1e2a40]">
                  <div className="w-8 h-8 rounded-lg bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center text-cyan-400 font-bold text-sm shrink-0">
                    {i + 1}
                  </div>
                  <div>
                    <p className="text-white text-sm font-medium">{campaign}</p>
                    <p className="text-slate-500 text-xs mt-0.5">Attributed to {actor.name} with high confidence</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {tab === 'Tools & Malware' && (
          <div className="card">
            <h3 className="text-white font-semibold mb-4">Known Tools & Malware</h3>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
              {actor.tools.map((tool) => (
                <div key={tool} className="p-3 rounded-lg bg-[#111827] border border-[#1e2a40] hover:border-orange-500/30 transition-colors">
                  <div className="flex items-center gap-2">
                    <Wrench className="w-4 h-4 text-orange-400 shrink-0" />
                    <span className="text-white text-sm font-medium">{tool}</span>
                  </div>
                  <p className="text-slate-500 text-xs mt-1">Custom malware / tool</p>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
