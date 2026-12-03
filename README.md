# 55 Alive

Current version: 2.6.1

A browser version of 55 Alive, a family rummy game in the Three Thirteen style. You play against 1 to 8 computer players over 11 rounds, from 3 cards up to 13, and the lowest total wins.

## Source

A card game from Stearns County, Minnesota. The rules come from a handwritten family rule sheet, included as `img/rules.jpg`.

## Running it

Unzip the folder and open `index.html` in any modern browser. There is nothing to install and no server to run. Keep the `css`, `js` and `img` folders next to `index.html` so the page can find its styles, script and the rule sheet photo.

The title font loads from Google Fonts. Without an internet connection the game still works and falls back to a plain font.

## Files

| File | Purpose |
|---|---|
| `index.html` | Page layout: header, table, your hand and the dialog shell |
| `css/style.css` | All styles: wood and felt table, cards, badges, score colors, dark mode |
| `js/game.js` | Game logic: dealing, meld solver, computer players, scoring, history and the start screen |
| `img/rules.jpg` | Photo of the original handwritten rule sheet |
| `tests/meld.test.js` | Tests for the meld checker, run with Node.js |
| `README.md` | This file |

## House rules

- Use two decks with jokers. Seven or more players add a third deck so the 13-card round can be dealt.
- Round 1 deals 3 cards each, round 2 deals 4, and so on up to 13. The card matching the hand size is wild (3s, then 4s, up to Kings), along with the jokers.
- Melds are runs of 3 or more in one suit, or 3 or more of the same rank.
- In a run an ace can be low (A-2-3) or high (Q-K-A), but can't wrap around (K-A-2).
- Cards left outside melds (stranded) score against you.
- Aces score as 1 point.
- Face cards score 10 points.
- A stranded wild or joker counts as the wild rank. A stranded wild or joker is worth 3 points in the 3-card round. It's worth 4 in the 4-card round, and so on up to 10. In the jack, queen and king rounds it's 10, since face cards score 10.
- On your turn take the top discard or draw from the pile, then throw one card away to the discard pile.
- You go out when every card left after your throw is in a meld. Everyone else then draws one last card from the pile only, and throws one.
- Lowest total wins.

## How to play

- Click the draw pile or the discard pile to draw.
- Tap a card in your hand to pick it, then tap it again (or press Discard) to throw it away. Before you throw, the table tells you how many points you would have left, or that you would go out.
- Your hand groups itself into runs and sets, with unmelded cards and their point total at the end. Turn off Group melds to sort by suit instead.
- Hint suggests whether to take the discard and which card to throw.
- When someone else goes out, your last card is drawn from the pile automatically after a 3 second countdown, or you can tap the pile yourself. You still choose your throw.

## Start screen options

**Computer players:** 1 to 8.

**Opponents play:**

- Sharp: always makes the best play.
- Casual: plays well, but sometimes passes up a useful discard or throws a so-so card. Never throws a wild.
- Chaotic: often grabs or throws at random, may toss a wild or joker by accident, and sometimes doesn't go out when it could. Marked with an orange badge at the table.
- Mixed: each computer player is Sharp, Casual or Chaotic at random.

**Names:**

| Set | Names | Source |
|---|---|---|
| Random | 205 | Every set below, plus presidents, first ladies and a few made-up names |
| Brazilian | 20 | Popular Brazilian first names |
| Czech | 20 | Classic Czech first names |
| German | 20 | Classic German first names |
| Minnesota | 20 | First names of Minnesota governors and first ladies |
| Norwegian | 20 | Classic Norwegian first names |
| Telugu | 20 | Common Telugu first names |
| Ukrainian | 20 | Classic Ukrainian first names |
| Wisconsin | 20 | First names of Wisconsin governors and first ladies |

The start screen also has collapsible Player types, Name sets, House rules and Original rule sheet sections.

## At the table

- Each seat shows the player's name, card count, running total, and badges for dealer, chaotic and out. You get dealer and out badges next to Your hand too.
- Table chit chat logs every draw and throw, who deals each round, who goes out, and each round's scores with running totals.
- The Scores sheet lists every round. Zeros are green, the highest score in a round is red, and scores between run through yellow and orange. The Total and Place rows use the same green to red scale, and tied players share a place (T-2nd).
- The round summary shows every hand laid out in melds with the points scored.

## Saved data

The game uses the browser's local storage, never cookies. It remembers the number of computer players, the opponent style, the name set, and a history of up to 500 finished games (date, table size, opponent style, your score, your place and the winner). History shows totals, win rate, average score, best game and average place, broken down by table size, for the current version only. The Recent games list shows every saved game with the version it was played in. Clear history erases it after a second confirming tap.

Local storage belongs to one browser on one computer. It does not sync between devices, and the online and local copies keep separate histories. Some browsers tie saved data to the file's location, so moving `index.html` to another folder may start a fresh history. A game left before the final round is not recorded.

## Tests

