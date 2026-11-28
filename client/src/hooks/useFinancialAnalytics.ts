import { useMemo } from 'react';
import { useAppSelector } from '@/store/hooks';
import { selectAllTransactions, selectWindRoseExpenseData } from '@/store/slices/financeSlice';

export function useFinancialAnalytics() {
  const transactions = useAppSelector(selectAllTransactions);
  const windRose = useAppSelector(selectWindRoseExpenseData);
  const totalBalance = useAppSelector((s) => s.finance.totalBalance);
  const monthlyIncome = useAppSelector((s) => s.finance.monthlyIncome);
  const monthlySpend = useAppSelector((s) => s.finance.monthlySpend);

  const savingsRate = useMemo(() => {
    if (monthlyIncome <= 0) return 0;
    return Math.max(0, Math.round(((monthlyIncome - monthlySpend) / monthlyIncome) * 100));
  }, [monthlyIncome, monthlySpend]);

  return { transactions, windRose, totalBalance, monthlyIncome, monthlySpend, savingsRate };
}
