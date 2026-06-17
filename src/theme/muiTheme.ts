import { createTheme, PaletteMode, ThemeOptions } from '@mui/material/styles';

// 1. Definiujemy paletę dla jasnego motywu (Twoje obecne kolory)
const lightPalette = {
  primary: {
    main:         '#1565C0',  // brand blue
    light:        '#1E88E5',
    dark:         '#0D47A1',
    contrastText: '#FFFFFF',
  },
  secondary: {
    main:  '#E65100',  // accent orange
    light: '#FF8A65',
    dark:  '#BF360C',
  },
  success:    { main: '#2E7D32' },
  error:      { main: '#B71C1C' },
  background: {
    default: '#F5F7FA',
    paper:   '#FFFFFF',
  },
};

// 2. Definiujemy paletę dla ciemnego motywu
const darkPalette = {
  // Główne kolory zostawiamy takie same (lub możesz je lekko przyciemnić/rozjaśnić jeśli wolisz)
  primary: lightPalette.primary,
  secondary: lightPalette.secondary,
  success: lightPalette.success,
  error: lightPalette.error,
  background: {
    default: '#121212', // Standardowe ciemne tło w Material Design
    paper:   '#1E1E1E', // Nieco jaśniejsze tło dla kart (np. Twojego MuiCard)
  },
  text: {
    primary: '#FFFFFF',
    secondary: '#B0BEC5',
  },
};

// 3. Wydzielamy Twoje wspólne ustawienia (typografia, shape, components),
// aby nie duplikować kodu dla obu trybów.
const sharedSettings: ThemeOptions = {
  typography: {
    fontFamily: '"Roboto", "Helvetica", "Arial", sans-serif',
    h4:     { fontWeight: 700, letterSpacing: '-0.02em' },
    h5:     { fontWeight: 600 },
    h6:     { fontWeight: 600 },
    button: { textTransform: 'none', fontWeight: 600 },
  },
  shape: {
    borderRadius: 10,
  },
  spacing: 8,
  components: {
    MuiButton: {
      defaultProps: { disableElevation: true },
      styleOverrides: {
        root: { borderRadius: 8, paddingLeft: 20, paddingRight: 20 },
      },
    },
    MuiTextField: {
      defaultProps: { variant: 'outlined', size: 'small' },
    },
    MuiCard: {
      styleOverrides: {
        // Zostawiam Twój cień, ale w ciemnym motywie może być on mało widoczny.
        // W razie potrzeby można to w przyszłości uzależnić od trybu.
        root: { boxShadow: '0 2px 12px rgba(0,0,0,0.08)', borderRadius: 12 },
      },
    },
  },
};

// 4. Tworzymy i eksportujemy funkcję, która wygeneruje motyw w oparciu o przekazany tryb
export const createAppTheme = (mode: PaletteMode) =>
    createTheme({
      palette: {
        mode,
        ...(mode === 'light' ? lightPalette : darkPalette),
      },
      ...sharedSettings,
    });