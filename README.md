# 3rd Grade - What’s this? (3 Hints)

Grade 3 Unit 8. Vanilla HTML/CSS/JS ES modules, no build step. Serve the folder (GitHub Pages works as-is).

The left panel is a ? until it is tapped. On the right, three hints (words) are tapped open one at a time (the category first), and "It’s a ___" also reveals the answer.

Settings: which words can come up, with a panel each for Animals, Fruits and Vegetables (Select all / Clear all in each). The order is always shuffled. Keys: Space / right arrow = next step, left arrow = back.

## Pictures
Drop one picture per word into `images/` (25 in all), named after the word (`banana.png`, `elephant.webp`, ...). `.webp` is tried first, then `.png`, then the emoji.
The 25 words: monkey, rabbit, dog, cat, elephant, giraffe, lion, penguin, pig, frog, banana, apple, strawberry, orange, lemon, grapes, watermelon, pineapple, carrot, tomato, potato, onion, cucumber, cabbage, eggplant.

## Hint pictures
Hints are shown as words only. If you ever want pictures with the hints, set `HINT_PICTURES = true` in `assets/js/words.js` and put them in `images/hints/` (lowercase names like `red.png`, `circle.webp`, `zoo.png`).

## Words and hints
`assets/js/words.js` has one line per word. Every word has exactly 6 hints: the category (animal / fruit / vegetable, always first) plus the 5 in `pool`.
3 Hints shows the category, then 2 hints drawn from the pool, and only pairs that no other word in the same category fits are used, so there is always exactly one right answer.
Hot Seat shows all 6, each with its Japanese meaning (`HINT_JA` at the bottom of the file).
A word known for two colors gets one hint with both, like `'brown and yellow'` or `'black and white'`.
`also` lists things that are true of a word but not shown as hints; it is only used for the one-right-answer check, so add anything honestly true that another word might share.

## Files
- `hints.js`: the game
- `assets/js/words.js`, `pool.js`, `deck.js`: the shared word list, the word picker and the deck logic (same in all four What’s this? repos)
- `assets/css`, `assets/core`, `assets/js`: shared tokens, base styles, sounds and helpers (same as the other repos)
- `images/`: the pictures
