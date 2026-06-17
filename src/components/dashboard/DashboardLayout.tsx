import { useState } from 'react';
import { Box, Toolbar, Container, Paper, Typography } from '@mui/material';
import Sidebar from './Sidebar';
import AppHeader from './AppHeader';
import StatsGrid from './StatsGrid';
import TodoInput from '../TodoInput'; 
import TodoList from '../TodoList';   
import { useTodoContext } from '../../context/TodoContext';

export default function DashboardLayout({ onToggleDarkMode, mode }: { onToggleDarkMode: () => void, mode: 'light' | 'dark' }) {
  const { state, dispatch } = useTodoContext();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [filter, setFilter] = useState<'all' | 'active' | 'completed'>('all');

  const handleDrawerToggle = () => setMobileOpen(!mobileOpen);

  return (
    <Box sx={{ display: 'flex', minHeight: '100vh', bgcolor: 'background.default' }}>
      <AppHeader onToggleDarkMode={onToggleDarkMode} onDrawerToggle={handleDrawerToggle} mode={mode} />
      
      <Sidebar mobileOpen={mobileOpen} onDrawerToggle={handleDrawerToggle} />

      <Box component="main" sx={{ 
        flexGrow: 1, 
        p: { xs: 1, sm: 3 },
        width: { md: `calc(100% - 240px)` } 
      }}>
        <Toolbar />
        <Container maxWidth="lg" sx={{ mt: { xs: 2, md: 4 } }}>
          <StatsGrid />
          
          <Paper sx={{ 
            mt: 4, 
            p: { xs: 2, md: 4 },
            borderRadius: 2 
          }}>
            <Typography variant="h5" sx={{ 
              mb: 3, 
              fontWeight: 700, 
              fontSize: 'clamp(1.2rem, 3vw, 1.5rem)'
            }}>
              Zadania
            </Typography>
            <TodoInput onAdd={(text) => dispatch({ type: 'ADD_TODO', payload: text })} />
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