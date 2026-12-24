import {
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
    { label: 'stop', tooltip: 'stop name' },
    { label: 'routes', tooltip: 'routes which service this stop' },
    { label: 'direction', tooltip: 'stop direction' },
];

export const StopsTable = ({ stops }: { stops: Stop[] }) => (
    <>
        <TableContainer
            sx={{
                maxHeight: '88vh',
                overflow: 'auto',
                mt: 0.5,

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
                                                    offset: [0, -12],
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
                                    sx={{ color: 'text.secondary' }}
                                >
                                    {s.tramtrackerId}
                                </Link>
                            </TableCell>
                            <TableCell>{s.gtfsId}</TableCell>
                            <TableCell>{s.gtfsName}</TableCell>
                            <TableCell>{s.routes.join(', ')}</TableCell>
                            <TableCell>{s.directions.join(', ')}</TableCell>
                        </TableRow>
                    ))}
                </TableBody>
            </Table>
        </TableContainer>
        <Typography sx={{ fontSize: 10, mt: 0.5 }}>
            number of stops: {stops.length}
        </Typography>
    </>
);
