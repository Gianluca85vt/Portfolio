---
title: Orca's leak is the only way EA's Star Wars work ever got published
date: 2026-11-30
category: Editorial
column: Architectures of the Void — the Monday editorial
cover: /img/blog/editorial/cover.jpg
excerpt: EA told one studio to build an open world out of a cancelled game's assets, cancelled that too, then cancelled its replacement. Three projects share one asset lineage and the only thing ever published from any of them is a clip somebody put on Reddit.
draft: true
sources:
  - outlet: Eurogamer
    url: https://www.eurogamer.net/star-wars-orca-leaked-footage-ea-cancelled-ragtag
  - outlet: PC Gamer
    url: https://www.pcgamer.com/games/action/leaked-footage-shows-an-early-look-at-eas-canceled-star-wars-game-codenamed-orca-which-would-have-reused-assets-from-the-previous-star-wars-game-ea-canceled-but-was-canned-in-favor-of-a-different-star-wars-game-which-was-then-also-canceled/
  - outlet: Blender Studio
    url: https://studio.blender.org/blog/blender-5-3-splash-screen-study/
  - outlet: BlenderNation
    url: https://www.blendernation.com/2026/11/28/blender-5-3-splash-screen-study-explore-the-overgrown-production-file/
---

I watched three minutes of grey-box Star Wars this weekend and I cannot stop
thinking about the credits that will never exist for it.

It turned up on a leaks subreddit: *Star Wars: Orca*, EA Vancouver's
open-world game, white-and-grey character models doing third-person cover
shooting and a great deal of talking, a scoundrel in a Han Solo vest who
specialises in pocket sand. Eurogamer and PC Gamer both picked it up on
Sunday. Nobody at EA published it. Nobody at EA was ever going to. The work
left the building the way work leaves these buildings now, which is because
somebody kept a copy.

## Bones

Trace it backwards and the shape gets worse.

Orca was built on Project Ragtag, Visceral's Star Wars game, which EA killed
for being too linear. Vancouver was then handed Ragtag's assets and told to
make an open world out of them. When that started to look long, somebody
decided the smarter play was something smaller and faster, ready for the PS5
and the Series X at the end of 2020, so Orca went in the bin and Vancouver
pivoted to a Battlefront spin-off codenamed Viking. Viking missed its
deadline, stopped looking like a launch title, and died as well.

Three projects. One asset lineage. Nothing shipped.

The recycling was the plan from the start. Somebody
in a room looked at a cancelled game and saw a library — meshes, textures,
rigs, a Star Wars look already signed off by Lucasfilm — and concluded that
the expensive part was behind them. It is a reasonable thing to believe if
you have never had to do it.

[[ANEDDOTO: a project of his that was cancelled, what he was told the assets would go on to be used for, and whether they ever were]]

## Both hands free

The same weekend handed us the test case, from the other end of the industry.

Rockstar's animation director has been posting on Bluesky about why Grand
Theft Auto 6 took as long as it did, and the detail he gave is the most
honest thing I have read about production this month. Every item interaction
in that game exists in three versions: one for when both of the character's
hands are free, one for when only the right one is, one for when only the
left one is. Earlier, talking to GamesRadar, he described the months that
went into the way Lucia turns her back and shoulders a door open because her
arms are full of drinks.

Three variants per interaction, in a game where you are constantly picking
things up, putting them in a car and taking them out again. That is the
schedule.

And none of it travels. Those curves are welded to one skeleton, one set of
attachment points, one prop-carry system, one engine version, one pair of
characters whose proportions the animation was tuned against. You cannot lift
the lighting either, because lightmaps bake against geometry that moves the
moment somebody redesigns a street. You cannot lift the material graphs if
the next project changed renderer. You cannot lift the rig if the next
project changed its bone naming convention, and it will have.

We all know this. Anyone who has opened somebody else's scene at two in the
morning knows it in their hands, before they know it in words: the file is
not a box of parts, it is a set of decisions that only make sense together.

[[ANEDDOTO: a time he was handed assets from a dead or finished project as a head start, and what making them actually usable cost in the end]]

An asset library is a promise that work is portable. Most of the work that
matters is the part that makes a thing specific, and specific is the opposite
of portable. The people writing the memos do not know this, because the
spreadsheet row says "assets", and a row looks like a thing you can move.

## 321 megabytes

Then there is the other thing that happened this week, which is the one that
made me irritable about the first two.

Blender Studio published a study of the 5.3 splash screen — the frame from
OVERGROWN, their feature film — and put the production file out alongside it.
321 megabytes of .blend, under CC-BY. The gouache shader. The fur setup. The
painterly shadows. The compositing tree. Open it, break it, use it in
commercial work, credit them.

That is what publishing work looks like: the file itself, with the nodes that
did not work still sitting in it. A making-of video where a camera pans
across somebody's monitor is a different genre entirely, and it teaches
nothing that survives contact with your own scene.

[[ANEDDOTO: the last time he opened somebody else's published production file and found something in it that changed how he works]]

Blender Studio has no quarter to protect and no valuation riding on that
download, so this costs them less than it would cost EA. The demonstration
holds anyway. The technical knowledge in a shot is separable from the
intellectual property it was made for, and a company that wanted to release
the first while keeping the second has no technical obstacle in its way. Only
a policy one.

## The word

"Asset" is doing an enormous amount of work in all of this, and it is worth
noticing what kind.

An asset is a thing that sits on a balance sheet. It can be depreciated,
written down, impaired, carried forward, moved between projects. The word was
borrowed into this industry because it made the accounting legible, and then
the accounting started making the decisions, which is how a plan this shit
gets approved by people who were not being stupid.

I watch all of it from a country that funds none of it, and from outside the
balance sheet is the only part of a publisher that is genuinely visible. Six
years of environment art becomes a write-down rather than a loss, and a
write-down is survivable. The library persists on paper. Given the balance
sheet, building an open world out of a linear game's leftovers was rational.
Given a rig, it was never going to work.

## Leak or licence

So here is where we are. There are two routes by which work made inside this
industry reaches anybody outside the project that commissioned it. One is a
licence, which almost nobody grants. The other is a leak.

Everything in that Orca clip was made by people on salary who will never be
allowed to show it to anyone. It is not in a portfolio. It is not on a reel.
It does not exist on a CV in any form a hiring lead could check. The only
reason it is in public at all is that somebody broke a contract, and the
artists in the comments are glad they did.

A company that locks its finished work away and loses its cancelled work to a
leak ends up publishing only the version with no credits on it. Work nobody
is allowed to show stops being a career and becomes a rumour.
