# Quiet YouTube Thumbnails

Softens the recommended video thumbnails beside the YouTube player. Titles, channel names, and durations stay legible. The default blur is 8 px. Hovering keeps the image blurred. Click a thumbnail once to see it and again to open the video, or click its title to watch immediately.

## Install in Chrome

1. Clone this repository or download and extract the ZIP from GitHub.
2. Enter `chrome://extensions` in Chrome's address bar.
3. Enable **Developer mode**, choose **Load unpacked**, and select the **extension** folder inside this repository.
4. Refresh any already-open YouTube watch page. Chrome keeps the extension loaded across restarts, so keep the folder in place.

Open **Quiet YouTube Thumbnails** from Chrome's extensions menu to change the strength (2–24 px), turn off click-to-reveal, or pause the blur. Changes apply to open watch pages immediately. To update a local checkout, pull the changes, click the extension's reload button in Chrome, and refresh YouTube.

## How it works

This Manifest V3 extension uses a scoped CSS filter on desktop YouTube watch pages. The content script also loads when entering YouTube on another page so it can follow in-site navigation. CSS covers newly loaded cards, and the click handler recognizes both modern and classic recommendation thumbnails. Modifier-clicks and middle-clicks keep their normal browser behavior.

Preferences are stored locally through Chrome's storage API. The extension has no build step, external dependencies, analytics, or network requests.
