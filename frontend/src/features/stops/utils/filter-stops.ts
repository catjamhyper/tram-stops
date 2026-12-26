import type { Stop, StopFilters } from '../types';

export const filterStops = (
    stops: Stop[],
    { q, route, direction, cityDirection, suburb }: StopFilters,
) => {
    const words = q.toLowerCase().split(/\s+/).filter(Boolean);
    return stops.filter((s) => {
        const text =
            `${s.tramtrackerId} ${s.gtfsId} ${s.stopName}`.toLowerCase();
        const matchesDirection =
            direction === 'both'
                ? s.directions.includes('up') && s.directions.includes('down')
                : !direction || s.directions.includes(direction);
        return (
            words.every((w) => text.includes(w)) &&
            (!route || s.routes.includes(route)) &&
            matchesDirection &&
            (!cityDirection || s.cityDirection === cityDirection) &&
            (!suburb || s.suburb === suburb)
        );
    });
};
