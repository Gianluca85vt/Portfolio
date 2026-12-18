---
title: "Epic's AI GTA 6 claim: a world is not a list"
date: 2026-12-18
category: AI
excerpt: Epic's COO says AI agents could ship a GTA-scale world in months, leaving people to test the fun. The word he used was decomposable.
cover: /img/blog/epic-ai-gta-6-claim-decomposable/video-thumb.jpg
sources:
  - outlet: 80 Level
    url: https://80.lv/articles/epic-coo-outlines-how-ai-could-make-a-gta-style-game-in-months/
  - outlet: PC Gamer
    url: https://www.pcgamer.com/software/ai/epic-games-exec-says-gta-6-style-games-are-not-out-of-the-reach-of-ai-humans-are-only-needed-for-validation-of-fun-and-thatd-probably-only-take-a-few-months/
  - outlet: TechSpot
    url: https://www.techspot.com/news/114976-epic-games-coo-sparks-backlash-after-claiming-ai.html
artistView:
  take: "The Extended Look is 27 minutes of a world agreeing with itself, and agreement is the expensive part. Any one system in that footage is reproducible by a competent team in a quarter. All of them holding the same street at the same hour of the same day is the thing nobody has shortened yet."
  works:
    - "Interiors: the clubs and diners in the footage put individually simulated people in rooms small enough that you see every one of them at once, which removes the usual escape hatch of thinning a crowd with distance."
    - "Continuity: cutscenes hand back to gameplay without a seam, which means the cinematic camera and the gameplay camera are sharing a lighting and animation state rather than cutting between two authored versions of the same street."
  misses:
    - "Scale as evidence: footage cannot show you the integration cost, so a showreel of a dense world is the worst possible place to argue about how long a dense world takes. Both sides of this week's row are reading a trailer."
draft: true
---

The word Daniel Vogel used was decomposable.

Epic's chief operating officer posted on X on 13 December, replying to a thread
about a new OpenAI model release — outlets have written the model's name as both
Astra 6.3 and GPT-6.3 Astra, so take the branding loosely. His argument was that
Grand Theft Auto VI is a masterpiece built from features that come apart, that
none of those features sit out of reach of AI, and that a small team with a clear
design, working infrastructure and playtesters could put the whole thing together
in a few months. 80 Level, writing it up this morning, puts his figure at three to
four months. What people would be left to do, in his framing, is validate whether
the result is fun.

Tim Sweeney backed him the following night with "It's true!" — most coverage dates
that to late on Monday 14 December, a couple of outlets to the 15th. Vogel's post
had collected something near 2.9 million views by the time the pile-on arrived, and
neither man has deleted or softened anything since.

I want to take the claim seriously rather than treat it as a gaffe, because the
engineering word in it is doing real work and it is the word that is wrong.

## A feature list comes apart. A build does not.

Decomposition is what a game looks like from outside. Traffic routing, pedestrian
schedules, a second playable protagonist who joins your firefights, slim-jim car
entry, interior density, a radio station, a morality counter that ticks when you pet
a dog. Written down, that is a list, and a list parallelises beautifully. Hand each
line to an agent fleet and the arithmetic says months.

From inside a build it is one world state, and every item on that list writes into it. The
cost is in the writing.

Take the smallest possible example from the art side. Modelling and texturing a street
prop is the quick bit. It is done when it also has a collision mesh that does not catch
a player sprinting past it, an LOD chain whose swap point sits outside
the distance the camera actually travels on that street, a navmesh cut that still lets
a pedestrian walk the pavement, and a response to the lighting rig that agrees with
the building next to it at nine in the morning and at nine at night. Four of those five
jobs are about the prop's relationship to things it did not ship with. None of them are
visible in a render. All of them are where the weeks go.

Multiply that by every asset in a world of that size and you have the shape of a
production, and it is nothing like the shape of the feature list. The gap between
asset-complete and shippable has swallowed entire projects. I have watched a build go
from "everything is in" to actually playable over a span long enough that the people
who made the first assets had moved to other teams.

