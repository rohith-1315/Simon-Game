# Simon Game

A browser-based implementation of the classic "Simon Says" memory game built with vanilla HTML, CSS, and JavaScript.

## Features
- Randomized color/sound sequence generation
- Level-based progression with increasing sequence length
- User input validation with immediate feedback
- Visual and audio cues for game buttons
- Start/reset and game-over handling

## How to run
1. Clone or download the repository.
2. Open `simon.html` in any modern web browser (no build tools required).

## How to play
1. Press a key or click the Start button to begin.
2. Watch the sequence shown by the game.
3. Repeat the sequence by clicking the colored buttons in order.
4. If you match the sequence, the next level adds one more step. A mistake ends the game.

## Project structure
- `simon.html` — Game UI
- `simon.css` — Styling and animations
- `simon.js` — Game logic (sequence generation, input handling, level control)
- `sounds/` — (if present) audio files used for button feedback

## Development notes
- No external dependencies; uses plain JavaScript.
- Useful entry points: `levelUp`, `checkAns`, `reset`, `gameSeq`, `userSeq` inside `simon.js`.

## License
MIT (or choose preferred license)

## Author
Repository owner / contributor
