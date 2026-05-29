import { NavLink } from 'react-router-dom';
import {
  LayoutDashboard,
  Users,
  Globe,
  Shield,
  Bug,
  TrendingUp,
  Bot,
  FileText,
  ShieldAlert,
  ChevronRight,
} from 'lucide-react';
import clsx from 'clsx';

const navItems = [
  { to: '/', icon: LayoutDashboard, label: 'Dashboard', exact: true },
  { to: '/threat-actors', icon: Users, label: 'Threat Actors' },
  { to: '/iocs', icon: ShieldAlert, label: 'IOCs' },
  { to: '/cves', icon: Bug, label: 'CVEs' },
  { to: '/dark-web', icon: Globe, label: 'Dark Web' },
  { to: '/forecasting', icon: TrendingUp, label: 'Threat Forecasting' },
  { to: '/ai-assistant', icon: Bot, label: 'AI Assistant' },
  { to: '/reports', icon: FileText, label: 'Reports' },
];

export default function Sidebar() {
  return (
    <aside className="fixed left-0 top-0 h-screen w-64 bg-[#0a0e1a] border-r border-[#1e2a40] flex flex-col z-40">
      {/* Logo */}
      <div className="flex items-center gap-3 px-6 py-5 border-b border-[#1e2a40]">
        <div className="w-8 h-8 rounded-lg bg-cyan-500/20 border border-cyan-500/40 flex items-center justify-center">
          <Shield className="w-4 h-4 text-cyan-400" />
        </div>
        <div>
          <p className="text-white font-bold text-sm leading-none">TIP</p>
          <p className="text-slate-500 text-xs mt-0.5">Threat Intelligence</p>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-3 py-4 space-y-0.5 overflow-y-auto">
        <p className="text-xs font-semibold text-slate-600 uppercase tracking-wider px-3 mb-3">
          Modules
        </p>
        {navItems.map(({ to, icon: Icon, label, exact }) => (
          <NavLink
            key={to}
            to={to}
            end={exact}
            className={({ isActive }) =>
              clsx(
                'flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm transition-all group',
                isActive
                  ? 'bg-cyan-500/10 text-cyan-400 border border-cyan-500/20'
                  : 'text-slate-400 hover:text-white hover:bg-[#1e2a40]'
              )
            }
          >
            {({ isActive }) => (
              <>
                <Icon className={clsx('w-4 h-4 shrink-0', isActive ? 'text-cyan-400' : 'text-slate-500 group-hover:text-slate-300')} />
                <span className="flex-1">{label}</span>
                {isActive && <ChevronRight className="w-3 h-3 text-cyan-400/60" />}
              </>
            )}
          </NavLink>
        ))}
      </nav>

      {/* Footer */}
      <div className="px-4 py-4 border-t border-[#1e2a40]">
        <div className="flex items-center gap-3 px-2 py-2 rounded-lg bg-[#0d1426]">
          <div className="w-7 h-7 rounded-full bg-cyan-500/20 border border-cyan-500/30 flex items-center justify-center text-xs font-bold text-cyan-400">
            A
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-white text-xs font-medium truncate">Analyst</p>
            <p className="text-slate-500 text-xs truncate">admin@tip.io</p>
          </div>
          <div className="w-2 h-2 rounded-full bg-green-400 shrink-0" />
        </div>
        <p className="text-slate-600 text-xs text-center mt-3">TIP v1.0.0 — MVP Build</p>
      </div>
    </aside>
  );
}
