import type { Stop } from '../types';

export type SortDirection = 'asc' | 'desc';

export type StopSort = {
    key: keyof Stop;
    direction: SortDirection;
};

const collator = new Intl.Collator(undefined, {
    numeric: true,
    sensitivity: 'base',
});

export const sortStops = (stops: Stop[], sort: StopSort) =>
    stops
        .map((stop) => ({ stop, value: stop[sort.key] }))
        .sort(({ value: a }, { value: b }) => {
            const comparison =
                typeof a === 'number' && typeof b === 'number'
                    ? a - b
                    : collator.compare(String(a), String(b));
            return sort.direction === 'asc' ? comparison : -comparison;
        })
        .map(({ stop }) => stop);

export const getNextSort = (current: StopSort, key: keyof Stop): StopSort => ({
    key,
    direction:
        current.key === key && current.direction === 'asc' ? 'desc' : 'asc',
});
