---
title: Three products shipped "no AI" this weekend without defining it
date: 2026-12-21
category: Editorial
column: Architectures of the Void — the Monday editorial
cover: /img/blog/editorial/cover.jpg
excerpt: A film, a 3D print watcher and a Blender add-on all advertised the absence of AI in the same forty-eight hours, and not one of them named a layer. The print watcher was written by a model. Valve, meanwhile, is cancelling events over a flood it will not name out loud.
draft: true
sources:
  - outlet: Deadline
    url: https://deadline.com/2026/12/denis-villeneuve-used-no-ai-making-dune-part-three-1237255242/
  - outlet: Variety
    url: https://variety.com/2026/artisans/features/dune-3-300-foot-sandworm-1236978188/
  - outlet: Tom's Hardware
    url: https://www.tomshardware.com/3d-printing/dev-makes-a-better-bambu-lab-print-watcher-that-doesnt-use-ai-to-stop-failed-prints-3d-print-monitor-uses-simulated-g-code-and-computer-vision-to-match-real-world-geometry
  - outlet: BlenderNation
    url: https://www.blendernation.com/2026/12/20/free-blender-modeling-coach-adds-english-lessons-and-in-viewport-feedback/
  - outlet: Rock Paper Shotgun
    url: https://www.rockpapershotgun.com/valve-say-no-to-devs-wanting-to-set-up-their-own-steam-next-fest-style-events-citing-their-ongoing-backlog-problem-they-wont-say-is-probably-due-to-ai-still
  - outlet: PC Gamer
    url: https://www.pcgamer.com/software/ai/valve-cancels-steam-next-fest-planned-for-february-because-of-substantial-increase-in-games-on-the-platform-makes-no-mention-of-where-theyre-all-coming-from/
  - outlet: Kotaku
    url: https://kotaku.com/valve-says-demo-focused-steam-events-trying-to-fill-the-gap-left-by-the-next-fest-cancellation-wont-be-approved-2001010833
  - outlet: TechRadar
    url: https://www.techradar.com/ai-platforms-assistants/apple-intelligence/epics-tim-sweeney-says-ai-tags-make-no-sense-as-nearly-all-future-production-will-be-made-with-ai-anyway
  - outlet: GameSpot
    url: https://www.gamespot.com/articles/nintendo-to-copycat-games-on-the-eshop-gtfo/
artistView:
  take: "Two of this weekend's three no-AI claims actually describe a mechanism if you read past the headline — rule-based mesh checks in one, simulated G-code matched against camera frames in the other — and that is the entire difference between a disclosure and a mood. The third is a film that can afford to be believed because its digital work has always been built on something physical first."
  works:
    - "Tooling: the print watcher's method is the honest kind of clever. Render the G-code you already have, compare it to a still every few seconds, score the divergence. No training set, no inference cost, and a failure mode you can reason about at three in the morning."
    - "Teaching: a modelling tutor that checks topology against a lesson's requirements and says what is wrong is worth more than a generated critique, because the rule it failed is a thing the student can go and read."
  misses:
    - "Disclosure: three products in one weekend advertise the absence of a thing none of them define, on storefronts and in press notes where the word has no agreed scope at all."
    - "Pipeline honesty: a tool whose headline feature is not using AI, written end to end by a model, is the clearest proof going that the label describes runtime and provenance interchangeably and therefore describes neither."
---

Only Tom's Hardware has the print watcher story so far.

I have spent a good part of this year being asked, one way or another, to
confirm that something was made without AI, and I still could not tell you what
the question is asking. The answer isn't embarrassing. The question simply never
specifies a layer, and in a 2026 production chain the layer is the only part
that carries information.

This weekend the industry made that problem very easy to see.

## Three in a weekend

Start with the funniest one. A developer got tired of his Bambu Lab P1S
printing cheerfully into a blob of melted plastic, so he built himself a print
watcher. It takes a still from the printer's own webcam every few seconds,
renders what the G-code says should be on the plate by now, and stops the job
when the two diverge. Tom's Hardware ran it under a headline saying the tool
doesn't use AI. Which is true. It is also true,
four paragraphs down, that the whole thing was written by Claude.

Both are correct. They answer different questions, and nothing in the label
tells you which one was asked.

Then the big one. The director of Dune: Part Three told press there is no AI in
the film, and plenty of CGI, which this blog already picked at on Saturday. The
same week Variety ran a piece on how the production built a three-hundred-foot
sandworm, including skins mounted on motion bases so there was something
physical in front of the lens before anyone opened a comp. The claim means
something much narrower than "no computers", and the narrower thing was never
stated.

And the small one. A free Blender add-on that teaches beginners to model shipped
an update this weekend, and its pitch includes four words: rule-based checks,
not AI.

Those four words are the only honest disclosure of the three, and they came from
a hobby project with no press office.

## Which layer

Here is what the question sounds like from inside the pipeline.

