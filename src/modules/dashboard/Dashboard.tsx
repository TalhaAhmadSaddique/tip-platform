import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer, BarChart, Bar, Legend,
} from 'recharts';
import Topbar from '../../layouts/Topbar';
import {
  ShieldAlert, Bug, Globe, Users, TrendingUp,
  AlertTriangle, Activity, Eye,
} from 'lucide-react';
import forecasts from '../../data/forecasts.json';
import threatActors from '../../data/threatActors.json';
import iocs from '../../data/iocs.json';
import cves from '../../data/cves.json';
import darkweb from '../../data/darkweb.json';

const statCards = [
  { label: 'Active Threat Actors', value: threatActors.length, icon: Users, color: 'text-purple-400', bg: 'bg-purple-500/10 border-purple-500/20', delta: '+2 this week' },
  { label: 'Total IOCs', value: iocs.ips.length + iocs.domains.length + iocs.hashes.length + iocs.urls.length, icon: ShieldAlert, color: 'text-red-400', bg: 'bg-red-500/10 border-red-500/20', delta: '+14 today' },
  { label: 'CVEs Tracked', value: cves.length, icon: Bug, color: 'text-orange-400', bg: 'bg-orange-500/10 border-orange-500/20', delta: '3 critical active' },
  { label: 'Dark Web Alerts', value: darkweb.length, icon: Globe, color: 'text-cyan-400', bg: 'bg-cyan-500/10 border-cyan-500/20', delta: '2 new today' },
];

const recentActivity = [
  { time: '2 min ago', event: 'New IOC added: 185.220.101.45 (APT28 C2)', type: 'IOC', severity: 'Critical' },
  { time: '15 min ago', event: 'CVE-2026-5678 marked as exploited-in-wild', type: 'CVE', severity: 'Critical' },
  { time: '1 hr ago', event: 'Dark Web: Pakistani Gov DB leak detected', type: 'DarkWeb', severity: 'Critical' },
  { time: '3 hr ago', event: 'APT28 new campaign detected targeting NATO', type: 'ThreatActor', severity: 'High' },
  { time: '5 hr ago', event: 'Lazarus Group — crypto exchange recon activity', type: 'ThreatActor', severity: 'High' },
  { time: '8 hr ago', event: 'New domain IOC: secure-update-microsoft.com', type: 'IOC', severity: 'Critical' },
];

const typeColors: Record<string, string> = {
  Critical: 'text-red-400',
  High: 'text-orange-400',
  Medium: 'text-yellow-400',
  Low: 'text-green-400',
};

const typeBadge: Record<string, string> = {
  IOC: 'bg-red-500/20 text-red-400',
  CVE: 'bg-orange-500/20 text-orange-400',
  DarkWeb: 'bg-purple-500/20 text-purple-400',
  ThreatActor: 'bg-cyan-500/20 text-cyan-400',
};

