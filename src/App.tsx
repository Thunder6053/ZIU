import { useState, useMemo } from 'react';
import { TodoProvider } from './context/TodoContext';
import DashboardLayout from './components/dashboard/DashboardLayout';
import { ThemeProvider, CssBaseline, PaletteMode } from '@mui/material';
import { createAppTheme } from './theme/muiTheme'; // Zmiana: importujemy nową funkcję zamiast stałego obiektu

export default function App() {
    // 1. Dodajemy stan dla motywu (domyślnie 'light')
    const [mode, setMode] = useState<PaletteMode>('light');

    // 2. Tworzymy funkcję, która będzie przełączać motyw
    const toggleTheme = () => {
        setMode((prevMode) => (prevMode === 'light' ? 'dark' : 'light'));
    };

    // 3. Generujemy nowy motyw tylko wtedy, gdy zmieni się 'mode'
    const theme = useMemo(() => createAppTheme(mode), [mode]);

    return (
        <TodoProvider>
            <ThemeProvider theme={theme}>
                <CssBaseline />

                {/* 4. Przekazujemy funkcję przełączającą i aktualny tryb do Layoutu */}
                <DashboardLayout toggleTheme={toggleTheme} mode={mode} />

            </ThemeProvider>
        </TodoProvider>
    );
}