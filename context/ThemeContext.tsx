import React, { createContext, useState, useEffect, useContext, ReactNode } from 'react';

interface ThemeContextType {
  accentColor: string;
  setAccentColor: (color: string) => void;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

const defaultColor = '#8a1538'; // Qatar Maroon

export const ThemeProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [accentColor, setAccentColor] = useState<string>(() => {
    try {
      const savedColor = localStorage.getItem('accentColor');
      return savedColor || defaultColor;
    } catch {
      return defaultColor;
    }
  });

  useEffect(() => {
    document.documentElement.style.setProperty('--brand-accent', accentColor);
    try {
      localStorage.setItem('accentColor', accentColor);
    } catch (e) {
      console.error('Failed to save accent color to localStorage', e);
    }
  }, [accentColor]);

  return (
    <ThemeContext.Provider value={{ accentColor, setAccentColor }}>
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = (): ThemeContextType => {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
};