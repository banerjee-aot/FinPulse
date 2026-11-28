import { ukSeedData } from '../data/ukSeedData.js';

export const rootValue = {
  ukDashboard: ({ role }) => ({
    ...ukSeedData,
    totalBalance: role === 'client' ? 2417000.0 : ukSeedData.totalBalance,
  }),
};
