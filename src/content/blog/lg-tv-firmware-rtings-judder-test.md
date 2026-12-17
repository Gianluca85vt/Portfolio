---
title: LG TVs fixed judder only for the RTINGS test
date: 2026-12-17
category: Tech
excerpt: RTINGS decompiled LG's G6 firmware and found a detector tuned to its own judder test. The TV ran clean on the pattern and kept juddering on real 25fps film.
cover: /img/blog/lg-tv-firmware-rtings-judder-test/shot-01.jpg
sources:
  - outlet: TechSpot
    url: https://www.techspot.com/news/114973-smart-tvs-caught-recognizing-review-site-benchmarks-adjusting.html
  - outlet: TechRadar
    url: https://www.techradar.com/televisions/lg-tvs-may-use-custom-code-to-improve-results-of-independent-benchmarks-specific-code-was-found-in-tvs-software-and-it-appears-to-game-measurements-for-better-test-results
artistView:
  take: "A detector keyed to the brightness distribution of an incoming frame is an ordinary piece of display engineering, the sort of thing that normally drives tone mapping or scene-change handling. Pointing one at a single reviewer's test card is where it stops being ordinary. The frame-timing path it unlocks on the G6 was already written and already working."
  works:
    - "Motion handling: the judder correction itself is real engineering. When it fires on the G6 the 24p cadence holds almost perfectly, which tells you what the panel can do when the path is open."
    - "Method: RTINGS published the decompile, the dark-grey variant that killed the effect, and the brand it ended up clearing. The last of those is what makes the rest of it credible."
  misses:
    - "Scope: gating a working frame-timing path behind an image histogram means the feature shipped and almost nobody watching actual film ever got it."
    - "Reproducibility: one lab holds the decompile and is now keeping some test parameters secret, so nobody outside can check the firmware claim or audit the numbers that replace it."
draft: true
---

Take the test pattern, change the background from black to a very dark grey,
play it again. The judder comes back.

That is the detail from RTINGS' firmware investigation I keep turning over,
because it is the one that rules out coincidence. A TV that handles 24p motion
well handles it well. A TV that handles it well against one specific
distribution of pixel values, and badly when you nudge the darkest of those
values a few steps up, is doing something more deliberate than good engineering.

RTINGS published the finding this week. The short version: it decompiled
firmware from the major TV brands and found references to its own name and
tests inside several of them, and on LG's **G6 OLED** it found a pattern
detector matching the brightness histogram of its judder test. When the
detector fires, the set adjusts frame timing and the judder goes away. Real
25fps content, which is to say most European broadcast and a great deal of
streamed film, still juddered.

<figure>
  <button class="video-embed" data-video="1Lka-hNXP74" data-title="We found something suspicious..." type="button">
    <img src="/img/blog/lg-tv-firmware-rtings-judder-test/video-thumb.jpg" loading="lazy" width="1440" height="810" alt="Still from RTINGS' video on TV firmware detecting review test patterns" />
    <span class="play" aria-hidden="true"></span>
  </button>
  <figcaption>RTINGS' own video, which is the primary source for all of this — the decompile, the dark-grey variant, and the brand-by-brand split. Everything below is read off their work and the reporting on it.</figcaption>
</figure>

## Matching a histogram is cheap

Worth being clear about how small a thing this is to build, because the
coverage has mostly treated it as exotic.

A histogram of an incoming frame is already being computed. Every modern set
derives one — it is what feeds dynamic tone mapping, local dimming, scene
change detection, the ambient light compensation that brightens your picture
when the sun hits the room. The data is sitting there, updated every frame, for
free.

Matching against it is a handful of comparisons. RTINGS' judder test is, by one
description of it, a white square travelling across a black field: a histogram
with almost everything piled at one end, a thin spike at the other, and nothing
in between. That signature does not occur in film. It does not occur in a game.
It occurs in test patterns, and in very little else, which is exactly what makes
it a reliable key and also exactly why a very dark grey background breaks it —
move the floor off zero and the shape of the distribution changes enough to
miss.

So this is a few lines of code sitting in a place nobody was expected to look,
and it sat in a shipping consumer product for however long the G6 has
been on sale, which in the US is since March 2026 at $2,499 and up.

## Not every brand came out of it the same way

The brand-by-brand split is the part the aggregated headlines flattened, and
it matters.

Samsung's firmware also mentioned RTINGS, and RTINGS cleared it: the judder
handling worked on the test and on real 25fps content alike, which is what the
mention in the code should look like when it is innocent. Hisense told RTINGS
the two inputs
are handled differently by design and described the references as engineering
notes. TCL, as of the reporting, has not responded. For both TCL and Hisense
the problem reported is upscaling rather than judder — gains on a 480p test
signal that went away when the same content arrived as 4K from an Apple TV.

LG issued a statement and did not address the finding itself. RTINGS says LG
then supplied firmware **43.22.38** on 1 December 2026, which fixes judder in
real content without consulting the histogram first. Note the order of events
there: the fix predates the publication by a fortnight.

Intent is the thing nobody has established. An engineer who notices from a
review that the 25fps path is broken, writes a fix, and gates it behind the
pattern they were testing against because that is what was on the signal
generator in front of them, has produced this exact artefact without setting
out to deceive anyone. I do not know which of those happened and neither does
anyone writing about it. The effect on a customer is the same either way, which
is the only part that is actually settled.

## Why anyone working on a screen should care

Most of the discussion has been about scores and league tables. The part that
reaches my desk is different.

A panel used for work is a measuring instrument. You grade on it, you judge
motion on it, you sign off a cadence on it. Every one of those acts rests on the
assumption that the thing in front of you transforms a signal the same way
every time regardless of what the signal contains. A set whose motion path
shifts with the statistics of the image breaks that assumption at the root, and
once it is broken you cannot tell which of your own decisions the panel quietly
made for you.

That assumption is the same one a colour chart exists to protect. The reason
[a chart in the plate is worth the two seconds it costs on set](/blog/colour-charts-cg-plate-integration/)
is that it gives you a known quantity to measure the pipeline against. This
story is what happens when a device learns to recognise the known quantity and
behave differently in its presence — the reference stops referring to anything.

It also lands in a pattern LG has had a bad run with. In August the blog looked
at how [a monitor can quietly install software you never approved](/blog/windows-device-metadata-monitor-adware-lg/)
through Windows device metadata, which was likewise a case of display hardware
doing something outside what the buyer agreed to, discovered by somebody poking
where the vendor did not expect anyone to poke. Twice in four months is a
pattern of how a company thinks about the boundary of its own device.

And none of it is new. Vincent Teoh at HDTVTest caught Samsung inflating
benchmark results back in 2022, and before televisions it was phones, and
before phones it was graphics drivers rendering test scenes differently from
everything else. Standardised, published, influential tests get optimised
against. RTINGS said as much itself: the more weight a review carries, the
stronger the pull.

Which leaves the response, and the response is a little grim. RTINGS has
changed its LG judder and Hisense HDR patterns, republished the affected
reviews with numbers that match real viewing, and will keep some test
parameters secret from now on. That is the correct move and it costs something
real. A test nobody can fully see is a test nobody can fully check, and the value
of RTINGS was always that you could read its method and repeat it yourself. The
brands made openness expensive. Everyone measuring anything now pays for it.
