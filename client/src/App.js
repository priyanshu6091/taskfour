import React from 'react';
import { ThemeProvider } from './context/ThemeContext';
import Header from './components/Header';
import DemoContent from './components/DemoContent';
import './App.css';

function App() {
  return (
    <ThemeProvider>
      <div className="App">
        <Header />
        <DemoContent />
        <footer className="footer">
          <p>
            Built with ❤️ using MERN Stack | 
            Theme Switcher Demo with React Context & LocalStorage
          </p>
        </footer>
      </div>
    </ThemeProvider>
  );
}

export default App;
