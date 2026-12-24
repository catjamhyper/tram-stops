import Box from '@mui/material/Box';
import { StopsView } from '@/features';
import { ThemeToggle } from '@/components';
import { Typography } from '@mui/material';

export default function App() {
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
            <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                <Typography variant="body2" sx={{ fontWeight: 'bold' }}>
                    melbourne tram stops
                </Typography>
                <ThemeToggle />
            </Box>
            <StopsView />
        </Box>
    );
}
