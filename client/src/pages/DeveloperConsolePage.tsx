import { useNavigate } from 'react-router-dom';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { useAppSelector } from '@/store/hooks';

export function DeveloperConsolePage() {
  const navigate = useNavigate();
  const fullState = useAppSelector((s) => ({
    auth: s.auth,
    theme: s.theme,
    cardsCount: s.cards.items.length,
    auditLog: s.finance.auditLog,
  }));

  return (
    <div className="space-y-5">
      <Card className="bg-brand-black text-brand-white">
        <CardHeader className="flex-row flex-wrap items-center justify-between gap-4">
          <div>
            <Badge variant="lime" className="w-fit">Developer Workspace</Badge>
            <CardTitle className="mt-2 text-2xl">State Inspector &amp; Error Boundaries</CardTitle>
          </div>
          <div className="flex gap-2">
            <Button size="sm" variant="outline" className="border-white/15 bg-white/5 text-white" onClick={() => navigate('/error/404')}>Test 404</Button>
            <Button size="sm" variant="outline" className="border-white/15 bg-white/5 text-white" onClick={() => navigate('/error/500')}>Test 500</Button>
            <Button size="sm" variant="outline" className="border-white/15 bg-white/5 text-white" onClick={() => navigate('/error/403')}>Test 403</Button>
          </div>
        </CardHeader>
      </Card>
      <div className="grid gap-5 lg:grid-cols-2">
        <Card>
          <CardHeader><CardTitle>Dispatched Actions</CardTitle></CardHeader>
          <CardContent className="space-y-2 font-mono text-xs">
            {fullState.auditLog.length === 0 ? (
              <p className="text-(--text-muted)">Dispatch a transfer, theme switch, or card action to inspect it here.</p>
            ) : (
              fullState.auditLog.map((entry) => (
                <div key={entry.id} className="rounded-xl bg-brand-beige/60 p-2.5 dark:bg-neutral-800">
                  <div className="flex justify-between font-bold"><span>{entry.type}</span><span>{entry.timestamp}</span></div>
                  <p className="mt-1 truncate opacity-75">{entry.payloadPreview}</p>
                </div>
              ))
            )}
          </CardContent>
        </Card>
        <Card>
          <CardHeader><CardTitle>Serialized Store Snapshot</CardTitle></CardHeader>
          <CardContent>
            <pre className="max-h-96 overflow-auto rounded-2xl bg-brand-black p-4 font-mono text-xs text-brand-lime">
              {JSON.stringify(fullState, null, 2)}
            </pre>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
