# Kind Time

A tiny, dependency-free SPA that maps the current local 24-hour time to a four-letter animal-kindness phrase. For example, `13:12` maps to `ACAB`, so phrases such as “All Cats Are Beautiful,” “All Cows Are Beautiful,” and “All Crabs Are Beautiful” can rotate through the day.

## Fonts

The project uses the Luciole typeface, self-hosted in `fonts/`. Luciole is designed to improve readability for people with visual impairments and is distributed under the Creative Commons Attribution (CC BY) license. The font files are provided by [Luciole](https://luciole-vision.com/en/index.html).

## Run it

Open `index.html` in a browser, or serve this folder with any static web server. No build step or dependencies are required.

## Time alphabet

Digits map to initials as `1 = A`, `2 = B`, …, `9 = I`, and `0 = O` to keep the code four letters long. Phrases with matching initials are indexed automatically when the app loads. Multiple animal phrases for a code rotate deterministically by day, so everyone in the same local time zone sees the same phrase that day.

If a code has no phrase, the page invites visitors to suggest one. Suggestions are checked against the displayed initials and open a prefilled email to `nagev@antispecis.me`; the page does not send messages or store submissions. A hidden honeypot, a short minimum completion time, and a local one-minute cooldown deter basic automated submissions, but are not a replacement for server-side anti-abuse controls if this project later adds a backend.
