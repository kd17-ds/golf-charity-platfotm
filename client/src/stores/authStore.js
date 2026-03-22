import { create } from 'zustand';

const useAuthStore = create((set) => ({
  user:            null,
  isAuthenticated: false,
  isLoading:       true,

  setUser: (user) => set({ user, isAuthenticated: !!user, isLoading: false }),
  clearUser: ()   => set({ user: null, isAuthenticated: false, isLoading: false }),
  setLoading: (val) => set({ isLoading: val }),
}));

export default useAuthStore;
