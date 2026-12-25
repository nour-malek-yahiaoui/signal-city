# Signal City

A pixel-art game that teaches wireless communication: signals, the wireless channel, modulation, OFDM, CDMA and error control.

## Put it online

It is a plain static site, so there is nothing to build or install.

- **Netlify Drop (fastest):** unzip, open https://app.netlify.com/drop and drag the folder onto the page.
- **GitHub Pages:** put these files at the root of a repository, then Settings > Pages > Deploy from a branch > main, / (root).
- **Vercel:** import that repository, framework preset "Other", no build command.
- **On your computer:** open `index.html`.

## How it works

- Eight districts and a final tower. Beating a district's boss opens the next one.
- The boss opens after the story and at least 6/10 in the quiz.
- Progress is saved in the browser. Settings has a save code to move it to another device, and an "Unlock everything" button.

## Change something

- `js/questions.js`: question bank. `js/content.js`: lessons and photo links.
- `js/games.js`: mini-games. `js/sims.js`: animated pictures. `js/art.js`: city and characters.

## Credits

Photos load from Wikimedia Commons and need a connection; each one shows its author and licence. Without a connection the rest of the game still works.
Fonts: Jersey 15 and VT323 (SIL Open Font License). Formulas: KaTeX (MIT).
