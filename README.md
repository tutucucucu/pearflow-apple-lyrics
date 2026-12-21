# Apple Music UI for YouTube Music

A Chrome/Chromium extension that restyles YouTube Music toward the dark Apple Music desktop layout in the supplied reference. The same GitHub repository also installs a matching Better Lyrics theme with word-synced lyric motion.

## Better Lyrics and shader compatibility

- Better Lyrics 3.x draws lyrics on a WebGPU canvas, so ordinary page CSS cannot safely style lyric text.
- Better Lyrics can install the lyric theme from this repo: **Themes → Install from URL** → `https://github.com/tutucucucu/pearflow-apple-lyrics`.
- Or import the root `style.rics` in Better Lyrics **Themes → Create/Edit**.
- The extension does not edit Better Lyrics' lyric renderer, timing, or canvas.
- Better Lyrics Shaders owns the Kawarp canvases and ambient backgrounds; the extension leaves those layers and player-bar backgrounds alone.
- Extension CSS uses its own `--amui-*` tokens and can be toggled from the toolbar popup.

Reviewed references: [Better Lyrics styling guide](https://github.com/better-lyrics/better-lyrics/blob/master/STYLING.md), its current YT Music/fullscreen CSS, and [Better Lyrics Shaders](https://github.com/better-lyrics/shaders) page chrome/Kawarp implementation.

## Load unpacked

1. Open `chrome://extensions` and enable **Developer mode**.
2. Click **Load unpacked** and select the repository folder.
3. Open `https://music.youtube.com` and refresh.
4. Use the Apple Music UI toolbar popup to enable or disable the visual styling.
5. In Better Lyrics, choose **Themes → Install from URL** and paste this repository URL to add the matching lyric theme.

The extension styles YouTube Music's browse shell, navigation, cards, and native controls. It deliberately avoids fighting Better Lyrics' player/fullscreen layout and shader backgrounds. YouTube Music's Polymer components change over time, so verify with your installed extension versions.
