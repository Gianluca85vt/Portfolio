---
title: "Oltremondo devlog: a public demo, Charon's crossing and the Limbo castle"
date: 2026-12-16
category: Games
excerpt: "Five weeks on Oltremondo - Iter Animae: a free demo on itch.io, Minos rebuilt from Canto V, a prologue in Florence and the second part of Hell in greybox."
cover: /img/blog/oltremondo-devlog-public-demo-charon-limbo/cover.jpg
sources:
  - outlet: Oltremondo - Iter Animae on itch.io
    url: https://monkeystudiovt.itch.io/oltremondo
  - outlet: "Demo update: you played, I listened (itch.io devlog)"
    url: https://monkeystudiovt.itch.io/oltremondo/devlog/1845686/demo-update-you-played-i-listened
  - outlet: Oltremondo - Iter Animae, official site
    url: https://www.gianlucascattarella.it/oltremondo/
---

Same disclaimer as last time: this is my own game, so read it as a developer
talking about his own work.

The [first devlog post](/blog/oltremondo-iter-animae-dante-fights-by-writing/)
went up on 9 November, when the game still had its old name. Since then it
became Oltremondo - Iter Animae, a demo went public, and the work moved past
the Gate of Hell. Here's where things stand on 16 December.

## The demo is out

On 4 December the first demo went up on itch.io, free. It covers the opening of
the journey: the dark wood, the three beasts, the meeting with Virgil and the
court of Minos at the edge of the second circle. It runs about half an hour on
Windows, with keyboard and mouse or a controller, in English and Italian.

