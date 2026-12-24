import { ThemeToggle } from '@/components';
import { StopsView } from '@/features/stops/components/stops-view';
import { Box, Typography } from '@mui/material';

export const StopsRoute = () => (
    <Box
        sx={{
            bgcolor: 'background.default',
            color: 'text.primary',
            p: 2,
            display: 'flex',
            flexDirection: 'column',
        }}
    >
        <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 2 }}>
            <Typography variant="body2" sx={{ fontWeight: 'bold' }}>
                tram stops
            </Typography>
            <ThemeToggle />
        </Box>
        <StopsView />
    </Box>
);
