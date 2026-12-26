# API
- Curtain Switch: checked boolean, value "true"/"false", defaults closed.
- Spotlight Range: integer 0–100, defaults 45; actual artwork beam width and door positions follow the aperture.
- Ticket Punch: checked boolean, value "true"/"false", defaults intact.
Each exposes form value through ElementInternals, native input interaction and reset.
- Fly Rope: native integer 0–100, defaults 25; scenery and counterweight move in opposite directions.
- Cue Segments: one of standby, ready, go, defaults standby; radio keyboard semantics.
- Footlight Bank: exact three-character string of 0/1 flags, defaults 000; lights getter returns active names.
- Stage Door Disclosure: open boolean; value string true/false, defaults closed; slot for actual details.
- Seat Row Stepper: integer count 0–6, defaults 2; input and native +/- buttons.
- Programme Bookmark: boolean checked, string true/false, defaults unbookmarked.
- Spotlight Focus Dial: integer 0–100, defaults 50, controls actual CSS blur.
- Stage Call Hold: nonnegative real call count, defaults 0, 750ms uninterrupted hold/release, canceled gestures ignored.
- Programme Tabs: cast/acts/notes, defaults cast; named slots and Arrow/Home/End navigation.
- Act Timeline Scrubber: integer 0–120 seconds, Act I before 50, Intermission through 69 and Act II from 70.
- Gel Colour Wheel: amber/rose/ice/lavender, color getter returns corresponding hex.
- Cue Undo: index 0–3, actual cue ID house/curtain/spotlight/finale, bounded undo/redo.
- Chandelier Dimmer: integer brightness 0–100, defaults 65, actual candle glow opacity.
- Seat Zone: stalls/circle/balcony; defaults stalls; native radio semantics.
- Ticket Split: JSON adult/child nonnegative integer quantities sum to 8; default 4/4.