You can [download it here](https://monkeystudiovt.itch.io/oltremondo). One
practical note first: it weighs about 16 GB, and some of you wrote that the
download stopped halfway. I downloaded it again and again to find out why. The
file is intact; the transfer gets closed before the end, and the browser link
expires after a minute, so it can't resume. The free itch.io app asks for a
fresh link and picks up where it stopped, so use that for now. A lighter build
is on the list.

The update of 9 December came straight from your comments:

- when the arena floor gives way and Minos sinks, the camera now shows you the
  ledge where he comes back up;
- Virgil's market and the skill tree tell you how many Souls you're missing;
- the end of the demo counts down to the main menu.

The same update gave Dante a new face, sculpted again from his portraits. The
lion moves with animations based on the gait of real big cats, and the fog of
the wood is lighter, so the path reads better. All of it is in
[the itch.io devlog](https://monkeystudiovt.itch.io/oltremondo/devlog/1845686/demo-update-you-played-i-listened).

The build of 15 December fixes a report from several players: Virgil wouldn't
let you past without the quill, because a gate I'd set up in November was still
there.
In the demo the tome and the quill are optional now. That build also adds a
look I'm fond of, an engraving style inspired by Gustave Doré's illustrations
of the Inferno. It's off by default, and right after New Game you can pick it,
with the same view shown both ways.

## Minos, rebuilt from Canto V

The first Minos moved like any big brute, and that told you nothing about who
he is. In Canto V he's the judge: each soul confesses in front of him, and he
wraps his tail around himself once for every circle it has to go down. So I
went back to the text and rebuilt the fight around that.

He's half man and half serpent now, and he sways instead of walking. He's one
and a half times bigger, in a wider arena, and his tail coils to pass sentence.
When the Judgement lands, it locks Dante's stamina. After three trials comes
"vuolsi così", the line Virgil uses on Charon and then on Minos to make them
stand aside.

<figure>
  <img src="/img/blog/oltremondo-devlog-public-demo-charon-limbo/minos-throne.jpg" loading="lazy" width="1280" height="720" alt="Minos on a dark throne at the top of a stone stair, his green serpent tail hanging down, a line of pale naked souls waiting below and Virgil in the foreground" />
  <figcaption>Minos on his throne, with the souls waiting for sentence. In game, from the demo.</figcaption>
</figure>

## Writing on the move

The attack I care most about had the weakest animation. Every writing strike
pinned Dante to the spot, and the combo cut each gesture short: the window for
the next hit opened a hundredth of a second after the impact, right on top of
the follow-through. A poet who stops to write is a target.

Now the upper body and the legs are separate, so the arm writes while the legs
step aside. Every writing strike was redone with the twelve principles of
animation: an anticipation, an arc for the throw, and a follow-through that the
combo waits for. The tip of the quill now travels 7 to 19 cm past the hit,
where before it stopped within 2.6 cm. On screen, those few centimetres turn a
stab into a stroke of the pen. The new strikes are in the 15 December build.

<figure>
  <img src="/img/blog/oltremondo-devlog-public-demo-charon-limbo/render-book.jpg" loading="lazy" width="1600" height="900" alt="Dante in his red hood and laurel crown holding the open Book at the foot of a stone altar, a brazier burning beside him in a dark forest" />
  <figcaption>Dante at the altar of the Book. Promotional render, made in the engine.</figcaption>
</figure>

## Renders from inside the levels

On 2 December I made the first promotional renders: seven 4K stills, shot in
Unreal Engine inside the game's real levels. They're now in the gallery of
[the game's site](/oltremondo/#galleria).

I set them up like a photo shoot. Each character plays a short pose animation,
a second and a half from idle into the pose and a second and a half holding it,
so the cloth has time to follow the arms and settle. The lights are a kit of
ten rect lights, set by the lux they put on the subject, the way you'd light a
set, and every frame is accumulated over 64 samples with the world frozen.

Two traps came out of it. With the editor in the background, Unreal drops to
3 FPS and the cloth stops simulating, so for the shoot I switch the background
throttling off and lock the physics to a fixed step of 1/30 s. And after a few
shots the clothes could lose their link to the body and freeze in the
reference pose, with the arms poking out of the sleeves. Both are fixed in the
seven final images.

<figure>
  <img src="/img/blog/oltremondo-devlog-public-demo-charon-limbo/render-poet-guide.jpg" loading="lazy" width="1600" height="900" alt="Virgil in a blue toga and Dante in his red hood walking side by side along a path between carved stone pillars topped with burning braziers, in a misty green forest" />
  <figcaption>The poet and his guide. Promotional render, made in the engine.</figcaption>
</figure>

The one I'd point to as an environment artist is the poet and his guide. The
braziers burn behind them and the forest stays cool and green, so the two
figures, lit soft from the front like actors on a set, separate cleanly from
everything around them.

## Florence, 1300

The full game starts before the dark wood, in Florence. The prologue is now
playable in greybox, which means a playable draft with no art yet. Dante wakes
at his desk with the Vita Nuova in front of him, and the street runs from the
Alighieri house down to the market on the Arno: 555 metres, a little over two
minutes on foot. The second day is Holy Thursday, the night the poem's journey
traditionally starts, and it ends at the edge of the wood. Anyone replaying can
skip the prologue from the pause menu. The demo starts in the wood, so it
doesn't include any of this.

## Part two: through the Gate

On 14 December I started the second part of the game, from the Gate of Hell to
Limbo. All of it is greybox for now, which is how every level starts here: the
text first, then a draft built from grey shapes, automated tests that play it,
and only then materials, lights and characters.

**The Vestibule.** Past the Gate run the neutrals of Canto III, chasing a
banner that never stops, goaded by gadflies and wasps. In the game they're a
crowd of hundreds on a plain, and if you stand still or get caught in the crowd
you get stung. It hurts and never kills. The crowd system draws all those
bodies as one instanced skeletal mesh, animated on the graphics card. On a spur
above the plain, Virgil explains contrapasso. The word appears only once in the
whole poem, in Canto XXVIII, spoken by Bertran de Born.

<figure>
  <img src="/img/blog/oltremondo-devlog-public-demo-charon-limbo/vestibule-greybox.jpg" loading="lazy" width="1280" height="720" alt="Dante and Virgil standing on a grey block platform beside a glowing brazier, a plain of grey shapes and pale figures stretching out below them" />
  <figcaption>Dante and Virgil on the spur above the plain of the neutrals. Greybox.</figcaption>
</figure>

**Charon.** Charon has no fight, because in the poem he has none. On the shore
his gaze sweeps out from the boat. If it catches you, you're drawn towards the
water, his oar strikes, and a wave throws you back behind the nearest rock. So
you move from rock to rock towards Virgil. At the last one Virgil says
"vuolsi così", the ground shakes, and everything goes black.

**The crossing.** The poem skips it. Dante faints on the shore at the end of
Canto III and wakes on the far side, at the start of Canto IV, to a heavy clap
of thunder. Nobody knows how he got across. The game plays that gap as
something lived in his sleep, and never says whether it happened.

Dante is the only living man on a boat of the dead, so he has weight: the boat
leans towards wherever he stands, and your body is the counterweight. First
calm water, then the hands of the drowned pulling one side down while the
shadow of Charon's oar falls across the planks, then a red storm and a single
hand reaching for Dante's. You can take it or leave it, and the game remembers
which. At the end Charon turns, and the stroke of his oar is the thunder that
wakes Dante in Limbo.

On 15 December the crossing got real water: a lake from Unreal's Water plugin
with Gerstner waves, and a boat that floats, rolls and moves forward on it,
running at 60 FPS. The wake behind the boat is still too faint; that's the
next job.

<figure>
  <img src="/img/blog/oltremondo-devlog-public-demo-charon-limbo/crossing-greybox.jpg" loading="lazy" width="1280" height="720" alt="A long flat greybox boat crowded with pale souls on dark rolling water at night, a lantern reflected on the waves" />
  <figcaption>Charon's boat on the Acheron: real waves under a greybox boat.</figcaption>
</figure>

**Limbo.** Canto IV describes a noble castle "sette volte cerchiato d'alte
mura", seven times circled by high walls and defended by a little stream. In
the game, Limbo is a ring above the abyss with the castle down in a hollow, and
I wanted the castle to be explored: rooms, height, secrets.

The greybox has seven walls you can walk inside, with rooms, stairs, walkways
and windows, six bridges that zigzag across, and a hidden garden for Saladin,
who in the poem stands "solo, in parte", alone and to one side. For the walls I
read Francesco da Buti, one of the earliest commentators, who takes them for
the seven arts. The draft alone is 337 actors and about 47,000 instances.

<figure>
  <img src="/img/blog/oltremondo-devlog-public-demo-charon-limbo/limbo-castle-greybox.jpg" loading="lazy" width="1280" height="720" alt="A greybox castle seen from above: seven concentric ring walls with doors and windows around a green lawn with a round tower at the centre" />
  <figcaption>The castle of Limbo from above: seven walls around the green meadow. Greybox.</figcaption>
</figure>

Above the last wall there's the high place of the canto, "loco aperto,
luminoso e alto". From there Dante sees the great spirits on the green meadow,
the way he does in the poem.

<figure>
  <img src="/img/blog/oltremondo-devlog-public-demo-charon-limbo/limbo-meadow-greybox.jpg" loading="lazy" width="1280" height="720" alt="Virgil standing on a high ledge looking down at a bright green lawn inside a curved wall, small pale figures gathered on a round platform" />
  <figcaption>Virgil on the high place, looking down at the spirits on the meadow. Greybox.</figcaption>
</figure>

## What's next

Foam and spray behind Charon's boat, the oar and the landing on the far shore,
then the art pass on the whole second part. A trailer is in the edit. The Steam
page is still on the way, and until it opens the demo lives on itch.io.

The game's site has the new renders in its gallery and lists every devlog post:
[gianlucascattarella.it/oltremondo](/oltremondo/). Shorter updates go up on
Instagram at
[@oltremondo_iter_animae](https://www.instagram.com/oltremondo_iter_animae/).
