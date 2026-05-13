import { create } from 'zustand';

interface GymState {
  gyms: any[];
  selectedGym: any | null;
  loading: boolean;
  error: string | null;
  
  // Actions
  setGyms: (gyms: any[]) => void;
  setSelectedGym: (gym: any | null) => void;
  setLoading: (loading: boolean) => void;
  setError: (error: string | null) => void;
  clearGyms: () => void;
}

export const useGymStore = create<GymState>((set) => ({
  // State
  gyms: [],
  selectedGym: null,
  loading: false,
  error: null,
  
  // Actions
  setGyms: (gyms) => set({ gyms }),
  setSelectedGym: (selectedGym) => set({ selectedGym }),
  setLoading: (loading) => set({ loading }),
  setError: (error) => set({ error }),
  clearGyms: () => set({ gyms: [], selectedGym: null })
}));