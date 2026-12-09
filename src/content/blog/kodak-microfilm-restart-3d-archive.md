---
title: "Kodak microfilm is back. No 500-year 3D format"
date: 2026-12-09
category: Tech
excerpt: "Kodak makes microfilm again from 2027, sold on a claimed 500-year life. Nothing a 3D department builds has a path that long, and the dumb formats last best."
cover: /img/blog/kodak-microfilm-restart-3d-archive/shot-01.jpg
sources:
  - outlet: Ars Technica
    url: https://arstechnica.com/gadgets/2026/12/kodak-revives-microfilm-production-as-analog-backup-with-500-year-shelf-life/
  - outlet: The Verge
    url: https://www.theverge.com/tech/1053033/kodak-brings-back-microfilm-as-a-backup-against-digital-data-loss
  - outlet: Tom's Hardware
    url: https://www.tomshardware.com/tech-industry/cyber-security/kodak-brings-back-100-year-old-microfilm-to-preserve-records-from-ai-cyberattacks-new-products-will-provide-centuries-of-record-keeping-for-government-agencies-universities-and-libraries
  - outlet: The Register
    url: https://www.theregister.com/off-prem/2026/12/09/kodak-brings-microfilm-back-into-the-picture/
artistView:
  take: "Kodak has shipped a three-generation archival workflow as three products, which is tidier pipeline design than most studios run. It answers the flat-page problem completely and the 3D problem not at all, because a page is its own master and a scene file is a program."
  works:
    - "Pipeline: the three films map onto camera master, duplicating negative and use copy, so the copy people handle is never the one you cannot replace."
    - "Cost model: an analogue master carries no monthly bill and no migration step, which is the failure that kills digital archives in practice."
  misses:
    - "Scope: film captures flat images, so it covers documents and plates and nothing time-based or procedural. No scenes, no rigs, no node graphs."
    - "Claim: the 500-year shelf life is extrapolated from accelerated ageing, and 'cyber-attack proof' describes any medium without a network port."
draft: true
---

Kodak said on 8 December that it is going back into microfilm manufacturing, with three products due in 2027: camera negative film, duplicating film, and document archiving film. They go on sale worldwide through Genus, a UK microfilm and digitisation specialist. The customers named in the announcement are government agencies, universities and libraries.

Those three products describe a workflow. It is the one preservation labs have run for decades — shoot a camera master negative, strike a duplicating negative from that, and hand people a third-generation positive as the use copy. The master goes into a cold vault and never gets wound through a reader again. When the use copy has been chewed up by forty years of undergraduates, you strike a new one off the duplicating negative and the master stays untouched.

Anyone who has built an asset pipeline knows that shape. Master, derivative, delivery. The file people open every day is never the file you cannot replace.

## The part of the pitch that holds

<figure>
  <img src="/img/blog/kodak-microfilm-restart-3d-archive/shot-02.jpg" loading="lazy" width="1440" height="1080" alt="A Canon Microprinter 90 microfilm reader-printer in a library carrel, with an office chair pulled up to it" />
  <figcaption>A Canon Microprinter 90 in a library reading room. The reel is the archive and this is the interpreter, which is the half that stops being manufactured. University of Illinois History, Philosophy and Newspaper Library, via Wikimedia Commons.</figcaption>
</figure>

Kodak's argument is that film cannot be altered or deleted and needs no software updates, hardware migrations or constant power. That last clause is the one worth sitting with. A digital archive is a recurring bill and a recurring chore: it lives exactly as long as somebody keeps paying for the storage and keeps moving the bytes forward, one LTO generation to the next, one filesystem to the next, one cloud contract to the next. Film in a box in a cold room costs nothing to not read. That asymmetry is real, and it is the strongest thing on the sheet.

The rest is softer. "Cyber-attack proof" describes any medium with no network interface, which is true and tells you little. The 500-year figure is a manufacturer number — properly stored silver-gelatin film is genuinely long-lived, and preservation practice accepts only silver-gelatin for archival work, but five centuries is an extrapolation from accelerated ageing tests. Nobody has a 500-year-old reel to check it against.

Kodak has standing here regardless. Its Recordak division was filming the New York Times onto 35mm reels in 1935. The announcement matters because Fujifilm, the last major supplier, stopped production in 2025, which left a century-old archival medium with nobody manufacturing it.

## What a page has that a scene file does not

Microfilm stores one kind of thing: a picture of a flat surface. That covers a library completely, because a page is a picture of a flat surface. The artefact and its archival copy are the same sort of object.

Nothing a 3D department makes works like that.

A .max from 2009 is a set of instructions for a program you can no longer install. A Substance graph is pinned to a version whose licence server has moved on. A Houdini setup can rest on a plugin whose author stopped answering email in 2017. A face rig built against a DCC's constraint system stops meaning much two majors after that system was rewritten. The bytes are fine. The thing that could read them is gone. GIMP came round to a version of this eventually: [a project format only one program can open](/blog/gimp-retiring-xcf-new-project-file-format/) is a dependency with an expiry date.

The decomp scene is this problem turned into a hobby. It took six and a half years of reverse engineering to get [C source that rebuilds the 1997 GoldenEye 007 ROM byte for byte](/blog/goldeneye-007-decompiled-what-it-reveals/), because the shipped cartridge outlived the toolchain that made it. The artefact survived. Everything upstream of it had to be reconstructed by hand.

## The formats that survive are the stupid ones

- An image sequence. EXR or PNG, one file per frame, decoded by a hundred different programs.
- An Alembic or USD cache with the motion baked down into vertex positions and transforms, rather than described as a rig that has to be evaluated.
- A texture flattened out of its node graph into a map.
- A written document carrying the numbers: units, scale, frame range, colour space, what the naming convention meant.

Every one of those throws away the ability to edit. That is the same trade Kodak is selling — give up editability, keep legibility.

The procedural work dies first, and it is the part that took the skill. A geometry node tree is a program. Programs need an interpreter, and interpreters have versions.

So the practical version, for anyone running a project rather than a library: a project still readable in fifty years needs a flattening pass at wrap. Bake the caches, flatten the maps, write the numbers down. It takes about a week, and nobody budgets for it.

In May 2025 the Internet Archive put a livestream on its microfiche scanning stations, five of them running at once, turning film back into searchable text for its Democracy's Library project. Film heading one way, digital heading the other, at the same time. Master and use copy, again.
