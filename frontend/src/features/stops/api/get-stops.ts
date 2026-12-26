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
    const stops: Stop[] = data.map((s) => ({
        tramtrackerId: s.tramtracker_id,
        gtfsId: s.gtfs_stop_id,
        stopNo: parseInt(s.flag_stop_no, 10),
        stopName: `${s.stop_name.trim()} #${s.flag_stop_no}`,
        routes: split(s.route),
        suburb: s.suburb,
        cityDirection: s.city_direction,
        directions: split(s.direction),
    }));
    // Numeric collation: 7 < 7A < 35 < 130A, then the Docklands "D" stops.
    return stops.sort((a, b) =>
        a.stopName.localeCompare(b.stopName, 'en', {
            numeric: true,
        }),
    );
};

export const useStops = () =>
    useQuery({ queryKey: ['stops'], queryFn: getStops, staleTime: Infinity });
