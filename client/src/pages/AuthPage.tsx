import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, ShieldCheck, Zap, PieChart, Link2, Shield, Lock, Eye, EyeOff } from 'lucide-react';
import { ThreeWaveBackground } from '@/components/landing/ThreeWaveBackground';
import { ReloadOverlay } from '@/components/layout/ReloadOverlay';
import { LegalPrivacyModal } from '@/components/legal/LegalPrivacyModal';
import { ToastStack } from '@/components/layout/ToastStack';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { useAuth } from '@/hooks/useAuth';
import { useUniqueUserId } from '@/hooks/useUniqueUserId';
import { evaluatePasswordStrength } from '@/lib/passwordStrength';
import { useAppDispatch } from '@/store/hooks';
import { addLinkedCard } from '@/store/slices/cardsSlice';
import { addBalanceDelta } from '@/store/slices/financeSlice';
import { openLegalModal, startReload, stopReload } from '@/store/slices/uiSlice';
import type { UserRole } from '@/types/finance';

export function AuthPage() {
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const { loginCredentials, loginDemo, loginGoogle, signup, error } = useAuth();

  const [tab, setTab] = useState<'login' | 'signup' | 'link'>('login');
  const [username, setUsername] = useState('admin');
  const [password, setPassword] = useState('admin');
  const [showLoginPw, setShowLoginPw] = useState(false);

  const [name, setName] = useState('Aarav Sharma');
  const [email, setEmail] = useState('aarav.sharma@londonfin.co.uk');
  const [phone, setPhone] = useState('+44 7700 900412');
  const [role, setRole] = useState<UserRole>('user');
  const [signupPw, setSignupPw] = useState('');
  const [showSignupPw, setShowSignupPw] = useState(false);
  const [pwErr, setPwErr] = useState(false);

  const [bank, setBank] = useState('Barclays UK');
  const [sortCode, setSortCode] = useState('20-45-18');
  const [accNo, setAccNo] = useState('62910482');

  const liveUniqueId = useUniqueUserId(email, phone, role);
  const pwCheck = evaluatePasswordStrength(signupPw);

  const transitionTo = (path: string, label: string) => {
    dispatch(startReload(label));
    window.setTimeout(() => {
      dispatch(stopReload());
      navigate(path);
    }, 550);
  };

  const handleCredsLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    const res = await loginCredentials(username, password);
    if (res.meta.requestStatus === 'fulfilled') transitionTo('/dashboard', 'Opening Personal Account...');
  };

  const handleSignup = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!pwCheck.isStrong) {
      setPwErr(true);
      return;
    }
    setPwErr(false);
    await signup({ name, email, phone, role });
    transitionTo('/dashboard', `Issuing UK Account ${liveUniqueId}...`);
  };

  const handleLinkBank = async (e: React.FormEvent) => {
    e.preventDefault();
    dispatch(
      addLinkedCard({
        holderName: 'Oliver Kensington',
        bankName: `${bank} (Linked)`,
        network: 'Visa',
        last4: accNo.slice(-4).padStart(4, '0'),
        expiry: '11/29',
        balance: 9420,
        limit: 20000,
        variant: 'lime',
      })
    );
    dispatch(addBalanceDelta(9420));
    await loginDemo('user');
    transitionTo('/dashboard', `Linking ${bank} via Open Banking UK...`);
  };

  const scrollTo = (id: string) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'center' });

  return (
    <div className="relative min-h-dvh overflow-hidden bg-brand-black text-brand-white">
      <ReloadOverlay />
      <LegalPrivacyModal />
      <ToastStack />
      <ThreeWaveBackground />

      <div className="relative z-10 mx-auto flex min-h-dvh max-w-[1380px] flex-col justify-between px-4 py-5 sm:px-8">
        {/* Clean Production Navbar */}
        <header className="flex flex-wrap items-center justify-between gap-4 rounded-full border border-white/10 bg-white/5 px-5 py-3 backdrop-blur-md">
          <div className="flex items-center gap-3">
            <div className="flex size-9 items-center justify-center rounded-xl bg-brand-lime font-black text-brand-black">£</div>
            <div>
              <p className="text-sm font-extrabold leading-none">FinPulse UK</p>
              <p className="mt-0.5 text-[11px] text-neutral-400">Canary Wharf · London</p>
            </div>
          </div>
          <nav className="hidden items-center gap-6 text-xs font-semibold text-neutral-300 md:flex">
            <button type="button" onClick={() => scrollTo('features')} className="hover:text-brand-lime">Features</button>
            <button type="button" onClick={() => scrollTo('onboarding')} className="hover:text-brand-lime">Open Account</button>
            <button type="button" onClick={() => scrollTo('security')} className="hover:text-brand-lime">Security</button>
            <button type="button" onClick={() => dispatch(openLegalModal('privacy'))} className="hover:text-brand-lime">Privacy Policy</button>
          </nav>
          <div className="flex gap-2">
            <Button variant="outline" size="sm" className="hidden border-white/15 bg-white/5 text-white sm:inline-flex" onClick={() => setTab('signup')}>
              Open UK Account
            </Button>
            <Button variant="lime" size="sm" onClick={() => setTab('login')}>Sign In</Button>
          </div>
        </header>

        {/* Hero Section */}
        <section className="my-10 grid items-start gap-10 lg:grid-cols-12">
          <motion.div initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} className="space-y-6 pt-2 lg:col-span-7">
            <span className="inline-flex items-center gap-2 rounded-full border border-brand-lime/30 bg-brand-lime/10 px-3.5 py-1.5 text-[11px] font-bold text-brand-lime">
              FSCS Protected up to £85,000 · Open Banking UK Ready
            </span>
            <h1 className="text-4xl font-extrabold leading-[1.06] tracking-tight sm:text-5xl lg:text-6xl">
              Private UK banking, <span className="text-brand-lime">built</span> for speed and control.
            </h1>
            <p className="max-w-xl text-sm text-neutral-300 sm:text-base">
              Open a UK GBP current account online in minutes, connect existing Barclays, Monzo, or Starling accounts via Open Banking, and track every pound with crisp radial expense intelligence.
            </p>
            <div className="flex flex-wrap gap-3">
              <Button variant="lime" size="lg" onClick={() => setTab('signup')}>
                Create Bank Account Online <ArrowRight className="size-4" />
              </Button>
              <Button variant="outline" size="lg" className="border-white/15 bg-white/5 text-white hover:bg-white/10" onClick={() => setTab('link')}>
                Link Existing UK Bank
              </Button>
            </div>
            <div className="grid grid-cols-2 gap-3 pt-3 sm:grid-cols-4">
              {[['£85k', 'FSCS Protection'], ['4.80%', 'AER UK Pots'], ['0.0%', 'GBP/EUR FX Fee'], ['< 2s', 'Faster Payments']].map(([v, l]) => (
                <div key={l} className="rounded-2xl border border-white/10 bg-white/5 p-3.5 backdrop-blur-sm">
                  <div className="font-mono text-lg font-extrabold text-brand-lime">{v}</div>
                  <div className="mt-0.5 text-[11px] text-neutral-400">{l}</div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Auth Gate Card with Dedicated Login Footer */}
          <motion.div initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.08 }} className="overflow-hidden rounded-[2rem] border border-white/15 bg-brand-white text-brand-black shadow-2xl lg:col-span-5">
            <div className="p-6">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <h2 className="text-lg font-extrabold">
                    {tab === 'login' ? 'Sign In Required' : tab === 'signup' ? 'Open UK Bank Account' : 'Link Existing UK Bank'}
                  </h2>
                  <p className="text-[11px] text-neutral-500">Authenticate to unlock your UK banking workspace</p>
                </div>
                <div className="flex rounded-full bg-brand-beige p-1 text-[11px] font-bold">
                  {(['login', 'signup', 'link'] as const).map((t) => (
                    <button key={t} type="button" onClick={() => setTab(t)} className={`rounded-full px-2.5 py-1 ${tab === t ? 'bg-brand-black text-brand-lime' : 'text-neutral-600'}`}>
                      {t === 'signup' ? 'Open Account' : t === 'link' ? 'Link Bank' : 'Sign In'}
                    </button>
                  ))}
                </div>
              </div>

              {tab === 'login' && (
                <div className="mt-4 space-y-3">
                  <form onSubmit={handleCredsLogin} className="space-y-2.5">
                    <div className="flex justify-between text-[11px]">
                      <span className="font-bold text-neutral-700">Username or Email</span>
                      <button type="button" onClick={() => { setUsername('admin'); setPassword('admin'); }} className="font-mono text-[11px] font-bold text-emerald-700 hover:underline">
                        Use default: admin / admin
                      </button>
                    </div>
                    <Input value={username} onChange={(e) => setUsername(e.target.value)} placeholder="admin" required />
                    <div className="relative">
                      <Input type={showLoginPw ? 'text' : 'password'} value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Password" required />
                      <button type="button" onClick={() => setShowLoginPw((v) => !v)} className="absolute top-1/2 right-3 -translate-y-1/2 text-neutral-400">
                        {showLoginPw ? <EyeOff className="size-3.5" /> : <Eye className="size-3.5" />}
                      </button>
                    </div>
                    {error && <p className="rounded-xl bg-red-50 px-3 py-1.5 text-xs font-semibold text-red-600">{error}</p>}
                    <Button type="submit" className="w-full">Sign In to Dashboard <ArrowRight className="size-4" /></Button>
                  </form>
                  <div className="grid grid-cols-3 gap-1.5">
                    {(['user', 'client', 'developer'] as UserRole[]).map((r) => (
                      <button key={r} type="button" onClick={async () => { await loginDemo(r); transitionTo(r === 'client' ? '/client-portal' : r === 'developer' ? '/dev-console' : '/dashboard', `Opening ${r} workspace...`); }} className="rounded-xl bg-brand-beige py-2 text-[11px] font-bold capitalize hover:bg-brand-lime">
                        Demo {r}
                      </button>
                    ))}
                  </div>
                  <Button variant="outline" className="w-full" onClick={async () => { await loginGoogle({ name: 'Priya Patel', email: 'priya.patel.uk@gmail.com', phone: '+44 7700 900771', role: 'user' }); transitionTo('/dashboard', 'Authenticating with Google UK...'); }}>
                    Continue with Google
                  </Button>
                </div>
              )}

              {tab === 'signup' && (
                <form onSubmit={handleSignup} className="mt-4 space-y-2.5">
                  <div className="grid grid-cols-2 gap-2">
                    <Input value={name} onChange={(e) => setName(e.target.value)} placeholder="Full Legal Name" required />
                    <select value={role} onChange={(e) => setRole(e.target.value as UserRole)} className="h-10 rounded-2xl border border-black/10 bg-white px-3 text-xs font-semibold">
                      <option value="user">Personal Current</option>
                      <option value="client">Client Wealth</option>
                      <option value="developer">Developer Access</option>
                    </select>
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    <Input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="UK Email" required />
                    <Input value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="+44 7700 900412" required />
                  </div>
                  <div className="relative">
                    <Input type={showSignupPw ? 'text' : 'password'} value={signupPw} onChange={(e) => { setSignupPw(e.target.value); setPwErr(false); }} placeholder="Strong Password (e.g. FinPulse#2026)" required />
                    <button type="button" onClick={() => setShowSignupPw((v) => !v)} className="absolute top-1/2 right-3 -translate-y-1/2 text-neutral-400">
                      {showSignupPw ? <EyeOff className="size-3.5" /> : <Eye className="size-3.5" />}
                    </button>
                  </div>
                  <div className="grid grid-cols-4 gap-1">
                    {[0, 1, 2, 3].map((i) => (
                      <span key={i} className={`h-1.5 rounded-full transition-colors ${i < pwCheck.score ? 'bg-emerald-500' : 'bg-black/10'}`} />
                    ))}
                  </div>
                  <div className="grid grid-cols-2 gap-1 text-[11px]">
                    <span className={pwCheck.rules.len ? 'font-bold text-emerald-700' : 'text-neutral-500'}>{pwCheck.rules.len ? '✓' : '○'} 8+ characters</span>
                    <span className={pwCheck.rules.case ? 'font-bold text-emerald-700' : 'text-neutral-500'}>{pwCheck.rules.case ? '✓' : '○'} Upper &amp; lowercase</span>
                    <span className={pwCheck.rules.num ? 'font-bold text-emerald-700' : 'text-neutral-500'}>{pwCheck.rules.num ? '✓' : '○'} At least 1 number</span>
                    <span className={pwCheck.rules.sym ? 'font-bold text-emerald-700' : 'text-neutral-500'}>{pwCheck.rules.sym ? '✓' : '○'} Special symbol (!@#$)</span>
                  </div>
                  <div className="flex items-center justify-between rounded-xl bg-brand-beige px-3 py-2 text-[11px]">
                    <span className="font-semibold">Assigned Account ID</span>
                    <span className="font-mono font-extrabold">{liveUniqueId}</span>
                  </div>
                  {pwErr && <p className="text-xs font-semibold text-red-600">Password must meet all 4 security criteria.</p>}
                  <Button type="submit" className="w-full">Open UK Bank Account Online</Button>
                </form>
              )}

              {tab === 'link' && (
                <form onSubmit={handleLinkBank} className="mt-4 space-y-2.5">
                  <select value={bank} onChange={(e) => setBank(e.target.value)} className="h-10 w-full rounded-2xl border border-black/10 bg-white px-3 text-xs font-semibold">
                    {['Barclays UK', 'Monzo Bank', 'Starling Bank', 'HSBC UK', 'Lloyds Bank', 'NatWest UK'].map((b) => <option key={b}>{b}</option>)}
                  </select>
                  <div className="grid grid-cols-2 gap-2">
                    <Input value={sortCode} onChange={(e) => setSortCode(e.target.value)} placeholder="Sort Code" required />
                    <Input value={accNo} onChange={(e) => setAccNo(e.target.value)} placeholder="8-Digit Account No." required />
                  </div>
                  <Button type="submit" variant="lime" className="w-full">Verify &amp; Link UK Account</Button>
                </form>
              )}
            </div>

            {/* Dedicated Login Footer */}
            <div className="border-t border-black/10 bg-brand-beige/75 px-6 py-3.5 text-[11px] text-neutral-600">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="flex items-center gap-1.5 font-semibold text-brand-black"><ShieldCheck className="size-3.5 text-emerald-700" /> TLS 1.3 · UK GDPR · Strong Auth</span>
                <div className="flex gap-3 font-semibold">
                  <button type="button" onClick={() => dispatch(openLegalModal('privacy'))} className="underline">Privacy</button>
                  <button type="button" onClick={() => dispatch(openLegalModal('terms'))} className="underline">Terms</button>
                  <button type="button" onClick={() => dispatch(openLegalModal('cookies'))} className="underline">Cookies</button>
                </div>
              </div>
              <p className="mt-1.5 text-[11px] text-neutral-500">© 2026 FinPulse UK Technologies Ltd. All rights reserved.</p>
            </div>
          </motion.div>
        </section>

        {/* Feature Bento Section */}
        <motion.section id="features" initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="my-10 space-y-5">
          <h2 className="text-2xl font-extrabold tracking-tight sm:text-3xl">Everything you need from a flagship UK bank</h2>
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            {[
              { icon: Zap, title: 'Instant Faster Payments', desc: 'Send and receive up to £250,000 across UK Sort Codes in under two seconds.' },
              { icon: PieChart, title: 'Radial Spend Intelligence', desc: 'Visualise TfL, groceries, utilities, and ISA contributions in one crisp 2D blob chart.' },
              { icon: Link2, title: 'Open Banking Aggregation', desc: 'Link Barclays, Monzo, Starling, HSBC UK, and NatWest into a single GBP balance.' },
              { icon: Shield, title: 'UK ISA & Corporate Escrows', desc: 'Track your £20,000 tax-free ISA allowance or manage segregated HMRC VAT reserves.' },
            ].map(({ icon: Icon, title, desc }) => (
              <div key={title} className="rounded-3xl border border-white/10 bg-white/5 p-5 backdrop-blur-md transition hover:-translate-y-1 hover:border-brand-lime/40">
                <div className="flex size-10 items-center justify-center rounded-2xl bg-brand-lime text-brand-black"><Icon className="size-5" /></div>
                <h3 className="mt-4 text-sm font-extrabold">{title}</h3>
                <p className="mt-1.5 text-xs leading-relaxed text-neutral-400">{desc}</p>
              </div>
            ))}
          </div>
        </motion.section>

        {/* 3-Step Onboarding Section */}
        <section id="onboarding" className="my-8 rounded-[2rem] border border-white/10 bg-white/5 p-6 backdrop-blur-md sm:p-8">
          <div className="grid gap-4 sm:grid-cols-3">
            {[
              ['01 / VERIFY', 'Create Secure Profile', 'Register with UK email, mobile, and a strong password to generate your Account ID.'],
              ['02 / ISSUE', 'Instant Sort Code', 'Receive a dedicated UK Sort Code & Account Number plus virtual debit cards.'],
              ['03 / CONNECT', 'Link UK Banks', 'Connect existing UK current accounts via Open Banking for unified cashflow.'],
            ].map(([step, title, desc]) => (
              <div key={step} className="rounded-2xl border border-white/10 bg-black/50 p-4">
                <p className="font-mono text-xs font-bold text-brand-lime">{step}</p>
                <p className="mt-2 text-sm font-extrabold">{title}</p>
                <p className="mt-1 text-[11px] text-neutral-400">{desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Security Banner */}
        <section id="security" className="mb-8 flex flex-wrap items-center justify-between gap-4 rounded-3xl border border-brand-lime/25 bg-brand-lime/10 px-6 py-5">
          <div className="flex items-center gap-3.5">
            <div className="flex size-11 items-center justify-center rounded-2xl bg-brand-lime text-brand-black"><Lock className="size-5" /></div>
            <div>
              <p className="text-sm font-extrabold">Bank-Grade UK Security &amp; Data Protection</p>
              <p className="text-xs text-neutral-300">TLS 1.3 encryption, UK GDPR compliance, and FSCS-eligible custody up to £85,000.</p>
            </div>
          </div>
          <Button variant="lime" size="sm" onClick={() => dispatch(openLegalModal('privacy'))}>Read UK GDPR Policy</Button>
        </section>

        {/* Full Landing Footer */}
        <footer className="border-t border-white/10 pt-6 pb-4 text-xs text-neutral-400">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <p>© 2026 FinPulse UK Technologies Ltd. All rights reserved. Registered in England &amp; Wales (Company No. 14928371) · 25 Cabot Square, Canary Wharf, London E14 4QZ.</p>
            <div className="flex gap-4 font-semibold">
              <button type="button" onClick={() => dispatch(openLegalModal('privacy'))} className="hover:text-brand-lime">Privacy Policy</button>
              <button type="button" onClick={() => dispatch(openLegalModal('cookies'))} className="hover:text-brand-lime">Cookies</button>
              <button type="button" onClick={() => dispatch(openLegalModal('terms'))} className="hover:text-brand-lime">Terms &amp; FSCS</button>
            </div>
          </div>
        </footer>
      </div>
    </div>
  );
}
