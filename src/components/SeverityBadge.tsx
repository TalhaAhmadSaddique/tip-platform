import clsx from 'clsx';

interface SeverityBadgeProps {
  level: string;
  size?: 'sm' | 'md';
}

export default function SeverityBadge({ level, size = 'md' }: SeverityBadgeProps) {
  const map: Record<string, string> = {
    Critical: 'badge-critical',
    High: 'badge-high',
    Medium: 'badge-medium',
    Low: 'badge-low',
    Info: 'badge-info',
  };

  return (
    <span className={clsx(map[level] ?? 'badge-info', size === 'sm' && 'text-[10px] px-1.5')}>
      {level}
    </span>
  );
}
