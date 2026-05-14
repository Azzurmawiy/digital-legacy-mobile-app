import { create } from 'zustand';
import { apiClient } from '../api/axios';

interface VaultItem {
  id: string;
  title: string;
  description: string;
  item_type: string;
  file_size: number;
  mime_type: string;
  original_filename: string;
  is_encrypted: boolean;
  uploaded_at: string;
  tags: string[];
}

interface VaultState {
  items: VaultItem[];
  isLoading: boolean;
  isUploading: boolean;
  error: string | null;
  fetch: () => Promise<void>;
  upload: (data: FormData) => Promise<void>;
  remove: (id: string) => Promise<void>;
  update: (id: string, data: any) => Promise<void>;
}

export const useVaultStore = create<VaultState>((set) => ({
  items: [],
  isLoading: false,
  isUploading: false,
  error: null,

  fetch: async () => {
    set({ isLoading: true, error: null });
    try {
      const response = await apiClient.get('/vault/items/');
      const data = response.data?.data || response.data?.results || response.data;
      set({ items: Array.isArray(data) ? data : [], isLoading: false });
    } catch (err: any) {
      set({ error: err.message || 'Failed to load vault items', isLoading: false });
    }
  },

  upload: async (formData) => {
    set({ isUploading: true, error: null });
    try {
      const response = await apiClient.post('/vault/upload/', formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });
      const newItem = response.data?.data || response.data;
      set((state) => ({ items: [newItem, ...state.items], isUploading: false }));
    } catch (err: any) {
      const msg = err.response?.data?.error?.message || err.message || 'Upload failed';
      set({ error: msg, isUploading: false });
      throw new Error(msg);
    }
  },

  remove: async (id) => {
    try {
      await apiClient.delete(`/vault/items/${id}/`);
      set((state) => ({ items: state.items.filter((i) => i.id !== id) }));
    } catch (err: any) {
      set({ error: err.message, isLoading: false });
    }
  },

  update: async (id, data) => {
    set({ isLoading: true });
    try {
      await apiClient.patch(`/vault/items/${id}/`, data);
      set((state) => ({
        items: state.items.map(i => i.id === id ? { ...i, ...data } : i),
        isLoading: false
      }));
    } catch (err: any) {
      set({ error: err.message, isLoading: false });
    }
  }
}));
