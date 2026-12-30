---
title: "Paradox AI mandate: prove where you didn't use it"
date: 2026-12-30
category: AI
excerpt: A leaked Paradox town hall told staff to show where AI is in their work and explain where it is not. A pipeline already answers the first half.
cover: /img/blog/paradox-ai-mandate-show-where-it-isnt/shot-01.jpg
sources:
  - outlet: PC Gamer
    url: https://www.pcgamer.com/software/ai/paradox-employees-told-to-embrace-ai-or-else-be-ready-to-show-where-ai-is-part-of-your-work-and-to-explain-where-it-is-not/
  - outlet: Game Developer
    url: https://www.gamedeveloper.com/business/paradox-interactive-reportedly-mandates-generative-ai-usage-in-game-development
artistView:
  take: "There is no footage here to judge, only a policy, and the policy asks for something a pipeline cannot produce. Every tool that touches a file leaves a record, so showing where a generator was used is a query. Explaining where it was not used has no artefact behind it at all, which means the answer has to be written by the person, under review, about work they chose to do by hand."
draft: true
---

A slide went up at a Paradox Interactive town hall on 17 December telling staff
that generative AI is a company direction rather than a personal choice. The
part worth sitting with is the evidence it asked for: be ready to show where AI
is part of your work, and to explain where it is not.

Those two halves are not the same request.

Showing where a tool touched your work is the easy one, and an art pipeline
answers it without being asked. The node graph names every operation. The layer
stack is a history. A scene file lists what was imported and from where, and
version control has all of it dated. Anyone who wants to audit which parts of a
texture set came out of a generator can read it off the file.

Explaining where it is **not** is a different job, because an absence leaves no
artefact. Nothing in the project records the moment somebody decided to paint
something by hand. And the reasons an artist skips a generator on a given task
tend to be flat, boring craft reasons: the silhouette had to read at forty
metres, the trim sheet had to tile with four others already in the project, the
style guide says hand-painted and the rest of the set is. Those are not
refusals. They are the work. Put them under a heading that asks why AI was
absent and they start to look like a position.

## How it got here

Paradox shipped Silk & Silver on 17 November, a Crusader Kings III expansion at
$29.99 — that date is from Paradox's own press release, though GamingOnLinux had
it as the 19th. Players found AI-assisted writing in it. The expansion's Steam
page now carries a disclosure saying AI tools supported development and the end
product still reflects its developers' creativity and skill. Thomas Johansson,
who runs Paradox's studios, apologised for the expansion's quality while
stressing that the creative vision and the hard work are still the developers'.

Then the town hall, reported from leaked slides by the Vertical Slice newsletter
and picked up through the following fortnight. A Paradox spokesperson has since
said some of the language and tone used in parts of the presentation was
unnecessarily aggressive, and that teams keep the freedom to choose their own
ways of using the technology. Serge de Gosson de Varennes, the VP who owns data,
analytics and AI, wrote in the company Slack that the tone landed badly for some
people and called that useful feedback.

Two things circulating with this story are worth flagging as unconfirmed.
Employees told reporters that declining to use AI could become grounds for
withholding a raise or a promotion; Paradox has not confirmed that. And there is
a report of people generating output nobody intends to ship, purely to have
usage on the record. Also unconfirmed, and I will come back to it.

## The line Valve draws and a mandate cannot

Valve only requires a store disclosure for generated assets a player can see.
Code running under the hood is exempt. Berserk Games walked up to that line last
week with Tabletop Simulator: AI-assisted programming to rewrite systems Unity
is phasing out and to run automated tests, and, they insist, no generative AI in
the logo, artwork, models, textures or icons. On Valve's rules that needs no
notice on the page, and they explained why it does not have one.

For anyone making the pictures, that distinction is most of the argument,
because only one side of it ends up in frame. A model that writes a unit test
leaves nothing in the shipped product. A generator that fills a texture set
leaves all of itself. House House put a number on the same split when it said
LLMs touched [well under 0.1% of Big Walk's
code](/blog/big-walk-ai-disclosure-igf-jury/) — a figure that only carries
meaning because code and art were counted apart.

One instruction issued company-wide, measured per employee, flattens that. The
programmer who lets a model rewrite a deprecated call and the environment artist
who generates a wall both come out compliant.

## What you can measure, and what you wanted

Johansson's stated position is sensible. Using AI to kick ideas around, search
faster, stand up a prototype — fine. Letting it do everything — not fine. Now
try turning that into something a manager can tick in a review. *Did the work
get better* requires somebody to look at the work. *Did you use the tool*
requires a log.

Every studio that has hung a number on a pipeline knows which of those gets
reported. Put a target on polycount and meshes arrive exactly at the target. Put
one on bugs closed and tickets get split in half. Put one on AI usage and you
get prompts — which is why the report of people generating content nobody will
ship is the most believable unconfirmed detail in the whole story.

Epic ran a version of this in October when it [told a team to build with AI
rather than hand-written code](/blog/epic-ai-first-mandate-disney-shooter/), and
the art half was the difficult half then as well. A mandate aimed at a hundred
people lands differently on each discipline it reaches, and the discipline where
the output is the product takes it hardest.

<figure>
  <button class="video-embed" data-video="GsIjU7vnIxg" data-title="Crusader Kings III: Silk &amp; Silver announcement trailer" type="button">
    <img src="/img/blog/paradox-ai-mandate-show-where-it-isnt/video-thumb.jpg" loading="lazy" width="1440" height="810" alt="Still from Paradox Interactive's Crusader Kings III: Silk and Silver trailer" />
    <span class="play" aria-hidden="true"></span>
  </button>
  <figcaption>Paradox's own announcement trailer for Silk & Silver, the id taken from the publisher's 19 October 2026 press release rather than from a search. A trailer, not a review — the expansion's writing is what started this, and the trailer predates the complaints.</figcaption>
</figure>

## The unpaid half of the ecosystem

Volunteer teams behind the big Crusader Kings III total conversions, A Game of
Thrones and Elder Kings 2 among them, came out saying their work stays
human-made and that they are still patching it. Paradox games run on
decade-long mod scenes, and those scenes are a large part of why a 2020 strategy
game is still selling expansions in 2026. People who are paid nothing have the
clearest possible route to opting out of a company direction.

Paradox announced a voluntary severance programme for its Swedish staff on 1
December. Applications open on 15 January and close on 1 February, and each one
will be assessed individually. The town hall came between those two dates.
