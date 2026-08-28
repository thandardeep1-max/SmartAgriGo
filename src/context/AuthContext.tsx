import React, { createContext, useContext, useState } from 'react';
import { FarmerUser, SoilType, LanguageCode } from '../types';
import { mockFarmerUser } from '../data/mockData';

interface AuthContextType {
  user: FarmerUser | null;
  isDemoMode: boolean;
  login: (username: string, password?: string) => Promise<boolean>;
  signup: (userData: Partial<FarmerUser>) => Promise<boolean>;
  logout: () => void;
  toggleDemoMode: (enabled?: boolean) => void;
  updateProfile: (updatedData: Partial<FarmerUser>) => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<FarmerUser | null>(() => {
    const saved = localStorage.getItem('greengrid_user');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch {
        return mockFarmerUser;
      }
    }
    return mockFarmerUser; // Default to demo user for seamless SIH judging
  });

  const [isDemoMode, setIsDemoMode] = useState<boolean>(() => {
    const saved = localStorage.getItem('greengrid_demo_mode');
    return saved !== null ? saved === 'true' : true;
  });

  const login = async (username: string): Promise<boolean> => {
    await new Promise((resolve) => setTimeout(resolve, 600));
    const loggedInUser: FarmerUser = {
      ...mockFarmerUser,
      username,
      name: username.includes('_') ? username.replace('_', ' ') : username,
    };
    setUser(loggedInUser);
    localStorage.setItem('greengrid_user', JSON.stringify(loggedInUser));
    return true;
  };

  const signup = async (userData: Partial<FarmerUser>): Promise<boolean> => {
    await new Promise((resolve) => setTimeout(resolve, 800));
    const newUser: FarmerUser = {
      id: `user-${Date.now()}`,
      name: userData.name || 'New Farmer',
      username: userData.username || 'farmer_user',
      phone: userData.phone || '+91 98000 00000',
      location: userData.location || {
        village: 'Gram Panchayat',
        district: 'Sehore',
        state: 'Madhya Pradesh',
      },
      farmArea: userData.farmArea || 5,
      farmAreaUnit: userData.farmAreaUnit || 'acres',
      primaryCrop: userData.primaryCrop || 'Wheat',
      soilType: (userData.soilType as SoilType) || 'Black Soil',
      preferredLanguage: (userData.preferredLanguage as LanguageCode) || 'en',
      joinedDate: 'Just Now',
      isDemo: false,
    };
    setUser(newUser);
    localStorage.setItem('greengrid_user', JSON.stringify(newUser));
    return true;
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('greengrid_user');
  };

  const toggleDemoMode = (enabled?: boolean) => {
    const nextState = enabled !== undefined ? enabled : !isDemoMode;
    setIsDemoMode(nextState);
    localStorage.setItem('greengrid_demo_mode', String(nextState));
    if (nextState) {
      setUser(mockFarmerUser);
      localStorage.setItem('greengrid_user', JSON.stringify(mockFarmerUser));
    }
  };

  const updateProfile = (updatedData: Partial<FarmerUser>) => {
    if (!user) return;
    const updated = { ...user, ...updatedData };
    setUser(updated);
    localStorage.setItem('greengrid_user', JSON.stringify(updated));
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        isDemoMode,
        login,
        signup,
        logout,
        toggleDemoMode,
        updateProfile,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = (): AuthContextType => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