The meld checker, which decides how a hand is split into sets, runs and unmelded cards, has its own tests. With Node.js installed, run `node tests/meld.test.js` from the `55-alive` folder. No other packages are needed. It prints a pass count and exits with an error if anything fails.

The tests cover:

- Natural sets of 3 to 6 cards for every rank, in every mix of suits with up to 3 copies of a suit.
- Sets finished with jokers or with the round's wild card in each of the four suits, including three wilds alone.
- A pair with no wild staying unmelded, whatever the suits.
- A set that shares its rank with a run, in every suit mix, such as 4♠ 4♥ 4♥ 4♣ alongside a 4♦ 5♦ 6♦ run.
- Random hands scored again with the suits swapped in all 24 possible ways and the cards in a different order, which must give the same score.
- Random hands compared against a slow brute-force search that tries every possible grouping of the cards.
- The melds shown on screen using every card exactly once, each being a legal set or run, and adding up to the score.

## Known limits

- If two or more players tie for the lowest total, the end screen names only one winner. The score sheet shows the tie correctly.
- A game in progress is not saved. Reloading the page starts over.

## Versions

### Tests added (2026-12-02)

- Added `tests/meld.test.js`. The game itself is unchanged, so the version stays 2.6.1.

### 2.6.1 (2026-12-02)

- Fixed sets that skipped a card of the right rank. The game now tries every mix of suits when building a set, so 4♠ 4♥ 4♥ 4♣ is found when the 4♦ is needed in a 4♦ 5♦ 6♦ run. This applies to your hand and to the computer players.

### 2.6.0 (2026-11-30)

- New Telugu name set, 20 names, also added to Random.

### 2.5.1 (2026-11-30)

- Name sets are listed alphabetically in the Names dropdown and the Name sets section, with Random first.

### 2.5.0 (2026-11-30)

- New Ukrainian and Brazilian name sets, 20 names each, also added to Random.

### 2.4.0 (2026-11-30)

- Runs show their cards in rank order. Wilds fill gaps first, then extend the run upward to the ace, then downward, so J-Q-K with two wilds shows as wild-J-Q-K-wild (10 through A) and never past the ace.
- Spare wilds join a set when there is one, so a run is never stretched past 14 ranks.
- New Czech name set, 20 names, also added to Random.

### 2.3.1 (2026-11-27)

- Fixed ace-high runs that use wilds. A run like J-wild-wild-A, with wilds standing in for the queen and king, is now found for you and for the computer players.
- The message after your last draw now reads, "Last card. Throw one, and what is left will be scored."

### 2.3.0 (2026-11-27)

- Each saved game records the version it was played in, shown in a Version column in Recent games.
- History stats count only games from the current version, so they start fresh with each new version. Games from earlier versions stay in the Recent games list.

### 2.2.0 (2026-11-27)

- Version number shown on the start screen and at the bottom of the table. It is set in `js/game.js` as `VERSION`.

### 2.1.0 (2026-11-27)

- Renamed the log to Table chit chat.
- Each round's scores and running totals are logged at the end of the round.
- Your draws are logged with your throws, including the automatic last draw.
- Larger hand cards on phones, matching the size of the piles, with no overlap so every card is easy to tap.

### 2.0.0 (2026-11-27)

- Split the single page into `index.html`, `css/style.css`, `js/game.js` and `img/rules.jpg`.
- Added this README and a zip for running locally.

### 1.6.0 (2026-11-27)

- Start screen hides the table, with its own History button.
- Original rule sheet photo on the start screen.
- Dealer badge next to Your hand when you deal.
- Fixed log numbers being cut off on the left.

### 1.5.0 (2026-11-27)

- Names dropdown with Random, Minnesota, Wisconsin, German and Norwegian sets, 20 names in each state and heritage set.
- Computer players use first names only.
- Collapsible Name sets section on the start screen.

### 1.4.0 (2026-11-27)

- Chaotic and Mixed opponent styles, with an orange chaotic badge.
- Collapsible Player types section on the start screen.
- Plus and minus markers on every collapsible section.

### 1.3.0 (2026-11-27)

- Aces can be high in a run (Q-K-A), with no wrapping (K-A-2).
- Score sheet colors: zeros green, the highest score in each round red, with yellow and orange between, and the same scale on the Total and Place rows.
- Out badge next to Your hand when you go out.
- Automatic last draw with a 3 second countdown after someone else goes out.
- Reworded house rules.

### 1.2.0 (2026-11-26)

- History of finished games, with overall, per table size and recent game views, and Clear history.
- Place row on the score sheet, with ties shown as T-2nd.

### 1.1.0 (2026-11-26)

- Card back on the draw pile, and stacked edges on both piles.

### 1.0.0 (2026-11-26)

- First version: play against 1 to 8 computer players over 11 rounds, Sharp or Casual opponents, automatic meld grouping, hints, score sheet, round summaries and a play log.
- A third deck is added for 7 or more players.
