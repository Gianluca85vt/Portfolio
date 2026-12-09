---
title: "lepoly: the asset manager Sketchfab never built"
date: 2026-12-09
category: 3D
excerpt: Sketchfab's founders are back with versioned 3D files, visual diffs and French hosting. The problem they picked is the one nobody ever demos.
cover: /img/blog/lepoly-sketchfab-founders-asset-manager/cover.svg
sources:
  - outlet: 80 Level
    url: https://80.lv/articles/sketchfab-founders-are-back-with-a-new-3d-platform-called-lepoly/
  - outlet: BlenderNation
    url: https://www.blendernation.com/2026/11/25/lepoly-a-3d-asset-manager-from-the-founders-of-sketchfab/
artistView:
  take: "The interesting bet here is on the boring layer: not a nicer gallery, but the versioning and review step that every small 3D team fakes with folder names. Judged from the documentation and the founders' own description rather than from use."
  works:
    - "Pipeline: version history with a visual comparison is the one thing Git, Dropbox and Drive cannot give a mesh, and it is the gap most freelance and small-studio work falls through."
    - "Viewer: automatic decimation on upload is the right call, because a browser review tool that chokes on a 2GB scene is a review tool nobody opens twice."
    - "Search: indexing a library by what a model looks like admits something true about this craft, which is that nobody names files well under deadline."
  misses:
    - "Pricing: a 100MB per-file ceiling on the free tier is below a single photogrammetry scan, so the tier that demos the product cannot hold the files that need it."
    - "Trust: the terms matter more than the feature list for a hosted library, and right now the reassuring reading of them comes from third parties rather than from a plain statement on the site."
draft: true
---

Open any three-year-old project folder and look at the filenames. Somewhere in
there is `tree_final_v3.blend`, and next to it `tree_final_v3b.blend`, and next
to that one `tree_final_USE-THIS.blend`. Nobody is proud of this. Everybody does
it.

That folder is the problem Alban Denoyel and Cédric Pinson have gone back to
work on. The two of them built Sketchfab, sold it to Epic, and have spent the
autumn launching something called **lepoly** — a browser-based asset manager for
3D files, opened to the public on **17 November 2026**, with an interview about
it published by 80 Level on 8 December.

Pinson left Epic in **February 2026** and started it on his own. Denoyel joined
as co-founder afterwards. They are bootstrapping, which is a choice worth
noticing from two people who already had one exit.

## Why your version control does not work on a .blend

Programmers solved this in 2005 and the solution does not transfer.

Git is built on text diffs. It stores what changed between two versions of a
file, line by line, which is cheap and readable and completely meaningless when
the file is a binary blob containing a mesh, a material graph, a rig and
whatever else the DCC decided to serialise that day. Point Git at a 400MB scene
and it stores 400MB. Change a vertex, commit, and it stores another 400MB. LFS
moves that bill somewhere else without lowering it.

The industry answer is Perforce, and Perforce is a studio answer. It assumes a
server, a licence, and somebody whose job includes knowing what a workspace
mapping is. A freelancer does not run Perforce. Neither does a four-person team
in three time zones, which is most of the work being done in this field.

So the folder names survive. They are not laziness; they are what is left when
the tools do not fit.

## What a visual diff on a mesh can honestly be

lepoly's headline feature is version history with a comparison between
versions, which is the right thing to aim at and a harder thing to deliver than
a changelog implies.

You cannot diff a mesh the way you diff a function. What you can do is render
both revisions from the same camera and put them side by side, and report the
numbers that moved — tri count, bounds, material slots, UV sets, missing
textures. That is enough to answer the question an artist actually has at 7pm,
which is "is this the one with the fixed normals". Done well it replaces the
screenshot-in-a-chat-thread workflow that currently does this job across the
whole industry.

The other reported pieces fit the same shape. Batch uploads. Automatic
decimation of heavy files so the viewer stays usable. Scene setup handled for
you rather than left as a lighting chore before you can show anyone anything.
And a visual search that indexes models by appearance, so you can find the
crate you modelled in March without remembering what you called it.

None of that is glamorous. All of it is the part of the day that gets eaten.

## The lineage, and the part that should make you read the terms

Sketchfab has had an eventful few years. Epic bought it, folded its store into
Fab, and then in August [sold both ArtStation and Sketchfab to the KitBash3D
people](/blog/kitbash-buys-artstation-and-sketchfab/). Artists spent that whole
period being told nothing was changing, which was true and also not the point.

Pinson has described the division of labour plainly: Sketchfab was about the
viewer, individual creators and public sharing, and lepoly is about the
management layer underneath. The second thing is less fun to demo and much
harder to leave.

Which brings up the question any hosted 3D library now has to answer. A third
party reading of lepoly's terms says the company hosts in France, takes only
the licence it needs to run the service, and never mentions training. I have not
been able to open the legal pages myself to confirm that, so treat it as
reported rather than checked — and go and read them before you upload a client's
geometry, because the last two years have taught everyone what a quiet clause
in a platform agreement is worth. [Epic's move to allow AI training on Unreal
output](/blog/epic-eula-ai-training-unreal-output/) was a licence change, not a
product launch, and it reached further than most product launches do.

## The numbers, as reported

The free tier is **500MB of storage with a 100MB per-file upload cap**, with the
editor features unlocked. Signup asks for a card to prove you are a person.
**Starter is €3 a month billed yearly**, €4 billed monthly, before VAT, with Pro,
Team and Enterprise above it. Paid tiers are reported to accept files up to 2GB,
against Sketchfab's 500MB ceiling.

I could not reach lepoly's own pricing page from here, so those figures come
from the coverage and from listings rather than from the source. The 100MB free
cap is the one I would check first, because a single photogrammetry scan clears
it on its own and the free tier is where you find out whether the thing works on
your files.

What I keep coming back to is the choice of problem. Two people who could have
built another portfolio site with a nicer grid went after the layer where the
work actually rots — the one that has no screenshot, no trending page and no
reason to go viral. That is either a very good read of this industry or a very
patient one.
