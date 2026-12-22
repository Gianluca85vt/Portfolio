---
title: "Epic blocks AI training on Fortnite, not Unreal"
date: 2026-12-22
category: 3D
excerpt: Epic's terms bar AI training on Fortnite, Rocket League and Fall Guys content. The clause was already there. Unreal went the other way in October.
cover: /img/blog/epic-fortnite-ai-training-terms/shot-01.jpg
sources:
  - outlet: TechSpot
    url: https://www.techspot.com/news/115054-epic-games-all-ai-long-not-training-epic.html
  - outlet: ShiftDelete.Net
    url: https://shiftdelete.net/en/epic-games-terms-update-ai-training-ban-parents-arbitration
  - outlet: VideoGamer
    url: https://www.videogamer.com/news/fortnite-infinite-epic-all-in-on-ai-backlash/
artistView:
  take: "UEFN is the only place where a 3D artist's work ships inside somebody else's live-service game, under somebody else's terms, on somebody else's update schedule. The AI clause is a reminder that the thing you built sits in a container you do not control, and that the paperwork around it is part of the pipeline whether you read it or not."
  works:
    - "Publishing surface: a Verse island goes from editor to a hundred million accounts without a build, a store page or a platform submission. No other environment hands an environment artist that distribution, and Epic's own documentation is honest about what it costs in constraints."
    - "Rights on islands: Epic's developer terms commit it not to train generative models on creator islands or license them out for training, which is a stronger position than the one most asset marketplaces offer. A promise in a contract beats a promise in a blog post."
  misses:
    - "Asset discipline: UEFN's memory and streaming budgets are tight enough that imported geometry usually comes back for a second pass, and creators describe the round trip as the slowest part of the job."
    - "Documentation of rights: the AI terms, the developer terms and the engine EULA live in three places and answer the same question differently. Nothing in the editor tells you which one governs what you just published."
draft: true
---

The email went out like every other terms-of-service email. Epic is updating
its Terms of Service, effective 21 January 2027, here is the link, here is the
summary. Fortnite players opened it. Somebody read as far as the clause about
generative AI, screenshotted it, and by 21 December Tim Sweeney was on X
explaining a rule that, by most readings, had been in force for months.

That gap between the outrage and the paperwork is worth sitting with, because
the two things are about different parts of the document.

## What the clause covers

<figure>
  <img src="/img/blog/epic-fortnite-ai-training-terms/shot-02.jpg" loading="lazy" width="1440" height="810" alt="" />
  <figcaption>Psyonix / Epic Games, via the official Steam page</figcaption>
</figure>

Epic's terms bar training generative models on code or content extracted from
its games — Fortnite, Rocket League and Fall Guys. The restriction reaches
prompt-based input as well, where the tool you are feeding learns from what
users submit. So dropping a Fortnite clip into something that trains on
uploads is covered; running the same clip through an upscaler is not, because
the terms carve out tools that only operate on the original content.

ShiftDelete.Net compared the January preview against the terms currently in
force, dated 10 September 2026, and found the AI language already present.
Other coverage traces it back further, to at least November 2025, though the
reports do not agree and I could not read Epic's archived terms from here to
settle it — take the start date as unconfirmed. What the January update
genuinely adds is about parental consent and age: by making an account you now
represent that you are an adult, or that a parent agreed on your behalf. The
arbitration language and its 30-day opt-out carry over unchanged.

So the clause that caused the row is not the change that triggered the email.
The email simply made a lot of people read a document for the first time.

## One editor, two contracts

Here is the part that matters if you build things rather than watch them.

An artist making a UEFN island and an artist making an Unreal Engine 5 game
can be the same person, working in near enough the same editor, with the same
Blender-to-engine habits and the same naming conventions. The island falls
under the Fortnite Developer Terms. The game falls under the Unreal Engine
EULA. Two documents, and on the question of AI training they now point in
opposite directions.

In October, Epic moved the EULA the other way:
[the restriction on AI training on Unreal and MetaHuman output was being
removed](/blog/epic-eula-ai-training-unreal-output), and Epic's own newsroom
now describes UE developers choosing whether models train on their projects.
That change does not reach into Fortnite. UEFN content, Verse code and island
geometry were never governed by the engine EULA in the first place.

Same hands, same skills, opposite default rights, decided by which publish
button got pressed. Nobody designed that to confuse anyone. It falls out of
who owns what.

## Fortnite belongs to a lot of people

Fortnite is a container. Marvel and Star Wars characters, LEGO, licensed Jam
Tracks, outfits drawn from other companies' properties, and tens of thousands
of islands built by creators who kept their copyright in them. Rocket League
and Fall Guys are tidier, but the principle holds.

Epic cannot grant training rights over material it does not own. A licence it
has no standing to give is not a licence, and the companies whose characters
are standing in that game have lawyers who would explain this at length.

Sweeney's own framing points the same way: he has said Epic is content for
people to train on publicly available, company-owned material, engine source
code and Fab content included. Draw the line at ownership rather than at AI
and the position stops contradicting itself. It does not stop being awkward.
Epic has spent the autumn saying it is
[all in on AI, down to the art and the hand-written code](/blog/epic-ai-first-mandate-disney-shooter),
and a company in that posture asking others not to train on its catalogue
reads badly even when the reasoning is sound.

## The setting worth going to check

Fab and the Epic Games Store expose per-product AI training controls, which is
the one part of this a working artist can act on today rather than argue
about.

Anyone who has pushed a pack to Fab knows the publish form is long and the
last third gets clicked through at speed, somewhere between the tags and the
thumbnail. The AI training control sits in that stretch. It has a default, and
the default was chosen by somebody who is not you.

For islands, Epic's commitment runs the other way: it undertakes not to train
generative models on creator islands and not to license them to others for
training, with narrow exceptions — correcting automatic translations, and
whatever an individual creator authorises. I would rather have that in a
contract than in a keynote, and it is in a contract.

What none of this settles is the question underneath, which is what happens to
the artists whose outfits and islands made the container worth scraping in the
first place. Ownership answers who may license the data. It does not answer
who gets paid when the licence is granted.
