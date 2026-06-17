import { useState } from 'react';
import { Box, Toolbar, Container, Paper, Typography, Stack, Button } from '@mui/material';
import Sidebar from './Sidebar';
import AppHeader from './AppHeader';
import StatsGrid from './StatsGrid';
import TodoInput from '../TodoInput'; 
import TodoList from '../TodoList';   
import RegistrationForm from '../RegistrationForm';
import { useTodoContext } from '../../context/TodoContext';

export default function DashboardLayout({ onToggleDarkMode, mode }: { onToggleDarkMode: () => void, mode: 'light' | 'dark' }) {
  const { state, dispatch } = useTodoContext();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [view, setView] = useState<'tasks' | 'register'>('tasks');

  const handleDrawerToggle = () => setMobileOpen(!mobileOpen);

  return (
    <Box sx={{ display: 'flex', minHeight: '100vh', bgcolor: 'background.default' }}>
      <AppHeader onToggleDarkMode={onToggleDarkMode} onDrawerToggle={handleDrawerToggle} mode={mode} />
      <Sidebar mobileOpen={mobileOpen} onDrawerToggle={handleDrawerToggle} />

      <Box 
        id="main-content" 
        component="main" 
        tabIndex={-1} 
        sx={{ 
          flexGrow: 1, 
          p: { xs: 2, sm: 3 }, 
          width: { md: `calc(100% - 240px)` } 
        }}
      >
        <Toolbar />
        <Container maxWidth="lg" sx={{ mt: { xs: 2, md: 4 } }}>
          
          {/* Poprawiona sekcja zakładek zgodnie z ARIA */}
          <Stack 
            direction="row" 
            spacing={2} 
            sx={{ mb: 4 }} 
            role="tablist" 
            aria-label="Wybór modułu aplikacji"
          >
            <Button 
              role="tab"
              aria-selected={view === 'tasks'}
              variant={view === 'tasks' ? 'contained' : 'outlined'} 
              onClick={() => setView('tasks')}
            >
              Zadania
            </Button>
            <Button 
              role="tab"
              aria-selected={view === 'register'}
              variant={view === 'register' ? 'contained' : 'outlined'} 
              onClick={() => setView('register')}
            >
              Rejestracja
            </Button>
          </Stack>

          {view === 'tasks' ? (
            <Box component="section" aria-labelledby="tasks-section-title">
              <Typography id="tasks-section-title" variant="h4" component="h2" sx={{ mb: 3, fontWeight: 700 }}>
                Zarządzanie zadaniami
              </Typography>
              <StatsGrid />
              <Paper sx={{ mt: 4, p: { xs: 2, md: 4 } }}>
                <TodoInput onAdd={(text) => dispatch({ type: 'ADD_TODO', payload: text })} />
                <TodoList 
                  todos={state.todos} 
                  onToggle={(id) => dispatch({ type: 'TOGGLE_TODO', payload: id })}
                  onDelete={(id) => dispatch({ type: 'DELETE_TODO', payload: id })}
                />
              </Paper>
            </Box>
          ) : (
            <Box component="section" aria-labelledby="registration-section-title">
              <Paper sx={{ p: { xs: 2, md: 4 } }}>
                <Typography id="registration-section-title" variant="h5" component="h2" gutterBottom>
                  Formularz rejestracji (Lab 7)
                </Typography>
                <RegistrationForm onNext={(data) => console.log(data)} />
              </Paper>
            </Box>
          )}
        </Container>
      </Box>
    </Box>
  );
}