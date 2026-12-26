export type StopDto = {
    tramtracker_id: string;
    gtfs_stop_id: string;
    tramtracker_name: string;
    gtfs_name: string;
    check: string;
    route: string;
    direction: string;
};

export type StopInfoDto = {
    tramtracker_id: string;
    gtfs_stop_id: string;
    route: string;
    flag_stop_no: string;
    stop_name: string;
    suburb: string;
    direction: string;
    city_direction: string;
};

export type Stop = {
    tramtrackerId: string;
    gtfsId: string;
    tramtrackerName: string;
    gtfsName: string;
    needsCheck: boolean;
    routes: string[];
    directions: string[];
};

export type StopFilters = {
    q: string;
    route: string;
    direction: string;
    check: boolean;
};
