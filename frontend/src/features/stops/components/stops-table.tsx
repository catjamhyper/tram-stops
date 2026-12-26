import {
    Box,
    Link,
    Table,
    TableBody,
    TableCell,
    TableContainer,
    TableHead,
    TableRow,
    Tooltip,
    Typography,
} from '@mui/material';
import type { Stop } from '../types';

interface TableColum {
    label: string;
    tooltip: string;
}

const colHeaders: TableColum[] = [
    { label: 'ttracker', tooltip: 'tramtracker stop ID' },
    { label: 'GTFS', tooltip: 'GTFS/Transport Victoria stop ID' },
    { label: 'stop #', tooltip: 'stop number' },
    { label: 'stop', tooltip: 'stop name' },
    { label: 'routes', tooltip: 'routes which service this stop' },
    { label: 'city direction', tooltip: 'city direction' },
    { label: 'direction', tooltip: 'stop direction' },
    { label: 'suburb', tooltip: 'location of stop' },
];

export const StopsTable = ({ stops }: { stops: Stop[] }) => (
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
                                <TableCell key={c.label}>{c.label}</TableCell>
                            </Tooltip>
                        ))}
                    </TableRow>
                </TableHead>

                <TableBody>
                    {stops.map((s) => (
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
