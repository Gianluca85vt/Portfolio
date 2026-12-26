---
title: "LZ4 1.12: 300 commits in six weeks, one reviewer"
date: 2026-12-26
category: Tech
excerpt: LZ4 1.12 lands 300+ commits in six weeks, with decompression up to 39% faster. Its maintainer says the review effort behind that pace is a one-off.
cover: /img/blog/lz4-1-12-ai-commits-one-reviewer/cover.svg
sources:
  - outlet: Phoronix
    url: https://www.phoronix.com/news/LZ4-1.12-Released
  - outlet: LZ4 project release notes
    url: https://github.com/lz4/lz4/releases/tag/v1.12.0
artistView:
  take: "A release built out of other people's machine-written patches, held together by one person's reading of them. The gains are concentrated exactly where a chunked asset pipeline lives — small frames, small blocks, dictionaries — which suggests someone with a mental model of real workloads chose what to merge."
  works:
    - "Memory: a one-shot frame decode context falling from 8.13 MB to 360 bytes changes what you can afford to keep open at once. Thousands of concurrent streams stop being a memory decision."
    - "Pipeline: the biggest decompression wins land on multi-file and small-frame work, which is the exact shape of a streaming bundle rather than a benchmark tarball."
  misses:
    - "Benchmarks: the +133% headline applies to x86-64 builds compiled without SSE4.1, which is not the build most desktops run. The number that travels is not the number most readers get."
    - "Process: 300+ commits in six weeks reviewed by one maintainer is a throughput figure as much as a quality one, and the release notes say so themselves."
draft: true
---

*Phoronix is so far the only outlet carrying this; the figures below come from the project's own release notes.*

A decompression context in LZ4 used to cost 8.13 MB. In 1.12 it costs 360 bytes.

That is the allocation `LZ4F_dctx_size()` reports for a one-shot frame — the
scratch space the library wants before it will unpack anything. If you are
holding one open, 8 MB is a rounding error. If you are holding four hundred
open, because you are streaming four hundred chunks of a level that is loading
behind the player, it is three gigabytes of nothing.

LZ4 1.12 shipped on **25 December 2026**, six weeks after 1.11.1 and carrying
more than three hundred commits. Yann Collet — who also wrote Zstandard and
xxHash, and leads compression work at Meta — put the reason for the pace in the
release notes themselves: LZ4 has faced, in his words, "a deluge of AI-generated
requests and contributions of varying quality", costing "substantial review time
and maintainer attention."

So he spent six weeks absorbing it. And then wrote down that he is not doing
that again: "This level of effort is a one-off reaction to the changing
landscape," the notes say, and "it is not sustainable in the long term."

## What actually got faster

Start with the numbers that are easy to misread. Baseline x86-64 builds
compiled without SSE4.1 see checksums run two to six times faster and
compression and decompression improve by up to 133%. That is the figure that
will get quoted, and it describes a build configuration most desktops do not
use. Read it as a floor being raised for the platforms that were left behind,
not as a general doubling.

The rest is less dramatic and more useful:

- `lz4 -d` and `lz4 -t` up to **39% faster** on the silesia corpus, and up to five times faster on multi-file and small-frame workloads
- dictionary decompression up to twice as fast on small blocks
- linked-block decompression up to 45% faster with dictionaries, 24% for streaming
- HC compression at levels 3 to 12 up by 2% to 13%, and small-block HC work between half a kilobyte and four kilobytes up by 7% to 79%
- time to first output byte down from 21.0 ms to 4.1 ms at `-1`, and from 242 ms to 33 ms at `-9`; pipe memory down from 62 MB to 9 MB

Look at where those cluster. Small blocks. Small frames. Multi-file. Dictionaries.
None of that is the profile of someone compressing one large archive once.

## Why a chunked bundle cares

Unity's AssetBundle pipeline defaults to LZMA when you build with no options
set, which gives the smallest file and the worst runtime behaviour, because you
cannot read the middle of an LZMA stream without walking the front of it.
`BuildAssetBundleOptions.ChunkBasedCompression` switches to LZ4 or LZ4HC, and
Unity then compresses the content in 128 KB chunks, each one independently, so
the engine can pull out the chunks holding the object it was asked for and leave
the rest packed. Files come out bigger. Loads come out roughly as fast as
uncompressed. That trade is why the Addressables documentation tells you to use
LZ4 for local content and keep LZMA for remote, and why a bundle downloaded
through `UnityWebRequestAssetBundle` gets recompressed to LZ4 on its way into
the cache.

128 KB chunks, thousands of them, read out of order on demand. That is the
multi-file small-frame workload in the changelog, described from the other end.

I would not promise anyone a 39% load-time win from this. The library is one
layer of a pipeline that also has disk, texture upload, shader compilation and
whatever the game is doing on the main thread while it waits, and the engine
sitting on top has to pick up the new version before any of it reaches a
shipped build. But the gains are landing on the access pattern that real
streaming actually produces, which is rarer than it sounds. Plenty of
compression work is tuned on corpora that look nothing like a game's asset
table.

## The part worth watching

Machine-written patches arriving in volume is not new, and the blog has looked
at the cheerful end of it — [a working 3ds Max layout rebuilt on top of Blender
in a week](/blog/3ds-max-rebuilt-on-blender-ai/), hotkeys and quad menu and all,
by one artist who could not previously have written any of it. That version of
the story is somebody building their own thing faster. This one is the same
capability pointed at a library somebody else maintains, where every submission
converts into an hour of another person's week whether it is any good or not.

The asymmetry is the whole difficulty. Generating a plausible optimisation
patch for a compression hot loop is now close to free. Deciding whether it is
correct, portable, and not quietly wrong on one architecture still takes a human
who understands the format, and there is approximately one of those for LZ4.

Which is the same shape as the argument [Capcom made about its QA
department](/blog/capcom-qa-pragmata-feedback/) a day earlier: the thing that
makes software work is review capacity with enough standing to send work back,
and it is the part of the budget nobody wants to fund. LZ4 has no budget. It
has a BSD licence, a maintainer with a day job, and a dependency graph that
includes a large share of everything shipped on a games console.

The 1.12 notes also carry freestanding frame decoding, hardened file handling in
the CLI, and Windows ARM64 continuous integration. Good release. The sentence to
remember from it is the one about sustainability, written by the person who
would know.
