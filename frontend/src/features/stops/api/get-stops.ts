import { useQuery } from '@tanstack/react-query';
import { apiGet } from '@/lib/api-client';
import type { Stop, StopDto } from '../types';

const split = (value: string) =>
    value
        .split(',')
        .map((v) => v.trim())
        .filter(Boolean);

export const getStops = async (): Promise<Stop[]> => {
    const data = await apiGet<StopDto[]>(
        `${import.meta.env.BASE_URL}stops.json`,
    );
    const stops = data.map((s) => ({
        tramtrackerId: s.tramtracker_id,
        gtfsId: s.gtfs_stop_id,
        tramtrackerName: s.tramtracker_name.trim(),
        gtfsName: s.gtfs_name,
        needsCheck: s.check === 'yes',
        routes: split(s.route),
        directions: split(s.direction),
    }));
    // Numeric collation: 7 < 7A < 35 < 130A, then the Docklands "D" stops.
    return stops.sort((a, b) =>
        a.tramtrackerName.localeCompare(b.tramtrackerName, 'en', {
            numeric: true,
        }),
    );
};

export const useStops = () =>
    useQuery({ queryKey: ['stops'], queryFn: getStops, staleTime: Infinity });
