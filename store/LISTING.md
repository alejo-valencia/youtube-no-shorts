# Store listing: copy and paste into the dashboards

## Files to upload

| Field | File | Required |
| --- | --- | --- |
| Package | `dist/no-shorts-for-youtube-1.0.0.zip` (run `scripts/package.sh` or download from the [GitHub release](https://github.com/alejo-valencia/youtube-no-shorts/releases/tag/v1.0.0)) | Yes |
| Store icon 128x128 | `extension/icons/icon128.png` | Yes |
| Screenshots 1280x800 | `store/assets/screenshot-1-feed-1280x800.png`, `screenshot-2-redirect-1280x800.png`, `screenshot-3-privacy-1280x800.png` | Yes, at least 1 |
| Small promo tile 440x280 | `store/assets/promo-small-440x280.png` | Chrome |
| Marquee promo tile 1400x560 | `store/assets/promo-marquee-1400x560.png` | Optional |
| Edge extension logo 300x300 | `store/assets/store-logo-300x300.png` | Edge only |

To regenerate the images after editing `store/source/*`, run `node scripts/render-assets.mjs`.

The supplied screenshots are illustrative mockups. Include an actual screenshot of YouTube with the extension enabled when submitting the store listing.

## Store listing tab

**Name**: No Shorts for YouTube

**Summary** (shown in search, max 132 characters):
> Hide YouTube Shorts everywhere and open Shorts links in the regular video player. No data collected.

**Description**:
```
Tired of Shorts taking over YouTube? No Shorts for YouTube removes them so you can watch the videos you came for.

WHAT IT DOES
• Hides Shorts shelves on the Home, Subscriptions, Search and channel pages
• Hides individual Shorts mixed into your feeds and search results
• Removes the Shorts entry from the side menu, channel tabs and filter chips
• Opens Shorts links (youtube.com/shorts/...) as regular videos, with the normal player, progress bar, quality settings and comments
• Sends the Shorts feed to Home, and a channel's Shorts tab to its Videos tab

PRIVATE BY DESIGN
• No data collected: no analytics, no tracking, no ads
• Site access is limited to desktop YouTube
• No settings and no background process. Install it and Shorts are gone.
• Open source: https://github.com/alejo-valencia/youtube-no-shorts

To bring Shorts back, turn the extension off and refresh YouTube.

Works on desktop YouTube in Google Chrome and Microsoft Edge.

No Shorts for YouTube is an independent project and is not affiliated with, endorsed by or sponsored by YouTube or Google LLC. YouTube is a trademark of Google LLC.
```

**Category**: Lifestyle → Well-being. Functionality & UI is also a good fit.
**Language**: English (United States)
**Official URL / Homepage URL**: `https://github.com/alejo-valencia/youtube-no-shorts`
**Support URL**: `https://github.com/alejo-valencia/youtube-no-shorts/issues`
**Mature content**: No

## Privacy practices tab (Chrome)

**Single purpose description**:
> Hides YouTube Shorts from youtube.com pages and opens Shorts links in YouTube's regular video player.

**Host permission justification** (content script on youtube.com):
> The extension needs to run on youtube.com to hide Shorts and change /shorts/ links to /watch links. It runs on no other site.

**Are you using remote code?** No, I am not using remote code. All JavaScript and CSS are included in the package.

**Data usage**: leave every data type unchecked; the extension collects nothing. Check all three certifications:
- I do not sell or transfer user data to third parties, apart from the approved use cases
- I do not use or transfer user data for purposes that are unrelated to my item's single purpose
- I do not use or transfer user data to determine creditworthiness or for lending purposes

**Privacy policy URL**: `https://github.com/alejo-valencia/youtube-no-shorts/blob/main/PRIVACY.md`

## Distribution

Free, public, all regions.

## Edge Add-ons (Partner Center) differences

- Uses the same ZIP, description, screenshots and promo tiles. Upload the 300x300 logo as the extension logo.
- Category: Productivity or Entertainment.
- In the "Notes for certification" box, paste:
  > No account or setup needed. Open youtube.com: Shorts shelves and menu entries are hidden. Open any youtube.com/shorts/<id> link: it opens as youtube.com/watch?v=<id>.

## Publishing checklist

1. Download the ZIP from the [GitHub release](https://github.com/alejo-valencia/youtube-no-shorts/releases/tag/v1.0.0).
2. Chrome: register at https://chrome.google.com/webstore/devconsole (one-time US$5 fee, 2-step verification required), click **New item**, upload the ZIP and fill in the tabs above.
3. Edge: register at https://partner.microsoft.com/dashboard/microsoftedge (free), click **Create new extension**, upload the same ZIP and fill in the same details.
4. For updates, bump `version` in `extension/manifest.json`, run `scripts/package.sh` and upload the new ZIP.
