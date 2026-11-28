import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { useTheme } from '@/hooks/useTheme';
import { formatGBP } from '@/lib/currency';

interface BlobDatum {
  category: string;
  spent: number;
  limit: number;
}

const LIGHT_PALETTE = [
  { fill: '#c6ef4e', stroke: '#8cb322' },
  { fill: '#121311', stroke: '#000000' },
  { fill: '#dce0ce', stroke: '#adb39c' },
  { fill: '#daf686', stroke: '#9fc534' },
  { fill: '#3c4038', stroke: '#22241f' },
  { fill: '#ffffff', stroke: '#c5c9ba' },
];

const DARK_PALETTE = [
  { fill: '#c6ef4e', stroke: '#dff88f' },
  { fill: '#f6f7f7', stroke: '#ffffff' },
  { fill: '#94a382', stroke: '#b8c7a6' },
  { fill: '#a3d929', stroke: '#c6ef4e' },
  { fill: '#5b6355', stroke: '#8a9483' },
  { fill: '#eaecdf', stroke: '#ffffff' },
];

function buildBlobPath(cx: number, cy: number, start: number, end: number, innerR: number, outerR: number) {
  const mid = (start + end) / 2;
  const span = end - start;
  const a1 = start + span * 0.09;
  const a2 = end - span * 0.09;
  const b1 = start + span * 0.25;
  const b2 = end - span * 0.25;
  const p = (ang: number, r: number) => `${(cx + Math.cos(ang) * r).toFixed(1)} ${(cy + Math.sin(ang) * r).toFixed(1)}`;
  return `M ${p(a1, innerR)} C ${p(a1, outerR * 0.72)}, ${p(b1, outerR * 1.03)}, ${p(mid, outerR * 1.06)} C ${p(b2, outerR * 1.03)}, ${p(a2, outerR * 0.72)}, ${p(a2, innerR)} Q ${cx} ${cy}, ${p(a1, innerR)} Z`;
}

