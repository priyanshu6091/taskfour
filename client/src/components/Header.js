import React from 'react';
import { useTheme } from '../context/ThemeContext';
import ThemeToggle from './ThemeToggle';
import './Header.css';

const Header = () => {
  const { themeName } = useTheme();

  return (
    <header className="header">
      <div className="header-content">
        <h1 className="header-title">🎨 Theme Switcher</h1>
        <div className="header-controls">
          <span className="theme-label">
            Current: <strong>{themeName}</strong>
          </span>
          <ThemeToggle />
        </div>
      </div>
    </header>
  );
};

export default Header;
