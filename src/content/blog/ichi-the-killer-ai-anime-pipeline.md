---
title: "Ichi the Killer AI anime: AI fits 2 of 8 stages"
date: 2026-12-06
category: Manga
excerpt: Stars Collective and C-C Entertainment plan AI at every stage of an Ichi the Killer anime. The other six stages are somebody's drawing hand.
cover: /img/blog/ichi-the-killer-ai-anime-pipeline/cover.svg
sources:
  - outlet: Anime News Network
    url: https://www.animenewsnetwork.com/news/2026-12-06/hollywood-reporter-ichi-the-killer-has-ai-animated-adaptation-in-development/.244505
  - outlet: CBR
    url: https://www.cbr.com/ichi-the-killer-new-ai-anime-adaptation/
artistView:
  take: "A plan to put AI at every stage of an anime is really a plan about two stages, in-betweens and digital paint, and a hope about the other six. Ichi the Killer is close to the worst available test case for the hope, because the value of the thing is one deliberately ugly line."
  works:
    - "Pipeline: in-betweens and digital paint are bounded transforms with a defined first and last drawing, and on the plan as described they are the two stages where a generative tool has real work to do."
  misses:
    - "Art direction: the reports say the style has not been chosen yet, which treats a look as a setting rather than as the character designer and animation director you hire."
    - "Line: Yamamoto's drawing is uneven on purpose, and holding an uneven line steady across hundreds of cuts at different scales is what diffusion models are measurably worst at."
    - "Timing: anime holds frames and shoots on twos and threes, and interpolation produces smooth motion, which is the wrong motion for this material."
draft: true
---

Anime is not one job. It is a relay of about eight of them, and each handoff has a
format that the next person down the line expects to receive. Storyboard, then
layout, then key animation, then the in-betweens, then clean-up and digital
paint, then background art, then composite, then the edit. Each stage takes a
specific thing in and hands a specific thing on, which is why the work can be
split across three countries and still cut together.

On Thursday a company said it intends to use AI at every one of those stages, on
one of the least forgiving manga ever serialised.

## What was announced

Stars Collective, a Los Angeles talent and IP company founded by Peter Luo, is
developing an animated adaptation of Hideo Yamamoto's **Ichi the Killer** with
Japan's C-C Entertainment. The Hollywood Reporter had it first, on 3 December
2026; Anime News Network picked it up on the 6th. Luo produces with Nancy Xu at
Stars Collective and King Bai at C-C, with Yuxin Liu co-producing and Athena Li
as associate producer. Stars Collective is building a generative AI studio for
this and whatever follows it.

The manga ran in Shogakukan's Weekly Young Sunday from 1998 to 2001 and collected
into ten volumes. The partners say they will work directly from it. Takashi
Miike's live-action film arrived in 2001 and an OVA, *Episode Zero*, followed in
2002, so this is not even the first time the material has been animated.

What the reports do not carry is a studio, a release window, or a style. Per
Anime News Network, the creative approach and the animation style are still being
decided. No Japanese animation studio is named. Whether Yamamoto himself has
signed off on anything beyond the rights is not stated anywhere I can find.

That one sentence about style is the part worth sitting with.

## Style is a person you hire

In an anime production the look is not selected from a menu after financing
closes. The look is the character designer and the animation director, and it
arrives attached to their hands. You can read a studio's output across a decade
and watch one supervisor's eye-shape travel through four unrelated shows.

The clearest recent demonstration of this was a small staff credit on a
live-action film. When Kore-eda adapted Tatsuki Fujimoto's one-shot, he
[handed the animated sequence to a rotoscope director rather than to a
department](/blog/look-back-live-action-rotoscope-sequence/), because the story
is about drawing and the drawing had to be somebody's. That is what choosing a
style looks like when the style matters. It happens at the hiring stage, not
after it.

Saying the approach is undecided while the pipeline is already decided inverts
that order. The tooling is the commitment and the look is the variable, which is
the opposite of how every anime you can name was made.

## Where a generative tool has something to do

Two stages in that relay are genuinely mechanical, and it is worth being precise
about which:

- **In-betweens.** The douga artist receives two key drawings and a timing chart
  and produces the frames between them. The start state and the end state are
  both given. It is a bounded interpolation problem with a correct answer, and it
  is the one place in the chain where I would expect a model to earn its
  electricity.
- **Digital paint.** Closed line art, a colour key, flat fills and shadow
  separations. Deterministic, high volume, and already heavily automated by
  ordinary software with no model in sight.

Neither is a small saving. In-betweens and paint are where most of the headcount
sits, and they are the two stages most often sent offshore precisely because they
are specifiable.

They are also where animators are made. The in-between desk is the apprenticeship
— it is how someone learns weight, arcs, and what a supervisor's correction
feels like, before being trusted with a key. Automate the desk and the saving lands on
next decade's key animators, who will never have sat at one. The industry has
been complaining about that erosion since long before these tools existed.

## A line that only works when it is wrong

Yamamoto's drawing in Ichi the Killer is ugly on purpose. Pressure varies mid
stroke, faces distort past anatomy when the panel wants them to, and the
unpleasantness of the line is doing the same job the content is. That is the
asset. An adaptation that smooths it has adapted the plot and thrown away the
reason anyone remembers the book.

Holding a specific line is hard for people too, which is why model sheets exist.
But a human drifts inside a known tolerance, and a sakuga supervisor corrects a
drift by drawing on the drawing — a red line over the frame, handed back. There
is no equivalent gesture for a diffusion output. Correction there means
re-rolling and hoping, and a model under re-rolling slides toward the average of
everything it saw. Average is the one place this material cannot afford to go.

Then there is timing. Anime shoots on twos and threes and holds frames for
effect, and the held frame is a decision rather than a shortfall. Frame
interpolation is built to remove exactly that. Feed limited animation to a tool
whose purpose is smoothness and you get motion that reads as a television's
motion-smoothing setting left on by mistake.

And working "directly from the manga" carries a quieter technical bill:
screentone. Those grey areas are halftone dot patterns sized for print. Scale
them, rotate them, put them behind a camera move, and they moiré. Any
compositor who has pulled a scanned comic page into a shot knows the next two
days.

## The question nobody asked

Ichi the Killer is one of the most heavily cut films of its decade. The manga is
worse. Torture, mutilation, sexual violence, rendered in detail across ten
volumes.

Every major commercial video model refuses that material, filtered at the API by
design, and the refusal is a line item their enterprise customers pay for. So a production committing to AI at every stage of this
specific story is committing to tooling that will not run on its own source
material, unless the plan is to train and host something in-house that has no
such filter. "Building a generative AI studio" may be exactly that sentence with
the uncomfortable half removed. None of the coverage put the question to them.

The counter-case is sitting in the archive and it is not sentimental. A team of
twelve shipped an open world [having ruled generative AI out of the pipeline on
purpose](/blog/join-us-wolf-haus-12-person-no-generative-ai/), and their reason
was production discipline rather than principle: a small crew cannot afford
output it is unable to direct. The same arithmetic applies to a line you cannot
annotate.

Here is what I will be watching for, and it is one line in a press release. If
this project announces a character designer and an animation director by name,
it is an anime with AI in it, and the open question is how much, and where. If it announces a platform instead, that answer is already in.
