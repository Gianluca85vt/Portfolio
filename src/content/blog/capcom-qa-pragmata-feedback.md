---
title: "Capcom says its QA team is why the games work"
date: 2026-12-25
category: Games
excerpt: Pragmata's producer says Capcom's own testers asked for the development time back. In-house QA that can outrank a producer is rarer than the industry admits.
cover: /img/blog/capcom-qa-pragmata-feedback/shot-01.jpg
sources:
  - outlet: Eurogamer
    url: https://www.eurogamer.net/capcom-producer-praises-qa-team-secret-to-success
  - outlet: GamesRadar+
    url: https://www.gamesradar.com/games/action/how-is-capcom-releasing-so-many-hit-games-pragmata-producer-says-one-secret-weapon-is-one-of-the-most-underrated-parts-of-game-dev/
artistView:
  take: "Pragmata asks the player to run a hacking grid and a third-person gunfight at the same time, which is a readability problem by construction and the hardest thing in the game to tune. Six years of delays and a QA department that kept rejecting builds are the same story told from two directions."
  works:
    - "Interface: the hack layer is composited into the scene rather than pasted over it, so the grid reads as something happening in front of the player instead of a menu that paused the fight."
    - "Pipeline: QA with enough standing to reject a build is a production decision with a price tag, and it shows in what Capcom ships — the defects that survive to release in its recent run are small ones."
  misses:
    - "Scheduling: a verdict that harsh, arriving that late, is paid for by the environment and animation teams rather than by the people who gave it, and no post-mortem ever prices that in."
draft: true
---

Naoto Oyama, producing Pragmata, handed his early builds to Capcom's internal
QA department and got back a line he has now repeated in public: give back the
development time you used. That was a verdict on the whole build, which his
testers summarised as not fun at all.

That is a remarkable sentence for a producer to say out loud, eight months
after the game shipped. It is also, according to Capcom, the mechanism behind a
run of releases that have mostly landed — Eurogamer and GamesRadar+ both put
the company's framing the same way this month, with QA cast as the underrated
part of the process rather than the department that files tickets.

I want to sit on the structural fact underneath it, because it is the bit that
does not travel.

## The department is staff, and it sits with the team

Capcom's quality control is in-house. Its own corporate material describes
testers sitting with development teams and doing tuning spot checks on request,
as members of the team rather than a gate at the end of it. That arrangement
sounds like an org chart detail and behaves like a creative one.

Most of this industry does not buy QA that way. It buys it per head, per month,
from a vendor, on contracts measured in weeks. I have watched that model from
the art side often enough to know what it produces: a stream of well-written
repro steps from people who will not be here next quarter, filed into a tracker
nobody reads past the P1s, by testers who have never met the designer whose
level they are describing.

A contractor on a ten-week contract does not tell a producer the level design
is incompetent. Somebody on staff, whose name is known to the team, might — and
in Pragmata's case, somebody did. Internal feedback reported in July this year
went as far as calling the developers incompetent at level design and unable to
build a compelling puzzle. Oyama has said cancellation was on the table.

<figure>
  <img src="/img/blog/capcom-qa-pragmata-feedback/shot-02.jpg" loading="lazy" width="1440" height="810" alt="" />
  <figcaption>CAPCOM Co., Ltd., via the official PRAGMATA Steam page</figcaption>
</figure>

## What QA catches that nothing automated will

Here is the part that matters at my desk. Every discipline on a game has some
automated safety net. Code has unit tests and static analysis. Builds have
smoke tests that boot the level and walk a camera through it. Assets have
validators — polycount ceilings, naming conventions, a check that every
material has its textures hooked up.

None of that catches art bugs. Not one of them.

A material that compiles clean and reads wrong under the level's key light
passes every validator in the pipeline. An LOD that pops on exactly one camera
path through one room passes. Collision that holds everywhere except the ledge
players walk passes. A UV seam running down the front of a hero asset
passes, which is how [a shipped Wolverine with a visible UV bug became an
argument about who gets blamed](/blog/wolverine-uv-bug-burden-of-proof/) rather
than a line in a test report. Nobody has written an automated test for "the fog
in this room is too thick" and nobody is going to.

So the only instrument for that class of defect is a person, in the build,
paying attention, with enough standing to be believed. Which is a budget line
that looks exactly like waste right up until the week it isn't.

## The reworks leave marks

Capcom has been fairly open about this before. The Village making-of is
seven minutes of the same argument from 2021 — QA manager Shutaro Kobayashi
describing a build whose content was, as he put it, completely divorced from
what the team thought they had made, and early combat that testers called a
slog.

<figure>
  <a class="video-embed" data-external href="https://www.youtube.com/watch?v=EIS-TW1XeNg" target="_blank" rel="noreferrer">
    <img src="/img/blog/capcom-qa-pragmata-feedback/video-thumb.jpg" loading="lazy" width="1440" height="810" alt="Still from Capcom's Resident Evil Village making-of video" />
    <span class="play" aria-hidden="true"></span>
  </a>
  <figcaption>Capcom's own seven-minute making-of, "The Internal Struggle", in which the QA manager describes the build the team did not recognise. It opens on YouTube: Village is rated 18 and the embed is restricted.</figcaption>
</figure>

Village's combat was retuned late because of it, and Den of Geek has suggested the
game's unusually generous early ammo is a residue of that change — a balance pass that landed after the encounters were built around a
different assumption.

That is the cost nobody puts in the press release. A QA verdict delivered at the
right depth means rework, and rework late in a schedule lands on the
environment and animation teams as much as on design. Rooms built for ten
aggressive villagers get repopulated for four. Encounter spaces sized for one
kind of fight host another. Somebody re-lights a corridor at eleven at night
because the enemy count changed and the sightlines no longer read.

Any artist who has lived through a late design reversal knows the feeling, and
also knows the alternative is shipping the version QA refused.

## Why it pays for itself over a decade, not a quarter

Capcom's half-year numbers in October said something useful here:
[36.86 million units sold with 32.18 million of them from the back
catalogue](/blog/capcom-half-year-87-percent-catalogue/) — 87 percent of the
business coming from games released in earlier years.

A catalogue only earns like that if the games still work. Still install, still
run on hardware they were not built for, still hold up to a player arriving six
years late with no nostalgia and a refund window. The polish that QA fought for
in 2021 is what is selling Village in 2026, and the discount it sells at means
there is no marketing spend propping it up. Just a game that does what it says.

Set against that, a quality department on salary stops looking like overhead
and starts looking like the thing protecting the only revenue line that
compounds.

Which is why QA being first in the firing line, everywhere, every round of
cuts, is such a strange way for the industry to behave. It is the cheapest
department in the building and the only one whose output is invisible when it
works. When nobody notices the seams, that is the product.
