import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { User } from '../types/user';
import { GameState } from '../types/game';

interface AuthState {
  user: User | null;
  token: string | null;
  isAuthenticated: boolean;
  login: (user: User, token: string) => void;
  logout: () => void;
  updateUser: (user: Partial<User>) => void;
}

interface GameState {
  currentGame: GameState | null;
  gameHistory: any[];
  setCurrentGame: (game: GameState | null) => void;
  addGameToHistory: (game: any) => void;
}

interface AppState {
  theme: 'light' | 'dark';
  sidebarOpen: boolean;
  setTheme: (theme: 'light' | 'dark') => void;
  toggleSidebar: () => void;
  setSidebarOpen: (open: boolean) => void;
}

// Auth Store
export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      user: null,
      token: null,
      isAuthenticated: false,
      login: (user: User, token: string) => 
        set({ user, token, isAuthenticated: true }),
      logout: () => 
        set({ user: null, token: null, isAuthenticated: false }),
      updateUser: (userData: Partial<User>) =>
        set((state) => ({
          user: state.user ? { ...state.user, ...userData } : null
        })),
    }),
    {
      name: 'auth-storage',
      partialize: (state) => ({ 
        user: state.user, 
        token: state.token, 
        isAuthenticated: state.isAuthenticated 
      }),
    }
  )
);

// Game Store
export const useGameStore = create<GameState>()(
  persist(
    (set) => ({
      currentGame: null,
      gameHistory: [],
      setCurrentGame: (game: GameState | null) => set({ currentGame: game }),
      addGameToHistory: (game: any) =>
        set((state) => ({
          gameHistory: [...state.gameHistory, game]
        })),
    }),
    {
      name: 'game-storage',
    }
  )
);

// App Store
export const useAppStore = create<AppState>()(
  persist(
    (set) => ({
      theme: 'dark',
      sidebarOpen: true,
      setTheme: (theme: 'light' | 'dark') => set({ theme }),
      toggleSidebar: () => set((state) => ({ sidebarOpen: !state.sidebarOpen })),
      setSidebarOpen: (open: boolean) => set({ sidebarOpen: open }),
    }),
    {
      name: 'app-storage',
    }
  )
);

// Custom Hooks
export const useAuth = () => {
  const { user, token, isAuthenticated, login, logout, updateUser } = useAuthStore();
  
  return {
    user,
    token,
    isAuthenticated,
    login,
    logout,
    updateUser,
    loading: false, // You can add loading state logic here
  };
};

export const useGame = () => {
  const { currentGame, gameHistory, setCurrentGame, addGameToHistory } = useGameStore();
  
  return {
    currentGame,
    gameHistory,
    setCurrentGame,
    addGameToHistory,
  };
};

export const useApp = () => {
  const { theme, sidebarOpen, setTheme, toggleSidebar, setSidebarOpen } = useAppStore();
  
  return {
    theme,
    sidebarOpen,
    setTheme,
    toggleSidebar,
    setSidebarOpen,
  };
};
