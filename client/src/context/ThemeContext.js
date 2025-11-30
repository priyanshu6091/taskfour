import React, { createContext, useContext, useState, useEffect } from 'react';

// Create the Theme Context
const ThemeContext = createContext(undefined);

// Theme configurations
export const themes = {
  light: {
    name: 'light',
    colors: {
      primary: '#007bff',
      secondary: '#6c757d',
      background: '#ffffff',
      surface: '#f8f9fa',
      text: '#212529',
      textSecondary: '#6c757d',
      border: '#dee2e6',
      shadow: 'rgba(0, 0, 0, 0.1)',
      accent: '#0056b3',
    },
  },
  dark: {
    name: 'dark',
    colors: {
      primary: '#0d6efd',
      secondary: '#6c757d',
      background: '#121212',
      surface: '#1e1e1e',
      text: '#ffffff',
      textSecondary: '#adb5bd',
      border: '#343a40',
      shadow: 'rgba(0, 0, 0, 0.3)',
      accent: '#4dabf7',
    },
  },
};

// Local Storage Key
const THEME_STORAGE_KEY = 'app-theme';

// Helper function to get initial theme
const getInitialTheme = () => {
  // Check localStorage first
  const savedTheme = localStorage.getItem(THEME_STORAGE_KEY);
  if (savedTheme && themes[savedTheme]) {
    return savedTheme;
  }
  
  // Check system preference
  if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
    return 'dark';
  }
  
  // Default to light
  return 'light';
};

// Theme Provider Component
export const ThemeProvider = ({ children }) => {
  const [themeName, setThemeName] = useState(getInitialTheme);
  const [isLoading, setIsLoading] = useState(true);

  // Get current theme object
  const theme = themes[themeName];

  // Toggle between light and dark
  const toggleTheme = () => {
    setThemeName((prev) => (prev === 'light' ? 'dark' : 'light'));
  };

  // Set specific theme
  const setTheme = (name) => {
    if (themes[name]) {
      setThemeName(name);
    }
  };

  // Persist theme to localStorage
  useEffect(() => {
    localStorage.setItem(THEME_STORAGE_KEY, themeName);
    
    // Apply theme to document root for CSS variables
    document.documentElement.setAttribute('data-theme', themeName);
    
    // Update meta theme-color for mobile browsers
    const metaThemeColor = document.querySelector('meta[name="theme-color"]');
    if (metaThemeColor) {
      metaThemeColor.setAttribute('content', theme.colors.background);
    }
  }, [themeName, theme.colors.background]);

  // Listen for system theme changes
  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
    
    const handleChange = (e) => {
      // Only auto-switch if user hasn't manually set a preference
      const savedTheme = localStorage.getItem(THEME_STORAGE_KEY);
      if (!savedTheme) {
        setThemeName(e.matches ? 'dark' : 'light');
      }
    };

    mediaQuery.addEventListener('change', handleChange);
    setIsLoading(false);
    
    return () => mediaQuery.removeEventListener('change', handleChange);
  }, []);

  const value = {
    theme,
    themeName,
    toggleTheme,
    setTheme,
    isDark: themeName === 'dark',
    isLight: themeName === 'light',
    availableThemes: Object.keys(themes),
  };

  if (isLoading) {
    return null; // Or a loading spinner
  }

  return (
    <ThemeContext.Provider value={value}>
      {children}
    </ThemeContext.Provider>
  );
};

// Custom hook to use the theme context
export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (context === undefined) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
};

export default ThemeContext;
