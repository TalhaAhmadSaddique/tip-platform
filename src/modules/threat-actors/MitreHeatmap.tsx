import clsx from 'clsx';

interface TTP {
  techniqueId: string;
  name: string;
  tactic: string;
  score: number;
}

interface MitreHeatmapProps {
  ttps: TTP[];
}

const TACTICS = [
  'Reconnaissance',
  'Resource Dev',
  'Initial Access',
  'Execution',
  'Persistence',
  'Privilege Esc.',
  'Defense Evasion',
  'Credential Access',
  'Discovery',
  'Lateral Movement',
  'Collection',
  'Command & Control',
  'Exfiltration',
  'Impact',
];

const TACTIC_MAP: Record<string, string> = {
  'Reconnaissance': 'Reconnaissance',
  'Resource Development': 'Resource Dev',
  'Initial Access': 'Initial Access',
  'Execution': 'Execution',
  'Persistence': 'Persistence',
  'Privilege Escalation': 'Privilege Esc.',
  'Defense Evasion': 'Defense Evasion',
  'Credential Access': 'Credential Access',
  'Discovery': 'Discovery',
  'Lateral Movement': 'Lateral Movement',
  'Collection': 'Collection',
  'Command & Control': 'Command & Control',
  'C2': 'Command & Control',
  'Exfiltration': 'Exfiltration',
  'Impact': 'Impact',
};

function getScoreColor(score: number) {
  if (score >= 90) return 'bg-red-500 border-red-400';
  if (score >= 75) return 'bg-orange-500 border-orange-400';
  if (score >= 60) return 'bg-yellow-500 border-yellow-400';
  return 'bg-green-600 border-green-500';
}

export default function MitreHeatmap({ ttps }: MitreHeatmapProps) {
  const ttpsByTactic: Record<string, TTP[]> = {};
  ttps.forEach((ttp) => {
    const normalized = TACTIC_MAP[ttp.tactic] ?? ttp.tactic;
    if (!ttpsByTactic[normalized]) ttpsByTactic[normalized] = [];
    ttpsByTactic[normalized].push(ttp);
  });

  return (
    <div>
      <div className="flex items-center gap-4 mb-4 flex-wrap">
        <p className="text-slate-400 text-xs">Technique Coverage Legend:</p>
        <div className="flex items-center gap-3 text-xs">
          <span className="flex items-center gap-1"><span className="w-3 h-3 rounded bg-red-500 inline-block" /> High (90–100%)</span>
          <span className="flex items-center gap-1"><span className="w-3 h-3 rounded bg-orange-500 inline-block" /> Medium-High (75–89%)</span>
          <span className="flex items-center gap-1"><span className="w-3 h-3 rounded bg-yellow-500 inline-block" /> Medium (60–74%)</span>
          <span className="flex items-center gap-1"><span className="w-3 h-3 rounded bg-green-600 inline-block" /> Low (&lt;60%)</span>
        </div>
      </div>

      <div className="overflow-x-auto">
        <div className="flex gap-2 min-w-max pb-2">
          {TACTICS.map((tactic) => {
            const tacticTtps = ttpsByTactic[tactic] ?? [];
            return (
              <div key={tactic} className="flex flex-col gap-1">
                <div className="text-center">
                  <span className="text-[10px] font-semibold text-slate-400 bg-[#1e2a40] px-2 py-1 rounded block whitespace-nowrap">
                    {tactic}
                  </span>
                </div>
                <div className="flex flex-col gap-1 min-h-[40px]">
                  {tacticTtps.length > 0 ? (
                    tacticTtps.map((ttp) => (
                      <div
                        key={ttp.techniqueId}
                        title={`${ttp.techniqueId}: ${ttp.name}\nUsage Score: ${ttp.score}%`}
                        className={clsx(
                          'w-28 px-2 py-1.5 rounded border cursor-pointer hover:opacity-80 transition-opacity',
                          getScoreColor(ttp.score)
                        )}
                      >
                        <p className="text-white text-[10px] font-mono font-bold">{ttp.techniqueId}</p>
                        <p className="text-white/80 text-[9px] leading-tight truncate">{ttp.name}</p>
                        <p className="text-white/60 text-[9px] mt-0.5">{ttp.score}%</p>
                      </div>
                    ))
                  ) : (
                    <div className="w-28 h-10 rounded border border-[#1e2a40] border-dashed bg-[#0d1426]" />
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <div className="mt-4 p-3 rounded-lg bg-[#0d1426] border border-[#1e2a40]">
        <p className="text-xs text-slate-400">
          <span className="text-cyan-400 font-semibold">MITRE ATT&CK® Navigator</span> — Showing {ttps.length} techniques across {Object.keys(ttpsByTactic).length} tactics.
          Hover over any technique cell for details. Score indicates observed usage frequency in known campaigns.
        </p>
      </div>
    </div>
  );
}
