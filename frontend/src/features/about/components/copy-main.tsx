import { Stack, Typography } from '@mui/material';
import { AboutLink } from './about-link';
import { TRAMTRACKER_URL, COL_ELZ_PTV_URL, COL_ELZ_TT_URL } from '../constants';

export const CopyMain = () => {
    return (
        <Stack sx={{ gap: 1 }}>
            <Typography variant="caption">
                for some reason, i got it into my head that i needed to improve
                the <AboutLink text={'tramtracker'} url={TRAMTRACKER_URL} /> web
                UI. i spent most of 2026 using a dumbphone, which meant that i
                had to use the web version of tramtracker (
                <AboutLink url={TRAMTRACKER_URL} text={'tramtracker.com.au'} />)
                if i wanted to see if a tram was arriving soon (via my laptop
                and prior to leaving the house!).
            </Typography>
            <Typography variant="caption">
                understandably, the webapp is not the most modern thing on the
                internet. it does its job (informing you when the next few trams
                will be departing from a particular tram stop), but you've got
                to click through multiple screens to actually view the stop
                information. you also can't see the "live" tram location (a
                sorely missed feature from the mobile app).
            </Typography>
            <Typography variant="caption">
                hence my desire to create a slightly more modern webapp.
            </Typography>
            <Typography variant="caption">
                annoyingly, the stop ids used by Transport Victoria (the GTFS
                feeds, which expose the realtime tram network information) are
                not the same as the stop ids used by YarraTrams (tramtracker).
                therefore, its tricky to work out how to actually query
                predictions for a stop based on the public-facing tramtracker
                stop id (the stop id on the physical tram-stop-signs).
            </Typography>
            <Typography variant="caption">
                (as an aside - the Transport Victoria departures website assigns
                yet ANOTHER distinct stop id to tram stops, although at least
                the GTFS stop id is shown in the stop information panel. e.g.,
                the Collins St/Elizabeth St stop (towards Flinders St) has a
                tramtracker id of{' '}
                <AboutLink url={COL_ELZ_TT_URL} text={'3902'} />, a GTFS stop id
                of 17876, and a Transport Victoria id of{' '}
                <AboutLink url={COL_ELZ_PTV_URL} text={'2721'} />
                ).
            </Typography>
            <Typography variant="caption">
                this website (attempts) to display the correct relationship
                between tramtracker and GTFS stop ids.
            </Typography>
        </Stack>
    );
};
