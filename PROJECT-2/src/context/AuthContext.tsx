import { createContext, useContext, useState, useEffect } from 'react';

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

    export const AuthProvider: React.FC = ({ children }) => {
      const [user, setUser] = useState<User | null>(null);

      useEffect(() => {
        // Simulate user authentication
        const storedUser = localStorage.getItem('user');
        if (storedUser) {
          setUser(JSON.parse(storedUser));
        }
      }, []);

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