Vogel's version assumes that gap has closed. It is the part of the claim nobody at Epic
has shown.

<figure>
  <button class="video-embed" data-video="wSm9GTUttBs" data-title="GTA 6 (Grand Theft Auto 6) - Official Extended Gameplay" type="button">
    <img src="/img/blog/epic-ai-gta-6-claim-decomposable/video-thumb.jpg" loading="lazy" width="1280" height="720" alt="Still from Rockstar's Grand Theft Auto VI Extended Look" />
    <span class="play" aria-hidden="true"></span>
  </button>
  <figcaption>The 27-minute Extended Look from August 2026, via IGN's upload — Rockstar's own copy is age-restricted and will not play inside an embed. This is the footage both sides of the argument are pointing at.</figcaption>
</figure>

## "Validation of fun" is the giveaway

Read that phrase as a project plan and it tells you where Vogel thinks the remaining
human labour lives: at the end, on taste, after the machine has produced something
coherent enough to be judged.

Anyone who has shipped knows the ordering is wrong. Taste is not the last gate, it is
the thing that decides what gets built in the first place, and it gets applied several
hundred times a week by people whose job titles do not include the word director. Which
of these two silhouettes reads at distance. Whether the fog is hiding the draw distance
or just looking like fog. Whether this alley is empty because it is quiet or empty
because it is unfinished. Those calls are the authoring.

The row that followed was mostly about respect, and fairly so — IGN's Ryan McCaffrey
called the claim insulting to Rockstar's team, and an Epic programmer said publicly
that it was disrespectful to the talent there. There is a quieter objection underneath it.
A model can generate a plausible alley. It cannot tell you which of your forty alleys is
the one the player will actually walk down, because that depends on a level layout that
does not exist yet and a camera that has not been tuned.

## Epic is not speculating from a distance

This matters more than a bad tweet because Epic has already put this theory on a project.
In October the studio delayed its Marvel and Star Wars shooter and
[told the team to build it with AI instead](/blog/epic-ai-first-mandate-disney-shooter/) —
no hand-written code, AI-generated art. That is the same claim with a budget attached,
and it is the one worth watching, because it will produce evidence either way inside a
year or two.

Three to four months, meanwhile, is a number with no project behind it.

For contrast on the other side of the fence: Take-Two's Strauss Zelnick said in February
2026 that generative AI has no part in what Rockstar builds, and that its worlds are
handcrafted. Rockstar itself has said nothing this week. GTA VI shipped on 19 November
2026 on PS5 and Xbox Series X|S, thirteen years after GTA V, and took Game of the Year at
the awards nine days before Vogel's post.

## Where the tools do help

The tooling does real work. I wrote a while back about
[the places AI earns its keep in a 3D pipeline](/blog/ai-in-a-3d-pipeline/), and the
honest answer is that they are unglamorous and they compound: exploring twenty directions
before committing to one, retopology, upres on a texture that was authored at the wrong
size, the dull middle of a cleanup pass. Every one of those is a job with a clear input,
a clear output, and no dependency on what the asset sits next to.

The agent fleet pitch is the opposite shape. It asks a system with no model of the build
to produce things whose entire value is how they fit the build.

Maybe that changes. Vogel may turn out to be early rather than wrong, and I would rather
be the person who said "not yet" than the person who said "never" about a thing that
arrived. But a claim about months needs a project, and right now there is a post, a reply,
and 2.9 million people watching two executives agree with each other.

---

*Vogel's post and Sweeney's reply as reported on 15–18 December 2026; exact quote wording
varies between outlets and the original posts should be read before anyone relies on the
phrasing. The date of Sweeney's reply is given as 14 December by most coverage and 15
December by some. No Epic project, team size or budget was attached to the three-to-four
month figure.*
