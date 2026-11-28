export const ukSeedData = {
  totalBalance: 67611.3,
  monthlyIncome: 12450.0,
  monthlySpend: 3615.0,
  savingsRate: 71,
  transactions: [
    { id: 'tx-101', merchant: 'Transport for London (TfL)', category: 'Transport', amount: -148.6, currency: 'GBP', status: 'Completed', date: '2026-11-26', reference: 'Oyster Auto Top-Up', accountType: 'Personal' },
    { id: 'tx-102', merchant: 'Waitrose & Partners Canary Wharf', category: 'Groceries', amount: -284.4, currency: 'GBP', status: 'Completed', date: '2026-11-25', reference: 'Weekly Groceries', accountType: 'Personal' },
    { id: 'tx-103', merchant: 'Octopus Energy UK', category: 'Utilities', amount: -192.15, currency: 'GBP', status: 'Completed', date: '2026-11-24', reference: 'Direct Debit Tariff', accountType: 'Personal' },
    { id: 'tx-104', merchant: 'Vanguard UK Stocks & Shares ISA', category: 'Investments', amount: -1250.0, currency: 'GBP', status: 'Completed', date: '2026-11-20', reference: 'FTSE Global All Cap', accountType: 'Personal' }
  ],
  budgets: [
    { id: 'b-1', category: 'Groceries', spent: 640, limit: 850, color: '#c6ef4e' },
    { id: 'b-2', category: 'Transport', spent: 310, limit: 400, color: '#000000' },
    { id: 'b-3', category: 'Utilities', spent: 285, limit: 350, color: '#737373' },
    { id: 'b-4', category: 'Dining', spent: 410, limit: 500, color: '#a3d929' },
    { id: 'b-5', category: 'Travel', spent: 720, limit: 1200, color: '#404040' },
    { id: 'b-6', category: 'Investments', spent: 1250, limit: 1666, color: '#c6ef4e' }
  ]
};
