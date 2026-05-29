import { useState } from 'react';
import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer, BarChart, Bar, Legend,
} from 'recharts';
import { TrendingUp, AlertTriangle, Building2, Target, Zap, ChevronDown, ChevronUp } from 'lucide-react';
import Topbar from '../../layouts/Topbar';
import SeverityBadge from '../../components/SeverityBadge';
import forecastData from '../../data/forecasts.json';

function ProbabilityBar({ value, riskLevel }: { value: number; riskLevel: string }) {
  const color =
    riskLevel === 'Critical' ? 'bg-red-500' :
    riskLevel === 'High' ? 'bg-orange-500' : 'bg-yellow-500';
  return (
    <div className="flex items-center gap-2">
      <div className="flex-1 h-2 bg-[#1e2a40] rounded-full overflow-hidden">
        <div className={`h-full rounded-full ${color} transition-all`} style={{ width: `${value}%` }} />
      </div>
      <span className={`text-xs font-bold font-mono w-10 text-right ${riskLevel === 'Critical' ? 'text-red-400' : riskLevel === 'High' ? 'text-orange-400' : 'text-yellow-400'}`}>
        {value}%
      </span>
    </div>
  );
}

export default function ThreatForecasting() {
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const [filterRisk, setFilterRisk] = useState('All');

  const filtered = forecastData.taOrgForecasts.filter(
    (f) => filterRisk === 'All' || f.riskLevel === filterRisk
  );

  return (
    <div className="flex flex-col min-h-screen">
      <Topbar title="Threat Forecasting" subtitle="AI-powered attack predictions: Threat Actors vs Organizations" />

      <div className="flex-1 p-6 space-y-6">
        {/* Trend Charts Row */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          {/* Trend Chart */}
          <div className="card">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h3 className="text-white font-semibold text-sm">Attack Trend Forecast</h3>
                <p className="text-slate-500 text-xs mt-0.5">Dec 2025 – May 2026 (Projected)</p>
              </div>
              <TrendingUp className="w-4 h-4 text-cyan-400" />
            </div>
            <ResponsiveContainer width="100%" height={200}>
              <AreaChart data={forecastData.trendData}>
                <defs>
                  <linearGradient id="r" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#ef4444" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="#ef4444" stopOpacity={0} />
                  </linearGradient>
                  <linearGradient id="e" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#06b6d4" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="#06b6d4" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#1e2a40" />
                <XAxis dataKey="month" tick={{ fill: '#64748b', fontSize: 10 }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fill: '#64748b', fontSize: 10 }} axisLine={false} tickLine={false} />
                <Tooltip contentStyle={{ background: '#0d1426', border: '1px solid #1e2a40', borderRadius: '8px', color: '#e2e8f0', fontSize: 11 }} />
                <Legend wrapperStyle={{ fontSize: 11, color: '#94a3b8' }} />
                <Area type="monotone" dataKey="ransomware" name="Ransomware" stroke="#ef4444" fill="url(#r)" strokeWidth={2} />
                <Area type="monotone" dataKey="espionage" name="Espionage" stroke="#06b6d4" fill="url(#e)" strokeWidth={2} />
                <Area type="monotone" dataKey="financial" name="Financial" stroke="#f59e0b" fill="none" strokeWidth={2} strokeDasharray="4 2" />
              </AreaChart>
            </ResponsiveContainer>
          </div>

          {/* Sector Risk Bar */}
          <div className="card">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h3 className="text-white font-semibold text-sm">Sector Risk Assessment</h3>
                <p className="text-slate-500 text-xs mt-0.5">Current threat exposure by industry</p>
              </div>
              <AlertTriangle className="w-4 h-4 text-orange-400" />
            </div>
            <ResponsiveContainer width="100%" height={200}>
              <BarChart data={forecastData.sectorRisk} layout="vertical">
                <CartesianGrid strokeDasharray="3 3" stroke="#1e2a40" horizontal={false} />
                <XAxis type="number" domain={[0, 100]} tick={{ fill: '#64748b', fontSize: 10 }} axisLine={false} tickLine={false} />
                <YAxis type="category" dataKey="sector" tick={{ fill: '#94a3b8', fontSize: 10 }} axisLine={false} tickLine={false} width={75} />
                <Tooltip contentStyle={{ background: '#0d1426', border: '1px solid #1e2a40', borderRadius: '8px', color: '#e2e8f0', fontSize: 11 }} />
                <Bar dataKey="risk" name="Risk %" radius={[0, 4, 4, 0]}
                  fill="#ef4444"
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* TA vs Org Matrix */}
        <div>
          <div className="flex items-center justify-between mb-4">
            <div>
              <h2 className="text-white font-bold text-base">Threat Actor → Organization Attack Matrix</h2>
              <p className="text-slate-500 text-sm mt-0.5">Predicted attack campaigns with probability scores</p>
            </div>
            <div className="flex gap-2">
              {['All', 'Critical', 'High'].map((r) => (
                <button
                  key={r}
                  onClick={() => setFilterRisk(r)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
                    filterRisk === r ? 'bg-cyan-500 text-white' : 'bg-[#1e2a40] text-slate-400 hover:text-white'
                  }`}
                >
                  {r}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-2">
            {filtered.map((forecast) => (
              <div key={forecast.id} className="card hover:border-slate-600 transition-colors">
                {/* Main Row */}
                <div
                  className="flex items-center gap-4 cursor-pointer"
                  onClick={() => setExpandedId(expandedId === forecast.id ? null : forecast.id)}
                >
                  {/* Threat Actor */}
                  <div className="flex items-center gap-2 w-48 shrink-0">
                    <span className="text-xl">{forecast.actorFlag}</span>
                    <div>
                      <p className="text-white text-sm font-semibold leading-none">{forecast.threatActor}</p>
                      <p className="text-slate-500 text-xs mt-0.5">{forecast.actorOrigin}</p>
                    </div>
                  </div>

                  {/* Arrow */}
                  <div className="flex items-center gap-2 text-slate-600 shrink-0">
                    <div className="w-8 h-px bg-red-500/50" />
                    <Target className="w-4 h-4 text-red-500" />
                    <div className="w-2 h-px bg-red-500/50" />
                  </div>

                  {/* Target Org */}
                  <div className="flex items-center gap-2 w-48 shrink-0">
                    <div className="w-7 h-7 rounded-lg bg-[#1e2a40] border border-[#2a3a55] flex items-center justify-center">
                      <Building2 className="w-3.5 h-3.5 text-slate-400" />
                    </div>
                    <div>
                      <p className="text-white text-sm font-semibold leading-none">{forecast.targetOrg}</p>
                      <p className="text-slate-500 text-xs mt-0.5">{forecast.sector}</p>
                    </div>
                  </div>

                  {/* Probability */}
                  <div className="flex-1 max-w-xs">
                    <ProbabilityBar value={forecast.probability} riskLevel={forecast.riskLevel} />
                  </div>

                  {/* Badges */}
                  <div className="flex items-center gap-2 shrink-0 ml-auto">
                    <SeverityBadge level={forecast.riskLevel} size="sm" />
                    <span className="text-[10px] px-2 py-0.5 rounded bg-[#1e2a40] text-slate-400 border border-[#2a3a55]">{forecast.predictedWindow}</span>
                    {expandedId === forecast.id
                      ? <ChevronUp className="w-4 h-4 text-slate-500" />
                      : <ChevronDown className="w-4 h-4 text-slate-500" />}
                  </div>
                </div>

                {/* Expanded Detail */}
                {expandedId === forecast.id && (
                  <div className="mt-4 pt-4 border-t border-[#1e2a40] grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div>
                      <p className="text-slate-500 text-xs font-semibold uppercase tracking-wider mb-2">Analysis</p>
                      <p className="text-slate-300 text-xs leading-relaxed">{forecast.notes}</p>
                      <div className="mt-2 flex items-center gap-1.5">
                        <span className="text-xs text-slate-500">Confidence:</span>
                        <span className="text-xs text-cyan-400 font-semibold">{forecast.confidence}</span>
                      </div>
                    </div>

                    <div>
                      <p className="text-slate-500 text-xs font-semibold uppercase tracking-wider mb-2">Attack Vectors</p>
                      <div className="space-y-1">
                        {forecast.attackVectors.map((v) => (
                          <div key={v} className="flex items-center gap-2">
                            <Zap className="w-3 h-3 text-orange-400 shrink-0" />
                            <span className="text-slate-300 text-xs">{v}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div>
                      <p className="text-slate-500 text-xs font-semibold uppercase tracking-wider mb-2">Associated TTPs</p>
                      <div className="flex flex-wrap gap-1">
                        {forecast.ttpsUsed.map((t) => (
                          <span key={t} className="text-[10px] px-1.5 py-0.5 rounded bg-cyan-500/10 text-cyan-400 border border-cyan-500/20 font-mono">{t}</span>
                        ))}
                      </div>
                      <p className="text-slate-500 text-xs mt-2">Last Activity: <span className="text-slate-400">{forecast.lastActivity}</span></p>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
