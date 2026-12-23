import type { ReactNode } from 'react';
import { ThemeProvider } from '@mui/material/styles';
import CssBaseline from '@mui/material/CssBaseline';
import { theme } from '@/theme';

interface ThemeProviderProps {
    children: ReactNode;
}

export function AppThemeProvider({ children }: ThemeProviderProps) {
    return (
        <ThemeProvider theme={theme} defaultMode="light">
            <CssBaseline />
            {children}
        </ThemeProvider>
    );
}
