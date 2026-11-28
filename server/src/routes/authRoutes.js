import { Router } from 'express';
import { generateDeterministicUserId } from '../utils/uniqueId.js';

export const authRouter = Router();

authRouter.post('/login', (req, res) => {
  const { username, password } = req.body || {};
  if (String(username).trim().toLowerCase() !== 'admin' || password !== 'admin') {
    return res.status(401).json({ message: 'Invalid credentials. Default login is admin / admin.' });
  }
  const email = 'oliver.kensington@finpulse.co.uk';
  const phone = '+44 7700 900124';
  const uniqueId = generateDeterministicUserId(email, phone, 'user');
  res.json({
    token: `jwt-${uniqueId}`,
    user: {
      uniqueId,
      name: 'Oliver Kensington',
      email,
      phone,
      role: 'user',
      provider: 'credentials',
      ukSortCode: '20-45-18',
      ukAccountNumber: '48291034',
      avatarInitials: 'OK',
      createdAt: new Date().toISOString(),
    },
  });
});

authRouter.post('/demo', (req, res) => {
  const { role = 'user', email = 'demo@finpulse.co.uk', phone = '+44 7700 900124' } = req.body || {};
  const uniqueId = generateDeterministicUserId(email, phone, role);
  res.json({
    token: `jwt-${uniqueId}`,
    user: {
      uniqueId,
      name: role === 'client' ? 'Amelia Thornton' : role === 'developer' ? 'Dev Inspector' : 'Oliver Kensington',
      email,
      phone,
      role,
      provider: 'demo',
      ukSortCode: '20-45-18',
      ukAccountNumber: '48291034',
      avatarInitials: role.slice(0, 2).toUpperCase(),
      createdAt: new Date().toISOString(),
    },
  });
});

authRouter.post('/signup', (req, res) => {
  const { name, email, phone, role = 'user' } = req.body || {};
  if (!name || !email || !phone) {
    return res.status(400).json({ message: 'Name, email, and UK phone number are required.' });
  }
  const uniqueId = generateDeterministicUserId(email, phone, role);
  res.status(201).json({
    token: `jwt-${uniqueId}`,
    user: {
      uniqueId,
      name,
      email,
      phone,
      role,
      provider: 'credentials',
      ukSortCode: '04-00-04',
      ukAccountNumber: '84920194',
      avatarInitials: name.slice(0, 2).toUpperCase(),
      createdAt: new Date().toISOString(),
    },
  });
});
