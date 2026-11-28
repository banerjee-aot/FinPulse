import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import { graphql } from 'graphql';
import { schema } from './schema/typeDefs.js';
import { rootValue } from './schema/resolvers.js';
import { authRouter } from './routes/authRoutes.js';
import { financeRouter } from './routes/financeRoutes.js';

const app = express();
const PORT = process.env.PORT || 4000;

app.use(cors({ origin: process.env.CORS_ORIGIN || '*' }));
app.use(express.json());

app.use('/api/v1/auth', authRouter);
app.use('/api/v1/finance', financeRouter);

app.post('/graphql', async (req, res) => {
  const { query, variables } = req.body || {};
  const result = await graphql({ schema, source: query, rootValue, variableValues: variables });
  res.json(result);
});

app.get('/health', (_req, res) => res.json({ status: 'ok', service: 'uk-finpulse-server' }));

app.listen(PORT, () => {
  console.log(`FinPulse UK API + GraphQL running on http://localhost:${PORT}`);
});
