import Box from '@mui/material/Box';
import { StopsView } from '@/features';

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
            <StopsView />
        </Box>
    );
}
