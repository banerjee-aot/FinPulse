import {
  createAsyncThunk,
  createEntityAdapter,
  createSelector,
  createSlice,
  type PayloadAction,
} from "@reduxjs/toolkit";
import { executeGraphQL, UK_DASHBOARD_QUERY } from "@/services/graphqlClient";
import { axiosClient } from "@/services/axiosClient";
import type {
  BudgetCategory,
  ClientPortfolio,
  QuickContact,
  ReduxAuditEntry,
  SavingsPot,
  UkTransaction,
  UserRole,
} from "@/types/finance";
import type { RootState } from "@/store/store";

const transactionsAdapter = createEntityAdapter<UkTransaction>({
  sortComparer: (a, b) => b.date.localeCompare(a.date),
});

const INITIAL_TRANSACTIONS: UkTransaction[] = [
  {
    id: "tx-101",
    merchant: "Transport for London (TfL)",
    category: "Transport",
    amount: -148.6,
    currency: "GBP",
    status: "Completed",
    date: "2026-11-26",
    reference: "Oyster Auto Top-Up",
    accountType: "Personal",
    cardLast4: "4821",
  },
  {
    id: "tx-102",
    merchant: "Waitrose & Partners Canary Wharf",
    category: "Groceries",
    amount: -284.4,
    currency: "GBP",
    status: "Completed",
    date: "2026-11-25",
    reference: "Weekly Groceries",
    accountType: "Personal",
    cardLast4: "9034",
  },
  {
    id: "tx-103",
    merchant: "Octopus Energy UK",
    category: "Utilities",
    amount: -192.15,
    currency: "GBP",
    status: "Completed",
    date: "2026-11-24",
    reference: "Direct Debit Tariff",
    accountType: "Personal",
    cardLast4: "4821",
  },
  {
    id: "tx-104",
    merchant: "British Airways LHR-EDI",
    category: "Travel",
    amount: -420.0,
    currency: "GBP",
    status: "Completed",
    date: "2026-11-22",
    reference: "Club Europe Return",
    accountType: "Personal",
    cardLast4: "4821",
  },
  {
    id: "tx-105",
    merchant: "Vanguard UK Stocks & Shares ISA",
    category: "Investments",
    amount: -1250.0,
    currency: "GBP",
    status: "Completed",
    date: "2026-11-20",
    reference: "FTSE Global All Cap",
    accountType: "Personal",
    cardLast4: "4821",
  },
  {
    id: "tx-106",
    merchant: "Dishoom Shoreditch",
    category: "Dining",
    amount: -96.5,
    currency: "GBP",
    status: "Completed",
    date: "2026-11-19",
    reference: "Team Dinner",
    accountType: "Personal",
    cardLast4: "9034",
  },
  {
    id: "tx-107",
    merchant: "HMRC VAT Quarterly Settlement",
    category: "Tax",
    amount: -3480.0,
    currency: "GBP",
    status: "Scheduled",
    date: "2026-11-28",
    reference: "VRN-GB84920192",
    accountType: "Client Escrow",
    cardLast4: "7712",
  },
  {
    id: "tx-108",
    merchant: "Canary Wharf Advisory Retainer",
    category: "Payroll",
    amount: 8950.0,
    currency: "GBP",
    status: "Completed",
    date: "2026-11-18",
    reference: "FPS-IN-2026-11",
    accountType: "Client Escrow",
    cardLast4: "7712",
  },
];

const INITIAL_BUDGETS: BudgetCategory[] = [
  {
    id: "b-1",
    category: "Investments",
    spent: 1250,
    limit: 1666,
    color: "#c6ef4e",
  },
  { id: "b-2", category: "Travel", spent: 720, limit: 1200, color: "#121212" },
  {
    id: "b-3",
    category: "Groceries",
    spent: 640,
    limit: 850,
    color: "#eaecdf",
  },
  { id: "b-4", category: "Dining", spent: 410, limit: 500, color: "#d9f682" },
  {
    id: "b-5",
    category: "Transport",
    spent: 310,
    limit: 400,
    color: "#3a3c37",
  },
  {
    id: "b-6",
    category: "Utilities",
    spent: 285,
    limit: 350,
    color: "#ffffff",
  },
];

const INITIAL_POTS: SavingsPot[] = [
  {
    id: "p-1",
    name: "Stocks & Shares ISA",
    saved: 14200,
    target: 20000,
    rate: "Tax-Free",
  },
  {
    id: "p-2",
    name: "Lake District Retreat",
    saved: 1850,
    target: 2500,
    rate: "4.6% AER",
  },
  {
    id: "p-3",
    name: "HMRC Tax Buffer",
    saved: 6400,
    target: 8000,
    rate: "4.8% AER",
  },
];

const INITIAL_CLIENTS: ClientPortfolio[] = [
  {
    id: "cl-1",
    name: "Thames Logistics Ltd",
    aum: 482000,
    vatReserve: 42500,
    yieldRate: "5.1%",
    status: "Active",
  },
  {
    id: "cl-2",
    name: "Kensington BioLabs PLC",
    aum: 1240000,
    vatReserve: 118400,
    yieldRate: "6.4%",
    status: "Active",
  },
  {
    id: "cl-3",
    name: "Edinburgh Renewables LLP",
    aum: 695000,
    vatReserve: 61200,
    yieldRate: "5.8%",
    status: "Review",
  },
  {
    id: "cl-4",
    name: "Mayfair Property Trust",
    aum: 940000,
    vatReserve: 84000,
    yieldRate: "4.9%",
    status: "Active",
  },
];

