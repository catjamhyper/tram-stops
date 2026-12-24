# tram-stops

this project attempts to map tramtracker stop ids to their corresponding GTFS stop id.

Transport Victoria's GTFS feeds expose schedule and real-time information for the Melbourne tram network, but their stop ids don't correspond to the public-facing stop ids used by YarraTrams' tramtracker.

this makes it difficult to retrieve departure predictions using the tramtracker stop id printed on physical tram stop signs.

the aim of this webapp is to make it easier to retrieve and display tram departure information using the stop ids that passengers are familiar.

## data sources

Transport Victoria Open Data (GTFS Schedule) - [https://opendata.transport.vic.gov.au/dataset/gtfs-schedule](https://opendata.transport.vic.gov.au/dataset/gtfs-schedule)

tramtracker - [tramtracker.com.au](tramtracker.com.au)

## disclaimer

I've done my best to ensure the stop id mappings are accurate, however there are known errors in the dataset and some mappings are be incorrect or incomplete.