export default function Dashboard() {
  return (
    <div className="flex flex-col min-h-screen">
      <Topbar title="Dashboard" subtitle="Threat Intelligence Overview — Live Feed" />

      <div className="flex-1 p-6 space-y-6">
        {/* Stat Cards */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {statCards.map((card) => (
            <div key={card.label} className={`card border ${card.bg}`}>
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-slate-400 text-xs mb-1">{card.label}</p>
                  <p className={`text-3xl font-bold ${card.color}`}>{card.value}</p>
                  <p className="text-slate-500 text-xs mt-1 flex items-center gap-1">
                    <TrendingUp className="w-3 h-3" />{card.delta}
                  </p>
                </div>
                <div className={`p-2.5 rounded-lg ${card.bg} border`}>
                  <card.icon className={`w-5 h-5 ${card.color}`} />
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Charts Row */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
          {/* Threat Trend */}
          <div className="card lg:col-span-2">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h3 className="text-white font-semibold text-sm">Threat Activity Trends</h3>
                <p className="text-slate-500 text-xs mt-0.5">Dec 2025 — May 2026</p>
              </div>
              <Activity className="w-4 h-4 text-slate-500" />
            </div>
            <ResponsiveContainer width="100%" height={220}>
              <AreaChart data={forecasts.trendData}>
                <defs>
                  <linearGradient id="ransomGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#ef4444" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="#ef4444" stopOpacity={0} />
                  </linearGradient>
                  <linearGradient id="espGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#06b6d4" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="#06b6d4" stopOpacity={0} />
                  </linearGradient>
                  <linearGradient id="finGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#f59e0b" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="#f59e0b" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#1e2a40" />
                <XAxis dataKey="month" tick={{ fill: '#64748b', fontSize: 11 }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fill: '#64748b', fontSize: 11 }} axisLine={false} tickLine={false} />
                <Tooltip contentStyle={{ background: '#0d1426', border: '1px solid #1e2a40', borderRadius: '8px', color: '#e2e8f0' }} />
                <Legend wrapperStyle={{ fontSize: 11, color: '#94a3b8' }} />
                <Area type="monotone" dataKey="ransomware" name="Ransomware" stroke="#ef4444" fill="url(#ransomGrad)" strokeWidth={2} />
                <Area type="monotone" dataKey="espionage" name="Espionage" stroke="#06b6d4" fill="url(#espGrad)" strokeWidth={2} />
                <Area type="monotone" dataKey="financial" name="Financial" stroke="#f59e0b" fill="url(#finGrad)" strokeWidth={2} />
              </AreaChart>
            </ResponsiveContainer>
          </div>

          {/* Sector Risk */}
          <div className="card">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h3 className="text-white font-semibold text-sm">Sector Risk Score</h3>
                <p className="text-slate-500 text-xs mt-0.5">Current Assessment</p>
              </div>
              <AlertTriangle className="w-4 h-4 text-slate-500" />
            </div>
            <div className="space-y-2.5">
              {forecasts.sectorRisk.map((s) => (
                <div key={s.sector}>
                  <div className="flex justify-between items-center mb-1">
                    <span className="text-slate-400 text-xs">{s.sector}</span>
                    <span className={`text-xs font-mono font-bold ${s.risk >= 90 ? 'text-red-400' : s.risk >= 80 ? 'text-orange-400' : 'text-yellow-400'}`}>{s.risk}%</span>
                  </div>
                  <div className="h-1.5 bg-[#1e2a40] rounded-full overflow-hidden">
                    <div
                      className={`h-full rounded-full ${s.risk >= 90 ? 'bg-red-500' : s.risk >= 80 ? 'bg-orange-500' : 'bg-yellow-500'}`}
                      style={{ width: `${s.risk}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Row */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          {/* Recent Activity */}
          <div className="card">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-white font-semibold text-sm">Recent Activity</h3>
              <Eye className="w-4 h-4 text-slate-500" />
            </div>
            <div className="space-y-2.5">
              {recentActivity.map((item, i) => (
                <div key={i} className="flex items-start gap-3 p-2.5 rounded-lg hover:bg-[#111827] transition-colors">
                  <div className={`mt-0.5 w-2 h-2 rounded-full shrink-0 ${item.severity === 'Critical' ? 'bg-red-500' : 'bg-orange-500'}`} />
                  <div className="flex-1 min-w-0">
                    <p className="text-slate-300 text-xs leading-relaxed">{item.event}</p>
                    <div className="flex items-center gap-2 mt-1">
                      <span className="text-slate-600 text-xs">{item.time}</span>
                      <span className={`text-[10px] px-1.5 py-0.5 rounded font-semibold ${typeBadge[item.type]}`}>{item.type}</span>
                      <span className={`text-[10px] font-bold ${typeColors[item.severity]}`}>{item.severity}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Attack Motivation Chart */}
          <div className="card">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h3 className="text-white font-semibold text-sm">Threat Actor by Motivation</h3>
                <p className="text-slate-500 text-xs mt-0.5">May 2026 Distribution</p>
              </div>
            </div>
            <ResponsiveContainer width="100%" height={240}>
              <BarChart data={[
                { name: 'Espionage', count: 3 },
                { name: 'Financial', count: 2 },
                { name: 'Sabotage', count: 1 },
                { name: 'Influence', count: 1 },
              ]}>
                <CartesianGrid strokeDasharray="3 3" stroke="#1e2a40" vertical={false} />
                <XAxis dataKey="name" tick={{ fill: '#64748b', fontSize: 11 }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fill: '#64748b', fontSize: 11 }} axisLine={false} tickLine={false} />
                <Tooltip contentStyle={{ background: '#0d1426', border: '1px solid #1e2a40', borderRadius: '8px', color: '#e2e8f0' }} />
                <Bar dataKey="count" name="Actors" fill="#06b6d4" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
}
