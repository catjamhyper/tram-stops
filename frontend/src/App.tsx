import Box from '@mui/material/Box';
import { useStops } from './features/stops/api/get-stops';
import { Typography } from '@mui/material';

export default function App() {
    const { data, isPending, isError } = useStops();

    if (isPending || isError) return;

    return (
        <Box
            sx={{
                bgcolor: 'background.default',
                color: 'text.primary',
                p: 2,
                display: 'flex',
            }}
        >
            <Typography>{JSON.stringify(data, null, 2)}</Typography>
        </Box>
    );
}
