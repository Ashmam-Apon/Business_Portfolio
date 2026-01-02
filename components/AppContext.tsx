import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { AppData, AppContextType, ThemeMode } from '../types';
import { loadData, saveData } from '../services/storageService';

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [data, setData] = useState<AppData>(loadData());
  const [theme, setTheme] = useState<ThemeMode>('light');
  const [isAdmin, setIsAdmin] = useState(false);

  useEffect(() => {
    // Check system preference
    if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
      setTheme('dark');
    }
  }, []);

  useEffect(() => {
    const root = window.document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [theme]);

  const updateData = (newData: Partial<AppData>) => {
    setData((prev) => {
      const updated = { ...prev, ...newData };
      saveData(updated);
      return updated;
    });
  };

  const toggleTheme = () => {
    setTheme(prev => prev === 'light' ? 'dark' : 'light');
  };

  const toggleAdmin = () => {
    setIsAdmin(prev => !prev);
  };

  return (
    <AppContext.Provider value={{ data, updateData, theme, toggleTheme, isAdmin, toggleAdmin }}>
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};
