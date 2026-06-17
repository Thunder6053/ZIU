import { useState } from 'react';
import { Box, Toolbar, Container, Paper, Typography, Stack, Button } from '@mui/material';
import Sidebar from './Sidebar';
import AppHeader from './AppHeader';
import StatsGrid from './StatsGrid';
import TodoInput from '../TodoInput'; 
import TodoList from '../TodoList';   
import RegistrationForm from '../RegistrationForm';
import { useTodoContext } from '../../context/TodoContext';

interface DashboardLayoutProps {
  onToggleDarkMode: () => void;
  mode: 'light' | 'dark';
}

export default function DashboardLayout({ onToggleDarkMode, mode }: DashboardLayoutProps) {
  const { state, dispatch } = useTodoContext();
  

  const [mobileOpen, setMobileOpen] = useState(false);
  

  const [filter, setFilter] = useState<'all' | 'active' | 'completed'>('all');
  const [view, setView] = useState<'tasks' | 'register'>('tasks');
  const [registrationStep, setRegistrationStep] = useState(1);

  const handleDrawerToggle = () => setMobileOpen(!mobileOpen);

  return (
    <Box sx={{ display: 'flex', minHeight: '100vh', bgcolor: 'background.default', color: 'text.primary' }}>
      
      <AppHeader 
        onToggleDarkMode={onToggleDarkMode} 
        onDrawerToggle={handleDrawerToggle} 
        mode={mode} 
      />
      
      <Sidebar mobileOpen={mobileOpen} onDrawerToggle={handleDrawerToggle} />

      <Box component="main" sx={{ 
        flexGrow: 1, 
        p: { xs: 2, sm: 3 }, 
        width: { md: `calc(100% - 240px)` } 
      }}>
        <Toolbar />
        
        <Container maxWidth="lg" sx={{ mt: { xs: 2, md: 4 } }}>
          
          <Stack direction="row" spacing={2} sx={{ mb: 4 }}>
            <Button variant={view === 'tasks' ? 'contained' : 'outlined'} onClick={() => setView('tasks')}>
              Zadania
            </Button>
            <Button variant={view === 'register' ? 'contained' : 'outlined'} onClick={() => setView('register')}>
              Rejestracja
            </Button>
          </Stack>

          {view === 'tasks' ? (
            <>
              {/* Statystyki - Responsywny Grid */}
              <StatsGrid />

              {/* Karta Zadań */}
              <Paper sx={{ mt: 4, p: { xs: 2, md: 4 }, borderRadius: 3, boxShadow: 3 }}>
                <Typography variant="h5" sx={{ 
                  mb: 3, 
                  fontWeight: 700, 
                  fontSize: 'clamp(1.2rem, 3vw, 1.6rem)' 
                }}>
                  Moje Zadania
                </Typography>

                <TodoInput onAdd={(text) => dispatch({ type: 'ADD_TODO', payload: text })} />
                
                <TodoList 
                  todos={state.todos} 
                  filter={filter}
                  onToggle={(id) => dispatch({ type: 'TOGGLE_TODO', payload: id })}
                  onDelete={(id) => dispatch({ type: 'DELETE_TODO', payload: id })}
                />
              </Paper>
            </>
          ) : (
            /* Widok Lab 7 - Formularz z walidacją Zod */
            <Paper sx={{ p: { xs: 2, md: 4 }, borderRadius: 3 }}>
              <Typography variant="h5" sx={{ mb: 3, fontWeight: 700 }}>
                Kreator Konta (Krok {registrationStep}/3)
              </Typography>
              
              {registrationStep === 1 && (
                <RegistrationForm onNext={(data) => {
                  console.log('Dane z kroku 1:', data);
                  setRegistrationStep(2);
                }} />
              )}
              
              {registrationStep === 2 && (
                <Box sx={{ textAlign: 'center', py: 4 }}>
                  <Typography variant="h6">Dane zapisane pomyślnie!</Typography>
                  <Button sx={{ mt: 2 }} onClick={() => setRegistrationStep(1)}>Wróć</Button>
                </Box>
              )}
            </Paper>
          )}

        </Container>
      </Box>
    </Box>
  );
}