import { useState } from 'react';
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
    Tooltip,
    Typography,
} from '@mui/material';
import type { Stop } from '../types';

interface TableColumn {
    label: string;
    tooltip: string;
    key: keyof Stop;
}

const colHeaders: TableColumn[] = [
    { label: 'ttracker', tooltip: 'tramtracker stop ID', key: 'tramtrackerId' },
    {
        label: 'GTFS',
        tooltip: 'GTFS/Transport Victoria stop ID',
        key: 'gtfsId',
    },
    { label: 'stop #', tooltip: 'stop number', key: 'stopNo' },
    { label: 'stop', tooltip: 'stop name', key: 'stopName' },
    {
        label: 'routes',
        tooltip: 'routes which service this stop',
        key: 'routes',
    },
    {
        label: 'city direction',
        tooltip: 'city direction',
        key: 'cityDirection',
    },
    { label: 'direction', tooltip: 'stop direction', key: 'directions' },
    { label: 'suburb', tooltip: 'location of stop', key: 'suburb' },
];

type SortDirection = 'asc' | 'desc';

export const StopsTable = ({ stops }: { stops: Stop[] }) => {
    const [sort, setSort] = useState<{
        key: keyof Stop;
        direction: SortDirection;
    }>({ key: 'stopNo', direction: 'asc' });

    const sortedStops = sort
        ? [...stops].sort((a, b) => {
              const aValue = a[sort.key];
              const bValue = b[sort.key];
              const comparison =
                  typeof aValue === 'number' && typeof bValue === 'number'
                      ? aValue - bValue
                      : String(aValue).localeCompare(
                            String(bValue),
                            undefined,
                            {
                                numeric: true,
                                sensitivity: 'base',
                            },
                        );
              return sort.direction === 'asc' ? comparison : -comparison;
          })
        : stops;

    const handleSort = (key: keyof Stop) => {
        setSort((current) => ({
            key,
            direction:
                current?.key === key && current.direction === 'asc'
                    ? 'desc'
                    : 'asc',
        }));
    };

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
                                <Tooltip
                                    key={c.key}
                                    title={c.tooltip}
                                    placement="bottom-start"
                                    slotProps={{
                                        popper: {
                                            modifiers: [
                                                {
                                                    name: 'offset',
                                                    options: {
                                                        offset: [0, -20],
                                                    },
                                                },
                                            ],
                                        },
                                    }}
                                >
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
                                </Tooltip>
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
            <Box
                sx={{
                    display: 'flex',
                    flexDirection: 'row',
                    justifyContent: 'space-between',
                    mt: 0.5,
                    fontSize: 10,
                }}
            >
                <Typography sx={{ fontSize: 10 }}>
                    number of stops: {stops.length}
                </Typography>
                <Link href="/">(home/reset)</Link>
            </Box>
        </>
    );
};
