---
title: "Demon Slayer AI film: 1,519 clips, five days"
date: 2026-12-29
category: Manga
excerpt: A creator assembled a 103-minute Demon Slayer finale in five days for roughly $2,000 in credits. Sony pulled it. The clip count says what the tool decided.
cover: /img/blog/demon-slayer-ai-film-1519-clips/shot-01.jpg
sources:
  - outlet: Variety
    url: https://variety.com/2026/film/news/sony-takes-down-demon-slayer-ai-fan-movie-1236985222/
  - outlet: Anime Corner
    url: https://animecorner.me/sony-demon-slayer-ai-film-taken-down/
artistView:
  take: "One person assembled, scored and cut 103 minutes of continuous story in five days, which is a real feat of assembly whatever you think of the output. The clip count is the part worth reading: 1,519 generated pieces across 103 minutes averages a shot every four seconds, and that cadence belongs to the generator's output window rather than to anything happening in the scene."
  works:
    - "Pipeline: one operator holding 1,519 shots in order, with music and a readable throughline, is sequencing work that normally needs an editorial department."
    - "Scope: picking an arc the official films have not reached is the one choice here that no amount of compute could have supplied."
  misses:
    - "Editing: a near-uniform four-second average means every shot cost the same to make, so none of them can be expensive, and anime timing is built on shots that are not equal."
    - "Animation: limited animation works by deciding where the drawing stops moving, and continuous video generation has no hold in it — the held frame is the thing the format cannot spend."
draft: true
---

Run the division first. A creator going by Ezjie posted a 103-minute *Demon
Slayer* film to X on 26 December 2026, made alone in about five days, from
**1,519 generated clips**. That is 6,180 seconds of runtime across 1,519
pieces, so a shot every four seconds, start to finish, for an hour and three
quarters.

Hold onto that number. Everything interesting about how this thing was built
is sitting in it.

## What was taken down, and by whom

<figure>
  <img src="/img/blog/demon-slayer-ai-film-1519-clips/shot-02.jpg" loading="lazy" width="1440" height="810" alt="" />
  <figcaption>Aniplex / SEGA, via the official Steam page for Demon Slayer -Kimetsu no Yaiba- The Hinokami Chronicles 2</figcaption>
</figure>

The film is a fan version of the Sunrise Countdown arc — the finale of
Koyoharu Gotouge's manga, and the material for the third of the three
*Infinity Castle* features announced as the cinematic ending of the anime. Sony has not dated that third film. Estimates
in circulation run from 2027 to 2029 and none of them come from the people
making it, so treat all of them as guesses.

Which means somebody generated the finale before the studio got there.

Sony filed a copyright request and the original X post and the YouTube upload
both went down. Who exactly filed is where the reporting splits: Anime Corner
puts the request with Sony Music Entertainment (Japan), other write-ups put it
with Sony Pictures. Variety noted that reuploads were still sitting on YouTube
on 28 December, which is the usual shape of these things — the original dies,
the mirrors do not.

Ezjie's own account of the production: Kling 4.5 for the video, Suno for the
music, and Antigravity and Claude for the work around the edges. Close to
200,000 credits, which the coverage converts to roughly $2,000. About $1.30 a
shot.

I have not seen it. It was pulled before I went looking, and what follows is
read off the production numbers and the tool list rather than off the footage,
which is a limit worth stating plainly rather than writing around.

## Four seconds is the tell

Kling emits clips in fixed lengths. Ask it for a shot and you get a few
seconds of video, and if you want a longer beat you ask again and join the
pieces. So an average of four seconds across 103 minutes comes straight from the
machine's output window, repeated 1,519 times, with some trimming on top.

Compare that to how shot length actually behaves in an anime feature. A
reaction sits on one drawing for eight seconds while the score does the work.
Then a fight arrives and you get six cuts inside two seconds, each on ones,
and the sequence burns a month of a key animator's life for four seconds of
screen time. The gap between those two registers is the whole grammar. Holds
are cheap, and they are what pays for the sakuga.

In a generated film every shot costs about $1.30. That flattens the economics
completely, and with the economics goes the timing. If nothing is expensive,
nothing can be *made* expensive — there is no budget to concentrate, no four
seconds you spent the month on. You get 1,519 shots of roughly equal weight,
and equal weight across 103 minutes reads as a slideshow no matter how good
any individual frame looks.

The second structural problem is smaller to describe and harder to fix.
Limited animation is a set of decisions about where the drawing stops. Frames
on twos and threes, a held cel with only the mouth moving, a smear that covers
three positions in one drawing, a character locked completely still for a
beat so the cut after it lands. All of that is subtraction, done on purpose.
Video diffusion interpolates; it fills the gap between states with motion
because that is what the objective rewards. Asking it for a held frame means
asking it to produce nothing for a second and a half, which is the one thing
it is built not to do. The look that reads as "anime" at a glance comes out
fine. The timing underneath it does not survive.

Then there is the consistency tax. Tanjiro's hanafuda earrings, the exact
green of the haori check, the scar placement, the sword's tsuba — across 1,519
independent generations, each of those is a coin flip weighted by whatever
reference went in. Five days is not enough time to check 1,519 shots for
whether the earring is on the correct ear. I would be surprised if it is,
consistently.

## The claim was ownership

Worth noticing what Sony did not have to argue. No part of a copyright request
turns on whether the film is any good, or on how it was made, or on what a
model was trained on. The company owns Tanjiro. That settles it.

Most of this year's arguments about generated work have been stuck on
definitions — what counts as AI, which part of a pipeline the label attaches
to, whether a tool used in post is the same as a tool used in production.
Ownership of a character skips all of it. It is the one question in this area
that already has a settled answer, which is probably why it is the lever that
got pulled.

## Five days against seven episodes

Yesterday this blog covered the opposite case. *Spirit Circle* aired seven
finished episodes back to back on 27 December, eight months after its director
died, and the show only exists at all because [those seven episodes were
banked before broadcast](/blog/spirit-circle-seven-episodes-sato-final/). That
buffer is months of work held in reserve — and it is also what let the series
survive losing the person running it.

Put the two next to each other and the difference that matters is checking. A
banked episode has been through a dozen people and can be relied on. Five days
of generation produces 103 minutes that nobody has been through at all, and
going through it is most of the job.

It is the same gap the blog found when a streamer rebuilt an indie rocket game
live on air and [left out the part system, the paint table and the
programmable rocket computer](/blog/xqc-ai-clone-basement-to-the-sky/). The
surface arrives quickly. What is underneath the surface is where the work was.

One person sequencing 1,519 shots into a followable story in five days is a
genuine piece of assembly work, and anyone who has wrangled a 2,000-shot edit
will recognise the size of it. What I want to see is what happens when the third *Infinity Castle* film finally gets a
date, because by then there will be a version of it on the internet that got
there first, and ufotable will be shipping into an audience that has already
seen somebody's guess.
