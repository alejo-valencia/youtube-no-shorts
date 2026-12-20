# No Shorts for YouTube

![No Shorts for YouTube](store/assets/promo-marquee-1400x560.png)

A Manifest V3 extension for Chrome and Microsoft Edge. It hides Shorts shelves, cards, and navigation entries on desktop YouTube. Links to individual Shorts open the same video in YouTube's regular player. The Shorts feed sends you Home, and a channel's Shorts page sends you to its Videos tab.

It collects no data and only requests site access on desktop YouTube. See [PRIVACY.md](PRIVACY.md).

## Install from source

1. Download and extract the extension ZIP from [Releases](https://github.com/alejo-valencia/youtube-no-shorts/releases/latest), or clone this repository.
2. Open `chrome://extensions` in Chrome or `edge://extensions` in Edge.
3. Turn on **Developer mode**, choose **Load unpacked**, and select the folder containing `manifest.json`. If you cloned the repository, that's the `extension` folder.
4. Refresh any open YouTube tabs.

To restore Shorts, turn off or remove the extension and refresh YouTube.

The extension relies on YouTube's page markup, so a YouTube redesign may make some Shorts elements reappear.

## Development

| Command | What it does |
| --- | --- |
| `node --test` | Runs the URL redirect tests |
| `scripts/package.sh` | Builds `dist/no-shorts-for-youtube-<version>.zip` for store upload |
| `node scripts/render-assets.mjs` | Re-renders icons and store images from `store/source` with headless Chrome |

For a manual smoke test, check Home, Subscriptions, Search and a channel page. Shorts should be hidden and regular videos should still show. Then open a `/shorts/<video-id>` link and check that it opens as `/watch?v=<video-id>`.

Store listing copy, privacy answers and the publishing checklist are in [store/LISTING.md](store/LISTING.md).

## License

[MIT](LICENSE). This project is not affiliated with YouTube or Google LLC.
