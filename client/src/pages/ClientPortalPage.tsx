import { Bar, BarChart, CartesianGrid, Legend, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import { allocateClientCapital } from '@/store/slices/financeSlice';
import { pushToast } from '@/store/slices/uiSlice';
import { useTheme } from '@/hooks/useTheme';
import { formatGBP } from '@/lib/currency';

export function ClientPortalPage() {
  const { isDark } = useTheme();
  const dispatch = useAppDispatch();
  const clients = useAppSelector((s) => s.finance.clients);
  const totalAum = clients.reduce((sum, c) => sum + c.aum, 0);

  return (
    <div className="space-y-5">
      <Card className="bg-brand-black text-brand-white">
        <CardHeader className="flex-row flex-wrap items-center justify-between gap-4">
          <div>
            <Badge variant="lime" className="w-fit">Client Side · UK Wealth &amp; Treasury</Badge>
            <CardTitle className="mt-2 text-2xl">Managed UK Corporate Portfolios</CardTitle>
          </div>
          <div className="text-right">
            <p className="text-xs text-neutral-400">Total Managed AUM</p>
            <p className="font-mono text-3xl font-extrabold text-brand-lime">{formatGBP(totalAum)}</p>
          </div>
        </CardHeader>
      </Card>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {clients.map((client) => (
          <Card key={client.id} className="theme-card-hover">
            <CardHeader>
              <div className="flex items-center justify-between">
                <Badge variant="lime">{client.yieldRate} Yield</Badge>
                <span className="text-[11px] text-(--text-muted)">{client.status}</span>
              </div>
              <CardTitle className="mt-2 text-sm">{client.name}</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2 text-xs">
              <div className="flex justify-between"><span className="text-(--text-muted)">Managed AUM</span><span className="font-mono font-bold">{formatGBP(client.aum)}</span></div>
              <div className="flex justify-between"><span className="text-(--text-muted)">HMRC VAT Escrow</span><span className="font-mono font-bold">{formatGBP(client.vatReserve)}</span></div>
              <Button
                size="sm"
                className="mt-3 w-full"
                onClick={() => {
                  dispatch(allocateClientCapital({ id: client.id, amount: 25000 }));
                  dispatch(pushToast(`Allocated £25,000 to ${client.name}`));
                }}
              >
                + Allocate £25,000
              </Button>
            </CardContent>
          </Card>
        ))}
      </div>

      <Card className="theme-card-hover">
        <CardHeader>
          <CardTitle>Client AUM vs HMRC VAT Reserve</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="h-72 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={clients.map((c) => ({ name: c.name.split(' ')[0], aum: c.aum, vat: c.vatReserve }))}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke={isDark ? 'rgba(246,247,247,0.09)' : 'rgba(0,0,0,0.07)'} />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: isDark ? '#c8ccc0' : '#4b4e46' }} />
                <YAxis axisLine={false} tickLine={false} tick={{ fill: isDark ? '#c8ccc0' : '#4b4e46' }} tickFormatter={(v) => `£${v / 1000}k`} />
                <Tooltip contentStyle={{ backgroundColor: '#121411', borderRadius: '1rem', borderColor: 'rgba(198,239,78,0.35)', color: '#f6f7f7' }} formatter={(val: number) => formatGBP(val)} />
                <Legend />
                <Bar dataKey="aum" name="Managed AUM (£)" fill="#c6ef4e" radius={[10, 10, 0, 0]} />
                <Bar dataKey="vat" name="HMRC VAT Reserve (£)" fill={isDark ? '#f6f7f7' : '#111111'} radius={[10, 10, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
