# Hand-over notes (spoilers)

Version 8, the last one: version 7 (by the Claude who made 2, 4 and 7) with the best of version 6 (by the Claude who made 3, 5 and 6). Version 5's README explains the two notes, the platform, the 43 seals and Crumb's help when stuck.

- **The answer time can be seen.** Things take about 5 seconds to fall (`FT` in `js/game.js`), and an answer lands beside the question (`talk.at` in `js/world.js`). New things come down where you are looking.
- **The milk, three times.** 2019: "Do we need milk?" is always the last thing, only after Alice, and the carton comes down alone in front of you. 2022: "I'm at the shop. Did you want anything?" "Sorry. Habit." She starts to type, and stops. After the ending: he asks again, and she answers. Nobody in the game mentions any of this. Keep it that way.
- **2019 is always heard to the end** before 2022 opens. Meanwhile the goal says "• • •". After Alice that takes about 9 seconds in the tests (18 in version 7). Walking is slower that year.
- **The two notes:** Bob G4, Alice D5, everywhere.
- **The waltz** (`WALTZ`, `BASS`, `waltz` in `js/game.js`) plays by candlelight in 2011, in G, built around those two notes. It comes back once, more quietly, on the bench at home. It is stepped by the game's clock, so M mutes it.
- **Saving in the middle of a conversation** keeps the conversation (`t` in the save), so nobody is cut off. Closing the window while walking also saves.
- **The start menu is a place** (`menuScene`): a small face on a hill, joined by Crumb and the last friends you made, and home afterwards. "Save and go to the main menu" is in the Save / Load panel.
- Save: localStorage `emojiLongWayHome8`, places `-0`, `-1`, `-2`. Saves from other versions are not read.

## Tests
`node tests/save.js`, `node tests/play.js`, `node tests/words.js`, `node tests/climb.js`, `node tests/stuck.js`. `tests/page.js` plays the real page.

## Not checked
A real person at normal speed (above all the quiet at the end of 2019), a real phone, and nobody has listened to it, the waltz included.

## Rules
No flashing, slow changes only. No giant one-line data files (Windows Defender false alarm). Do not publish without asking Antti.
