import { useMemo } from 'react';
import { Box, Link, Typography } from '@mui/material';
import { useStops } from '../api/get-stops';
import { StopsTable } from './stops-table';
import { useStopFilters } from '../hooks/use-stop-filters';
import { StopFilters } from './stop-filters';
import { filterStops } from '../utils/filter-stops';
import type { Stop } from '../types';

const EMPTY_STOPS: Stop[] = [];

export const StopsView = () => {
    const { data, isPending, isError, error } = useStops();
    const { filters, setParam, resetFilters } = useStopFilters();
    const stops = data ?? EMPTY_STOPS;

    const routes = useMemo(
        () =>
            [...new Set(stops.flatMap((s) => s.routes))].sort(
                (a, b) => Number(a) - Number(b),
            ),
        [stops],
    );
    const cityDirections = useMemo(
        () =>
            [...new Set(stops.map((s) => s.cityDirection).filter(Boolean))].sort(
                (a, b) => a.localeCompare(b),
            ),
        [stops],
    );
    const suburbs = useMemo(
        () =>
            [...new Set(stops.map((s) => s.suburb).filter(Boolean))].sort(
                (a, b) => a.localeCompare(b),
            ),
        [stops],
    );
    const results = useMemo(
        () => filterStops(stops, filters),
        [
            stops,
            filters.q,
            filters.route,
            filters.direction,
            filters.cityDirection,
            filters.suburb,
        ],
    );

    if (isPending)
        return (
            <Typography variant="caption">
                Loading data (please wait)...
            </Typography>
        );
    if (isError)
        return (
            <Box sx={{ display: 'flex', flexDirection: 'row', gap: 1 }}>
                <Typography variant="caption">{error.message}</Typography>
                <Link href="/" variant="caption">
                    (retry)
                </Link>
            </Box>
        );

    return (
        <>
            <StopFilters
                filters={filters}
                routes={routes}
                cityDirections={cityDirections}
                suburbs={suburbs}
                onChange={setParam}
                onReset={resetFilters}
            />
            <StopsTable stops={results} />
        </>
    );
};
