import { ThemeToggle } from '@/components/ui';
import Box from '@mui/material/Box';

export default function App() {
    return (
        <Box
            sx={{
                bgcolor: 'background.default',
                color: 'text.primary',
                p: 2,
                display: 'flex',
            }}
        >
            <Box sx={{ ml: 'auto' }}>
                <ThemeToggle />
            </Box>
        </Box>
    );
}
