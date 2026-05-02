import { createContext, useState, useContext } from 'react';
import type { ReactNode } from 'react';
import { type User } from '@/types'; 

type AuthUser = Pick<User, 'id' | 'name' | 'email' | 'avatarUrl' | 'bio'>;

export interface AuthContextType {
  user: AuthUser | null; 
  login: (userData: AuthUser) => void;
  logout: () => void; 
}
const USER_STORAGE_KEY = '@reUse:user';
const AuthContext = createContext<AuthContextType | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<AuthUser | null>(() => {
    const storedUser = localStorage.getItem(USER_STORAGE_KEY);
    if (storedUser) {
      return JSON.parse(storedUser);
    }
    return null;
  });

  const login = (userData: AuthUser) => {
    localStorage.setItem(USER_STORAGE_KEY, JSON.stringify(userData));
    setUser(userData);
  };

  const logout = () => {
    localStorage.removeItem(USER_STORAGE_KEY);
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
    if (!context) {
    throw new Error("useAuth deve ser usado dentro de um AuthProvider");
  }
  
  return context;
}