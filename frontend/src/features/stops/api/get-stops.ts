import { useQuery } from '@tanstack/react-query';
import { apiGet } from '@/lib/api-client';
import type { Stop, StopInfoDto } from '../types';

const split = (value: string) =>
    value
        .split(',')
        .map((v) => v.trim())
        .filter(Boolean);

export const getStops = async (): Promise<Stop[]> => {
    const data = await apiGet<StopInfoDto[]>(
        `${import.meta.env.BASE_URL}stop-info-list.json`,
    );
    const stops = data.map((s) => ({
        tramtrackerId: s.tramtracker_id,
        gtfsId: s.gtfs_stop_id,
        tramtrackerName: s.stop_name.trim(),
        gtfsName: s.stop_name,
        needsCheck: false,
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
