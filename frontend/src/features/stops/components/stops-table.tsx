import { useMemo, useState } from 'react';
import {
    Box,
    Link,
    Table,
    TableBody,
    TableCell,
    TableContainer,
    TableHead,
    TableRow,
    TableSortLabel,
    Typography,
} from '@mui/material';
import type { Stop } from '../types';
import { getNextSort, sortStops, type StopSort } from '../utils/sort-stops';

interface TableColumn {
    label: string;
    key: keyof Stop;
}

const colHeaders: TableColumn[] = [
    { label: 'ttracker', key: 'tramtrackerId' },
    {
        label: 'GTFS',
        key: 'gtfsId',
    },
    { label: 'stop #', key: 'stopNo' },
    { label: 'stop', key: 'stopName' },
    {
        label: 'routes',
        key: 'routes',
    },
    {
        label: 'city direction',
        key: 'cityDirection',
    },
    { label: 'direction', key: 'directions' },
    { label: 'suburb', key: 'suburb' },
];

export const StopsTable = ({ stops }: { stops: Stop[] }) => {
    const [sort, setSort] = useState<StopSort>({
        key: 'gtfsId',
        direction: 'asc',
    });

    const handleSort = (key: keyof Stop) => {
        setSort((current) => getNextSort(current, key));
    };

    const sortedStops = useMemo(() => sortStops(stops, sort), [stops, sort]);

    return (
        <>
            <TableContainer
                sx={{
                    maxHeight: '70vh',
                    overflow: 'auto',

                    scrollbarWidth: 'thin',
                    scrollbarColor: 'rgba(128, 128, 128, 0.5) transparent',

                    '&::-webkit-scrollbar': {
                        width: '4px',
                        height: '4px',
                    },
                    '&::-webkit-scrollbar-track': {
                        background: 'transparent',
                    },
                    '&::-webkit-scrollbar-thumb': {
                        backgroundColor: 'rgba(128, 128, 128, 0.5)',
                        borderRadius: '4px',
                    },
                    '&::-webkit-scrollbar-thumb:hover': {
                        backgroundColor: 'rgba(128, 128, 128, 0.8)',
                    },
                }}
            >
                <Table size="small" stickyHeader>
                    <TableHead>
                        <TableRow>
                            {colHeaders.map((c) => (
                                <TableCell
                                    sortDirection={
                                        sort?.key === c.key
                                            ? sort.direction
                                            : false
                                    }
                                >
                                    <TableSortLabel
                                        active={sort?.key === c.key}
                                        direction={
                                            sort?.key === c.key
                                                ? sort.direction
                                                : 'asc'
                                        }
                                        onClick={() => handleSort(c.key)}
                                        sx={{
                                            display: 'flex',
                                            justifyContent: 'flex-start',
                                            width: '100%',
                                            cursor: 'pointer',
                                            color: 'text.primary',
                                            '& .MuiTableSortLabel-icon': {
                                                fontSize: 12,
                                            },
                                            '&.Mui-active .MuiTableSortLabel-icon':
                                                {
                                                    color: 'text.primary',
                                                },
                                        }}
                                    >
                                        {c.label}
                                    </TableSortLabel>
                                </TableCell>
                            ))}
                        </TableRow>
                    </TableHead>

                    <TableBody>
                        {sortedStops.map((s) => (
                            <TableRow key={s.tramtrackerId} hover>
                                <TableCell>
                                    <Link
                                        href={`https://tramtracker.com.au/pid.html#pid-page?tid=${s.tramtrackerId}`}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                    >
                                        {s.tramtrackerId}
                                    </Link>
                                </TableCell>
                                <TableCell>{s.gtfsId}</TableCell>
                                <TableCell>{s.stopNo}</TableCell>
                                <TableCell>{s.stopName}</TableCell>
                                <TableCell>{s.routes.join(', ')}</TableCell>
                                <TableCell>{s.cityDirection}</TableCell>
                                <TableCell>{s.directions.join(', ')}</TableCell>
                                <TableCell>{s.suburb}</TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
            </TableContainer>
            {stops.length > 0 ? (
                <Box sx={{ mt: 0.5, fontSize: 10 }}>
                    <Typography sx={{ fontSize: 10 }}>
                        number of stops: {stops.length}
                    </Typography>
                </Box>
            ) : (
                <Box
                    sx={{
                        display: 'flex',
                        justifyContent: 'center',
                        mt: 4,
                    }}
                >
                    <Typography sx={{ fontSize: 11 }}>
                        there are no stops to display.
                    </Typography>
                </Box>
            )}
        </>
    );
};
