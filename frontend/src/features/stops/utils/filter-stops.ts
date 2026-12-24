import type { Stop, StopFilters } from '../types';

export const filterStops = (
    stops: Stop[],
    { q, route, direction, check }: StopFilters,
) => {
    const words = q.toLowerCase().split(/\s+/).filter(Boolean);
    return stops.filter((s) => {
        const text =
            `${s.tramtrackerId} ${s.gtfsId} ${s.tramtrackerName} ${s.gtfsName}`.toLowerCase();
        return (
            words.every((w) => text.includes(w)) &&
            (!route || s.routes.includes(route)) &&
            (!direction || s.directions.includes(direction)) &&
            (!check || s.needsCheck)
        );
    });
};
