import { Box } from '@mui/material';
import type { ReactNode } from 'react';
import { NavBar } from '../navigation';

export const Layout = ({
    page,
    children,
}: {
    page: 'home' | 'about';
    children: ReactNode;
}) => {
    return (
        <Box
            sx={{
                bgcolor: 'background.default',
                color: 'text.primary',
                p: 2,
                display: 'flex',
                flexDirection: 'column',
            }}
        >
            <NavBar current={page} />
            {children}
        </Box>
    );
};
