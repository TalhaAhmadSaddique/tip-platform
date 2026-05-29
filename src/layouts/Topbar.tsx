import { Bell, Search, Wifi, Database } from 'lucide-react';

interface TopbarProps {
  title: string;
  subtitle?: string;
}

export default function Topbar({ title, subtitle }: TopbarProps) {
  return (
    <header className="h-16 bg-[#0a0e1a] border-b border-[#1e2a40] flex items-center px-6 gap-4 sticky top-0 z-30">
      {/* Page Title */}
      <div className="flex-1">
        <h1 className="text-white font-semibold text-base leading-none">{title}</h1>
        {subtitle && <p className="text-slate-500 text-xs mt-1">{subtitle}</p>}
      </div>

      {/* Search */}
      <div className="relative hidden md:block">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
        <input
          type="text"
          placeholder="Search threats, IOCs, CVEs..."
          className="input-dark pl-9 w-72 text-xs"
        />
      </div>

      {/* Status Indicators */}
      <div className="flex items-center gap-3">
        {/* DB Connected */}
        <div className="hidden sm:flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-[#0d1426] border border-[#1e2a40]">
          <Database className="w-3.5 h-3.5 text-green-400" />
          <span className="text-xs text-green-400 font-mono">DB Connected</span>
          <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" />
        </div>

        {/* Feed Live */}
        <div className="hidden sm:flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-[#0d1426] border border-[#1e2a40]">
          <Wifi className="w-3.5 h-3.5 text-cyan-400" />
          <span className="text-xs text-cyan-400 font-mono">Feeds Live</span>
        </div>

        {/* Notifications */}
        <button className="relative w-9 h-9 rounded-lg bg-[#0d1426] border border-[#1e2a40] flex items-center justify-center hover:border-cyan-500/40 transition-colors">
          <Bell className="w-4 h-4 text-slate-400" />
          <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-red-500 border border-[#0a0e1a]" />
        </button>
      </div>
    </header>
  );
}
