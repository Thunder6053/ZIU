import { AppBar, Toolbar, Typography, Box, IconButton } from '@mui/material';
import MenuIcon from '@mui/icons-material/Menu';
import NotificationsIcon from '@mui/icons-material/Notifications';
import DarkModeIcon from '@mui/icons-material/DarkMode';
import LightModeIcon from '@mui/icons-material/LightMode';

interface AppHeaderProps {
  onToggleDarkMode: () => void;
  onDrawerToggle: () => void;
  mode: 'light' | 'dark';
}

export default function AppHeader({ onToggleDarkMode, onDrawerToggle, mode }: AppHeaderProps) {
  return (
    <AppBar 
      position="fixed" 
      component="header"
      sx={{ 
        zIndex: (theme) => theme.zIndex.drawer + 1, 
        bgcolor: 'background.paper', 
        color: 'text.primary',
        backgroundImage: 'none'
      }}
    >
      <Toolbar>
        <IconButton
          color="inherit"
          aria-label="Otwórz menu nawigacji"
          edge="start"
          onClick={onDrawerToggle}
          sx={{ mr: 2, display: { md: 'none' } }}
        >
          <MenuIcon />
        </IconButton>

        <Typography 
          variant="h6" 
          component="h1" 
          noWrap 
          sx={{ flexGrow: 1, fontWeight: 700, fontSize: 'clamp(1rem, 2.5vw, 1.25rem)' }}
        >
          TodoApp Dashboard
        </Typography>
        
        <Box sx={{ display: 'flex', gap: 1 }}>
          <IconButton 
            onClick={onToggleDarkMode} 
            color="inherit"
            aria-label={mode === 'dark' ? "Przełącz na tryb jasny" : "Przełącz na tryb ciemny"}
          >
            {mode === 'dark' ? <LightModeIcon /> : <DarkModeIcon />}
          </IconButton>
          
          <IconButton color="inherit" aria-label="Powiadomienia">
            <NotificationsIcon />
          </IconButton>
        </Box>
      </Toolbar>
    </AppBar>
  );
}