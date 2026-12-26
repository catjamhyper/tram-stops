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
    stopNo: string;
    stopName: string;
    routes: string[];
    suburb: string;
    cityDirection: string;
    directions: string[];
};

export type StopFilters = {
    q: string;
    route: string;
    direction: string;
    cityDirection: string;
    suburb: string;
};
