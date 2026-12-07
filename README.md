# Lucas Games

A proof-of-concept collection of 314 open-source HTML5 games, served with GitHub Pages and playable on one page (works embedded in Google Sites).

- `index.html`: the launcher (search, category filters, favorites, recently played, random game, fullscreen, `#game-id` deep links, `/` to search, `Esc` to leave a game).
- `games.json`: the game list that drives the grid. To add a game: put its folder in `g/<id>/` (with its LICENSE), add a 400x250 `thumbs/<id>.webp`, and add an entry `{"id","name","cat","path","thumb","src","license"}` (optional `"keyboard":true` shows a keyboard badge).
- `config.js`: the beta-login backend URL. `apps-script/`: the Google Apps Script backend and `SETUP.md`.

## Beta access
Testers enter a beta code once (no name). Each tester code is assigned to a person in the admin panel, and each new login is recorded (time, code, assigned-to name) in a private Google Sheet via the Apps Script web app. The owner code is checked in the browser against a hash (not stored as plaintext) and works without the backend; tester codes need the Sheet. The plaintext owner code and the tester code list are never in this repo. See `apps-script/SETUP.md`. Until `config.js` is set, tester logins show "backend not configured"; append `?dev` to the URL to preview.

## Licensing
Every game keeps its original LICENSE file in its folder. Licenses: MIT (186), GPL-3.0 (28), BSD-3-Clause (8), Apache-2.0 (8), GPL-2.0 (2), MPL-2.0 (1), Unlicense (1), AGPL-3.0 (1), CC-BY-SA-4.0 (1).

Changes from upstream (all games): removed analytics, ads, social widgets, remote scripts/fonts, frame-busters and off-site redirects/links; CDN libraries were copied into `_vendor/` folders. Only freely licensed games are included; no commercial ROMs or ripped Flash/Unity games.

