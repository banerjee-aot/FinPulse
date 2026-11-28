import { useState } from 'react';
import {
  Bar,
  CartesianGrid,
  ComposedChart,
  Legend,
  Line,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { useTheme } from '@/hooks/useTheme';
import { formatGBP } from '@/lib/currency';

type RangeKey = '7D' | '1M' | '6M' | '1Y';

const SERIES: Record<RangeKey, Array<{ label: string; inflow: number; spend: number; savings: number; net: number }>> = {
  '7D': [
    { label: 'Mon', inflow: 1450, spend: 420, savings: 600, net: 1030 },
    { label: 'Tue', inflow: 980, spend: 310, savings: 450, net: 670 },
    { label: 'Wed', inflow: 2200, spend: 680, savings: 900, net: 1520 },
    { label: 'Thu', inflow: 1320, spend: 490, savings: 550, net: 830 },
    { label: 'Fri', inflow: 2850, spend: 790, savings: 1200, net: 2060 },
    { label: 'Sat', inflow: 920, spend: 540, savings: 300, net: 380 },
    { label: 'Sun', inflow: 1180, spend: 390, savings: 500, net: 790 },
  ],
  '1M': [
    { label: 'Wk 1', inflow: 3100, spend: 920, savings: 1400, net: 2180 },
    { label: 'Wk 2', inflow: 2850, spend: 840, savings: 1250, net: 2010 },
    { label: 'Wk 3', inflow: 3400, spend: 1020, savings: 1600, net: 2380 },
    { label: 'Wk 4', inflow: 3100, spend: 835, savings: 1500, net: 2265 },
  ],
  '6M': [
    { label: 'Jun', inflow: 10800, spend: 4100, savings: 4800, net: 6700 },
    { label: 'Jul', inflow: 11200, spend: 3890, savings: 5200, net: 7310 },
    { label: 'Aug', inflow: 11900, spend: 4250, savings: 5600, net: 7650 },
    { label: 'Sep', inflow: 11450, spend: 3720, savings: 5400, net: 7730 },
    { label: 'Oct', inflow: 12100, spend: 3910, savings: 6100, net: 8190 },
    { label: 'Nov', inflow: 12450, spend: 3615, savings: 6500, net: 8835 },
  ],
  '1Y': [
    { label: 'Q1', inflow: 32400, spend: 12100, savings: 14800, net: 20300 },
    { label: 'Q2', inflow: 34100, spend: 11850, savings: 16200, net: 22250 },
    { label: 'Q3', inflow: 35800, spend: 12400, savings: 17400, net: 23400 },
    { label: 'Q4', inflow: 36900, spend: 11245, savings: 18900, net: 25655 },
  ],
};

export function SpendingPatternsChart() {
  const { isDark } = useTheme();
  const [range, setRange] = useState<RangeKey>('6M');

  const axisColor = isDark ? '#c8ccc0' : '#4b4e46';
  const gridColor = isDark ? 'rgba(246,247,247,0.09)' : 'rgba(0,0,0,0.07)';
  const spendFill = isDark ? '#f6f7f7' : '#111111';
  const savingsFill = isDark ? '#707868' : '#b7bca8';
  const lineStroke = isDark ? '#c6ef4e' : '#000000';

  return (
    <Card className="theme-card-hover h-full">
      <CardHeader className="flex-row flex-wrap items-center justify-between gap-2">
        <div>
          <CardTitle>Triple-Bar Cashflow &amp; Net Overlay</CardTitle>
          <p className="text-xs text-(--text-muted)">Inflow, Expenses &amp; ISA Savings with Net Surplus trendline</p>
        </div>
        <div className="flex rounded-full bg-(--surface-muted) p-1">
          {(['7D', '1M', '6M', '1Y'] as RangeKey[]).map((key) => (
            <button
              key={key}
              type="button"
              onClick={() => setRange(key)}
              className={`rounded-full px-3 py-1 text-xs font-bold transition ${
                range === key
                  ? 'bg-brand-black text-brand-lime dark:bg-brand-lime dark:text-brand-black'
                  : 'text-(--text-muted) hover:text-(--text-primary)'
              }`}
            >
              {key}
            </button>
          ))}
        </div>
      </CardHeader>
      <CardContent>
        <div className="h-72 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <ComposedChart data={SERIES[range]} barGap={4}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke={gridColor} />
              <XAxis dataKey="label" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: axisColor }} />
              <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 11, fill: axisColor }} tickFormatter={(v) => `£${v}`} />
              <Tooltip
                contentStyle={{
                  backgroundColor: isDark ? '#181a16' : '#0a0a0a',
                  borderColor: 'rgba(198,239,78,0.35)',
                  borderRadius: '1rem',
                  color: '#f6f7f7',
                  fontSize: '12px',
                }}
                formatter={(val: number) => formatGBP(val)}
              />
              <Legend wrapperStyle={{ fontSize: '11px' }} />
              <Bar dataKey="inflow" name="Inflow (£)" fill="#c6ef4e" radius={[8, 8, 0, 0]} maxBarSize={18} />
              <Bar dataKey="savings" name="ISA & Pots (£)" fill={savingsFill} radius={[8, 8, 0, 0]} maxBarSize={18} />
              <Bar dataKey="spend" name="Expenses (£)" fill={spendFill} radius={[8, 8, 0, 0]} maxBarSize={18} />
              <Line
                type="monotone"
                dataKey="net"
                name="Net Surplus (£)"
                stroke={lineStroke}
                strokeWidth={2.5}
                dot={{ r: 3.5, fill: '#c6ef4e', stroke: lineStroke, strokeWidth: 1.5 }}
                activeDot={{ r: 5.5 }}
              />
            </ComposedChart>
          </ResponsiveContainer>
        </div>
      </CardContent>
    </Card>
  );
}
