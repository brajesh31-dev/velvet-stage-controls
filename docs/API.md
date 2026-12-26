# API
- Curtain Switch: checked boolean, value "true"/"false", defaults closed.
- Spotlight Range: integer 0–100, defaults 45; actual artwork beam width and door positions follow the aperture.
- Ticket Punch: checked boolean, value "true"/"false", defaults intact.
Each exposes form value through ElementInternals, native input interaction and reset.
- Fly Rope: native integer 0–100, defaults 25; scenery and counterweight move in opposite directions.
- Cue Segments: one of standby, ready, go, defaults standby; radio keyboard semantics.
- Footlight Bank: exact three-character string of 0/1 flags, defaults 000; lights getter returns active names.
