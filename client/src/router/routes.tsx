import { createBrowserRouter, Navigate } from 'react-router-dom';
import { AppShell } from '@/components/layout/AppShell';
import { AuthPage } from '@/pages/AuthPage';
import { UserDashboardPage } from '@/pages/UserDashboardPage';
import { ClientPortalPage } from '@/pages/ClientPortalPage';
import { DeveloperConsolePage } from '@/pages/DeveloperConsolePage';
import { ErrorPage } from '@/pages/ErrorPage';
import { useAuth } from '@/hooks/useAuth';
import { TransactionsDataTable } from '@/components/dashboard/TransactionsDataTable';
import { useFinancialAnalytics } from '@/hooks/useFinancialAnalytics';

function ProtectedLayout() {
  const { isAuthenticated } = useAuth();
  if (!isAuthenticated) return <Navigate to="/auth" replace />;
  return <AppShell />;
}

function TransactionsPage() {
  const { transactions } = useFinancialAnalytics();
  return <TransactionsDataTable data={transactions} />;
}

export const router = createBrowserRouter([
  { path: '/auth', element: <AuthPage /> },
  {
    path: '/',
    element: <ProtectedLayout />,
    children: [
      { index: true, element: <Navigate to="/dashboard" replace /> },
      { path: 'dashboard', element: <UserDashboardPage /> },
      { path: 'client-portal', element: <ClientPortalPage /> },
      { path: 'transactions', element: <TransactionsPage /> },
      { path: 'dev-console', element: <DeveloperConsolePage /> },
      { path: 'error/404', element: <ErrorPage code="404" /> },
      { path: 'error/500', element: <ErrorPage code="500" /> },
      { path: 'error/403', element: <ErrorPage code="403" /> },
      { path: '*', element: <ErrorPage code="404" /> },
    ],
  },
  { path: '*', element: <Navigate to="/auth" replace /> },
]);
