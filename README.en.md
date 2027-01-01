# The Ground Lies

[العربي](README.md) · **English**

A troll platformer. You guide **Bonduq** to the door, but everything looks safe… until you step on it.
There are no marks to remind you where the traps are: you have to remember them yourself.

### [▶ Play now](https://asmaanewigy-dev.github.io/el-ard-betekdeb/)

Stuck on a level? [Ask here](https://github.com/asmaanewigy-dev/el-ard-betekdeb/discussions/11) 😈

![The game page](docs/page.png)

The game is in Arabic and English: use the button at the top to switch. Browsers set to a language other than Arabic open in English.

## The game

- **70 levels** that get harder. Each level is a building of 2 to 6 floors: walk to the end of a floor, go up to the next one, walk back the other way, and the door is on the top floor.
- **14 worlds** with their own colors, one every 5 levels.
- **A checkpoint flag** at the start of every floor.
- **Bonduq gets tired:** the more you die on a level, the more fed up he looks: bored, then sweating, then in tears.

  ![Bonduq's moods](docs/moods.png)
- **Bonduq's death:** X eyes, a jump into the air, a spin and a fall, with a screen shake and a red flash.

  ![Bonduq dying](docs/death.png)
- **Colors and hats for Bonduq:** every world you finish unlocks a new color or hat. Pick them from the “Bonduq’s look” button.

  ![Bonduq's colors and hats](docs/skins.png)
- **A timer and best times:** the timer runs from the start of the level and keeps going when you die. Your best time for each level is saved.
- **Help:** a written hint after 5 deaths, and a second hint plus a two-second trap reveal after 10 deaths.
- **Share your score:** a button that makes a message with your level, deaths and the game link. On phones it opens the share sheet; on computers it copies the message.
- **Sound effects** for every trap, generated in code with no audio files.
- **Music** for each of the 14 worlds, generated in code. It has its own button, so you can turn it off and keep the sound effects.

| A rock that carries you up | Gears and ceiling spikes |
|---|---|
| ![A rising rock](docs/rock.png) | ![Gears](docs/gears.png) |

## Ways up

| Way up | What it does |
|---|---|
| Stairs | Steps on top of each other |
| Stairs with a moving step | The middle step slides back and forth |
| Lift | Goes up and down on its own |
| Rising rock | Carries you up when you stand on it |
| Rock that drops back | Carries you up, then drops fast: jump off as soon as you arrive |
| Falling lift | Falls with you if you stay on it at the top |

## Traps

| Trap | From level |
|---|---|
| Spikes, hidden spike, pit, falling floor, fake floor | 1 |
| Sinking rock, rock moving over a pit | 3 |
| Falling ceiling rock, gear moving along the floor | 4 |
| Fake door, spikes falling from the ceiling | 6 |
| Floor that falls after you stand on it, gear popping out of the floor | 8 |
| Pit with a hidden block above it, gear dropping from the ceiling, spike pillar | 10 |
| Hidden spike right where you land, pit followed by fake floor | 14 |
| Rock that runs away from you | 18 |
| Fake spikes you can walk on, under real low spikes that kill you if you jump | 51 |
| Fake checkpoint flag | 52 |
| A tile that looks like normal floor and launches you into ceiling spikes | 54 |
| A tile that flips left and right before a pit | 56 |
| A press that slams down when you get close, then rises slowly | 59 |
| A sleeping gear that wakes up and chases you for 5 seconds | 62 |
| Lights out until the next floor, you only see around you | 65 |

The same trap never comes twice in a row, and no trap is used more than twice in a level. From level 51, every floor starts with one of the new traps, and no trap repeats on the same floor.

![The new traps](docs/new-traps.png)

## Worlds

| Levels | World |
|---|---|
| 1–5 | Sunset |
| 6–10 | Day |
| 11–15 | Desert |
| 16–20 | Night |
| 21–25 | Snow |
| 26–30 | Volcano |
| 31–35 | Violet |
| 36–40 | Autumn |
| 41–45 | Space |
| 46–50 | Dawn |
| 51–55 | Jungle |
| 56–60 | Sea |
| 61–65 | Candy |
| 66–70 | Palace |

![Space world](docs/space.png)

## Controls

| Key | Does |
|---|---|
| `←` `→` or `A` `D` | Move |
| `Space`, `↑` or `W` | Jump (let go early for a shorter jump) |
| `R` | Back to the start of the level |
| `M` | Sound on or off |
| `Enter` | Next level |

On phones there are on-screen buttons.

## Run it locally

Open `index.html` in any browser, nothing to install.

To try it from a phone on the same Wi-Fi:

```bash
./tools/serve.sh
```

then open the address it prints on your phone.

## Files

| File | What's in it |
|---|---|
| `index.html` | The page |
| `style.css` | Styles and colors |
| `game.js` | All the game code: levels, physics, drawing, sound, music and languages |
| `tools/check_translations.py` | Checks every text has Arabic and English |
| `tools/make_strip.py` | Joins screenshots side by side for the README |
| `tools/serve.sh` | Serves the game on a small local server |

Before adding new text to the game, run:

```bash
python3 tools/check_translations.py
```
