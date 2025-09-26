

import React, { createContext, useState, useEffect, useContext, useCallback } from 'react';
import { User } from '../types';
import * as api from '../services/mockApi';

// Hardcoded user for the whole app session.
// Switched to 'org1' to demonstrate organization-specific functionality like creating events.
const MOCK_USER_ID = 'org1'; // Green Earth Foundation, the organization

interface AuthContextType {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  refetchUser: () => Promise<void>;
  // Fix: Add login and signup to the context type to be available in useAuth hook.
  login: (email: string, password?: string) => Promise<User | null>;
  signup: (userData: api.SignupData) => Promise<User | null>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  const refetchUser = useCallback(async () => {
    setIsLoading(true);
    try {
      const freshUser = await api.getUserById(MOCK_USER_ID);
      setUser(freshUser);
    } catch (error) {
      console.error('Failed to refetch user:', error);
      setUser(null);
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    // On initial mount, fetch the hardcoded user.
    refetchUser();
  }, [refetchUser]);

  // Fix: Implement login and signup functions that interact with the mock API and update the user state.
  const login = async (email: string, password?: string): Promise<User | null> => {
    const loggedInUser = await api.login(email, password);
    if (loggedInUser) {
      setUser(loggedInUser);
    }
    return loggedInUser;
  };

  const signup = async (userData: api.SignupData): Promise<User | null> => {
    const newUser = await api.signup(userData);
    if (newUser) {
      setUser(newUser);
    }
    return newUser;
  };

  const value = {
    user,
    isAuthenticated: !!user,
    isLoading,
    refetchUser,
    login,
    signup
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};