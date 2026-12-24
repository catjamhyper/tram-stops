import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { AppProvider } from '@/app';
import { AppRouter } from './app/router.tsx';

createRoot(document.getElementById('root')!).render(
    <StrictMode>
        <AppProvider>
            <AppRouter />
        </AppProvider>
    </StrictMode>,
);
