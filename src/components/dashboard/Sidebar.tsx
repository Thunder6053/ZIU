import { Drawer, List, ListItem, ListItemButton, ListItemIcon, ListItemText, Toolbar, Typography, Divider, Box } from '@mui/material';
import DashboardIcon from '@mui/icons-material/Dashboard';
import TaskIcon from '@mui/icons-material/Task';
import SettingsIcon from '@mui/icons-material/Settings';

const DRAWER_WIDTH = 240;

interface SidebarProps {
  mobileOpen: boolean;
  onDrawerToggle: () => void;
}

const navItems = [
  { label: 'Dashboard', icon: DashboardIcon },
  { label: 'Zadania', icon: TaskIcon },
  { label: 'Ustawienia', icon: SettingsIcon },
];

export default function Sidebar({ mobileOpen, onDrawerToggle }: SidebarProps) {
  const drawerContent = (
    <Box>
      <Toolbar>
        <Typography variant='h6' component="div" fontWeight={700} color="primary">TodoApp</Typography>
      </Toolbar>
      <Divider />
      {/* Poprawna struktura listy dla czytników ekranu */}
      <List component="nav" aria-label="Menu główne">
        {navItems.map((item) => (
          <ListItem key={item.label} disablePadding>
            <ListItemButton aria-label={`Przejdź do: ${item.label}`}>
              <ListItemIcon sx={{ color: 'primary.main' }}>
                <item.icon aria-hidden="true" />
              </ListItemIcon>
              <ListItemText primary={item.label} />
            </ListItemButton>
          </ListItem>
        ))}
      </List>
    </Box>
  );

  return (
    <Box component="nav" sx={{ width: { md: DRAWER_WIDTH }, flexShrink: { md: 0 } }}>
      <Drawer
        variant="temporary"
        open={mobileOpen}
        onClose={onDrawerToggle}
        ModalProps={{ keepMounted: true }}
        aria-label="Menu mobilne"
        sx={{
          display: { xs: 'block', md: 'none' },
          '& .MuiDrawer-paper': { boxSizing: 'border-box', width: DRAWER_WIDTH },
        }}
      >
        {drawerContent}
      </Drawer>
      <Drawer
        variant="permanent"
        sx={{
          display: { xs: 'none', md: 'block' },
          '& .MuiDrawer-paper': { boxSizing: 'border-box', width: DRAWER_WIDTH, bgcolor: 'background.paper' },
        }}
        open
      >
        {drawerContent}
      </Drawer>
    </Box>
  );
}