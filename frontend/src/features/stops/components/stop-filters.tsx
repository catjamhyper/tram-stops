import { Box, Button, MenuItem, TextField } from '@mui/material';
import type { StopFilters as Filters } from '../types';

type Props = {
    filters: Filters;
    routes: string[];
    cityDirections: string[];
    suburbs: string[];
    onChange: (key: string, value: string) => void;
    onReset: () => void;
};

export const StopFilters = ({
    filters,
    routes,
    cityDirections,
    suburbs,
    onChange,
    onReset,
}: Props) => (
    <Box
        sx={{
            display: 'grid',
            gridTemplateColumns: { xs: 'minmax(0, 1fr)', md: '1fr 1fr' },
            gridTemplateAreas: {
                xs: '"search" "filters" "reset"',
                md: '"search filters" "reset filters"',
            },
            gap: 1,
            mb: 1,
        }}
    >
        <Box
            sx={{
                gridArea: 'search',
                minWidth: 0,
            }}
        >
            <TextField
                size="small"
                label="search name or stop id"
                value={filters.q}
                fullWidth
                onChange={(e) => onChange('q', e.target.value)}
                sx={{
                    '& .MuiInputBase-root': {
                        height: 32,
                        fontSize: 11,
                    },
                    '& .MuiInputLabel-root': {
                        fontSize: 11,
                    },
                }}
            />
        </Box>

        {/* Route and Direction */}
        <Box
            sx={{
                gridArea: 'filters',
                minWidth: 0,
                display: 'grid',
                gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
                gap: 1,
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

            <TextField
                select
                size="small"
                label="city direction"
                value={filters.cityDirection}
                fullWidth
                onChange={(e) => onChange('cityDirection', e.target.value)}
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
                    All city directions
                </MenuItem>
                {cityDirections.map((cityDirection) => (
                    <MenuItem
                        key={cityDirection}
                        value={cityDirection}
                        sx={{ fontSize: 11 }}
                    >
                        {cityDirection}
                    </MenuItem>
                ))}
            </TextField>

            <TextField
                select
                size="small"
                label="suburb"
                value={filters.suburb}
                fullWidth
                onChange={(e) => onChange('suburb', e.target.value)}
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
                    All suburbs
                </MenuItem>
                {suburbs.map((suburb) => (
                    <MenuItem key={suburb} value={suburb} sx={{ fontSize: 11 }}>
                        {suburb}
                    </MenuItem>
                ))}
            </TextField>
        </Box>
        <Button
            variant="text"
            disableRipple
            onClick={onReset}
            sx={{
                gridArea: 'reset',
                justifySelf: 'start',
                minHeight: 32,
                fontSize: 11,
                color: 'text.secondary',
                fontStyle: 'italic',
                p: 0.5,
                textDecoration: 'none',
                '&:hover': {
                    backgroundColor: 'transparent',
                    textDecoration: 'underline',
                },
            }}
        >
            (Reset filters)
        </Button>
    </Box>
);
