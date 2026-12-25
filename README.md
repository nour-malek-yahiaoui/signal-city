# Signal City

A pixel-art game that teaches wireless communication. The city is offline: learn how a signal travels, beat the bosses and turn the lights back on.

**[Play it here](https://nour-malek-yahiaoui.github.io/signal-city/)**

![The city lights up, building by building, as chapters are completed](docs/city.gif)

Every building is a chapter. It starts dark, and its windows light up as you master it.

## Play with the idea first

Lessons are pictures you can move: pull a slider, watch what happens, then answer one short question.

![Moving the filter slider rounds a square wave until it almost disappears](docs/lesson.gif)

## Use it in an arcade game

Each chapter has its own mini-game: tune waves, plan a radio link, decode modulations by eye, split four CDMA users apart, or repair broken bits.

![Naming three waveforms and reading their bits in the Wave decoder](docs/arcade.gif)

## Then face the boss

You have three hearts, and three right answers in a row hit twice. Win, and the next building opens.

![A boss fight with multiple-choice and calculation questions](docs/boss.gif)

## The city

| Building | Topic | Mini-game | Boss |
|---|---|---|---|
| Ground floor | Wireless generations, layers, 5G | Sorting office | Static |
| Harmonic House | Signals, noise, Nyquist and Shannon | Wave tuner | Distortia |
| Antenna Tower | Antennas, path loss, link budget | Link budget | The Long Mile |
| Echo Alley | Fresnel zones, multipath, fading, MIMO | Fading radar | Ghost Path |
| Neon Studio | Line coding, ASK, FSK, PSK, QAM | Wave decoder | Phase Phantom |
| Truck Depot | OFDM, cyclic prefix, OFDMA | Lane planner | Peak Hour |
| Babel Block | Spread spectrum, CDMA, RAKE | Code breaker | Jammer |
| Repair Works | Parity, checksum, CRC, Hamming | Repair bench | Bit Flipper |
| Final tower | Everything | Timed mock exam, out of 20 | |

There are 327 questions. The ones you miss go to a repair shop until you answer them right twice. **Quick five** gives you a two-minute session for lazy days, and the **Rule book** puts every formula on one printable page.

## Run it

There is nothing to install or build. Download the repository and open `index.html`.

To host your own copy on GitHub Pages: **Settings > Pages > Deploy from a branch**, then choose `main` and `/ (root)`. Any static host works too.

Progress is saved in your browser. **Settings** has a code to move it to another device, and a button that unlocks every building.

## Change it

It is plain HTML, CSS and JavaScript, with no framework.

| File | What is inside |
|---|---|
| `js/questions.js` | Question bank |
| `js/content.js` | Lessons, rules and photo links |
| `js/sims.js` | Interactive and animated pictures |
| `js/games.js` | The eight mini-games |
| `js/art.js` | Sky, buildings and bosses, drawn in code |
| `js/app.js` | Screens, scoring and saving |

## Credits

Built with the help of Claude.

**Fonts and formulas:** [Jersey 15](https://fonts.google.com/specimen/Jersey+15) and [VT323](https://fonts.google.com/specimen/VT323) (SIL Open Font License), [KaTeX](https://katex.org) (MIT).

**Photos**, loaded from Wikimedia Commons:

| Photo | Author | Licence |
|---|---|---|
| [Base station](https://commons.wikimedia.org/wiki/File:Cellular_Telephone_Tower_-_Knoxville%2C_Tennessee_-_May_26%2C_2014.jpg) | David Ratledge | CC BY 4.0 |
| [Oscilloscope](https://commons.wikimedia.org/wiki/File:Triangular_wave_and_square_wave_on_oscilloscope_screen_%28cropped%29.jpg) | Xato | CC0 |
| [Microwave dishes](https://commons.wikimedia.org/wiki/File:Parabolic_antennas_on_a_telecommunications_tower_on_Willans_Hill.jpg) | Bidgee | CC BY-SA 2.5 au |
| [Glass facade](https://commons.wikimedia.org/wiki/File:Clouds_in_a_tall_glass_facade_%28Unsplash%29.jpg) | Samuel Zeller | CC0 |
| [Optical fibre](https://commons.wikimedia.org/wiki/File:Fiber_optic_illuminated.jpg) | Hustvedt | CC BY-SA 3.0 |
| [Street wireless router](https://commons.wikimedia.org/wiki/File:USI_router.jpg) | Collin Knopp-Schwyn | CC BY 4.0 |
| [Spectrum analyzer](https://commons.wikimedia.org/wiki/File:HP-8560E-Spectrum-Analyzer_09.jpg) | Thomas Schanz | CC BY-SA 4.0 |
