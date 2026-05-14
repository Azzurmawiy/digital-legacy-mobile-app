import { create } from 'zustand';
import { apiClient } from '../api/axios';

interface Beneficiary {
  id: string;
  name: string;
  email: string;
  relationship: string;
  permissions: Record<string, boolean>;
  created_at: string;
}

interface BeneficiaryState {
  beneficiaries: Beneficiary[];
  isLoading: boolean;
  error: string | null;
  fetch: () => Promise<void>;
  add: (data: Omit<Beneficiary, 'id' | 'created_at'>) => Promise<void>;
  remove: (id: string) => Promise<void>;
}

export const useBeneficiaryStore = create<BeneficiaryState>((set) => ({
  beneficiaries: [],
  isLoading: false,
  error: null,

  fetch: async () => {
    set({ isLoading: true, error: null });
    try {
      const response = await apiClient.get('/beneficiaries/');
      const data = response.data?.data || response.data?.results || response.data;
      set({ beneficiaries: Array.isArray(data) ? data : [], isLoading: false });
    } catch (err: any) {
      set({ error: err.message || 'Failed to load beneficiaries', isLoading: false });
    }
  },

  add: async (formData) => {
    set({ isLoading: true, error: null });
    try {
      const response = await apiClient.post('/beneficiaries/', formData);
      const newItem = response.data?.data || response.data;
      set((state) => ({ beneficiaries: [newItem, ...state.beneficiaries], isLoading: false }));
    } catch (err: any) {
      const msg = err.response?.data?.error?.message || err.message || 'Failed to add beneficiary';
      set({ error: msg, isLoading: false });
      throw new Error(msg);
    }
  },

  remove: async (id) => {
    set({ isLoading: true, error: null });
    try {
      await apiClient.delete(`/beneficiaries/${id}/`);
      set((state) => ({ beneficiaries: state.beneficiaries.filter((b) => b.id !== id), isLoading: false }));
    } catch (err: any) {
      set({ error: err.message || 'Failed to remove beneficiary', isLoading: false });
    }
  }
}));
