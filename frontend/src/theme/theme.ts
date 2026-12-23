import { createTheme } from '@mui/material/styles';
import { lightPalette, darkPalette } from './palette';

export const theme = createTheme({
    colorSchemes: {
        light: {
            palette: lightPalette,
        },
        dark: {
            palette: darkPalette,
        },
    },
});
