import { Stack, Typography } from '@mui/material';

export const CopyDisclaimer = () => {
    return (
        <Stack>
            <Typography variant="caption" sx={{ textDecoration: 'underline' }}>
                disclaimer:
            </Typography>
            <Typography variant="caption">
                i have done my best attempt to get accurate data (from
                tramtracker specifically), but there are definitely a few stops
                which are not quite right.
            </Typography>
        </Stack>
    );
};
