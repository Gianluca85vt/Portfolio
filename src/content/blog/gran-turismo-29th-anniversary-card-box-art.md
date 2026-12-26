---
title: "Gran Turismo's AI image and the lost art file"
date: 2026-12-26
category: Games
excerpt: "Yamauchi's 29th anniversary post had garbled box-art text, and his explanation names the hole every pipeline has: the original file was missing."
cover: /img/blog/gran-turismo-29th-anniversary-card-box-art/shot-01.jpg
sources:
  - outlet: Push Square
    url: https://www.pushsquare.com/news/2026/12/i-recreated-it-gran-turismo-creator-under-fire-for-ai-slop-anniversary-post
  - outlet: SpazioGames
    url: https://www.spaziogames.it/notizie/gran-turismo-compie-29-anni-ma-limmagine-di-yamauchi-scatena-le-accuse-sullia
  - outlet: GameVicio
    url: https://www.gamevicio.com/noticias/2026/12/gran-turismo-29-anos-yamauchi-arte-suspeita-ia/
artistView:
  take: "Box art is typography with a photograph behind it, and typography is the one thing a generative image model carries no structural understanding of. A row of covers running from the first game through to Gran Turismo 7 puts a wordmark, a tagline and a rating block on every one of them, which is close to the worst brief you could hand one."
  works:
    - "Logotype: the reports flag the tagline and leave the series wordmark alone, which is where the line would be expected to fall — a logo is a shape seen ten thousand times as a shape, a tagline at twelve points is not."
  misses:
    - "Typography: reporters describe The Real Driving Simulator on the first game's cover coming out as nonsense characters. Small text is learned as texture statistics rather than glyphs, so it degrades into letter-shaped noise before anything else in the frame does."
    - "Asset management: the stated cause was a missing original from the illustrator, at a studio twenty-nine years old. Marketing art is the category pipelines habitually leave out of the archive, and this is what that costs."
    - "Source resolution: whatever filled the gap was working from a copy, and a copy of flat art posted to social media years ago is a few hundred kilobytes standing in for a layered master."
draft: true
---

The Real Driving Simulator sits under the logotype on the front of the first
Gran Turismo box, set small — a tight sans at roughly twelve points on a jewel
case. On the anniversary card Kazunori Yamauchi posted on 24 December, marking
twenty-nine years since the first game shipped in Japan, those words had come
out as characters that are not words. Fans spotted it within hours. Push Square
reported the reaction, and his explanation arrived with it: he "couldn't find
the illustrator's original file, but I found it, so I recreated it and reposted
it."

So the sequence runs: post a card, get told the text is mangled, go and find the
master, post the correct version. SpazioGames reports the replacement restores
the covers properly. GameVicio notes that Yamauchi has not confirmed what he
used to make the first one, and he hasn't — nobody at Polyphony Digital or Sony
has said the word, and the headlines calling it AI slop are reading the
artefacts rather than a statement. The artefacts are fairly conclusive. But it
is worth being precise about which part is reported and which part is inferred.

## Why the tagline was always going to be the thing that broke

<figure>
  <img src="/img/blog/gran-turismo-29th-anniversary-card-box-art/shot-01.jpg" loading="lazy" width="1440" height="810" alt="" />
  <figcaption>Kazunori Yamauchi, photograph via Wikimedia Commons</figcaption>
</figure>

A diffusion model has no glyph model. It has never been told that a letter is a
discrete symbol drawn from a finite set; it learned letterforms the way it
learned bark and brick, as a statistical texture that appears at certain scales
in certain contexts. That is why a wordmark usually survives. A logo is a single
distinctive shape the model has seen tens of thousands of times as a shape, and
reproducing a shape is what these things are good at. Twelve-point body text at
three per cent of the canvas height is a different problem. There is not enough
pixel budget in the latent for the thing to be letters, so it comes out as
something with the rhythm of letters and none of the content.

Now consider what box art consists of. Wordmark, tagline, platform banner,
rating block, publisher logo, barcode, and a photograph in the remaining space.
It is typography on a plate. The card ran a row of covers from the first game
through to Gran Turismo 7, so that is several dozen pieces of small type asked
to come out correct, in half a dozen typefaces, at thumbnail scale. It failed
exactly where anyone who has tried this on a mock-up would have bet it would.

The same mechanism turned up on this blog five days ago, in a different
register, when [two PS1 games appeared on Steam with upscaled
sprites](/blog/alundra-steam-ai-upscaled-ps1-ports/) and a model trained on
photographs read ordered dithering as surface noise. Flat, authored, deliberate
2D art is the material these tools are worst with, and games have an enormous
back catalogue of exactly that.

## Twenty-nine years and no master

Twenty-nine years. Polyphony is the studio that laser-scans cars, models the
screws in a badge and argues internally about the reflectance of a particular
shade of Nissan paint. Their reputation rests on archival precision. And the
head of that studio, wanting a picture of his own products, could not lay hands
on the illustration a person made for him.

Everyone who has worked in a pipeline knows this shape. The file exists. It is
on a drive in a cupboard, or in a folder called `anniv_2019_final_v3`, or on a
workstation that belonged to somebody who left in 2021. What you *can* find in
two minutes is a JPEG of it, 1200 pixels wide, posted to a social account seven
years ago and recompressed twice since. Studios archive builds. They archive
engine data, because the build system falls over without it. Marketing art gets
treated as output — it shipped, it did its job, it is somebody else's folder —
and so the master for the box ends up being whatever survived on the internet.

What will keep happening is a producer at eleven at night on a public holiday
with a post due and a lossy copy of something he owns. There is now a button
that turns that copy into something print-sized in forty seconds, and it will be
pressed, because the alternative is emailing an illustrator on Christmas Eve.
Treating flat art as pipeline data is what closes that door: layered source in
version control with everything else, a catalogue that names the illustrator,
and a retention policy that outlives the hardware.

He found the file afterwards, which is the most familiar detail in the story and
the one I'd bet most readers have lived. It was there the whole time. Searching
for it properly took longer than generating a replacement, and that gap — minutes
against hours — is the economics the whole argument now sits on.

Yamauchi swapped the image, named the illustrator's file as what should have
been used, and reposted the right
version, all inside a day of being told. Most publishers move slower than that.
The condition underneath is untouched, though: a twenty-nine-year archive with
holes in it that nobody notices until somebody needs a picture.

It is a small story. A holiday post, fixed within a day. But it rhymes with
[what a twenty-minute generated copy of a game leaves
out](/blog/xqc-ai-clone-basement-to-the-sky/): the silhouette comes back and the
data does not. Here the silhouette was a box, the data was a tagline, and the
difference between them was legible to a fan on a phone.
