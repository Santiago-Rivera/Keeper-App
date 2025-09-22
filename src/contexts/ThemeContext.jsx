import React, { createContext, useContext, useState, useEffect } from 'react';

const ThemeContext = createContext();

export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
};

export const ThemeProvider = ({ children }) => {
  const [isDarkMode, setIsDarkMode] = useState(() => {
    // Verificar si hay una preferencia guardada en localStorage
    const savedTheme = localStorage.getItem('keeper-theme');
    if (savedTheme) {
      return savedTheme === 'dark';
    }
    // Si no hay preferencia guardada, usar la preferencia del sistema
    return window.matchMedia('(prefers-color-scheme: dark)').matches;
  });

  const toggleTheme = () => {
    setIsDarkMode(prevMode => {
      const newMode = !prevMode;
      localStorage.setItem('keeper-theme', newMode ? 'dark' : 'light');
      console.log('Theme toggled to:', newMode ? 'dark' : 'light');
      return newMode;
    });
  };

  useEffect(() => {
    // Limpiar clases anteriores y agregar la clase correcta
    document.body.classList.remove('dark-theme', 'light-theme');
    document.body.classList.add(isDarkMode ? 'dark-theme' : 'light-theme');
    
    console.log('Theme applied:', isDarkMode ? 'dark-theme' : 'light-theme');
    console.log('Body classes:', document.body.className);
    
    // Agregar transición suave para el cambio de tema
    document.body.style.transition = 'background 0.3s ease, color 0.3s ease';
  }, [isDarkMode]);

  // Aplicar tema inicial inmediatamente
  useEffect(() => {
    document.body.classList.remove('dark-theme', 'light-theme');
    document.body.classList.add(isDarkMode ? 'dark-theme' : 'light-theme');
  }, []);

  const value = {
    isDarkMode,
    toggleTheme,
  };

  return (
    <ThemeContext.Provider value={value}>
      {children}
    </ThemeContext.Provider>
  );
};