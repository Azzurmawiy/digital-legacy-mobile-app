import { create } from 'zustand';
import { apiClient } from '../api/axios';

interface DmsState {
  config: any | null;
  isLoading: boolean;
  error: string | null;
  fetchConfig: () => Promise<void>;
  updateConfig: (data: any) => Promise<void>;
  sendHeartbeat: () => Promise<void>;
}

export const useDmsStore = create<DmsState>((set) => ({
  config: null,
  isLoading: false,
  error: null,

  fetchConfig: async () => {
    set({ isLoading: true, error: null });
    try {
      const response = await apiClient.get('/dms/config/');
      const data = response.data?.data || response.data;
      set({ config: data, isLoading: false });
    } catch (err: any) {
      set({ error: err.message || 'Failed to fetch DMS config', isLoading: false });
    }
  },

  updateConfig: async (configData) => {
    set({ isLoading: true, error: null });
    try {
      const response = await apiClient.patch('/dms/config/', configData);
      const data = response.data?.data || response.data;
      set({ config: data, isLoading: false });
    } catch (err: any) {
      set({ error: err.message || 'Failed to update DMS config', isLoading: false });
      throw err;
    }
  },

  sendHeartbeat: async () => {
    try {
      await apiClient.post('/dms/heartbeat/', { source: 'web' });
      // Refresh config to reflect updated status
      const response = await apiClient.get('/dms/config/');
      const data = response.data?.data || response.data;
      set({ config: data });
    } catch (err: any) {
      set({ error: err.message || 'Failed to send heartbeat' });
      throw err;
    }
  }
}));
