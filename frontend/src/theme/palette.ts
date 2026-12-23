import type { PaletteOptions } from '@mui/material/styles';
import { colours } from './colours';

export const lightPalette: PaletteOptions = {
    mode: 'light',
    background: {
        default: colours.light.background,
    },
    text: {
        primary: colours.light.text,
        secondary: colours.light.link,
    },
};

export const darkPalette: PaletteOptions = {
    mode: 'dark',
    background: {
        default: colours.dark.background,
    },
    text: {
        primary: colours.dark.text,
        secondary: colours.dark.link,
    },
};
