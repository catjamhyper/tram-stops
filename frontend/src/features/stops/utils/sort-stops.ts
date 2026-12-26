import type { Stop } from '../types';

export type SortDirection = 'asc' | 'desc';

export type StopSort = {
    key: keyof Stop;
    direction: SortDirection;
};

export const sortStops = (stops: Stop[], sort: StopSort) =>
    [...stops].sort((a, b) => {
        const aValue = a[sort.key];
        const bValue = b[sort.key];
        const comparison =
            typeof aValue === 'number' && typeof bValue === 'number'
                ? aValue - bValue
                : String(aValue).localeCompare(String(bValue), undefined, {
                      numeric: true,
                      sensitivity: 'base',
                  });
        return sort.direction === 'asc' ? comparison : -comparison;
    });

export const getNextSort = (
    current: StopSort,
    key: keyof Stop,
): StopSort => ({
    key,
    direction:
        current.key === key && current.direction === 'asc' ? 'desc' : 'asc',
});