export function StaticBlobRadialChart({
  data,
  selectedCategory,
  onSelectCategory,
}: {
  data: BlobDatum[];
  selectedCategory?: string;
  onSelectCategory?: (category: string) => void;
}) {
  const { isDark } = useTheme();
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);
  const [mode, setMode] = useState<'blob' | 'rings'>('blob');

  const palette = isDark ? DARK_PALETTE : LIGHT_PALETTE;
  const totalSpent = data.reduce((sum, item) => sum + item.spent, 0);
  const maxSpent = Math.max(...data.map((d) => d.spent), 1);
  const cx = 180;
  const cy = 150;
  const step = (Math.PI * 2) / Math.max(data.length, 1);
  const activeItem = hoveredIdx !== null ? data[hoveredIdx] : null;
  const gridStroke = isDark ? 'rgba(246,247,247,0.12)' : 'rgba(0,0,0,0.08)';
  const labelFill = isDark ? '#e8ebe2' : '#252722';
  const pctFill = isDark ? '#c6ef4e' : '#55584e';

  return (
    <Card className="theme-card-hover h-full">
      <CardHeader className="flex-row items-center justify-between gap-2">
        <div>
          <CardTitle>Expense Statistics</CardTitle>
          <p className="text-xs text-(--text-muted)">
            {mode === 'blob' ? '2D Organic Blob · Click petal to filter' : 'Concentric Ring Progress · Budget utilization'}
          </p>
        </div>
        <div className="flex shrink-0 rounded-full bg-(--surface-muted) p-0.5 text-[11px] font-bold">
          <button
            type="button"
            onClick={() => setMode('blob')}
            className={`rounded-full px-2.5 py-1 transition ${
              mode === 'blob' ? 'bg-brand-black text-brand-lime dark:bg-brand-lime dark:text-brand-black' : 'text-(--text-muted)'
            }`}
          >
            2D Blob
          </button>
          <button
            type="button"
            onClick={() => setMode('rings')}
            className={`rounded-full px-2.5 py-1 transition ${
              mode === 'rings' ? 'bg-brand-black text-brand-lime dark:bg-brand-lime dark:text-brand-black' : 'text-(--text-muted)'
            }`}
          >
            Ring Graph
          </button>
        </div>
      </CardHeader>

      <CardContent>
        <div className="relative flex h-72 w-full items-center justify-center">
          <svg viewBox="-24 0 408 300" className="h-full w-full max-w-[408px] overflow-visible">
            {mode === 'blob' ? (
              <>
                {[0.4, 0.7, 1].map((ratio) => (
                  <circle key={ratio} cx={cx} cy={cy} r={102 * ratio} fill="none" stroke={gridStroke} strokeWidth={1} strokeDasharray="3 4" />
                ))}
                {data.map((item, idx) => {
                  const start = -Math.PI / 2 - step / 2 + idx * step;
                  const end = start + step;
                  const mid = (start + end) / 2;
                  const outerR = 102 * (0.45 + 0.55 * Math.sqrt(item.spent / maxSpent));
                  const style = palette[idx % palette.length];
                  const isActive = hoveredIdx === idx || selectedCategory === item.category;
                  const dimmed = hoveredIdx !== null && hoveredIdx !== idx;
                  const pct = Math.round((item.spent / Math.max(totalSpent, 1)) * 100);
                  const cosM = Math.cos(mid);
                  const anchor = cosM > 0.25 ? 'start' : cosM < -0.25 ? 'end' : 'middle';
                  const pad = Math.abs(cosM) > 0.25 ? 16 : 20;
                  const lx = cx + cosM * (outerR + pad);
                  const ly = cy + Math.sin(mid) * (outerR + pad);
                  return (
                    <g
                      key={item.category}
                      style={{
                        transformOrigin: `${cx}px ${cy}px`,
                        transform: isActive ? 'scale(1.06)' : 'scale(1)',
                        opacity: dimmed ? 0.35 : 1,
                        transition: 'all 0.24s cubic-bezier(0.22,1,0.36,1)',
                        cursor: 'pointer',
                      }}
                      onMouseEnter={() => setHoveredIdx(idx)}
                      onMouseLeave={() => setHoveredIdx(null)}
                      onClick={() => onSelectCategory?.(item.category)}
                    >
                      <path
                        d={buildBlobPath(cx, cy, start, end, 28, outerR)}
                        fill={style.fill}
                        stroke={isActive ? '#c6ef4e' : style.stroke}
                        strokeWidth={isActive ? 2.5 : 1.2}
                      />
                      <text x={lx} y={ly - 2} textAnchor={anchor} fontSize="10.5" fontWeight="700" fill={labelFill}>{item.category}</text>
                      <text x={lx} y={ly + 10} textAnchor={anchor} fontSize="9.5" fontWeight="700" fill={pctFill}>{pct}%</text>
                    </g>
                  );
                })}
              </>
            ) : (
              data.map((item, idx) => {
                const r = 112 - idx * 13.5;
                const circ = 2 * Math.PI * r;
                const pct = Math.min(1, item.spent / Math.max(item.limit, 1));
                const style = palette[idx % palette.length];
                const isActive = hoveredIdx === idx || selectedCategory === item.category;
                return (
                  <g
                    key={item.category}
                    className="cursor-pointer transition-opacity"
                    style={{ opacity: hoveredIdx !== null && hoveredIdx !== idx ? 0.35 : 1 }}
                    onMouseEnter={() => setHoveredIdx(idx)}
                    onMouseLeave={() => setHoveredIdx(null)}
                    onClick={() => onSelectCategory?.(item.category)}
                  >
                    <circle cx={cx} cy={cy} r={r} fill="none" stroke={gridStroke} strokeWidth={8.5} />
                    <circle
                      cx={cx}
                      cy={cy}
                      r={r}
                      fill="none"
                      stroke={style.fill}
                      strokeWidth={isActive ? 10.5 : 8.5}
                      strokeLinecap="round"
                      strokeDasharray={`${circ * pct} ${circ}`}
                      transform={`rotate(-90 ${cx} ${cy})`}
                    />
                  </g>
                );
              })
            )}
            <circle
              cx={cx}
              cy={cy}
              r={32}
              fill={isDark ? '#1a1d18' : '#000000'}
              stroke="#c6ef4e"
              strokeWidth={2.5}
            />
            <text x={cx} y={cy - 2} textAnchor="middle" fontSize="11" fontWeight="800" fill="#c6ef4e">
              {activeItem ? formatGBP(activeItem.spent).replace('.00', '') : formatGBP(totalSpent).replace('.00', '')}
            </text>
            <text x={cx} y={cy + 11} textAnchor="middle" fontSize="7.5" fontWeight="700" fill="#eaecdf">
              {activeItem ? activeItem.category.toUpperCase() : 'TOTAL GBP'}
            </text>
          </svg>
        </div>

        <div className="mt-2 flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap gap-1.5">
            {data.map((item, idx) => {
              const style = palette[idx % palette.length];
              const active = selectedCategory === item.category;
              return (
                <button
                  key={item.category}
                  type="button"
                  onClick={() => onSelectCategory?.(item.category)}
                  className={`flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-bold transition ${
                    active
                      ? 'bg-brand-lime text-brand-black ring-2 ring-brand-black dark:ring-brand-lime'
                      : 'bg-(--surface-muted) text-(--text-primary) hover:bg-brand-lime hover:text-brand-black'
                  }`}
                >
                  <span className="size-2 rounded-full border border-black/25" style={{ backgroundColor: style.fill }} />
                  <span>{item.category}</span>
                </button>
              );
            })}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
