import React, { createContext, useContext, useState, ReactNode } from 'react';

interface User {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  role: 'patient' | 'professional' | 'project_manager' | 'admin' | 'executive';
}

interface AuthContextType {
  user: User | null;
  login: (email: string, password: string) => Promise<void>;
  logout: () => void;
  register: (userData: Partial<User> & { email: string; password: string }) => Promise<void>;
  isLoading: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

interface AuthProviderProps {
  children: ReactNode;
}

export const AuthProvider: React.FC<AuthProviderProps> = ({ children }) => {
  const [user, setUser] = useState<User | null>(() => {
    // Initialize from localStorage on app start
    try {
      const savedUser = localStorage.getItem('crc_user');
      return savedUser ? JSON.parse(savedUser) : null;
    } catch (error) {
      console.error('Error parsing saved user:', error);
      return null;
    }
  });
  const [isLoading, setIsLoading] = useState(false);

  const login = async (email: string, password: string): Promise<void> => {
    setIsLoading(true);
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // Demo accounts for different roles
      const demoAccounts: Record<string, User> = {
        'manager@cti.ie': {
          id: 'pm1',
          email: 'manager@cti.ie',
          firstName: 'Sarah',
          lastName: 'O\'Connor',
          role: 'project_manager'
        },
        'dr.johnson@stjames.ie': {
          id: 'inv1',
          email: 'dr.johnson@stjames.ie',
          firstName: 'Dr. Sarah',
          lastName: 'Johnson',
          role: 'professional'
        },
        'admin@cti.ie': {
          id: 'admin1',
          email: 'admin@cti.ie',
          firstName: 'Michael',
          lastName: 'Murphy',
          role: 'admin'
        },
        'patient@example.com': {
          id: 'patient1',
          email: 'patient@example.com',
          firstName: 'John',
          lastName: 'Smith',
          role: 'patient'
        },
        'executive@cti.ie': {
          id: 'exec1',
          email: 'executive@cti.ie',
          firstName: 'David',
          lastName: 'O\'Sullivan',
          role: 'executive'
        }
      };

      // Check if it's a demo account
      const demoUser = demoAccounts[email.toLowerCase()];
      if (demoUser && password === 'demo123') {
        setUser(demoUser);
        localStorage.setItem('crc_user', JSON.stringify(demoUser));
        return;
      }
      
      // Fallback mock user logic
      const mockUser: User = {
        id: '1',
        email,
        firstName: email.includes('dr.') ? 'Dr. Sarah' : 'John',
        lastName: email.includes('dr.') ? 'Johnson' : 'Smith',
        role: email.includes('dr.') ? 'professional' : 'patient'
      };
      
      setUser(mockUser);
      localStorage.setItem('crc_user', JSON.stringify(mockUser));
    } finally {
      setIsLoading(false);
    }
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('crc_user');
  };

  const register = async (userData: Partial<User> & { email: string; password: string }): Promise<void> => {
    setIsLoading(true);
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      const newUser: User = {
        id: Date.now().toString(),
        email: userData.email,
        firstName: userData.firstName || 'User',
        lastName: userData.lastName || 'Name',
        role: userData.role || 'patient'
      };
      
      setUser(newUser);
      localStorage.setItem('crc_user', JSON.stringify(newUser));
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <AuthContext.Provider value={{ user, login, logout, register, isLoading }}>
      {children}
    </AuthContext.Provider>
  );
};