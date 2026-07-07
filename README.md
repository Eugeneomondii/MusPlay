# MusPlay (Simple Music Player)

A lightweight HTML/CSS/JS music player that plays local MP3 files from the `Songs/` folder.

## Project structure

- `index.html` - UI layout
- `style.css` - styling
- `script.js` - playlist + player logic
- `Songs/` - your local MP3 files
- `Images/` - album cover images used by the player

## How to add songs

1. Add your `.mp3` files into the `Songs/` folder.
2. Open `script.js` and update the `playlist` array.
3. Each song entry supports:
   - `title`
   - `artist`
   - `src` (relative path to the MP3)
   - `cover` (relative path to the cover image)

Example:
```js
{
  title: "My Song",
  artist: "My Artist",
  src: encodeURI("./Songs/My Song.mp3"),
  cover: "./Images/MyArtist.jpg",
}
```

> Tip: If filenames include spaces/special characters, keep them exactly as on disk and use `encodeURI(...)` for the `src`.

## Run it

Because this loads local files, run with a simple local server for the most reliable results.

### Option A: VS Code Live Server (recommended)
1. Install the **Live Server** extension.
2. Right-click `index.html` → **Open with Live Server**.

### Option B: Any local static server
- If you have Python:
  ```bash
  python -m http.server 8000
  ```
  Then open `http://localhost:8000/index.html`.

## Notes / troubleshooting

- If a song does not play, check the `src` path in `script.js` matches the filename inside `Songs/` exactly.
- Album covers must exist in `Images/` and match the `cover` paths in `script.js`.

