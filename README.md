# 55 Alive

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
| Random | 125 | Every set below, plus presidents, first ladies and a few made-up names |
| Minnesota | 20 | First names of Minnesota governors and first ladies |
| Wisconsin | 20 | First names of Wisconsin governors and first ladies |
| German | 20 | Classic German first names |
| Norwegian | 20 | Classic Norwegian first names |

The start screen also has collapsible Player types, Name sets, House rules and Original rule sheet sections.

## At the table

- Each seat shows the player's name, card count, running total, and badges for dealer, chaotic and out. You get dealer and out badges next to Your hand too.
- Table talk logs every draw and throw, who deals each round, and who goes out.
- The Scores sheet lists every round. Zeros are green, the highest score in a round is red, and scores between run through yellow and orange. The Total and Place rows use the same green to red scale, and tied players share a place (T-2nd).
- The round summary shows every hand laid out in melds with the points scored.

## Saved data

The game uses the browser's local storage, never cookies. It remembers the number of computer players, the opponent style, the name set, and a history of up to 500 finished games (date, table size, opponent style, your score, your place and the winner). History shows totals, win rate, average score, best game and average place, broken down by table size. Clear history erases it after a second confirming tap.

Local storage belongs to one browser on one computer. It does not sync between devices, and the online and local copies keep separate histories. Some browsers tie saved data to the file's location, so moving `index.html` to another folder may start a fresh history. A game left before the final round is not recorded.

## Known limits

- If two or more players tie for the lowest total, the end screen names only one winner. The score sheet shows the tie correctly.
- A game in progress is not saved. Reloading the page starts over.
