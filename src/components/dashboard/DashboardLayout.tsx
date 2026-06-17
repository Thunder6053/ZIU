import { Box, Toolbar, Container, Paper, Typography, PaletteMode } from '@mui/material'; // Dodany import PaletteMode
import Sidebar from './Sidebar';
import AppHeader from './AppHeader';
import StatsGrid from './StatsGrid';
import TodoInput from '../TodoInput';
import TodoList from '../TodoList';
import { useTodoContext } from '../../context/TodoContext';
import { useState } from 'react';

// 1. Definiujemy typy dla propsów, które przychodzą z App.tsx
interface DashboardLayoutProps {
  toggleTheme: () => void;
  mode: PaletteMode;
}

// 2. Odbieramy propsy w komponencie
export default function DashboardLayout({ toggleTheme, mode }: DashboardLayoutProps) {
  const { state, dispatch } = useTodoContext();
  const [filter, setFilter] = useState<'all' | 'active' | 'completed'>('all');

  return (
      <Box sx={{ display: 'flex', minHeight: '100vh' }}>
        <Sidebar />
        <Box component='main' sx={{ flexGrow: 1, p: 3, bgcolor: 'background.default' }}>

          {/* 3. Przekazujemy funkcję i tryb dalej do nagłówka */}
          <AppHeader toggleTheme={toggleTheme} mode={mode} />

          <Toolbar /> {/* Odstęp pod górnym paskiem */}

          <Container maxWidth="lg">
            <StatsGrid />

            {/* SEKCJA ZADANIA - To tutaj pojawia się dodawanie */}
            <Paper sx={{ mt: 4, p: 3 }}>
              <Typography variant="h5" sx={{ mb: 3, fontWeight: 600 }}>
                Moje Zadania
              </Typography>

              {/* Formularz dodawania */}
              <TodoInput onAdd={(text) => dispatch({ type: 'ADD_TODO', payload: text })} />

              {/* Lista zadań */}
              <TodoList
                  todos={state.todos}
                  filter={filter}
                  onToggle={(id) => dispatch({ type: 'TOGGLE_TODO', payload: id })}
                  onDelete={(id) => dispatch({ type: 'DELETE_TODO', payload: id })}
              />
            </Paper>
          </Container>
        </Box>
      </Box>
  );
}