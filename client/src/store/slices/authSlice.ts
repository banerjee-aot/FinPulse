import { createAsyncThunk, createSlice, type PayloadAction } from '@reduxjs/toolkit';
import { axiosClient } from '@/services/axiosClient';
import { generateDeterministicUserId } from '@/lib/uniqueId';
import type { UserProfile, UserRole } from '@/types/finance';

interface AuthState {
  user: UserProfile | null;
  token: string | null;
  isAuthenticated: boolean;
  status: 'idle' | 'loading' | 'authenticated' | 'error';
  error: string | null;
}

const DEMO_ACCOUNTS: Record<UserRole, Omit<UserProfile, 'uniqueId' | 'createdAt'>> = {
  user: {
    name: 'Oliver Kensington',
    email: 'oliver.kensington@finpulse.co.uk',
    phone: '+44 7700 900124',
    role: 'user',
    provider: 'demo',
    ukSortCode: '20-45-18',
    ukAccountNumber: '48291034',
    avatarInitials: 'OK',
  },
  client: {
    name: 'Amelia Thornton',
    email: 'amelia.thornton@thameswealth.co.uk',
    phone: '+44 20 7946 0821',
    role: 'client',
    provider: 'demo',
    ukSortCode: '60-00-01',
    ukAccountNumber: '91048275',
    avatarInitials: 'AT',
  },
  developer: {
    name: 'Dev Inspector',
    email: 'dev.ops@finpulse.co.uk',
    phone: '+44 7700 900999',
    role: 'developer',
    provider: 'demo',
    ukSortCode: '04-00-04',
    ukAccountNumber: '00192837',
    avatarInitials: 'DV',
  },
};

export const loginCredentialsThunk = createAsyncThunk(
  'auth/loginCredentials',
  async (payload: { username: string; password: string }, { rejectWithValue }) => {
    if (payload.username.trim().toLowerCase() !== 'admin' || payload.password !== 'admin') {
      return rejectWithValue('Invalid username or password. Use admin / admin or open a new account.');
    }
    const preset = DEMO_ACCOUNTS.user;
    const uniqueId = generateDeterministicUserId(preset.email, preset.phone, 'user');
    return {
      user: { ...preset, uniqueId, createdAt: new Date().toISOString() },
      token: `jwt-${uniqueId}`,
    };
  }
);

export const loginDemoThunk = createAsyncThunk('auth/loginDemo', async (role: UserRole) => {
  const preset = DEMO_ACCOUNTS[role];
  const uniqueId = generateDeterministicUserId(preset.email, preset.phone, role);
  try {
    const { data } = await axiosClient.post('/auth/demo', { role, email: preset.email, phone: preset.phone });
    return data as { user: UserProfile; token: string };
  } catch {
    return {
      user: { ...preset, uniqueId, createdAt: new Date().toISOString() },
      token: `demo-jwt-${uniqueId}`,
    };
  }
});

export const signupUserThunk = createAsyncThunk(
  'auth/signupUser',
  async (payload: { name: string; email: string; phone: string; role: UserRole }) => {
    const uniqueId = generateDeterministicUserId(payload.email, payload.phone, payload.role);
    const initials = payload.name.split(' ').map((p) => p[0]).join('').slice(0, 2).toUpperCase() || 'UK';
    try {
      const { data } = await axiosClient.post('/auth/signup', { ...payload, uniqueId });
      return data as { user: UserProfile; token: string };
    } catch {
      return {
        user: {
          uniqueId,
          name: payload.name,
          email: payload.email,
          phone: payload.phone,
          role: payload.role,
          provider: 'credentials' as const,
          ukSortCode: '04-00-04',
          ukAccountNumber: String(Math.floor(10000000 + Math.random() * 89999999)),
          avatarInitials: initials,
          createdAt: new Date().toISOString(),
        },
        token: `local-jwt-${uniqueId}`,
      };
    }
  }
);

export const googleLoginThunk = createAsyncThunk(
  'auth/googleLogin',
  async (payload: { name: string; email: string; phone: string; role: UserRole }) => {
    const uniqueId = generateDeterministicUserId(payload.email, payload.phone, payload.role);
    return {
      user: {
        uniqueId,
        name: payload.name,
        email: payload.email,
        phone: payload.phone,
        role: payload.role,
        provider: 'google' as const,
        ukSortCode: '20-00-00',
        ukAccountNumber: '74829102',
        avatarInitials: payload.name.slice(0, 2).toUpperCase(),
        createdAt: new Date().toISOString(),
      },
      token: `google-oauth-${uniqueId}`,
    };
  }
);

const initialState: AuthState = {
  user: null,
  token: null,
  isAuthenticated: false,
  status: 'idle',
  error: null,
};

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    switchActiveRole(state, action: PayloadAction<UserRole>) {
      if (!state.user) return;
      state.user.role = action.payload;
      state.user.uniqueId = generateDeterministicUserId(state.user.email, state.user.phone, action.payload);
    },
    logout(state) {
      state.user = null;
      state.token = null;
      state.isAuthenticated = false;
      state.status = 'idle';
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(loginCredentialsThunk.fulfilled, (state, action) => {
        state.isAuthenticated = true;
        state.status = 'authenticated';
        state.user = action.payload.user;
        state.token = action.payload.token;
        state.error = null;
      })
      .addCase(loginCredentialsThunk.rejected, (state, action) => {
        state.status = 'error';
        state.error = String(action.payload || 'Authentication failed');
      })
      .addCase(loginDemoThunk.fulfilled, (state, action) => {
        state.isAuthenticated = true;
        state.status = 'authenticated';
        state.user = action.payload.user;
        state.token = action.payload.token;
      })
      .addCase(signupUserThunk.fulfilled, (state, action) => {
        state.isAuthenticated = true;
        state.status = 'authenticated';
        state.user = action.payload.user;
        state.token = action.payload.token;
      })
      .addCase(googleLoginThunk.fulfilled, (state, action) => {
        state.isAuthenticated = true;
        state.status = 'authenticated';
        state.user = action.payload.user;
        state.token = action.payload.token;
      });
  },
});

export const { switchActiveRole, logout } = authSlice.actions;
export default authSlice.reducer;
