import { create } from 'zustand';

interface UserState {
  id: string | null;
  fullName: string;
  email: string;
  avatar: string | null;
  token: string | null;
  isAuthenticated: boolean;
  
  // Actions
  login: (token: string, userData: Partial<UserState>) => void;
  logout: () => void;
  updateProfile: (data: Partial<UserState>) => void;
}

export const useUserStore = create<UserState>((set) => ({
  // State
  id: null,
  fullName: '',
  email: '',
  avatar: null,
  token: null,
  isAuthenticated: false,
  
  // Actions
  login: (token, userData) => set({
    isAuthenticated: true,
    token,
    ...userData
  }),
  
  logout: () => set({
    id: null,
    fullName: '',
    email: '',
    avatar: null,
    token: null,
    isAuthenticated: false
  }),
  
  updateProfile: (data) => set((state) => ({
    ...state,
    ...data
  }))
}));