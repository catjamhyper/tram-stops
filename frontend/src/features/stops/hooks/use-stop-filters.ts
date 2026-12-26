import { useSearchParams } from 'react-router-dom';
import type { StopFilters } from '../types';

export const useStopFilters = () => {
    const [params, setParams] = useSearchParams();
    const filters: StopFilters = {
        q: params.get('q') ?? '',
        route: params.get('route') ?? '',
        direction: params.get('direction') ?? '',
        cityDirection: params.get('cityDirection') ?? '',
        suburb: params.get('suburb') ?? '',
    };

    const setParam = (key: string, value: string) =>
        setParams(
            (prev) => {
                const next = new URLSearchParams(prev);
                if (value) next.set(key, value);
                else next.delete(key);
                if (key !== 'page') next.delete('page');
                return next;
            },
            { replace: true },
        );

    const resetFilters = () =>
        setParams(
            (prev) => {
                const next = new URLSearchParams(prev);
                for (const key of [
                    'q',
                    'route',
                    'direction',
                    'cityDirection',
                    'suburb',
                    'page',
                ]) {
                    next.delete(key);
                }
                return next;
            },
            { replace: true },
        );

    return { filters, setParam, resetFilters };
};