const INITIAL_CONTACTS: QuickContact[] = [
  {
    id: "c-1",
    name: "Charlotte Davies",
    initials: "CD",
    sortCode: "20-45-18",
    accountNumber: "88291044",
    bank: "Barclays UK",
  },
  {
    id: "c-2",
    name: "Liam Patel",
    initials: "LP",
    sortCode: "04-00-04",
    accountNumber: "44910283",
    bank: "Monzo",
  },
  {
    id: "c-3",
    name: "Eleanor Wright",
    initials: "EW",
    sortCode: "60-83-71",
    accountNumber: "19204851",
    bank: "Starling",
  },
  {
    id: "c-4",
    name: "HMRC Shipley",
    initials: "HM",
    sortCode: "08-32-10",
    accountNumber: "12001039",
    bank: "Citibank UK",
  },
];

export const fetchUkDashboardGraphQL = createAsyncThunk(
  "finance/fetchUkDashboardGraphQL",
  async (role: UserRole) => {
    try {
      const data = await executeGraphQL<{
        ukDashboard: {
          totalBalance: number;
          monthlyIncome: number;
          monthlySpend: number;
          transactions: UkTransaction[];
          budgets: BudgetCategory[];
        };
      }>(UK_DASHBOARD_QUERY, { role });
      return data.ukDashboard;
    } catch {
      return null;
    }
  },
);

export const executeQuickTransferThunk = createAsyncThunk(
  "finance/executeQuickTransfer",
  async (payload: {
    recipient: string;
    sortCode: string;
    accountNumber: string;
    amount: number;
    reference: string;
  }) => {
    const tx: UkTransaction = {
      id: `tx-fps-${Date.now()}`,
      merchant: payload.recipient,
      category: "Payroll",
      amount: -Math.abs(payload.amount),
      currency: "GBP",
      status: "Completed",
      date: new Date().toISOString().slice(0, 10),
      reference: payload.reference || `FPS ${payload.sortCode}`,
      accountType: "Personal",
      cardLast4: "4821",
    };
    try {
      await axiosClient.post("/finance/transfers", payload);
    } catch {
      // Optimistic local state update when Express server is offline
    }
    return tx;
  },
);

const initialState = transactionsAdapter.getInitialState(
  {
    totalBalance: 67611.3,
    monthlyIncome: 12450.0,
    monthlySpend: 3615.0,
    budgets: INITIAL_BUDGETS,
    pots: INITIAL_POTS,
    clients: INITIAL_CLIENTS,
    quickContacts: INITIAL_CONTACTS,
    auditLog: [] as ReduxAuditEntry[],
    syncStatus: "idle" as "idle" | "loading" | "succeeded" | "failed",
  },
  INITIAL_TRANSACTIONS,
);

const financeSlice = createSlice({
  name: "finance",
  initialState,
  reducers: {
    updateBudgetLimit(
      state,
      action: PayloadAction<{ id: string; limit: number }>,
    ) {
      const target = state.budgets.find((b) => b.id === action.payload.id);
      if (target) target.limit = Math.max(50, action.payload.limit);
    },
    topUpSavingsPot(
      state,
      action: PayloadAction<{ id: string; amount: number }>,
    ) {
      const pot = state.pots.find((p) => p.id === action.payload.id);
      if (!pot) return;
      pot.saved += action.payload.amount;
      state.totalBalance -= action.payload.amount;
      transactionsAdapter.addOne(state, {
        id: `tx-pot-${Date.now()}`,
        merchant: `Savings Pot · ${pot.name}`,
        category: "Investments",
        amount: -Math.abs(action.payload.amount),
        currency: "GBP",
        status: "Completed",
        date: new Date().toISOString().slice(0, 10),
        reference: "Instant Pot Top-Up",
        accountType: "Personal",
      });
    },
    allocateClientCapital(
      state,
      action: PayloadAction<{ id: string; amount: number }>,
    ) {
      const client = state.clients.find((c) => c.id === action.payload.id);
      if (client) client.aum += action.payload.amount;
    },
    addBalanceDelta(state, action: PayloadAction<number>) {
      state.totalBalance += action.payload;
    },
    clearAuditLog(state) {
      state.auditLog = [];
    },
    recordAuditAction(state, action: PayloadAction<ReduxAuditEntry>) {
      state.auditLog.unshift(action.payload);
      if (state.auditLog.length > 40) state.auditLog.pop();
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchUkDashboardGraphQL.pending, (state) => {
        state.syncStatus = "loading";
      })
      .addCase(fetchUkDashboardGraphQL.fulfilled, (state, action) => {
        state.syncStatus = "succeeded";
        if (action.payload) {
          state.totalBalance = action.payload.totalBalance;
          state.monthlyIncome = action.payload.monthlyIncome;
          state.monthlySpend = action.payload.monthlySpend;
          transactionsAdapter.setAll(state, action.payload.transactions);
          state.budgets = action.payload.budgets;
        }
      })
      .addCase(executeQuickTransferThunk.fulfilled, (state, action) => {
        transactionsAdapter.addOne(state, action.payload);
        state.totalBalance += action.payload.amount;
        state.monthlySpend += Math.abs(action.payload.amount);
      });
  },
});

export const {
  updateBudgetLimit,
  topUpSavingsPot,
  allocateClientCapital,
  addBalanceDelta,
  clearAuditLog,
  recordAuditAction,
} = financeSlice.actions;

export const { selectAll: selectAllTransactions } =
  transactionsAdapter.getSelectors<RootState>((state) => state.finance);

export const selectWindRoseExpenseData = createSelector(
  [(state: RootState) => state.finance.budgets],
  (budgets) =>
    budgets.map((item) => ({
      id: item.id,
      category: item.category,
      spent: item.spent,
      limit: item.limit,
      utilization: Math.round((item.spent / Math.max(item.limit, 1)) * 100),
    })),
);

export default financeSlice.reducer;
