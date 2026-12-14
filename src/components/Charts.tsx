import { cn } from '@/lib/utils';

export function BarChart({
  data,
  max,
  className,
  color = 'bg-purple',
}: {
  data: { label: string; value: number }[];
  max?: number;
  className?: string;
  color?: string;
}) {
  const top = max ?? Math.max(1, ...data.map((d) => d.value));
  return (
    <div className={cn('flex h-36 items-end gap-2', className)} role="img" aria-label="Grafik batang">
      {data.map((d, i) => (
        <div key={i} className="flex flex-1 flex-col items-center gap-1">
          <span className="text-[10px] font-bold text-purple-dark">{d.value}</span>
          <div className="flex w-full flex-1 items-end">
            <div
              className={cn('w-full rounded-t-md transition-all', color)}
              style={{ height: `${Math.max(4, (d.value / top) * 100)}%` }}
            />
          </div>
          <span className="w-full truncate text-center text-[10px] text-body/60">{d.label}</span>
        </div>
      ))}
    </div>
  );
}

export function Sparkline({ values, className }: { values: number[]; className?: string }) {
  if (values.length < 2) return <p className="muted text-xs">Belum cukup data untuk grafik.</p>;
  const top = Math.max(...values, 1);
  const w = 100;
  const h = 32;
  const pts = values
    .map((v, i) => `${(i / (values.length - 1)) * w},${h - (v / top) * (h - 4) - 2}`)
    .join(' ');
  return (
    <svg viewBox={`0 0 ${w} ${h}`} className={cn('w-full', className)} preserveAspectRatio="none" role="img" aria-label="Grafik tren">
      <polyline points={pts} fill="none" stroke="var(--color-purple)" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function ActivityCalendar({ days }: { days: string[] }) {
  const set = new Set(days);
  const cells: { date: string; active: boolean; future: boolean }[] = [];
  const today = new Date();
  for (let i = 34; i >= 0; i--) {
    const d = new Date(today);
    d.setDate(today.getDate() - i);
    const iso = d.toISOString().slice(0, 10);
    cells.push({ date: iso, active: set.has(iso), future: false });
  }
  return (
    <div role="img" aria-label="Kalender aktivitas 35 hari terakhir">
      <div className="grid grid-cols-7 gap-1.5">
        {cells.map((c) => (
          <div
            key={c.date}
            title={`${c.date}${c.active ? ' — aktif' : ''}`}
            className={cn(
              'aspect-square rounded-md border',
              c.active ? 'border-honey-deep/50 bg-honey' : 'border-purple/10 bg-lavender-soft'
            )}
          />
        ))}
      </div>
      <div className="mt-2 flex items-center gap-2 text-[10px] text-body/60">
        <span className="inline-block h-2.5 w-2.5 rounded-sm bg-honey" /> Hari belajar
        <span className="ml-2 inline-block h-2.5 w-2.5 rounded-sm bg-lavender-soft" /> Tidak ada aktivitas
      </div>
    </div>
  );
}

export function RadarChart({
  axes,
  label,
}: {
  axes: { label: string; value: number }[];
  label: string;
}) {
  const n = axes.length;
  const cx = 100;
  const cy = 100;
  const r = 72;
  const angle = (i: number) => (Math.PI * 2 * i) / n - Math.PI / 2;
  const point = (i: number, v: number) => [cx + Math.cos(angle(i)) * r * (v / 100), cy + Math.sin(angle(i)) * r * (v / 100)];
  const poly = axes.map((a, i) => point(i, Math.max(4, a.value)).join(',')).join(' ');
  return (
    <figure role="img" aria-label={label} className="mx-auto w-full max-w-xs">
      <svg viewBox="0 0 200 200" className="w-full">
        {[25, 50, 75, 100].map((ring) => (
          <polygon
            key={ring}
            points={axes.map((_, i) => point(i, ring).join(',')).join(' ')}
            fill="none"
            stroke="var(--color-purple, #8B5CC7)"
            strokeOpacity="0.15"
          />
        ))}
        {axes.map((_, i) => (
          <line key={i} x1={cx} y1={cy} x2={point(i, 100)[0]} y2={point(i, 100)[1]} stroke="var(--color-purple, #8B5CC7)" strokeOpacity="0.15" />
        ))}
        <polygon points={poly} fill="#8B5CC7" fillOpacity="0.25" stroke="#8B5CC7" strokeWidth="2" />
        {axes.map((a, i) => {
          const [x, y] = point(i, 118);
          return (
            <text key={a.label} x={x} y={y} textAnchor="middle" dominantBaseline="middle" fontSize="8" fill="#38235D" fontWeight="700">
              {a.label}
              <tspan x={x} dy="9" fontSize="7" fill="#51465F" fontWeight="500">{a.value}%</tspan>
            </text>
          );
        })}
      </svg>
      <figcaption className="mt-1 text-center text-xs text-body/60">{label}</figcaption>
    </figure>
  );
}
