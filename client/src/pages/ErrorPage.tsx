import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';

const COPY: Record<'404' | '500' | '403', { badge: string; title: string; desc: string }> = {
  '404': { badge: 'ERROR 404', title: 'Page not found', desc: 'The UK account route or statement you requested could not be located.' },
  '500': { badge: 'ERROR 500', title: 'Temporary banking rail interruption', desc: 'Our Faster Payments gateway encountered a brief delay. Your funds remain safe.' },
  '403': { badge: 'ERROR 403', title: 'Restricted workspace access', desc: 'Your active role does not have permission to view this corporate treasury route.' },
};

export function ErrorPage({ code = '404' }: { code?: '404' | '500' | '403' }) {
  const navigate = useNavigate();
  const item = COPY[code];
  return (
    <Card className="flex min-h-[420px] flex-col items-center justify-center p-8 text-center">
      <span className="rounded-full bg-brand-black px-5 py-1.5 font-mono text-xs font-extrabold text-brand-lime">{item.badge}</span>
      <h2 className="mt-5 text-3xl font-extrabold tracking-tight">{item.title}</h2>
      <p className="mt-2 max-w-md text-sm text-(--text-muted)">{item.desc}</p>
      <div className="mt-6 flex flex-wrap gap-2">
        <Button variant="lime" onClick={() => navigate('/dashboard')}>Return to Overview</Button>
        <Button variant="outline" onClick={() => navigate('/error/404')}>404</Button>
        <Button variant="outline" onClick={() => navigate('/error/500')}>500</Button>
        <Button variant="outline" onClick={() => navigate('/error/403')}>403</Button>
      </div>
    </Card>
  );
}
