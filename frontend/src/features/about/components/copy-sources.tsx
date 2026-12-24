import { Stack, Typography } from '@mui/material';
import { AboutLink } from './about-link';
import { GTFS_SCHEDULE_URL, TRAMTRACKER_URL } from '../constants';

export const CopySources = () => {
    return (
        <Stack>
            <Typography variant="caption" sx={{ textDecoration: 'underline' }}>
                data sources:
            </Typography>
            <Typography variant="caption">
                GTFS schedule -{' '}
                <AboutLink text={GTFS_SCHEDULE_URL} url={GTFS_SCHEDULE_URL} />
            </Typography>
            <Typography variant="caption">
                tramtracker -{' '}
                <AboutLink text={TRAMTRACKER_URL} url={TRAMTRACKER_URL} />
            </Typography>
        </Stack>
    );
};
