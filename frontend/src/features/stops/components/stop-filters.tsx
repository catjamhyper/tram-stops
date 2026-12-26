import { MenuItem, Stack, TextField } from '@mui/material';
import type { StopFilters as Filters } from '../types';

type Props = {
    filters: Filters;
    routes: string[];
    onChange: (key: string, value: string) => void;
};

export const StopFilters = ({ filters, routes, onChange }: Props) => (
    <Stack direction={{ xs: 'column', md: 'row' }} spacing={1} sx={{ mb: 1 }}>
        {/* Search */}
        <TextField
            size="small"
            label="search name or stop id"
            value={filters.q}
            fullWidth
            onChange={(e) => onChange('q', e.target.value)}
            sx={{
                flex: 1,
                '& .MuiInputBase-root': {
                    height: 32,
                    fontSize: 11,
                },
                '& .MuiInputLabel-root': {
                    fontSize: 11,
                },
            }}
        />

        {/* Route and Direction */}
        <Stack
            direction="row"
            spacing={1}
            sx={{
                flex: 1,
                minWidth: 0,
            }}
        >
            <TextField
                select
                size="small"
                label="route"
                value={filters.route}
                fullWidth
                onChange={(e) => onChange('route', e.target.value)}
                sx={{
                    minWidth: 0,
                    '& .MuiInputBase-root': {
                        height: 32,
                        fontSize: 11,
                    },
                    '& .MuiInputLabel-root': {
                        fontSize: 11,
                    },
                }}
            >
                <MenuItem value="" sx={{ fontSize: 11 }}>
                    All routes
                </MenuItem>
                {routes.map((r) => (
                    <MenuItem key={r} value={r} sx={{ fontSize: 11 }}>
                        {r}
                    </MenuItem>
                ))}
            </TextField>

            <TextField
                select
                size="small"
                label="direction"
                value={filters.direction}
                fullWidth
                onChange={(e) => onChange('direction', e.target.value)}
                sx={{
                    minWidth: 0,
                    '& .MuiInputBase-root': {
                        height: 32,
                        fontSize: 11,
                    },
                    '& .MuiInputLabel-root': {
                        fontSize: 11,
                    },
                }}
            >
                <MenuItem value="" sx={{ fontSize: 11 }}>
                    Either direction
                </MenuItem>
                <MenuItem value="both" sx={{ fontSize: 11 }}>
                    Both directions
                </MenuItem>
                <MenuItem value="up" sx={{ fontSize: 11 }}>
                    Up
                </MenuItem>
                <MenuItem value="down" sx={{ fontSize: 11 }}>
                    Down
                </MenuItem>
            </TextField>
        </Stack>
    </Stack>
);
