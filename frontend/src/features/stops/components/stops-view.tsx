import { Typography } from '@mui/material';
import { useStops } from '../api/get-stops';
import { StopsTable } from './stops-table';
import { useStopFilters } from '../hooks/use-stop-filters';
import { StopFilters } from './stop-filters';
import { filterStops } from '../utils/filter-stops';

export const StopsView = () => {
    const { data, isPending, isError } = useStops();
    const { filters, setParam } = useStopFilters();

    if (isPending) return <Typography>Loading...</Typography>;
    if (isError) return <Typography>Error :(</Typography>;

    const routes = [...new Set(data.flatMap((s) => s.routes))].sort(
        (a, b) => Number(a) - Number(b),
    );
    const results = filterStops(data, filters);

    return (
        <>
            <StopFilters
                filters={filters}
                routes={routes}
                onChange={setParam}
            />
            <StopsTable stops={results} />
        </>
    );
};
