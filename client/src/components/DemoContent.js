import React from 'react';
import { useTheme } from '../context/ThemeContext';
import './DemoContent.css';

const DemoContent = () => {
  const { theme, isDark, setTheme, availableThemes } = useTheme();

  return (
    <main className="demo-content">
      <section className="hero-section">
        <h2>Welcome to the Theme Switcher Demo</h2>
        <p>
          This application demonstrates a global theme switching system using React Context 
          and localStorage for persistence. Your theme preference is automatically saved 
          and restored on your next visit.
        </p>
      </section>

      <section className="features-section">
        <h3>✨ Features</h3>
        <div className="features-grid">
          <div className="feature-card">
            <span className="feature-icon">🎨</span>
            <h4>Dynamic Themes</h4>
            <p>Switch between light and dark modes with smooth transitions.</p>
          </div>
          <div className="feature-card">
            <span className="feature-icon">💾</span>
            <h4>Persistent Storage</h4>
            <p>Your theme preference is saved to localStorage automatically.</p>
          </div>
          <div className="feature-card">
            <span className="feature-icon">⚡</span>
            <h4>React Context</h4>
            <p>Global state management without external libraries.</p>
          </div>
          <div className="feature-card">
            <span className="feature-icon">🌐</span>
            <h4>System Detection</h4>
            <p>Respects your system's color scheme preference.</p>
          </div>
        </div>
      </section>

      <section className="theme-info-section">
        <h3>📊 Current Theme Info</h3>
        <div className="theme-info-card">
          <div className="info-row">
            <span className="info-label">Theme Name:</span>
            <span className="info-value">{theme.name}</span>
          </div>
          <div className="info-row">
            <span className="info-label">Mode:</span>
            <span className="info-value">{isDark ? '🌙 Dark Mode' : '☀️ Light Mode'}</span>
          </div>
          <div className="info-row">
            <span className="info-label">Background:</span>
            <span className="info-value">
              <span 
                className="color-swatch" 
                style={{ backgroundColor: theme.colors.background }}
              />
              {theme.colors.background}
            </span>
          </div>
          <div className="info-row">
            <span className="info-label">Primary Color:</span>
            <span className="info-value">
              <span 
                className="color-swatch" 
                style={{ backgroundColor: theme.colors.primary }}
              />
              {theme.colors.primary}
            </span>
          </div>
        </div>
      </section>

      <section className="theme-selector-section">
        <h3>🔘 Theme Selector</h3>
        <p>You can also select themes directly:</p>
        <div className="theme-buttons">
          {availableThemes.map((themeName) => (
            <button
              key={themeName}
              className={`theme-button ${theme.name === themeName ? 'active' : ''}`}
              onClick={() => setTheme(themeName)}
            >
              {themeName === 'light' ? '☀️' : '🌙'} {themeName}
            </button>
          ))}
        </div>
      </section>

      <section className="code-section">
        <h3>💻 Usage Example</h3>
        <div className="code-block">
          <code>
{`// Import the hook
import { useTheme } from './context/ThemeContext';

// Use in your component
const MyComponent = () => {
  const { theme, toggleTheme, isDark } = useTheme();
  
  return (
    <button onClick={toggleTheme}>
      {isDark ? 'Switch to Light' : 'Switch to Dark'}
    </button>
  );
};`}
          </code>
        </div>
      </section>
    </main>
  );
};

export default DemoContent;
