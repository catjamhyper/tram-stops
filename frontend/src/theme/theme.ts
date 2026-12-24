import { createTheme } from '@mui/material/styles';
import { lightPalette, darkPalette } from './palette';

export const theme = createTheme({
    typography: {
        fontFamily: 'monospace',
    },
    colorSchemes: {
        light: {
            palette: lightPalette,
        },
        dark: {
            palette: darkPalette,
        },
    },
    components: {
        MuiTooltip: {
            styleOverrides: {
                tooltip: {
                    fontSize: '10px',
                },
            },
        },
        MuiTableCell: {
            styleOverrides: {
                root: {
                    fontSize: '10px',
                },
                head: {
                    fontWeight: 'bold',
                },
            },
        },
    },
});
