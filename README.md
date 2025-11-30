# Theme Switcher - MERN Stack Application

A global app theme switcher using React Context and localStorage with a Node.js/Express backend.

## Features

- 🎨 **Dynamic Theme Switching** - Toggle between light and dark modes
- 💾 **Persistent Storage** - Theme preference saved to localStorage
- ⚡ **React Context API** - Global state management without external libraries
- 🌐 **System Detection** - Respects system color scheme preference
- 🔄 **Smooth Transitions** - CSS transitions for seamless theme changes
- 📱 **Responsive Design** - Works on all screen sizes

## Project Structure

```
taskfour/
├── server/
│   └── index.js          # Express server
├── client/
│   ├── public/
│   │   └── index.html
│   └── src/
│       ├── context/
│       │   └── ThemeContext.js   # Theme context provider
│       ├── components/
│       │   ├── Header.js         # App header with toggle
│       │   ├── Header.css
│       │   ├── ThemeToggle.js    # Theme toggle button
│       │   ├── ThemeToggle.css
│       │   ├── DemoContent.js    # Demo content
│       │   └── DemoContent.css
│       ├── App.js
│       ├── App.css
│       ├── index.js
│       └── index.css             # Global styles & CSS variables
└── package.json
```

## Installation

1. **Install root dependencies:**
   ```bash
   npm install
   ```

2. **Install client dependencies:**
   ```bash
   cd client
   npm install
   ```

## Running the Application

### Development Mode

Run both server and client concurrently:
```bash
npm run dev
```

Or run them separately:

**Server only (port 5000):**
```bash
npm run server
```

**Client only (port 3000):**
```bash
npm run client
```

### Production Mode

1. Build the client:
   ```bash
   cd client
   npm run build
   ```

2. Start the server:
   ```bash
   npm start
   ```

## Usage

### Using the Theme Context

```javascript
import { useTheme } from './context/ThemeContext';

const MyComponent = () => {
  const { 
    theme,           // Current theme object with colors
    themeName,       // 'light' or 'dark'
    toggleTheme,     // Function to toggle theme
    setTheme,        // Function to set specific theme
    isDark,          // Boolean - is dark mode active
    isLight,         // Boolean - is light mode active
    availableThemes  // Array of available theme names
  } = useTheme();

  return (
    <button onClick={toggleTheme}>
      {isDark ? 'Switch to Light' : 'Switch to Dark'}
    </button>
  );
};
```

### Available Theme Colors

```javascript
{
  primary: '#007bff',      // Primary brand color
  secondary: '#6c757d',    // Secondary color
  background: '#ffffff',   // Page background
  surface: '#f8f9fa',      // Card/surface background
  text: '#212529',         // Primary text color
  textSecondary: '#6c757d',// Secondary text color
  border: '#dee2e6',       // Border color
  shadow: 'rgba(0,0,0,0.1)',// Shadow color
  accent: '#0056b3',       // Accent color
}
```

### CSS Variables

The theme system also sets CSS variables that can be used directly:

```css
.my-component {
  background: var(--color-surface);
  color: var(--color-text);
  border: 1px solid var(--color-border);
}
```

## API Endpoints

- `GET /api/health` - Server health check
- `GET /api/theme` - Get available themes and default theme

## Technologies Used

- **Frontend:** React 18, React Context API, CSS3
- **Backend:** Node.js, Express.js
- **Storage:** localStorage (browser)
- **Build Tool:** Create React App

## License

ISC
