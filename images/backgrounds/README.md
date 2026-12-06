# Local background photos

Add your background image files to this folder and add an entry for each photo in `manifest.json`.
The dashboard chooses one listed image at random when the local photo collection is selected,
or uses one as a fallback when Unsplash cannot provide a background.

Example `manifest.json`:

```json
[
  {
    "file": "mountains.jpg",
    "location": "",
    "date": "2026-08-14",
    "photographer": ""
  }
]
```

Fill in the location and photographer when known. Dates use `YYYY-MM-DD`; the dashboard
formats them for display. Empty fields are omitted from the annotation.

Supported image formats are those supported by the browser (for example JPG, PNG, and WebP).
Commit both the photos and the updated manifest so they are available with the project.
