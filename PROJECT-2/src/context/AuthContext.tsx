import { createContext, useContext, useState, useEffect, type ReactNode } from 'react';

    interface User {
      id: string;
      email: string;
      role: string;
      name: string;
    }

    const AuthContext = createContext<{ user: User | null; setUser: (user: User | null) => void }>({
      user: null,
      setUser: () => {},
    });

    export const AuthProvider = ({ children }: { children: ReactNode }) => {
      // Demo sign-in: the chosen role is kept in the browser, there is no server
      const [user, setUser] = useState<User | null>(() => {
        try {
          return JSON.parse(localStorage.getItem('user') || 'null');
        } catch {
          return null;
        }
      });

      useEffect(() => {
        if (user) localStorage.setItem('user', JSON.stringify(user));
        else localStorage.removeItem('user');
      }, [user]);

      const value = { user, setUser };
      return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
    };

    export const useAuth = () => {
      const context = useContext(AuthContext);
      if (context === undefined) {
        throw new Error('useAuth must be used within an AuthProvider');
      }
      return context;
    };
