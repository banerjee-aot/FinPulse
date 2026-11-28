import { ResponsiveContainer, PolarAngleAxis, PolarGrid, Radar, RadarChart, Tooltip } from 'recharts';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { formatGBP } from '@/lib/currency';

interface WindRoseDatum {
  category: string;
  spent: number;
  limit: number;
  utilization: number;
}

export function WindRoseExpenseChart({ data }: { data: WindRoseDatum[] }) {
  return (
    <Card className="h-full">
      <CardHeader className="flex-row items-center justify-between">
        <div>
          <CardTitle>Wind Rose Expense Statistics</CardTitle>
          <p className="text-xs text-(--text-muted)">UK Monthly Spend vs Budget Envelope (GBP)</p>
        </div>
        <Badge variant="lime">Live RTK</Badge>
      </CardHeader>
      <CardContent>
        <div className="h-72 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <RadarChart cx="50%" cy="50%" outerRadius="74%" data={data}>
              <PolarGrid stroke="currentColor" strokeOpacity={0.14} />
              <PolarAngleAxis dataKey="category" tick={{ fontSize: 11, fill: 'currentColor' }} />
              <Tooltip formatter={(val: number) => formatGBP(val)} />
              <Radar name="Budget Limit" dataKey="limit" stroke="#000000" fill="#eaecdf" fillOpacity={0.45} />
              <Radar name="Actual Spend" dataKey="spent" stroke="#000000" strokeWidth={2} fill="#c6ef4e" fillOpacity={0.78} />
            </RadarChart>
          </ResponsiveContainer>
        </div>
      </CardContent>
    </Card>
  );
}
