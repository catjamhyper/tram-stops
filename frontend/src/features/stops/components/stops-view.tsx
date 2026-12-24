import { Typography } from '@mui/material';
import { useStops } from '../api/get-stops';
import { StopsTable } from './stops-table';

export const StopsView = () => {
    const { data, isPending, isError } = useStops();

    if (isPending) return <Typography>Loading...</Typography>;
    if (isError) return <Typography>Error :(</Typography>;

    return (
        <>
            <StopsTable stops={data} />
        </>
    );
};
