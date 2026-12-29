# Murmur

Murmur turns your own EPUB books into audiobooks, read by an English voice that runs on the device itself, with each word lit as it is spoken.

## iPhone

Open https://plumewoven.github.io/murmur-app/ in Safari, tap Share, then Add to Home Screen, and open Murmur from its icon. The first start downloads about 80 MB; after that it works offline.

## Android

Download [Murmur.apk](https://github.com/PlumeWoven/murmur-app/releases/latest/download/Murmur.apk) on the phone, open it, and allow the install when Android asks. It needs Android 10 or newer on a 64-bit phone.

## Books

Murmur comes without books. Add your own EPUB files; copy-protected (DRM) ones can't be opened. Spencer reads English books, and the phone's own voices read other languages.

Books, notes and progress are kept on the phone and are sent nowhere. There is no account, no server and no tracking.

## Working on the web app

There is nothing to install or compile.

- `python3 serve.py` serves it on http://localhost:8123 (`--plain` leaves out the headers threads need, as GitHub Pages does; `sw.js` then adds them)
- `python3 build.py` must be run after every change: it fingerprints the files for offline use and checks that every text has a Romanian translation
- `test/walk.swift` walks through the app in WebKit, silently: `swiftc -O -swift-version 5 test/walk.swift -o walk && ./walk http://localhost:8123/ test/play.js pictures`

## Made with

Phonon and its Spencer voice, Literata, Onest, Atkinson Hyperlegible and Open English WordNet. Their licences are in [licenses](licenses/), [engine](engine/) and [voice](voice/).
