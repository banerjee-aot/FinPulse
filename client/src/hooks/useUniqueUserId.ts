import { useMemo } from 'react';
import { generateDeterministicUserId } from '@/lib/uniqueId';
import type { UserRole } from '@/types/finance';

export function useUniqueUserId(email: string, phone: string, role: UserRole) {
  return useMemo(() => {
    if (!email.trim() || !phone.trim()) return 'UKF-PENDING-00000000';
    return generateDeterministicUserId(email, phone, role);
  }, [email, phone, role]);
}
