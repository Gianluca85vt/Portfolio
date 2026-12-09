---
title: Crusader Kings 3 shipped AI text nobody reviewed
date: 2026-12-07
category: Editorial
column: Architectures of the Void — the Monday editorial
cover: /img/blog/editorial/cover.jpg
excerpt: Paradox used AI on a $30 DLC and one person approved it alone. Steam's form asks which tool you reached for and never asks who checked the work.
draft: true
sources:
  - outlet: Polygon
    url: https://www.polygon.com/crusader-kings-3-ai-controversy/
  - outlet: Rock Paper Shotgun
    url: https://www.rockpapershotgun.com/crusader-kings-3s-director-admits-to-using-ai-to-help-write-its-latest-dlc-and-concludes-that-the-main-problem-is-the-writing-was-bad-not-how-it-was-written
  - outlet: Kotaku
    url: https://kotaku.com/crusader-kings-3-game-director-used-ai-to-write-silk-and-silver-dlc-content-and-it-turned-out-badly-2001004250
  - outlet: The Verge
    url: https://www.theverge.com/ai-artificial-intelligence/1051064/youtube-demonetizing-ai-music
  - outlet: TechCrunch
    url: https://techcrunch.com/2026/12/05/youtube-says-its-cutting-off-fully-ai-tracks-from-subscription-payouts/
artistView:
  take: "The disclosure form Steam shipped describes ingredients. Production runs on sign-off, and there is no field on any store page for who read the work before it went on sale."
---

I have had a lead hand work back to me as not good enough, and it is the most
useful thing a pipeline has ever done for me.

Paradox released **Silk & Silver** on 17 November, a thirty-dollar expansion
for *Crusader Kings 3*. Within days its Steam reviews filled up with
accusations that the event text had been generated, and last week the game's
director confirmed them. The writing was the director's own, by that account,
with generative AI used along the way for ideation and for suggested phrasings.
And the sign-off was the director's own as well, which meant nobody else at
Paradox read that text before it went on sale.

The studio has promised a rewrite of the affected events in update 1.21.2,
before Christmas, with other developers reviewing them this time.

Read that fix twice. The remedy for a generative-AI scandal is peer review — a
step that existed before any of this arrived, in every studio, in every
discipline, and that somebody was allowed to skip on a product with a price on
it.

## The one reader

Paradox's defence of the episode is that the problem lies in the quality of the
writing rather than in the method. Taken on its own terms that is almost
reasonable, and it is also the exact argument that makes the rest of this week
make sense.

If only the output counts, then there is nothing to declare, and the industry's
entire answer to generative AI — a checkbox — is decoration.

Because a checkbox was the answer. Valve has required an AI disclosure on Steam
since 2024, and rewrote the rules in January to say plainly what it covers:
content a player consumes. In-game assets, store page art, marketing. Explicitly
not the tools a team uses behind the scenes to work faster. The disclosure shows
up on the store page under About This Game, and the developer fills it in.

Two things about that form. It describes what went into the box, and it is
self-declared. Both of those are fine for an ingredients label on a tin of
tomatoes. Neither of them describes a production.

## Ingredients, not method

Here is the part that gets lost when this argument happens between people who
have never had a scene file open. There is no single place where a model touches
the work. There are about thirty of them, and most are so boring that nobody
has ever complained about one.

Your denoiser is a neural net. Has been for years. Every upscaler in every
engine is one. Auto-retopology, mocap cleanup, texture upres, the solver that
guesses the rest of a rotoscope, the thing that fills the hole where the scan
had no data, the UV packer that beats the way I would have laid it out by hand.
Point at any of those and ask whether the game it ends up in is AI-generated.
The honest answer is a paragraph, and the form has a tick box.

So the line Valve drew in January — player-facing content yes, pipeline tools
no — is the only line anybody could have drawn, and it dissolves the first time
you look at a real shot. A denoised render is player-facing. The denoise is a
pipeline tool. The pixels on screen went through it. Half of all new Steam games
now carry some kind of disclosure, and artwork accounts for about two thirds of
what gets declared, which tells you that developers are answering a much
narrower question than the one players are asking.

[[ANEDDOTO: a place in your own pipeline where you genuinely cannot tell what the honest answer to Steam's form would be — the denoiser, the upres, the retopo — and what you'd end up ticking]]

## Zero assets

The other half of this week shows what the form costs the people who declared
nothing.

Berserk Games pushed *Tabletop Simulator* 2.0 into public beta: new interface,
new object editor, sixteen players, rebuilt physics. The Steam discussion
threads filled with accusations that the update had been generated, and the
studio's creator went to Reddit to deny it. Zero AI assets in the game or
outside it, they wrote. Everything made by human hands. PC Gamer is the only
outlet I have seen carry that one, so take the detail from them rather than from
me.

And the proof offered was this: that is why you won't see an AI disclosure on
our Steam store page.

Sit with that. The only thing an honest studio can point at is the absence of a
field it was never going to fill in anyway. A declaration nobody verifies is
worth exactly what the declarer's incentive makes it worth, which means the
studio that lied has an unmarked store page and the studio that didn't has the
same unmarked store page, and the fight gets settled in the review section by
vibes.

What set it off, as far as anyone can tell, is that the new UI looks modern and
the update ships a feature for AI-powered modding. Clean now reads as suspect.
I understand how that happened and I still find it grim, because the tell people
have taught themselves to look for — flat, even, unmarked by a hand — is
indistinguishable from competent interface work. Good UI is supposed to look
like nobody fought with it.

[[ANEDDOTO: a time your own work read as "too clean" or machine-made to somebody — a client, a forum, an art test — and what you had to show to settle it]]

## YouTube, of all people

Then the counter-example, from the least likely source in the week's news.

YouTube announced that fully AI-generated tracks are coming out of subscription
payouts, and that its likeness detection now covers singing voices, so an artist
who opts in can flag an imitation of their own voice. On YouTube Music, songs
get a label when a model played a significant part. Recommendations are being
quietly throttled for the low-grade stuff. Tidal bans fully generated music from
the ninth of this month. Deezer labels it and keeps it out of its
recommendations.

Nobody is being asked to declare anything. Whatever else is true of these
companies, they put their own machinery behind the determination instead of
printing a form and trusting the person filling it in. They also attached money
to it, which is the only part of a policy that ever has teeth.

And then look at where the teeth stop. Subscription payouts, not ad revenue. The
Verge calls it demonetisation; TechCrunch notes it stops short of that, and
TechCrunch is right. YouTube has decided this question matters enough to build
a detector for and not enough to give up the ads. Fine. At least the position is
legible, which is more than you can say for a tick box filled in by the
interested party.

## Changes nothing

Here is the thing that made me cheerful on an otherwise irritating week, and it
came from Blender, from one person, with no press release attached.

An add-on called CG General turned up on BlenderNation. It opens your scene,
checks it for problems before you render, tells you what is wrong, and — this is
the part — changes nothing on its own. It reports. You decide. Free, and it has
no opinion about your artistic choices, only about the twelve stupid things that
are going to cost you a six-hour render.

That is a reviewer. Somebody built the step Paradox skipped, for nothing, as a
weekend add-on, for a renderer.

The whole industry spent two years arguing about which tools are allowed in the
room, and the one failure this week that cost a paying customer anything
was a person approving their own work. A disclosure describes what you
reached for. It will never describe whether anyone looked.
