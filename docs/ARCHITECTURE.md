# Architecture

Each of the 71 controls is one form-associated custom element with inline CSS and original SVG/HTML. No runtime imports or external asset requests. Native state determines the motion, accessible feedback and actual form value. Individual routes and gallery share a static catalog.

```mermaid
flowchart TD
  A[Pointer, touch or keyboard] --> B[Native semantics and input]
  B --> C[Validate real local value]
  C --> D[Update form value]
  C --> E[Reversible mechanism]
  E --> F[Motion preference respected]
  D --> G[FormData or form reset]
```

The umbrella provides independent subpath exports of the same bytes. None of these demonstrations connects to actual stage equipment, booking, payment, notification or external records.
