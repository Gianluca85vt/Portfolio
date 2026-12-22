---
title: "Supergif: 26% smaller GIFs, still plain GIF89a"
date: 2026-12-22
category: Tech
excerpt: A solo Rust encoder picks each pixel's colour by what the compressor charges for it. Output stays plain GIF89a. The savings are self-reported.
cover: /img/blog/supergif-gif-encoder-palette-cost/shot-01.jpg
sources:
  - outlet: Tom's Hardware
    url: https://www.tomshardware.com/software/programming/solo-devs-open-source-gif-encoder-shrinks-files-up-to-32-percent-supergif-built-from-scratch-in-rust-beats-ffmpeg-and-gifski-by-using-lzw-to-guide-intentional-color-errors
  - outlet: Supergif project repository
    url: https://github.com/jordanful/supergif
artistView:
  take: "Choosing the palette after you know what the compressor charges is the right order of operations, and it is the same bargain we already make in texture work when a block compressor decides which greens we are allowed. The two sunset encodes published side by side hold up at a glance; the honest comparison is on a gradient, which is the content GIF has always been worst at."
  works:
    - "Compression: letting per-pixel cost steer colour choice recovers information that every palette-first encoder spends badly."
    - "Format discipline: the output is ordinary GIF89a, so a file drops into ArtStation, a Discord thread or a client's decade-old CMS with nothing installed at the other end."
  misses:
    - "Workflow: macOS and Linux only, with Python 3.11 and FFmpeg as dependencies, which skips most of the Windows workstations this would help."
    - "Memory: holding the whole clip in RAM while it encodes is fine for a five-second turntable and wrong for a rig demo."
draft: true
---

*Tom's Hardware is the only outlet in our feeds carrying this, and every benchmark
figure below is the developer's own. Read it as a claim with a repository attached,
not as an independent result.*

Everyone who posts work has a GIF problem. The turntable comes out of the renderer
clean, you run it through FFmpeg, and the file is nine megabytes of banded sky for
four seconds of a helmet rotating. So you drop the frame rate, then the palette,
then the resolution, and what you post is a worse version of the thing you spent a
week lighting. Everyone does it. Nobody enjoys it.

Supergif, posted by Jordan Fulghum and written from scratch in Rust, goes at that
from an angle I had not seen before. Classic encoders decide the palette first and
then hand the indexed frames to GIF's LZW compressor. Supergif, in the project's
own wording, "uses the cost of compressing each pixel to guide color choices."
The compressor's opinion arrives before the colour is fixed.

## What that actually buys

<figure>
  <img src="/img/blog/supergif-gif-encoder-palette-cost/shot-02.jpg" loading="lazy" width="1440" height="810" alt="" />
  <figcaption>Supergif's own published benchmark encodes, from the project repository. Source footage: Clouds at sunset (time lapse) by Editor, CC BY 3.0 via Wikimedia Commons.</figcaption>
</figure>

LZW builds a dictionary of patterns it has already seen and stores a reference
instead of the pixels. Every time a run of indices matches something in the
dictionary, the file gets shorter. So two pixels that are *nearly* the same colour
are worth money if you make them identical, because identical is what extends a
match.

Palette-first encoders can only homogenise colours they decided to homogenise
before they knew what the dictionary would look like. Supergif can spend the error
where it pays. A pixel one step off the correct red costs nothing visually and may close a match
that saves a dozen bytes downstream. Tiny change. It adds up across a frame.

If that trade sounds familiar, it is the one texture artists have been making for
twenty years. BC1 gives you two endpoint colours per 4x4 block and interpolates
the rest, so the compressor, not you, decides which greens exist in your foliage
atlas. That is simply what shipping a texture is. Supergif is making the same bargain a pixel at a time against LZW's dictionary
rather than a block at a time against a fixed-rate format.

## The numbers, and what they rest on

Across eleven five-second clips the project reports its files landing 25.8%
smaller than gifski, 30.7% smaller than FFmpeg, and 32.2% smaller than FFmpeg
followed by `gifsicle --lossy=80`, at what it calls comparable measured quality.
The published hero example is a cloud timelapse: 3.42 MB against gifski's 4.54 MB,
which the repository gives as 24.5% smaller. All of those are as of 22 December
2026. All of them are the developer's own corpus, run by the developer.

The repository does not name the metric behind "comparable quality" on its landing
page. It points at a `RESULTS.csv` and a `BD_RATE.csv`, which suggests a proper
rate-distortion comparison rather than eyeballing, but I could not open those files
to check, so treat the quality half of the claim as unverified. Secondary coverage
also reports one clip in the corpus — a screen recording of a Wikipedia page —
where Supergif came out roughly 3% *larger* than the others. I could not confirm
that in the project's own text either, and it is the most useful number in the
whole set if it holds.

Because it fits. A cloud timelapse is gradient from edge to edge, which is the
exact content GIF's 256 colours handle worst and therefore the content where clever
palette work has the most to recover. A screenshot of a web page is flat blocks of
identical pixels. LZW was practically designed for that. No slack left to find. The flattering case and the losing case
are the same fact seen twice.

So you know where to point it. A lit render with sky, bounce and a soft
falloff is the gradient case. A UI breakdown or a node graph recording is not.

## It is still 1989's format

The part I keep turning over is that none of this needed a new container. GIF89a is
thirty-seven years old and Supergif emits it unchanged. The file opens in anything
with a decoder, which is everything. We argue about AVIF and WebP support
matrices while the format from 1989 remains the only one you can post without
checking first — the same reason [the dumb formats outlast the clever
ones](/blog/kodak-microfilm-restart-3d-archive/) when anybody tries to plan a 3D
archive past a decade.

There is a limit to how far that goes. Twenty-six per cent off a nine-megabyte GIF
is still a file that a modern video codec would have done in a tenth of the space,
and no amount of dictionary cleverness closes that. What it buys is the gap between
"I can paste this anywhere" and "please click through".

## Before you brew install it

Homebrew on macOS or Linux, Python 3.11 or newer, and FFmpeg with `ffprobe`. No Windows build is listed.
For a tool aimed at people posting work from a workstation, that is the real gate. A `--rate` flag trades detail against size, default
1, lower for more detail, higher for a smaller file. And it keeps the entire video
in memory while it encodes, so the five-second clip it is built around is genuinely
the use case rather than a modest starting point.

175 stars and 106 commits when I looked, which is a week-old project rather than
a dependency. Worth running against your own footage before you believe a number
from anyone's corpus, including this one — and the footage you test with should be
the slow, honest capture, not the sped-up one, for [the same reason the timelapse
teaches nothing](/blog/why-i-record-at-1x/). Compression decides what survives. So
does a 4x playback speed, and it decides worse.
