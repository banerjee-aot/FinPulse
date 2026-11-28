import axios from 'axios';

const GRAPHQL_URL = import.meta.env.VITE_GRAPHQL_URL || 'http://localhost:4000/graphql';

export interface GraphQLResponse<T> {
  data?: T;
  errors?: Array<{ message: string }>;
}

export async function executeGraphQL<TData, TVariables = Record<string, unknown>>(
  query: string,
  variables?: TVariables
): Promise<TData> {
  const response = await axios.post<GraphQLResponse<TData>>(
    GRAPHQL_URL,
    { query, variables },
    {
      headers: {
        'Content-Type': 'application/json',
        'X-Client': 'FinPulse-UK-RTK',
      },
      timeout: 10000,
    }
  );

  if (response.data.errors?.length) {
    throw new Error(response.data.errors.map((e) => e.message).join('; '));
  }
  if (!response.data.data) {
    throw new Error('Empty GraphQL payload');
  }
  return response.data.data;
}

export const UK_DASHBOARD_QUERY = `
  query GetUkDashboard($role: String!) {
    ukDashboard(role: $role) {
      totalBalance
      monthlyIncome
      monthlySpend
      savingsRate
      transactions {
        id
        merchant
        category
        amount
        currency
        status
        date
        reference
        accountType
      }
      budgets {
        id
        category
        spent
        limit
        color
      }
    }
  }
`;