Every production renderer you can name ships a learned denoiser, and has for
years, because path tracing to a clean image without one costs more than any
schedule survives. Your upscaler is a network. Cloth and muscle solvers ship ML
deformers as the fast path.
Photogrammetry cleanup, retopology, UV packing, mocap solving, texture upres —
pick any of them and the respectable commercial option has a learned component
in it somewhere.

So when somebody asks whether a shot was made with AI, there are at least four
different questions hiding in there. Did a generative model produce pixels in the
final frame. Did a generative model produce any asset upstream of it. Did a
learned component sit anywhere in the chain. Did a model write the tooling.

The first is checkable. The second is auditable if you kept your files. The
third is answered "yes" for every frame of every film and game shipped this
decade, by everybody, including the ones making the claim. The fourth is the one
the print watcher just walked into, and nobody had thought to ask it until a
hobbyist answered it by accident.

[[ANEDDOTO: a time a client, studio or vendor asked you to certify something as AI-free or fill in an AI-use form — what the form actually asked, what you had to put, and which tool in your own chain made the answer complicated]]

We are the people who would have to make any of these claims true. Nobody is
asking us what they would mean.

## Rule-based, which is a sentence

What gets me is how little this costs to do properly.

Rule-based checks, not AI. That is a mechanism. It tells you the add-on holds a
list of conditions and compares your mesh against them, which tells you what it
can and cannot catch, and therefore whether to trust it with a beginner. Four
words doing the work of a disclosure policy.

The print watcher's developer did the same thing in his own description:
simulated G-code matched against camera frames. Also a mechanism. Also
checkable. The headline above it was the only part that reached for an
adjective.

Meanwhile Tom's Hardware described the EFF's new extension for hiding Google's
AI summaries as human-made, a nice phrase the EFF itself never uses in its own
announcement. The label is now spreading on its own,
attached to things by people who were not asked, as a general-purpose compliment.

A badge handed out as a compliment is decoration.

## The other pole

The loudest argument against all of this comes from Epic, and it arrives with
the same vocabulary problem pointing the other way.

Epic's position, stated repeatedly through this year, is that made-with-AI tags
on a storefront make no sense because nearly all future production will involve
AI anyway, and that Valve's disclosure system is irresponsible because it makes
it harder for a developer to find an audience. Strip the irritation out and that argument has
one load-bearing claim: the label is too coarse to carry information.

It is. That is also the exact complaint I am making from the other direction.

Which should tell everyone something. The company arguing hardest against
disclosure and the three products advertising their purity this weekend are
using the same undefined noun, and the disagreement cannot be settled, because
there is nothing written down for either side to be wrong about. You can only
keep having it, louder, until somebody mistakes volume for a position.

## The word Valve won't say

The most expensive version of this is happening quietly on the only storefront
that matters.

Valve cancelled February's Steam Next Fest. The stated reason was a backlog:
submissions, demos and new partner signups arriving faster than they can be
reviewed, with failed builds restarting the queue behind them. The notice
describes the flood in some detail and never says where it is coming from. Last
Friday the follow-up landed — nobody else may run a Next Fest in its place,
because a third-party demo event would hit that same review backlog.

So an event that existed to give small teams visibility is gone, its
replacements are blocked, and the cause is a volume of submissions that
everybody who works in this industry can name out loud but the storefront will
not put in writing.

Here is the asymmetry that bothers me most. Claiming the absence of AI is free.
A press line, a bullet point. Measuring the presence of it costs review
capacity, specification, appeals, and the willingness to be wrong in public
about a named build. One of those is being produced in enormous quantity this
month. The other got an event cancelled.

[[ANEDDOTO: anything you have seen from the submission or review side — a store page, a pack on a marketplace, an asset drop in a project, a portfolio you were asked to assess — where you could tell what had happened but could not have written down a rule that proved it]]

## Somebody wrote it down

From 6 January, Nintendo starts rejecting eShop submissions showing substantial
asset repetition and internal inconsistency, and the blog has already said what
is wrong with that wording: repetition is what a modular kit is for. One wall
segment, one trim sheet, one corner piece, instanced across a town, because that
is how a small team affords a town. Judged from outside, good modular work
and a dropped-in marketplace pack look identical in a screenshot.

The rule will catch honest teams. I think that, and I said it last week.

It is still the best thing anyone has done about this all year, because it is a
test. Internal inconsistency is a thing a human reviewer can actually see on a
screen: six asset packs at six texel densities, a UI from one of them, characters
from another, lighting that was never rebuilt to hold any of it together. You
can argue with that standard. You can appeal it, tighten it, or demonstrate that
your town is hand-built — all things you can do to a specification and none of
which you can do to an adjective.

Write down the layer. Name the mechanism, the way a hobby project with no press
office managed while a studio with a global rollout managed a mood.

A disclosure that cannot be checked is a compliment the seller paid itself.
