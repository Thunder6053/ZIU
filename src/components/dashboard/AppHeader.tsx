import { AppBar, Toolbar, Typography, Box, IconButton, PaletteMode } from '@mui/material'; // Dodany import PaletteMode
import NotificationsIcon from '@mui/icons-material/Notifications';
import DarkModeIcon from '@mui/icons-material/DarkMode';
import LightModeIcon from '@mui/icons-material/LightMode'; // Importujemy ikonę słoneczka

// 1. Definiujemy typy propsów, żeby TypeScript był zadowolony
interface AppHeaderProps {
    toggleTheme: () => void;
    mode: PaletteMode;
}

// 2. Odbieramy propsy w komponencie
export default function AppHeader({ toggleTheme, mode }: AppHeaderProps) {
    return (
        <AppBar
            position="fixed"
            sx={{
                zIndex: (theme) => theme.zIndex.drawer + 1,
                bgcolor: 'background.paper',
                color: 'text.primary',
                // Opcjonalnie: lekko zmieniamy cień w ciemnym motywie, żeby był lepiej widoczny (lub mniej inwazyjny)
                boxShadow: mode === 'dark' ? '0 1px 3px rgba(255,255,255,0.05)' : '0 1px 3px rgba(0,0,0,0.1)'
            }}
        >
            <Toolbar>
                <Typography variant="h6" noWrap component="div" sx={{ flexGrow: 1, fontWeight: 700 }}>
                    TodoApp Dashboard
                </Typography>
                <Box sx={{ display: 'flex', gap: 1 }}>

                    {/* 3. Podpinamy akcję onClick i warunkowo wyświetlamy odpowiednią ikonę! */}
                    <IconButton color="inherit" onClick={toggleTheme}>
                        {mode === 'dark' ? <LightModeIcon /> : <DarkModeIcon />}
                    </IconButton>

                    <IconButton color="inherit"><NotificationsIcon /></IconButton>
                </Box>
            </Toolbar>
        </AppBar>
    );
}