import { useState, useMemo } from 'react';
import { TodoProvider } from './context/TodoContext';
import DashboardLayout from './components/dashboard/DashboardLayout';
import { ThemeProvider, createTheme, CssBaseline } from '@mui/material';

export default function App() {
  const [mode, setMode] = useState<'light' | 'dark'>('light');

  const theme = useMemo(() => createTheme({
    palette: {
      mode,
      primary: {
        main: mode === 'light' ? '#1565C0' : '#90caf9',
      },
      background: {
        default: mode === 'light' ? '#f5f5f5' : '#121212',
        paper: mode === 'light' ? '#ffffff' : '#1e1e1e',
      },
    },
    shape: {
      borderRadius: 12,
    },
  }), [mode]);

  const toggleColorMode = () => {
    setMode((prev) => (prev === 'light' ? 'dark' : 'light'));
  };

  return (
    <TodoProvider>
      <ThemeProvider theme={theme}>
        <CssBaseline /> 
        <DashboardLayout onToggleDarkMode={toggleColorMode} mode={mode} />
      </ThemeProvider>
    </TodoProvider>
  );
}