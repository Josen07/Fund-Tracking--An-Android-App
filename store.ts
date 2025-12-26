
import { useState, useEffect } from 'react';
import { Member, Payment } from './types';

const STORAGE_KEYS = {
  MEMBERS: 'community_fund_members',
  PAYMENTS: 'community_fund_payments',
};

export const useCommunityStore = () => {
  const [members, setMembers] = useState<Member[]>(() => {
    const saved = localStorage.getItem(STORAGE_KEYS.MEMBERS);
    return saved ? JSON.parse(saved) : [];
  });

  const [payments, setPayments] = useState<Payment[]>(() => {
    const saved = localStorage.getItem(STORAGE_KEYS.PAYMENTS);
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.MEMBERS, JSON.stringify(members));
  }, [members]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.PAYMENTS, JSON.stringify(payments));
  }, [payments]);

  const addMember = (member: Omit<Member, 'id' | 'joinDate'>) => {
    const newMember: Member = {
      ...member,
      id: crypto.randomUUID(),
      joinDate: new Date().toISOString(),
    };
    setMembers(prev => [...prev, newMember]);
  };

  const updateMember = (id: string, updates: Partial<Member>) => {
    setMembers(prev => prev.map(m => m.id === id ? { ...m, ...updates } : m));
  };

  const deleteMember = (id: string) => {
    setMembers(prev => prev.filter(m => m.id !== id));
    setPayments(prev => prev.filter(p => p.memberId !== id));
  };

  const togglePayment = (memberId: string, month: string) => {
    setPayments(prev => {
      const existingIndex = prev.findIndex(p => p.memberId === memberId && p.month === month);
      
      if (existingIndex > -1) {
        const updated = [...prev];
        const currentStatus = updated[existingIndex].status;
        updated[existingIndex] = {
          ...updated[existingIndex],
          status: currentStatus === 'paid' ? 'unpaid' : 'paid',
          paymentDate: currentStatus === 'unpaid' ? new Date().toISOString() : undefined,
        };
        return updated;
      } else {
        return [...prev, {
          id: crypto.randomUUID(),
          memberId,
          month,
          status: 'paid',
          paymentDate: new Date().toISOString(),
        }];
      }
    });
  };

  return {
    members,
    payments,
    addMember,
    updateMember,
    deleteMember,
    togglePayment,
  };
};
