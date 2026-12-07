# Park Pin build tools

The game lives in `/parkpin/`. These scripts generate its data.

- `places.json`: every place as `[name, type, states, lat, lon, fact, group]`. `group` keeps near-duplicates (e.g. Zion and Angels Landing) off the same day.
- `validate.mjs`: checks every coordinate falls inside its listed state(s) and flags duplicates.
- `build.mjs`: writes `/parkpin/data.js` (places + a 730-day schedule: 5 per day, no shared group, at least 150 miles apart, no repeats within 30 days) and `/parkpin/map.js` (simplified state outlines).

To add places: edit `places.json`, then

```
cd tools/parkpin && npm install && node validate.mjs && node build.mjs && cp out/data.js out/map.js ../../parkpin/
```

Note: rebuilding regenerates the schedule from day 1, so past daily numbers will show different places if replayed. Already-played results are stored in each player's browser and are unaffected.
