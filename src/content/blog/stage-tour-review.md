---
title: "Stage Tour review: the comeback drops frames"
date: 2026-12-09
category: Games
excerpt: Six verdicts average 8.0 across a three-point spread. RedOctane's Guitar Hero revival nails the setlist and drops frames in a genre built on timing.
cover: /img/blog/stage-tour-review/shot-01.jpg
reviewOf: "Stage Tour"
score: 8
verdict: "RedOctane's plastic-instrument revival ships more than ninety licensed songs and a roguelike Tour mode reviewers rate as the best thing in the box. Frame drops hurt it more than they would hurt most games."
scoreSources:
  - outlet: The Gamer
    score: 9
  - outlet: Screen Rant
    score: 9
  - outlet: Game Informer
    score: 8
  - outlet: VGC
    score: 8
  - outlet: Pure Xbox
    score: 8
  - outlet: AOL (syndicated)
    score: 6
sources:
  - outlet: VGC
    url: https://www.videogameschronicle.com/review/stage-tour-review/
  - outlet: Press Start
    url: https://press-start.com.au/reviews/ps5-reviews/2026/12/09/stage-tour-review-playing-by-ear/
artistView:
  take: "A rhythm game is a latency product before it is anything else, and every complaint and compliment in these reviews traces back to one chain: audio clock, render clock, input poll. The calibration tool reviewers praise and the stuttering they flag are the same finding seen from two ends."
  works:
    - "Input design: reviewers single out the calibration pass, which measures the player's own display and audio delay and subtracts it. That is the right place to put the problem when you cannot control the living room."
    - "Scope: ninety-plus charted songs across multiple instruments and difficulties is an authoring job measured in person-years, and shipping it at launch rather than drip-feeding it is the harder choice."
  misses:
    - "Performance: Press Start describes large frame drops, stuttering and crashes. In a genre where the note's screen position is clocked by the renderer and the scoring window by the audio, variable frame time becomes a scoring error rather than a cosmetic one."
    - "Peripheral support: legacy instrument compatibility differs by platform, which reads less like neglect than like the edge of console peripheral certification. It still lands on the player as a guitar that works on PC and not on console."
draft: true
---

RedOctane's name was on the first two Guitar Hero games. Activision bought the
company in 2006, the plastic-instrument boom burned itself out by the end of
that decade, and the last two serious attempts at it — Rock Band 4 and Guitar
Hero Live — both arrived in October 2015 and found the audience gone. A studio
trading under that name ships *Stage
Tour* on **10 December 2026** — PS5, Xbox Series, Switch 2, and PC on both
Steam and Epic, at €39.99. More than ninety licensed songs at launch. Gibson,
Epiphone and Kramer guitars on the title screen, which is a licensing
achievement rather than a gameplay one, but it tells you who was in the room.

Six scored verdicts I could verify average **8.0**, across a range running from
6 to 9. Three points of spread on a ten-point scale is a wide disagreement for
a game that has not gone on sale yet. Read what the bottom end complains about
and what the top end praises, and both are describing timing.

One caveat on that 6, since it moves the average: it comes from a syndicated
review on AOL's UK site, and I could not establish which outlet originally
filed it. The score is real and published. The attribution is thin.

## The clock that scores you is not the clock that draws you

Between a note leaving the audio buffer and the game deciding whether you hit
it, three stages run on three different clocks. Audio playback is driven by the
hardware and pays no attention to your frame rate. The note's position on
screen is driven by the renderer. Input arrives on its own poll interval. The
scoring window has to be measured against the audio, because that is the clock
the player can actually hear — so any drift between the audio clock and the
render clock reaches the player as a note that looked right and scored wrong.

<figure>
  <button class="video-embed" data-video="Y7Tbq7caItY" data-title="Stage Tour — Developer Spotlight" type="button">
    <img src="/img/blog/stage-tour-review/video-thumb.jpg" loading="lazy" width="1440" height="810" alt="Still from RedOctane's Stage Tour Developer Spotlight" />
    <span class="play" aria-hidden="true"></span>
  </button>
  <figcaption>RedOctane's own Developer Spotlight, not a review — I could not find a video review from any of the outlets scored above, so no score is attached to this one.</figcaption>
</figure>

Which is why Press Start filed the sharpest complaint in the set. They describe
big frame drops, stuttering and outright crashes, and name the consequence
directly: a serious problem in a game where timing matters. Pure Xbox, from the
other direction, says the deliberation was between a 7 and an 8 and that
enjoyment pushed it to 8.

The feature almost everyone praises is the calibration tool. A calibration pass
measures the delay sitting between the console and whatever television it is
plugged into, then applies a fixed offset to compensate. Good engineering, and
an admission at the same time — the studio cannot know your display chain, so
it measures and subtracts. What an offset cannot subtract is jitter. A constant
90ms of lag is arithmetic. A frame time that wanders is not, because the number
you measured on a static calibration screen is already wrong by the time the
song gets busy and the renderer starts missing.

Fuse Games went the other way on their racer and [fixed the vehicle tick rate
at 60 with 60fps as the floor on every
box](/blog/galactic-racer-60fps-physics-tick-rate), guaranteeing the interval
instead of measuring around it. Reviewers still lost the track at top speed, so
it buys no immunity. It is the decision a timing-critical game is supposed to
make in the engine, early, rather than on a settings screen.

## The guitar in your loft

Legacy instrument support varies by platform, and the coverage has settled on a
blunt one-liner: your old guitar may not be invited. GameSpot's gamescom
hands-on noted the game takes a standard controller and a PC keyboard too.

It is worth being fair about the reason. A guitar controller from 2009 is a USB
HID device with a proprietary wireless dongle, and on console it has to clear
the platform holder's peripheral certification before the system will address
it at all. Sony and Microsoft do not maintain certifications for seventeen-year-old
third-party hardware. On PC that guitar is a driver problem a studio can go and
solve; on PS5 it is a certification and business problem it cannot. The uneven
support is that boundary, drawn where the public can see it.

## The number

**8.0**, from six verdicts between 6 and 9.

The shape of that disagreement is familiar. [Ten verdicts for Dawn of War IV
averaged 8.5 while reviewers could not agree on how fast it
ran](/blog/dawn-of-war-iv-review) — comfortably good, with its frame rate still
an open question at launch. Stage Tour sits in the same spot with less room,
because a strategy game that drops frames loses atmosphere and a rhythm game
that drops frames loses the scoring.

One detail the reviews agree on that the marketing does not raise: Hey Poor
Player reports that Tour mode, the roguelike structure most reviewers call the
best thing in the box, supports guitar only. No drums, and nobody else on the
sofa. The genre was built on the party. That gets patched or it does not.
