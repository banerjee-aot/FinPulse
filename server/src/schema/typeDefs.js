import { buildSchema } from 'graphql';

export const schema = buildSchema(`
  type Transaction {
    id: ID!
    merchant: String!
    category: String!
    amount: Float!
    currency: String!
    status: String!
    date: String!
    reference: String!
    accountType: String!
  }

  type Budget {
    id: ID!
    category: String!
    spent: Float!
    limit: Float!
    color: String!
  }

  type UkDashboard {
    totalBalance: Float!
    monthlyIncome: Float!
    monthlySpend: Float!
    savingsRate: Int!
    transactions: [Transaction!]!
    budgets: [Budget!]!
  }

  type Query {
    ukDashboard(role: String!): UkDashboard!
  }
`);
