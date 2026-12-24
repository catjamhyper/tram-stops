import {
    Table,
    TableBody,
    TableCell,
    TableContainer,
    TableHead,
    TableRow,
} from '@mui/material';
import type { Stop } from '../types';

const columns = [
    'tramtracker id',
    'GTFS id',
    'tramtracker name',
    'GTFS name',
    'routes',
    'direction',
    'review',
];

export const StopsTable = ({ stops }: { stops: Stop[] }) => (
    <TableContainer>
        <Table size="small">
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
                        <TableCell>{s.tramtrackerName}</TableCell>
                        <TableCell>{s.gtfsName}</TableCell>
                        <TableCell>{s.routes.join(', ')}</TableCell>
                        <TableCell>{s.directions.join(', ')}</TableCell>
                        <TableCell>{s.needsCheck && 'yes'}</TableCell>
                    </TableRow>
                ))}
            </TableBody>
        </Table>
    </TableContainer>
);