| Game | Path | Category | Source | License |
|---|---|---|---|---|
| 15 Puzzle | `g/15-puzzle/` | Puzzle | https://github.com/arnisritins/15-Puzzle | MIT |
| 2048 | `2048/` | Puzzle | https://github.com/gabrielecirulli/2048 | MIT |
| 3D Tower Defense | `g/tower-defense/` | Strategy | https://github.com/Casmo/tower-defense | MIT |
| 4D Tic-Tac-Toe | `g/4d-tic-tac-toe/` | Logic Puzzles | https://github.com/turbomaze/4d-tic-tac-toe | MIT |
| A Dark Room | `adarkroom/` | Idle & Clicker | https://github.com/doublespeakgames/adarkroom | MPL-2.0 |
| Aces Up Solitaire | `g/javascript-aces-up-solitaire/` | Board & Card | https://github.com/milsaware/Javascript-Aces-Up-Solitaire | GPL-3.0 |
| Adventures of Red | `g/adventures-of-red/` | Platformer | https://github.com/RedEdge967/adventures-of-red | MIT |
| AI Rock Paper Scissors | `g/javascript-ai-rock-paper-scissors/` | Board & Card | https://github.com/milsaware/Javascript-AI-Rock-Paper-Scissors | GPL-3.0 |
| Alien Invasion | `g/alieninvasion/` | Shooter | https://github.com/cykod/AlienInvasion | GPL-2.0 |
| Angular Memory Game | `g/angular6-memory-game/` | Puzzle | https://github.com/leftstick/angular6-memory-game | GPL-3.0 |
| Archery | `g/hc-archery/` | Arcade | https://github.com/he-is-talha/html-css-javascript-games | MIT |
| Arrow Path Puzzle | `g/arrowpathpuzzle/` | Puzzle | https://github.com/rakeshid03/arrowpathpuzzle | MIT |
| Asteroid Attack | `g/asteroid-attack/` | Shooter | https://github.com/CodeChefVIT/Asteroid-Attack | MIT |
| Asteroid Game | `g/asteroidgame/` | Shooter | https://github.com/iamriskycahyan/AsteroidGame | MIT |
| Asteroids | `g/hc-asteroids/` | Shooter | https://github.com/he-is-talha/html-css-javascript-games | MIT |
| Asteroids Classic | `g/html5-asteroids/` | Arcade | https://github.com/dmcinnes/HTML5-Asteroids | MIT |
| Astray | `g/astray/` | Puzzle | https://github.com/wwwtyro/Astray | Unlicense |
| Avabranch | `g/avabranch/` | Arcade | https://github.com/Zolmeister/avabranch | MIT |
| Bagh Chal | `g/baghchal/` | Board & Card | https://github.com/sumn2u/baghchal | BSD-3-Clause |
| Battleship | `g/hc-battleship/` | Board & Card | https://github.com/he-is-talha/html-css-javascript-games | MIT |
| Beatrix | `g/beatrix/` | Arcade | https://github.com/cxong/Beatrix | MIT |
| Big2Small | `g/big2small/` | Puzzle | https://github.com/mdsteele/big2small | GPL-3.0 |
| Billiards | `g/billiards/` | Arcade | https://github.com/Kimeiga/billiards | MIT |
| Black Box | `g/sgt-blackbox/` | Logic Puzzles | https://www.chiark.greenend.org.uk/~sgtatham/puzzles/ | MIT |
| Black Hole Square | `g/black-hole-square/` | Puzzle | https://github.com/Quinten/black-hole-square | MIT |
| Blackjack | `g/hc-blackjack/` | Board & Card | https://github.com/he-is-talha/html-css-javascript-games | MIT |
| Blackjack | `g/blackjack/` | Board & Card | https://github.com/Saganaki22/Blackjack | Apache-2.0 |
| Blicblock | `g/blicblock-js/` | Puzzle | https://github.com/cheshire137/blicblock-js | MIT |
| Blocchi Puzzle | `g/blocchi-puzzle/` | Puzzle | https://github.com/gibbok/blocchi-puzzle | MIT |
| Block Ninja | `g/blockninja/` | Arcade | https://github.com/ishaanSh06/BlockNinja | BSD-3-Clause |
| Blockrain | `g/blockrain-js/` | Arcade | https://github.com/Aerolab/blockrain.js | MIT |
| Bone It | `g/bonoeil-game/` | Platformer | https://github.com/samyvera/bonoeil-game | MIT |
| Bouble | `g/bouble/` | Arcade | https://github.com/bocaletto-luca/Bouble | GPL-3.0 |
| Bounce | `g/bounce/` | Arcade | https://github.com/import-this/bounce | BSD-3-Clause |
| Breaklock | `g/breaklock/` | Puzzle | https://github.com/maxwellito/breaklock | MIT |
| Breakout | `g/hc-breakout/` | Arcade | https://github.com/he-is-talha/html-css-javascript-games | MIT |
| Breakout (Jake Gordon) | `g/javascript-breakout/` | Arcade | https://github.com/jakesgordon/javascript-breakout | MIT |
| Breakout 2D | `g/2d-breakout-game/` | Arcade | https://github.com/SaraSanchezL/2D-breakout-game | MIT |
| Brick Pong | `g/brick-pong/` | Arcade | https://github.com/edisonjude90/brick-pong | MIT |
| Bridges | `g/sgt-bridges/` | Logic Puzzles | https://www.chiark.greenend.org.uk/~sgtatham/puzzles/ | MIT |
| Bubble Shooter | `g/hc-bubble-shooter/` | Arcade | https://github.com/he-is-talha/html-css-javascript-games | MIT |
| Bullet Hell | `g/bullethell/` | Shooter | https://github.com/selenebun/bullethell | MIT |
| Bushed Bricks | `g/bushed-bricks/` | Puzzle | https://github.com/shtange/bushed-bricks | MIT |
| Card Flip | `g/cardflip-game/` | Puzzle | https://github.com/ANSHIKA1806/CardFlip_Game | MIT |
| Card Memory | `g/javascript-card-memory-game/` | Puzzle | https://github.com/milsaware/Javascript-Card-Memory-Game | GPL-3.0 |
| Caro Board | `g/caro-board/` | Board & Card | https://github.com/TranHuuDat2004/Caro-Board | MIT |
| Carrot Defense | `g/carrot-defense/` | Strategy | https://github.com/ALGSN1386/carrot-defense | MIT |
| CGA Ricochet | `g/cga-jam/` | Arcade | https://github.com/oliverbenns/cga-jam | MIT |
| Checkers | `g/hc-checkers/` | Board & Card | https://github.com/he-is-talha/html-css-javascript-games | MIT |
| Chess | `g/hc-chess/` | Board & Card | https://github.com/he-is-talha/html-css-javascript-games | MIT |
| Chess (Attogram) | `g/chess/` | Board & Card | https://github.com/attogram/chess | MIT |
| Circular Snake | `g/csnake/` | Arcade | https://github.com/michelebucelli/csnake | GPL-3.0 |
| Civis | `g/civis/` | Strategy | https://github.com/Venerons/civis | GPL-3.0 |
| Cla-Go | `g/cla-go/` | Shooter | https://github.com/Kwusv55/Cla-Go | MIT |
| Classic 8-Ball Pool | `g/classic-pool/` | Board & Card | https://github.com/henshmi/Classic-Pool-Game | MIT |
| Clock Patience | `g/javascript-clock-patience-solitaire/` | Board & Card | https://github.com/milsaware/Javascript-Clock-Patience-Solitaire | GPL-3.0 |
| Clumsy Bird | `g/clumsy-bird/` | Arcade | https://github.com/ellisonleao/clumsy-bird | GPL-3.0 |
| Connect 4 (Phaser) | `g/connect4/` | Board & Card | https://github.com/iammanish17/Connect4 | MIT |
| Connect Four | `g/hc-connect-four/` | Board & Card | https://github.com/he-is-talha/html-css-javascript-games | MIT |
| Connect Four (C4) | `g/c4/` | Board & Card | https://github.com/kenrick95/c4 | MIT |
| Corona Market | `g/corona-market/` | Arcade | https://github.com/dordchn/corona-market | GPL-3.0 |
| Covid Fighters | `g/covid-fighters/` | Arcade | https://github.com/sagnikghoshcr7/Covid-Fighters | MIT |
| Crayon Contraptions | `g/crayon-contraptions/` | Puzzle | https://github.com/winchxyz/crayon-contraptions | MIT |
| Crossword | `g/cross-word-game/` | Word & Typing | https://github.com/rakibtg/Cross-Word-Game | MIT |
| Cube | `g/sgt-cube/` | Logic Puzzles | https://www.chiark.greenend.org.uk/~sgtatham/puzzles/ | MIT |
| Cube Wars | `g/cube-wars/` | Shooter | https://github.com/shaoruu/cube-wars | MIT |
| Cursed Snake | `g/cursed-snake/` | Arcade | https://github.com/CursedPrograms/cursed-snake | MIT |
| Cursed Souls | `g/cursedsouls/` | Action | https://github.com/Bozar/cursedSouls | MIT |
| Custom Tetris | `g/custom-tetris/` | Arcade | https://github.com/ondras/custom-tetris | BSD-3-Clause |
| Dark Blue Platformer | `g/eloquentjs-a-platform-game/` | Platformer | https://github.com/rubychi/eloquentjs-a-platform-game | MIT |
| Death Rider | `g/deathrider/` | Racing | https://github.com/tricsi/deathrider | MIT |
| Delta | `g/javascript-delta/` | Shooter | https://github.com/jakesgordon/javascript-delta | MIT |
| Dice Roll Simulator | `g/hc-dice-roll-simulator/` | Board & Card | https://github.com/he-is-talha/html-css-javascript-games | MIT |
| Dominosa | `g/sgt-dominosa/` | Logic Puzzles | https://www.chiark.greenend.org.uk/~sgtatham/puzzles/ | MIT |
| Dragon Palm | `g/dragon-palm/` | Arcade | https://github.com/0xe25f/dragon-palm | MIT |
| Draughts | `g/draughtsjs/` | Board & Card | https://github.com/gartz/draughtsjs | MIT |
| Drunken Viking | `g/drunkenviking/` | Puzzle | https://github.com/cxong/DrunkenViking | MIT |
| Eight Queens | `g/EightQueens/` | Puzzle | https://github.com/attogram/EightQueens | MIT |
| Elemental Tower Defense | `g/tower-defense-game/` | Strategy | https://github.com/frandyjayr/Tower-Defense-Game | MIT |
| Evade and Destroy | `g/evade-and-destroy/` | Shooter | https://github.com/mikkun/evade-and-destroy | MIT |
| Evolution Chess | `g/evolution-chess/` | Board & Card | https://github.com/shrechochek/evolution-chess | MIT |
| Factors | `g/factors-game/` | Puzzle | https://github.com/mnito/factors-game | MIT |
| Fifteen | `g/sgt-fifteen/` | Logic Puzzles | https://www.chiark.greenend.org.uk/~sgtatham/puzzles/ | MIT |
| Fighting Game | `g/fight-game-with-js/` | Action | https://github.com/Elchin-Novruzov/Fight-game-With-JS | Apache-2.0 |
| Filling | `g/sgt-filling/` | Logic Puzzles | https://www.chiark.greenend.org.uk/~sgtatham/puzzles/ | MIT |
| Flip | `g/sgt-flip/` | Logic Puzzles | https://www.chiark.greenend.org.uk/~sgtatham/puzzles/ | MIT |
| Flood | `g/sgt-flood/` | Logic Puzzles | https://www.chiark.greenend.org.uk/~sgtatham/puzzles/ | MIT |
| Floppy Bird | `floppybird/` | Arcade | https://github.com/nebez/floppybird | Apache-2.0 |
| Fortify | `g/fortify/` | Strategy | https://github.com/remarkablegames/fortify | MIT |
| Four-Player Chess | `g/4playerchess/` | Board & Card | https://github.com/KylerCondran/4PlayerChess | MIT |
| Frogger | `g/hc-frogger/` | Arcade | https://github.com/he-is-talha/html-css-javascript-games | MIT |
| Galaxies | `g/sgt-galaxies/` | Logic Puzzles | https://www.chiark.greenend.org.uk/~sgtatham/puzzles/ | MIT |
| Gasteroids | `g/gasteroids/` | Arcade | https://github.com/DevTony101/gasteroids | MIT |
| Gauntlet-style Dungeon | `g/javascript-gauntlet/` | Action | https://github.com/jakesgordon/javascript-gauntlet | MIT |
| Genius Memory Game | `g/geniusgame/` | Puzzle | https://github.com/rafaelfachinelli/geniusgame | MIT |
| Go | `g/go/` | Board & Card | https://github.com/ismyrnow/Go | MIT |
| Gomoku Nexus | `g/gomoku-nexus/` | Board & Card | https://github.com/dabizilang1026/gomoku-nexus | MIT |
| Gothicvania Church | `g/gothicvania-codex-demo/` | Platformer | https://github.com/acatovic/gothicvania-codex-demo | MIT |
| Greedy Snake | `g/dz-greedysnake/` | Arcade | https://github.com/dizuncainiao/dz-greedysnake | MIT |
| Grumbles | `g/grumbles/` | Action | https://github.com/timkurvers/grumbles | MIT |
| Guess | `g/sgt-guess/` | Logic Puzzles | https://www.chiark.greenend.org.uk/~sgtatham/puzzles/ | MIT |
| Guess My Number | `g/guess-my-number/` | Puzzle | https://github.com/catherineisonline/guess-my-number | MIT |
| Guess the Pair | `g/guess-the-pair-two-player/` | Puzzle | https://github.com/bocaletto-luca/Guess-the-pair-two-player | GPL-3.0 |
| Guitar Bro | `g/guitar-bro/` | Music | https://github.com/makaroni4/guitar_bro | MIT |
| Hangman | `g/hc-hangman/` | Word & Typing | https://github.com/he-is-talha/html-css-javascript-games | MIT |
| Hangman JS | `g/hangmanjs/` | Word & Typing | https://github.com/apache2op/HangmanJS | MIT |
| Heal'em All | `g/game-off-2013/` | Action | https://github.com/krzysu/game-off-2013 | GPL-3.0 |
| Hearts | `g/html5-hearts/` | Board & Card | https://github.com/yyjhao/html5-hearts | BSD-3-Clause |
| Hexahedral | `g/hexahedral/` | Puzzle | https://github.com/mminer/hexahedral | MIT |
| Hexsweep | `g/hexsweep/` | Puzzle | https://github.com/kianPk/hexsweep | MIT |
| Hextris | `hextris/` | Arcade | https://github.com/Hextris/hextris | GPL-3.0 |
| Horse Racing | `g/horse-racing-game-javascript/` | Board & Card | https://github.com/fkitsantas/Horse-Racing-Game-JavaScript | GPL-3.0 |
| Hyperspace Garbage Collection | `g/hyperspace-garbage-collection/` | Arcade | https://github.com/razh/game-off-2013 | MIT |
| Inertia | `g/sgt-inertia/` | Logic Puzzles | https://www.chiark.greenend.org.uk/~sgtatham/puzzles/ | MIT |
| Island Not Found | `g/js13k-2020/` | Platformer | https://github.com/SalvatorePreviti/js13k-2020 | MIT |
| Jigsaw | `g/jigsaw-svelte/` | Puzzle | https://github.com/lemmoor/jigsaw-svelte | MIT |
| Jimao FPS | `g/jimao/` | Shooter | https://github.com/odin1024/jimao | MIT |
| Joselle | `g/josekle/` | Logic Puzzles | https://github.com/okonomichiyaki/josekle | MIT |
| JS Card Game | `g/js-card-game/` | Board & Card | https://github.com/KauanMO/js-card-game | MIT |
| JS Chinese Chess | `g/jschess/` | Board & Card | https://github.com/syqking/jschess | MIT |
| JS Minesweeper | `g/jsminesweeper/` | Puzzle | https://github.com/DavidNHill/JSMinesweeper | MIT |
| Keen | `g/sgt-keen/` | Logic Puzzles | https://www.chiark.greenend.org.uk/~sgtatham/puzzles/ | MIT |
| KeySprint Typing | `g/keysprint-typing-test/` | Word & Typing | https://github.com/KeiferJoel/keysprint-typing-test | MIT |
| Kinetic Asteroids | `g/react-kinetic-asteroids/` | Shooter | https://github.com/freiksenet/react-kinetic-asteroids | MIT |
| King of the Hill | `g/king-of-the-hill/` | Strategy | https://github.com/roozgh/king-of-the-hill | MIT |
| Klondike Solitaire | `g/javascript-solitaire/` | Board & Card | https://github.com/milsaware/Javascript-Solitaire | GPL-3.0 |
| Light Up | `g/sgt-lightup/` | Logic Puzzles | https://www.chiark.greenend.org.uk/~sgtatham/puzzles/ | MIT |
| Lights Out | `g/hc-lights-out/` | Puzzle | https://github.com/he-is-talha/html-css-javascript-games | MIT |
| Lil Square of Eight | `g/lil-square-of-eight/` | Puzzle | https://github.com/diteix/lil-square-of-eight | MIT |
| Link Up | `g/linkup/` | Puzzle | https://github.com/gd4Ark/linkup | MIT |
| Linkit | `g/linkit/` | Puzzle | https://github.com/remarkablegames/linkit | MIT |
| Little JS World | `g/littlejsworld/` | Action | https://github.com/diguifi/littlejsworld | MIT |
| Loopy | `g/sgt-loopy/` | Logic Puzzles | https://www.chiark.greenend.org.uk/~sgtatham/puzzles/ | MIT |
| Magnets | `g/sgt-magnets/` | Logic Puzzles | https://www.chiark.greenend.org.uk/~sgtatham/puzzles/ | MIT |
| Mahjong Solitaire | `g/hc-mahjong-solitaire/` | Board & Card | https://github.com/he-is-talha/html-css-javascript-games | MIT |
| Mahjong Solitaire | `g/mahjong-solitaire/` | Puzzle | https://github.com/bocaletto-luca/Mahjong-Solitaire | GPL-3.0 |
| Map | `g/sgt-map/` | Logic Puzzles | https://www.chiark.greenend.org.uk/~sgtatham/puzzles/ | MIT |
| Mastermind | `g/hc-mastermind/` | Puzzle | https://github.com/he-is-talha/html-css-javascript-games | MIT |
| Match 3 | `g/pixi-game-match3/` | Puzzle | https://github.com/xiaozhu188/pixi-game-match3 | MIT |
| Matching Pairs | `g/matching-pairs/` | Puzzle | https://github.com/gamedolphin/matching-pairs | MIT |
| Maze Game | `g/maze-game/` | Puzzle | https://github.com/knightyun/maze-game | MIT |
| Memorama | `g/juego-memorama-js-html5/` | Puzzle | https://github.com/parzibyte/juego-memorama-js-html5 | MIT |
| Memory Card | `g/hc-memory-card/` | Puzzle | https://github.com/he-is-talha/html-css-javascript-games | MIT |
| Memory Matching | `g/memory-matching-game/` | Puzzle | https://github.com/JitenRajpurohit/Memory-Matching-Game | MIT |
| Mines | `g/sgt-mines/` | Logic Puzzles | https://www.chiark.greenend.org.uk/~sgtatham/puzzles/ | MIT |
| Minesweeper | `g/hc-minesweeper/` | Puzzle | https://github.com/he-is-talha/html-css-javascript-games | MIT |
| Minesweeper (WebWorker) | `g/minesweeper/` | Puzzle | https://github.com/michaelbutler/minesweeper | GPL-3.0 |
| Missile Game | `g/missile-game/` | Arcade | https://github.com/bwhmather/missile-game | AGPL-3.0 |
| Molek Solitaire | `g/solitaire/` | Board & Card | https://github.com/iwilare/solitaire | MIT |
| Monsterio | `g/monsterio/` | Action | https://github.com/rakeshid03/Monsterio | MIT |
| Moon Lander | `g/moonlander/` | Arcade | https://github.com/tblazevic/moonlander | MIT |
| Mosaic | `g/sgt-mosaic/` | Logic Puzzles | https://www.chiark.greenend.org.uk/~sgtatham/puzzles/ | MIT |
| N-Puzzle | `g/n-puzzle/` | Puzzle | https://github.com/igorgarbuz/n-puzzle | MIT |
| Need for JS | `g/need-for-js/` | Racing | https://github.com/tinawebdev/need-for-js | MIT |
| Neon Air Hockey | `g/hockey-game/` | Arcade | https://github.com/armin-panahi/hockey-game | MIT |
| Neon Mayhem | `g/neon-mayhem/` | Action | https://github.com/pranshuparmar/neon-mayhem | Apache-2.0 |
| Neon Siege | `g/neon-siege/` | Shooter | https://github.com/123a-lhw/neon-siege | MIT |
| Net | `g/sgt-net/` | Logic Puzzles | https://www.chiark.greenend.org.uk/~sgtatham/puzzles/ | MIT |
| Netslide | `g/sgt-netslide/` | Logic Puzzles | https://www.chiark.greenend.org.uk/~sgtatham/puzzles/ | MIT |
| NGX Snake | `g/ngx-snake/` | Arcade | https://github.com/SamirHodzic/ngx-snake | MIT |
| Nonogram | `g/hc-nonogram/` | Puzzle | https://github.com/he-is-talha/html-css-javascript-games | MIT |
| Nova Lancer | `g/nova-lancer/` | Shooter | https://github.com/tanuu5/nova-lancer | MIT |
| NS-Shaft | `g/ns-shaft/` | Arcade | https://github.com/iPel/NS-SHAFT | Apache-2.0 |
| Omok (Gomoku) | `g/omok/` | Board & Card | https://github.com/clucle/omok | MIT |
| Operation Ironhold | `g/operation-ironhold/` | Shooter | https://github.com/StarKnightt/operation-ironhold | MIT |
| Orbium | `g/orbium/` | Puzzle | https://github.com/bni/orbium | GPL-2.0 |
| Outrun Racer | `g/racer/` | Racing | https://github.com/jakesgordon/javascript-racer | MIT |
| Pac-Man | `pacman/` | Arcade | https://github.com/mumuy/pacman | MIT |
| Paint Run | `g/paint-run/` | Arcade | https://github.com/ahl389/paint-run2 | MIT |
| Palisade | `g/sgt-palisade/` | Logic Puzzles | https://www.chiark.greenend.org.uk/~sgtatham/puzzles/ | MIT |
| Parity | `g/parity/` | Puzzle | https://github.com/abejfehr/parity | MIT |
| Particle Clicker | `g/particle-clicker/` | Idle & Clicker | https://github.com/particle-clicker/particle-clicker | MIT |
| Pathfinding Race | `g/pathfinding-race/` | Puzzle | https://github.com/vik-ma/pathfinding-race | MIT |
| Patrick's Hyperbox | `g/patricks-hyperbox/` | Puzzle | https://github.com/kevinychen/patricks-hyperbox | MIT |
| Pattern | `g/sgt-pattern/` | Logic Puzzles | https://www.chiark.greenend.org.uk/~sgtatham/puzzles/ | MIT |
| Pearl | `g/sgt-pearl/` | Logic Puzzles | https://www.chiark.greenend.org.uk/~sgtatham/puzzles/ | MIT |
| Pegs | `g/sgt-pegs/` | Logic Puzzles | https://www.chiark.greenend.org.uk/~sgtatham/puzzles/ | MIT |
| Phaser Platformer | `g/phaser-platformer/` | Platformer | https://github.com/feldhaus/phaser-platformer | MIT |
| Phaser Pong | `g/phaser-pong/` | Arcade | https://github.com/gnuwilliam/phaser-pong | MIT |
| Piano | `g/javascript-piano/` | Music | https://github.com/mrcoles/javascript-piano | MIT |
| Piano | `g/piano/` | Music | https://github.com/theajack/piano | MIT |
| Pig Dice | `g/pig-game/` | Board & Card | https://github.com/gouri-panda/Pig-game | MIT |
| Ping Pong | `g/hc-ping-pong/` | Arcade | https://github.com/he-is-talha/html-css-javascript-games | MIT |
| Ping Pong 3D | `g/pingpongwebgl/` | Arcade | https://github.com/MortimerGoro/PingPongWebGL | MIT |
| Pixel Leap | `g/pixel-leap/` | Arcade | https://github.com/chenjunquan798/pixel-leap | MIT |
| Pixel RPG Run | `g/pixelrpgrun/` | Arcade | https://github.com/imshota1009/PixelRPGRun | Apache-2.0 |
| Pixel Type | `g/pixeltype/` | Word & Typing | https://github.com/chenj-freedom/PixelType | MIT |
| Plinksy | `g/plinksy/` | Board & Card | https://github.com/Saganaki22/Plinksy | Apache-2.0 |
| Poker | `g/hc-poker/` | Board & Card | https://github.com/he-is-talha/html-css-javascript-games | MIT |
| Pong | `pong/` | Arcade | https://github.com/jakesgordon/javascript-pong | MIT |
| Pong Almost From Scratch | `g/pong-almost-from-scratch/` | Arcade | https://github.com/luxedo/pong-almost-from-scratch | GPL-3.0 |
| Prospector | `g/prospector/` | Puzzle | https://github.com/olsen232/prospector | MIT |
| Puzzle Numbers | `g/puzzle-numbers/` | Puzzle | https://github.com/bocaletto-luca/Puzzle-Numbers | GPL-3.0 |
| Quiz | `g/hc-quiz/` | Word & Typing | https://github.com/he-is-talha/html-css-javascript-games | MIT |
| Raging Gardens | `g/game-off-2012/` | Action | https://github.com/petarov/game-off-2012 | MIT |
| Rail Runner | `g/rail-runner/` | Arcade | https://github.com/Gubao-tian/rail-runner | MIT |
| Railroad Ink | `g/rri/` | Board & Card | https://github.com/ondras/rri | MIT |
| Range | `g/sgt-range/` | Logic Puzzles | https://www.chiark.greenend.org.uk/~sgtatham/puzzles/ | MIT |
| Rapid Dominance | `g/rapid-dominance/` | Strategy | https://github.com/wenta/rapid-dominance | Apache-2.0 |
| React Minesweeper | `g/react-minesweeper-game/` | Puzzle | https://github.com/nbsp1221/react-minesweeper-game | MIT |
| React Snake | `g/react-snake-game/` | Arcade | https://github.com/benhurdavies/react-snake-game | MIT |
| Rectangles | `g/sgt-rect/` | Logic Puzzles | https://www.chiark.greenend.org.uk/~sgtatham/puzzles/ | MIT |
| Retro Touch Type | `g/retro-touch-type/` | Word & Typing | https://github.com/krutisfood/retro-touch-type | MIT |
| Reversi | `g/hc-reversi/` | Board & Card | https://github.com/he-is-talha/html-css-javascript-games | MIT |
| RGB Color Guess | `g/color-guess-game/` | Puzzle | https://github.com/NikhilNamal17/color-guess-game | MIT |
| Rhythm Game | `g/rhythm-game/` | Music | https://github.com/ChloeLiang/rhythm-game | MIT |
| River Raid 2K | `g/river-raid-2k/` | Arcade | https://github.com/joaoneto/river-raid-2k | MIT |
| Rock Paper Scissors | `g/hc-rock-paper-scissors/` | Board & Card | https://github.com/he-is-talha/html-css-javascript-games | MIT |
| Rock Paper Scissors (Milsaware) | `g/javascript-rock-paper-scissors/` | Board & Card | https://github.com/milsaware/javascript-rock-paper-scissors | GPL-3.0 |
| Rock Paper Scissors Duel | `g/rock-paper-scissors/` | Board & Card | https://github.com/RANJITHROSAN17/rock-paper-scissors | MIT |
| Rocket | `g/rocket-game/` | Arcade | https://github.com/abhineetraj1/rocket-game | MIT |
| Roguelike | `g/roguelike/` | Action | https://github.com/semibran/roguelike | MIT |
| Roulette | `g/javascript-roulette/` | Board & Card | https://github.com/milsaware/javascript-roulette | GPL-3.0 |
| Rune Hunter | `g/runehunter/` | Action | https://github.com/Bozar/runeHunter | MIT |
| Rune Keeper | `g/runekeeper/` | Strategy | https://github.com/arikwex/runekeeper | MIT |
| Same Game | `g/sgt-samegame/` | Logic Puzzles | https://www.chiark.greenend.org.uk/~sgtatham/puzzles/ | MIT |
| Save the Forest | `g/save-the-forest/` | Arcade | https://github.com/softvar/save-the-forest | MIT |
| Shape Clicker | `g/hc-shape-clicker/` | Arcade | https://github.com/he-is-talha/html-css-javascript-games | MIT |
| Shape Experiment | `g/shape/` | Puzzle | https://github.com/binarymax/shape | MIT |
| Shooter | `g/shooter/` | Shooter | https://github.com/liyasthomas/shooter | MIT |
| Shutter Asylum | `g/shutter-asylum/` | Shooter | https://github.com/tulustul/shutter-asylum | MIT |
| Signpost | `g/sgt-signpost/` | Logic Puzzles | https://www.chiark.greenend.org.uk/~sgtatham/puzzles/ | MIT |
| Simon Says | `g/hc-simon-says/` | Puzzle | https://github.com/he-is-talha/html-css-javascript-games | MIT |
| Singles | `g/sgt-singles/` | Logic Puzzles | https://www.chiark.greenend.org.uk/~sgtatham/puzzles/ | MIT |
| Sixteen | `g/sgt-sixteen/` | Logic Puzzles | https://www.chiark.greenend.org.uk/~sgtatham/puzzles/ | MIT |
| Skull Ocean | `g/skull-ocean/` | Arcade | https://github.com/Platane/skull-ocean | MIT |
| Skyline Runner | `g/skyline-runner/` | Arcade | https://github.com/Wjd0011/skyline-runner | MIT |
| Slant | `g/sgt-slant/` | Logic Puzzles | https://www.chiark.greenend.org.uk/~sgtatham/puzzles/ | MIT |
| Slide Puzzle | `g/puzzlegame/` | Puzzle | https://github.com/IIIStudio/PuzzleGame | MIT |
| Sliding Puzzle | `g/hc-sliding-puzzle/` | Puzzle | https://github.com/he-is-talha/html-css-javascript-games | MIT |
| Slot Machine | `g/slotjs/` | Board & Card | https://github.com/Danziger/slotjs | MIT |
| Snake | `g/hc-snake/` | Arcade | https://github.com/he-is-talha/html-css-javascript-games | MIT |
| Snake (Felipe) | `g/snake-game/` | Arcade | https://github.com/FelipePDS/snake-game | MIT |
| Snake 2D | `g/snake-game-2d/` | Arcade | https://github.com/JefersonLucas/snake-game-2D | MIT |
| Snake AI | `g/snake-ai/` | Arcade | https://github.com/pbinggeser/snake-ai | MIT |
| Snake Game | `g/the-snake-game/` | Arcade | https://github.com/gknpp23/the_snake_game | MIT |
| Snake Lab | `g/snake-lab/` | Arcade | https://github.com/yangshangkun2006/snake-lab | MIT |
| Snake.io | `g/snake-io/` | Arcade | https://github.com/bibhuticoder/snake.io | MIT |
| Snakey | `g/snakey/` | Arcade | https://github.com/pablolimo/snakey | MIT |
| Sokoban | `g/sokoban/` | Puzzle | https://github.com/CGQAQ/sokoban | MIT |
| Solitaire | `g/hc-solitaire/` | Board & Card | https://github.com/he-is-talha/html-css-javascript-games | MIT |
| Solo | `g/sgt-solo/` | Logic Puzzles | https://www.chiark.greenend.org.uk/~sgtatham/puzzles/ | MIT |
| Space Drifter | `g/space-drifter/` | Arcade | https://github.com/bence-toth/space-drifter | MIT |
| Space Huggers | `g/spacehuggers/` | Action | https://github.com/KilledByAPixel/SpaceHuggers | GPL-3.0 |
| Space Invader | `g/spaceinvaders/` | Shooter | https://github.com/StrykerKKD/SpaceInvaders | MIT |
| Space Invaders | `g/hc-space-invaders/` | Shooter | https://github.com/he-is-talha/html-css-javascript-games | MIT |
| Space Invaders ES6 | `g/js-space-invaders/` | Shooter | https://github.com/MatthewPageUK/js-space-invaders | GPL-3.0 |
| Spacewar! | `g/spacewar-almost-from-scratch/` | Arcade | https://github.com/luxedo/spacewar-almost-from-scratch | GPL-3.0 |
| Speed Typing | `g/speed-typing-game/` | Word & Typing | https://github.com/TheNewC0der-24/Speed-Typing-Game | MIT |
| Spike Sprint | `g/spike-sprint/` | Arcade | https://github.com/shifulegend/spike-sprint | MIT |
| Spooky Portal | `g/spooky-portal/` | Action | https://github.com/DMS-Menula/spooky-portal | MIT |
| Stacks | `g/stacks/` | Puzzle | https://github.com/stackshub/stacks | MIT |
| Stairway to the Moon | `g/stairway-to-the-moon/` | Puzzle | https://github.com/KhaledSakr/stairway-to-the-moon | MIT |
| Star Battle | `g/star-battle/` | Shooter | https://github.com/gd4Ark/star-battle | MIT |
| Star Crasher | `g/star-crasher/` | Shooter | https://github.com/deathraygames/star-crasher | MIT |
| Star Race | `g/star-race/` | Arcade | https://github.com/fariasmateuss/star-race | MIT |
| Stolen Sword | `g/stolen-sword/` | Action | https://github.com/chiaogu/stolen-sword | MIT |
| Strider | `g/strider/` | Action | https://github.com/kenamick/strider | MIT |
| Sudoku | `g/hc-sudoku/` | Puzzle | https://github.com/he-is-talha/html-css-javascript-games | MIT |
| Sudoku Game | `g/sudoku-game/` | Puzzle | https://github.com/bogdanmoale/Sudoku-Game | MIT |
| Sudoku Pro | `g/sudoku/` | Puzzle | https://github.com/bocaletto-luca/Sudoku | GPL-3.0 |
| Suit | `g/suit-game/` | Board & Card | https://github.com/wiklapandu/suit-game | BSD-3-Clause |
| Supercold | `g/supercold/` | Shooter | https://github.com/import-this/supercold | BSD-3-Clause |
| Swap | `g/swap/` | Puzzle | https://github.com/nmoroze/swap | CC-BY-SA-4.0 |
| Symon Says | `g/symon-says/` | Puzzle | https://github.com/bocaletto-luca/Symon-Says | GPL-3.0 |
| Tanks | `g/tanks/` | Shooter | https://github.com/remarkablegames/tanks | MIT |
| Tap Tap Tap | `g/taptaptap/` | Arcade | https://github.com/MahdiF/taptaptap | MIT |
| Teen Patti | `g/js-teen-patti/` | Board & Card | https://github.com/paraspathak/JS_Teen_Patti | GPL-3.0 |
| Tents | `g/sgt-tents/` | Logic Puzzles | https://www.chiark.greenend.org.uk/~sgtatham/puzzles/ | MIT |
| Tetris | `tetris/` | Arcade | https://github.com/jakesgordon/javascript-tetris | MIT |
| Text Adventure | `g/textadventure/` | Action | https://github.com/LauraCole1900/textAdventure | MIT |
| The Chompus | `g/the-chompus-game/` | Arcade | https://github.com/evgeny-rov/the-chompus-game | MIT |
| The Last Pawn | `g/the-last-pawn/` | Board & Card | https://github.com/gbrln/the-last-pawn | MIT |
| The Melon Man | `g/the-melon-man/` | Arcade | https://github.com/who-is-apo/The-Melon-Man | MIT |
| The Qubit Factory | `g/the-qubit-factory/` | Puzzle | https://github.com/awslabs/the-qubit-factory | Apache-2.0 |
| Tic Tac Toe | `g/hc-tic-tac-toe/` | Board & Card | https://github.com/he-is-talha/html-css-javascript-games | MIT |
| Tic Tac Toe Retro | `g/tictactoe/` | Board & Card | https://github.com/Shivam010/TicTacToe | MIT |
| Tic-Tac-Toe AI | `g/javascript-tic-tac-toe-project/` | Board & Card | https://github.com/tanhongit/JavaScript-Tic-Tac-Toe-Project | MIT |
| Tilting Maze | `g/hc-tilting-maze/` | Puzzle | https://github.com/he-is-talha/html-css-javascript-games | MIT |
| Tiny Defence 2 | `g/tinydefence2/` | Strategy | https://github.com/Milchreis/tinydefence2 | GPL-3.0 |
| Tiny Platformer | `g/javascript-tiny-platformer/` | Platformer | https://github.com/jakesgordon/javascript-tiny-platformer | MIT |
| Tower Blocks | `g/hc-tower-blocks/` | Arcade | https://github.com/he-is-talha/html-css-javascript-games | MIT |
| Tower Builder | `g/tower/` | Arcade | https://github.com/iamkun/tower_game | MIT |
| Tower Defense JS | `g/tower-defense-js/` | Strategy | https://github.com/noiron/tower-defense-js | MIT |
| Tower Platformer | `g/javascript-tower-platformer/` | Platformer | https://github.com/jakesgordon/javascript-tower-platformer | MIT |
| Towers | `g/sgt-towers/` | Logic Puzzles | https://www.chiark.greenend.org.uk/~sgtatham/puzzles/ | MIT |
| Tracks | `g/sgt-tracks/` | Logic Puzzles | https://www.chiark.greenend.org.uk/~sgtatham/puzzles/ | MIT |
| Tricolors | `g/tricolors/` | Puzzle | https://github.com/LastLeaf/tricolors | MIT |
| Twiddle | `g/sgt-twiddle/` | Logic Puzzles | https://www.chiark.greenend.org.uk/~sgtatham/puzzles/ | MIT |
| Twisty Polyhedra | `g/twisty-polyhedra/` | Puzzle | https://github.com/aditya-r-m/twisty-polyhedra | GPL-3.0 |
| Type Number Guessing | `g/hc-type-number-guessing/` | Puzzle | https://github.com/he-is-talha/html-css-javascript-games | MIT |
| Type Test | `g/type-test-html-css-js/` | Word & Typing | https://github.com/CodingWithEnjoy/Type-Test-HTML-CSS-JS | MIT |
| Typing | `g/hc-typing/` | Word & Typing | https://github.com/he-is-talha/html-css-javascript-games | MIT |
| Typing 2 | `g/hc-typing-2/` | Word & Typing | https://github.com/he-is-talha/html-css-javascript-games | MIT |
| Typing Ninja | `g/typingninja/` | Word & Typing | https://github.com/Horsetoast/TypingNinja | MIT |
| Ultimate Clicker | `g/clickerultimate-github-io/` | Idle & Clicker | https://github.com/clickerultimate/clickerultimate.github.io | GPL-3.0 |
| Ultimate Tic-Tac-Toe | `g/ultimate-tic-tac-toe/` | Logic Puzzles | https://github.com/VoxDroid/Ultimate-Tic-Tac-Toe | MIT |
| Unbeatable Tic-Tac-Toe | `g/unbeatable-tic-tac-toe/` | Logic Puzzles | https://github.com/ahr9n/unbeatable-tic-tac-toe | MIT |
| Undead | `g/sgt-undead/` | Logic Puzzles | https://www.chiark.greenend.org.uk/~sgtatham/puzzles/ | MIT |
| Underrun | `g/underrun/` | Shooter | https://github.com/phoboslab/underrun | MIT |
| Unequal | `g/sgt-unequal/` | Logic Puzzles | https://www.chiark.greenend.org.uk/~sgtatham/puzzles/ | MIT |
| Unruly | `g/sgt-unruly/` | Logic Puzzles | https://www.chiark.greenend.org.uk/~sgtatham/puzzles/ | MIT |
| Unscramble | `g/unscramble/` | Word & Typing | https://github.com/rahul-kabra/unscramble | MIT |
| Untangle | `g/sgt-untangle/` | Logic Puzzles | https://www.chiark.greenend.org.uk/~sgtatham/puzzles/ | MIT |
| Wall Brawl | `g/wallbrawl/` | Action | https://github.com/giorgosn/wallbrawl | MIT |
| Wall Go | `g/wall-go/` | Board & Card | https://github.com/schaoss/wall-go | MIT |
| Web Sudoku | `g/web-sudoku-puzzle-game/` | Puzzle | https://github.com/huaminghuangtw/Web-Sudoku-Puzzle-Game | MIT |
| Word Guess | `g/hc-word-guess/` | Word & Typing | https://github.com/he-is-talha/html-css-javascript-games | MIT |
| Wordled | `g/wordled/` | Word & Typing | https://github.com/milsaware/wordled | GPL-3.0 |
| Words Game | `g/words-game/` | Word & Typing | https://github.com/sergiss/words-game | MIT |
| Xonix | `g/xonix-js/` | Arcade | https://github.com/michelebucelli/xonix-js | MIT |
| XOR Logic | `g/xor/` | Puzzle | https://github.com/import-this/xor | BSD-3-Clause |
| Yet Another Idle RPG | `g/yet-another-idle-rpg/` | Idle & Clicker | https://github.com/miktaew/yet-another-idle-rpg | MIT |
| Zip-It Puzzle | `g/zip-it-puzzle-game/` | Puzzle | https://github.com/kyakub/zip-it-puzzle-game | MIT |

## Admin tools
- Codes tab: Revoke / Un-revoke (keeps the row and logs the event; kills live sessions) and Remove. The owner (the ADMIN_CODE) can also Make admin / Remove admin on a code. Promoted admins get the panel but cannot make admins or revoke/remove other admin codes. Needs the updated `apps-script/Code.gs` deployed.
- Games hosting tab: local vs remote counts, last check result, and a Test button per game.
- `python3 tools/check-hosting.py [--write]` re-runs the hosting check and writes `host` / `checked` into games.json.
- `node tools/test-code-gs.js` tests the Apps Script logic with stubs.
