import { useState } from 'react';
import { motion } from 'framer-motion';
import { Send, Plus, X } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { StaticBlobRadialChart } from '@/components/charts/StaticBlobRadialChart';
import { SpendingPatternsChart } from '@/components/charts/SpendingPatternsChart';
import { TransactionsDataTable } from '@/components/dashboard/TransactionsDataTable';
import { useFinancialAnalytics } from '@/hooks/useFinancialAnalytics';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import {
  addBalanceDelta,
  executeQuickTransferThunk,
  topUpSavingsPot,
  updateBudgetLimit,
} from '@/store/slices/financeSlice';
import { addLinkedCard, toggleFreezeCard } from '@/store/slices/cardsSlice';
import { pushToast, setAddCardModalOpen } from '@/store/slices/uiSlice';
import { formatGBP } from '@/lib/currency';

export function UserDashboardPage() {
  const dispatch = useAppDispatch();
  const { transactions, windRose, totalBalance, monthlyIncome, monthlySpend, savingsRate } = useFinancialAnalytics();
  const cards = useAppSelector((s) => s.cards.items);
  const pots = useAppSelector((s) => s.finance.pots);
  const contacts = useAppSelector((s) => s.finance.quickContacts);
  const { privacyHidden, addCardModalOpen } = useAppSelector((s) => s.ui);

  const [selectedCategory, setSelectedCategory] = useState<string | undefined>(undefined);
  const [revealPan, setRevealPan] = useState(false);
  const [budgetTab, setBudgetTab] = useState<'budgets' | 'pots'>('budgets');

  const [recipient, setRecipient] = useState('Charlotte Davies');
  const [sortCode, setSortCode] = useState('20-45-18');
  const [accountNumber, setAccountNumber] = useState('88291044');
  const [amount, setAmount] = useState('150');
  const [reference, setReference] = useState('London Flat Share');

  const [cardBank, setCardBank] = useState('HSBC UK Advance');
  const [cardNetwork, setCardNetwork] = useState<'Visa' | 'Mastercard'>('Visa');
  const [cardVariant, setCardVariant] = useState<'obsidian' | 'lime' | 'beige'>('obsidian');
  const [cardBalance, setCardBalance] = useState('4500');
  const [cardLast4, setCardLast4] = useState('6192');

  const filteredTx = selectedCategory ? transactions.filter((t) => t.category === selectedCategory) : transactions;
  const blurCls = privacyHidden ? 'blur-sm select-none' : '';

  const handleTransfer = (e: React.FormEvent) => {
    e.preventDefault();
    const numeric = Number(amount);
    if (!recipient.trim() || Number.isNaN(numeric) || numeric <= 0) return;
    dispatch(executeQuickTransferThunk({ recipient, sortCode, accountNumber, amount: numeric, reference }));
    dispatch(pushToast(`Sent ${formatGBP(numeric)} to ${recipient}`));
    setAmount('');
  };

  const handleAddCard = (e: React.FormEvent) => {
    e.preventDefault();
    const bal = Number(cardBalance) || 0;
    dispatch(
      addLinkedCard({
        holderName: 'Oliver Kensington',
        bankName: cardBank,
        network: cardNetwork,
        last4: cardLast4,
        expiry: '10/29',
        balance: bal,
        limit: 15000,
        variant: cardVariant,
      })
    );
    dispatch(addBalanceDelta(bal));
    dispatch(setAddCardModalOpen(false));
    dispatch(pushToast(`Added ${cardBank} (•••• ${cardLast4})`));
  };

  return (
    <div className="space-y-5">
      {/* KPI Row */}
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {[
          { label: 'Total UK Balance', value: formatGBP(totalBalance), sub: 'FSCS Protected · 3 UK Accounts', badge: '+6.4%', accent: true },
          { label: 'Monthly Inflow', value: formatGBP(monthlyIncome), sub: 'Next credit expected 28 Nov', badge: 'Faster Pay', accent: false },
          { label: 'Monthly Spend', value: formatGBP(monthlySpend), sub: 'Across 6 UK budget envelopes', badge: 'On Track', accent: false },
          { label: 'UK ISA Savings Rate', value: `${savingsRate}%`, sub: '£14,200 / £20,000 FY allowance', badge: 'Tax-Free', accent: false },
        ].map((kpi) => (
          <motion.div key={kpi.label} whileHover={{ y: -4 }} transition={{ type: 'spring', stiffness: 320 }}>
            <Card className={kpi.accent ? 'bg-brand-black text-brand-white' : ''}>
              <CardContent className="pt-5">
                <div className="flex items-center justify-between">
                  <p className="text-xs opacity-70">{kpi.label}</p>
                  <span className={`rounded-full px-2.5 py-0.5 text-[11px] font-bold ${kpi.accent ? 'bg-brand-lime/20 text-brand-lime' : 'bg-brand-lime text-brand-black'}`}>
                    {kpi.badge}
                  </span>
                </div>
                <p className={`mt-3 font-mono text-2xl font-extrabold tracking-tight sm:text-3xl ${kpi.accent ? 'text-brand-lime' : ''} ${blurCls}`}>
                  {kpi.value}
                </p>
                <p className="mt-2 text-[11px] opacity-65">{kpi.sub}</p>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>

      {/* Charts Row: 2D Static Blob Radial + Recharts Cashflow Bar */}
      <div className="grid items-stretch gap-5 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <StaticBlobRadialChart
            data={windRose}
            selectedCategory={selectedCategory}
            onSelectCategory={(cat) => {
              setSelectedCategory((prev) => (prev === cat ? undefined : cat));
              dispatch(pushToast(`Filtered ledger: ${cat}`));
            }}
          />
        </div>
        <div className="lg:col-span-7">
          <SpendingPatternsChart />
        </div>
      </div>

      {/* Middle Row: 3D-Tilt UK Cards + Quick Transfer + Budgets/Pots Progress Bars */}
      <div className="grid items-stretch gap-5 lg:grid-cols-12">
        <Card className="theme-card-hover flex flex-col justify-between lg:col-span-4">
          <CardHeader className="flex-row items-center justify-between">
            <CardTitle>My Cards</CardTitle>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setRevealPan((r) => !r)}
                className="rounded-full bg-brand-beige px-2.5 py-1 text-[11px] font-bold text-brand-black hover:bg-brand-lime"
              >
                {revealPan ? 'Hide PAN' : 'Reveal PAN'}
              </button>
              <span className="rounded-full bg-brand-black px-2.5 py-1 text-[11px] font-bold text-brand-lime">
                {cards.filter((c) => !c.frozen).length} Active
              </span>
            </div>
          </CardHeader>
          <CardContent className="space-y-3">
            {cards.slice(0, 3).map((card) => (
              <motion.div
                key={card.id}
                whileHover={{ y: -3, scale: 1.01 }}
                className={`rounded-2xl p-4 transition ${
                  card.variant === 'lime'
                    ? 'bg-brand-lime text-brand-black'
                    : card.variant === 'obsidian'
                      ? 'bg-brand-black text-brand-white'
                      : 'bg-brand-beige text-brand-black'
                } ${card.frozen ? 'opacity-50 grayscale' : ''}`}
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-extrabold">{card.bankName}</span>
                  <span className="text-[11px] font-bold uppercase opacity-80">{card.network}</span>
                </div>
                <p className="mt-2.5 font-mono text-[11px] tracking-widest opacity-80">
                  {revealPan ? `${card.pan} · CVV ${card.cvv}` : `•••• •••• •••• ${card.last4}`}
                </p>
                <div className="mt-2.5 flex items-end justify-between">
                  <div>
                    <p className="text-[11px] opacity-65">Exp {card.expiry}</p>
                    <p className={`font-mono text-lg font-extrabold ${blurCls}`}>{formatGBP(card.balance)}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      dispatch(toggleFreezeCard(card.id));
                      dispatch(pushToast(`${card.bankName} ${card.frozen ? 'unfrozen' : 'frozen'}`));
                    }}
                    className="rounded-full bg-black/15 px-3 py-1 text-[11px] font-bold hover:bg-black/25"
                  >
                    {card.frozen ? 'Unfreeze' : 'Freeze'}
                  </button>
                </div>
              </motion.div>
            ))}
          </CardContent>
        </Card>

        <Card className="theme-card-hover flex flex-col justify-between lg:col-span-4">
          <CardHeader className="flex-row items-center justify-between">
            <CardTitle>Quick Transfer</CardTitle>
            <span className="rounded-full bg-brand-lime px-2.5 py-0.5 text-[11px] font-extrabold text-brand-black">Instant FPS</span>
          </CardHeader>
          <CardContent>
            <div className="mb-3 flex gap-2 overflow-x-auto pb-1">
              {contacts.map((c) => (
                <button
                  key={c.id}
                  type="button"
                  onClick={() => {
                    setRecipient(c.name);
                    setSortCode(c.sortCode);
                    setAccountNumber(c.accountNumber);
                  }}
                  className="flex shrink-0 items-center gap-1.5 rounded-full bg-brand-beige px-2.5 py-1 text-xs font-bold text-brand-black hover:bg-brand-lime"
                >
                  <span className="flex size-5 items-center justify-center rounded-full bg-brand-black text-[11px] text-brand-lime">{c.initials}</span>
                  <span>{c.name.split(' ')[0]}</span>
                </button>
              ))}
            </div>
            <form onSubmit={handleTransfer} className="space-y-2.5">
              <Input value={recipient} onChange={(e) => setRecipient(e.target.value)} placeholder="Payee Name" required />
              <div className="grid grid-cols-2 gap-2">
                <Input value={sortCode} onChange={(e) => setSortCode(e.target.value)} placeholder="Sort Code" required />
                <Input value={accountNumber} onChange={(e) => setAccountNumber(e.target.value)} placeholder="Account No." required />
              </div>
              <div className="grid grid-cols-2 gap-2">
                <Input type="number" value={amount} onChange={(e) => setAmount(e.target.value)} placeholder="£ GBP" required />
                <Input value={reference} onChange={(e) => setReference(e.target.value)} placeholder="Reference" />
              </div>
              <Button type="submit" variant="lime" className="w-full">
                <Send className="size-4" /> Send GBP Now
              </Button>
            </form>
          </CardContent>
        </Card>

        <Card className="theme-card-hover flex flex-col justify-between lg:col-span-4">
          <CardHeader className="flex-row items-center justify-between gap-2">
            <CardTitle>{budgetTab === 'budgets' ? 'Budgets' : 'UK Pots'}</CardTitle>
            <div className="flex shrink-0 rounded-full bg-brand-beige p-0.5 text-[11px] font-bold dark:bg-neutral-800">
              <button type="button" onClick={() => setBudgetTab('budgets')} className={`rounded-full px-3 py-1 ${budgetTab === 'budgets' ? 'bg-brand-black text-brand-lime' : 'text-neutral-600 dark:text-neutral-300'}`}>Budgets</button>
              <button type="button" onClick={() => setBudgetTab('pots')} className={`rounded-full px-3 py-1 ${budgetTab === 'pots' ? 'bg-brand-black text-brand-lime' : 'text-neutral-600 dark:text-neutral-300'}`}>UK Pots</button>
            </div>
          </CardHeader>
          <CardContent className="space-y-3.5">
            {budgetTab === 'budgets' ? (
              windRose.map((b) => {
                const pct = Math.min(100, Math.round((b.spent / Math.max(b.limit, 1)) * 100));
                return (
                  <div key={b.id} className="space-y-1.5">
                    <div className="flex justify-between text-xs">
                      <span className="font-bold">{b.category}</span>
                      <span className="font-mono text-[11px] text-(--text-muted)">
                        {formatGBP(b.spent)} / <strong>{formatGBP(b.limit)}</strong> ({pct}%)
                      </span>
                    </div>
                    <div className="h-2 w-full overflow-hidden rounded-full bg-brand-beige dark:bg-neutral-800">
                      <motion.div
                        initial={false}
                        animate={{ width: `${pct}%` }}
                        transition={{ type: 'spring', stiffness: 180, damping: 24 }}
                        className={`h-full rounded-full ${pct > 90 ? 'bg-red-500' : 'bg-brand-lime'}`}
                      />
                    </div>
                    <input
                      type="range"
                      min={150}
                      max={2500}
                      step={50}
                      value={b.limit}
                      onChange={(e) => dispatch(updateBudgetLimit({ id: b.id, limit: Number(e.target.value) }))}
                      className="h-1.5 w-full cursor-pointer accent-brand-lime"
                    />
                  </div>
                );
              })
            ) : (
              pots.map((pot) => {
                const pct = Math.min(100, Math.round((pot.saved / pot.target) * 100));
                return (
                  <div key={pot.id} className="rounded-2xl bg-brand-beige/60 p-3.5 dark:bg-white/5">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-xs font-extrabold">{pot.name}</p>
                        <p className="text-[11px] text-(--text-muted)">{pot.rate} · {pct}% funded</p>
                      </div>
                      <Button
                        size="sm"
                        onClick={() => {
                          dispatch(topUpSavingsPot({ id: pot.id, amount: 50 }));
                          dispatch(pushToast(`Added £50.00 to ${pot.name}`));
                        }}
                      >
                        +£50
                      </Button>
                    </div>
                    <div className="mt-2.5 h-2 w-full overflow-hidden rounded-full bg-black/10 dark:bg-white/10">
                      <motion.div animate={{ width: `${pct}%` }} className="h-full rounded-full bg-brand-lime" />
                    </div>
                    <div className="mt-1.5 flex justify-between font-mono text-[11px] font-semibold">
                      <span className={blurCls}>{formatGBP(pot.saved)}</span>
                      <span className="opacity-60">Goal {formatGBP(pot.target)}</span>
                    </div>
                  </div>
                );
              })
            )}
          </CardContent>
        </Card>
      </div>

      {/* TanStack Table Transactions Ledger */}
      <TransactionsDataTable data={filteredTx} />

      {/* Add Card Modal */}
      {addCardModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm">
          <Card className="w-full max-w-md bg-brand-white dark:bg-neutral-900">
            <CardHeader className="flex-row items-center justify-between">
              <CardTitle>Link UK Card</CardTitle>
              <button type="button" onClick={() => dispatch(setAddCardModalOpen(false))} className="rounded-full p-1.5 hover:bg-black/5">
                <X className="size-4" />
              </button>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleAddCard} className="space-y-3">
                <Input value={cardBank} onChange={(e) => setCardBank(e.target.value)} placeholder="UK Bank Name" required />
                <div className="grid grid-cols-2 gap-2">
                  <select value={cardNetwork} onChange={(e) => setCardNetwork(e.target.value as 'Visa' | 'Mastercard')} className="h-10 rounded-2xl border border-(--border-subtle) bg-(--surface-elevated) px-3 text-xs font-semibold">
                    <option value="Visa">Visa</option>
                    <option value="Mastercard">Mastercard</option>
                  </select>
                  <select value={cardVariant} onChange={(e) => setCardVariant(e.target.value as 'obsidian' | 'lime' | 'beige')} className="h-10 rounded-2xl border border-(--border-subtle) bg-(--surface-elevated) px-3 text-xs font-semibold">
                    <option value="obsidian">Obsidian Black</option>
                    <option value="lime">Lime Green</option>
                    <option value="beige">Warm Beige</option>
                  </select>
                </div>
                <div className="grid grid-cols-2 gap-2">
                  <Input type="number" value={cardBalance} onChange={(e) => setCardBalance(e.target.value)} placeholder="Balance (£)" required />
                  <Input maxLength={4} value={cardLast4} onChange={(e) => setCardLast4(e.target.value)} placeholder="Last 4" required />
                </div>
                <Button type="submit" variant="lime" className="w-full"><Plus className="size-4" /> Add Card</Button>
              </form>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  );
}
