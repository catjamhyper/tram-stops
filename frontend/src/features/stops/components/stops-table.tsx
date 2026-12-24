import {
    Table,
    TableBody,
    TableCell,
    TableContainer,
    TableHead,
    TableRow,
} from '@mui/material';
import type { Stop } from '../types';

const columns = ['tramtracker', 'GTFS', 'stop', 'routes', 'direction'];

export const StopsTable = ({ stops }: { stops: Stop[] }) => (
    <TableContainer
        sx={{
            maxHeight: '90vh',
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
                    {columns.map((c) => (
                        <TableCell key={c}>{c}</TableCell>
                    ))}
                </TableRow>
            </TableHead>

            <TableBody>
                {stops.map((s) => (
                    <TableRow key={s.tramtrackerId} hover>
                        <TableCell>{s.tramtrackerId}</TableCell>
                        <TableCell>{s.gtfsId}</TableCell>
                        <TableCell>{s.gtfsName}</TableCell>
                        <TableCell>{s.routes.join(', ')}</TableCell>
                        <TableCell>{s.directions.join(', ')}</TableCell>
                    </TableRow>
                ))}
            </TableBody>
        </Table>
    </TableContainer>
);
