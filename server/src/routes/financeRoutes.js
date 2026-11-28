import { Router } from 'express';
import { ukSeedData } from '../data/ukSeedData.js';

export const financeRouter = Router();

financeRouter.get('/uk-rates', (_req, res) => {
  res.json({ gbpUsd: 1.27, gbpEur: 1.19, boeBaseRate: 4.5 });
});

financeRouter.post('/transfers', (req, res) => {
  const { recipient, sortCode, amount, reference } = req.body || {};
  if (!recipient || !amount || Number(amount) <= 0) {
    return res.status(400).json({ message: 'Valid recipient and positive GBP amount are required.' });
  }
  const tx = {
    id: `tx-fps-${Date.now()}`,
    merchant: recipient,
    category: 'Payroll',
    amount: -Math.abs(Number(amount)),
    currency: 'GBP',
    status: 'Completed',
    date: new Date().toISOString().slice(0, 10),
    reference: reference || `FPS ${sortCode || '20-45-18'}`,
    accountType: 'Personal',
  };
  ukSeedData.transactions.unshift(tx);
  ukSeedData.totalBalance += tx.amount;
  res.status(201).json(tx);
});
