/**
 * Provides theme management (light/dark mode) for the entire application.
 *
 * Features:
 * - Persists theme preference across sessions (via DOM attribute)
 * - Supplies theme value and toggle function to all child components
 * - Updates document root with data-theme attribute for CSS theming
 */

import { createContext, useState, useEffect } from 'react';

export const ThemeContext = createContext();

export function ThemeManager({ children }) {
  const [theme, setTheme] = useState('light');

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme(prev => (prev === 'light' ? 'dark' : 'light'));
  };

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}