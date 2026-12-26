## LinkedIn

A decompression context in LZ4 used to ask for 8.13 MB of scratch space. In version 1.12, released on 25 December, it asks for 360 bytes.

That one line is why I read the changelog twice. If you are holding a single frame open, 8 MB is noise. If you are streaming several hundred chunks of a level that is loading behind the player, it is gigabytes of nothing, and now it is not.

LZ4 is the compression most of us ship without thinking about it. In Unity, ChunkBasedCompression swaps LZMA for LZ4 or LZ4HC and packs the bundle as independent 128 KB chunks, so the engine can pull out the chunks holding the object it was asked for and leave the rest packed. Bigger files, load times close to uncompressed. It is why the Addressables guidance is LZ4 for local content and LZMA for remote, and why a bundle downloaded at runtime gets recompressed to LZ4 on its way into the cache.

Look at where 1.12's gains land. Decompression up to 39% faster on silesia and up to five times faster on multi-file and small-frame work. Dictionary decompression twice as fast on small blocks. Small-block HC compression, half a kilobyte to four kilobytes, up between 7% and 79%. Thousands of small frames read out of order on demand — that is a streaming asset table described from the other end, not a benchmark tarball.

Then there is how the release happened. Yann Collet, who also wrote Zstandard and xxHash, says in the notes that LZ4 has faced a deluge of AI-generated requests and contributions of varying quality, costing substantial review time and maintainer attention. He absorbed it: 300+ commits in six weeks. He also wrote that the effort was a one-off reaction and is not sustainable in the long term.

Generating a plausible optimisation patch for a compression hot loop is now nearly free. Judging whether it is correct and portable still takes one human who understands the format. There is about one of those for LZ4, and a large share of everything that ships on a console depends on his week.

#gamedev #opensource

## X

LZ4 1.12 shipped on 25 December. A one-shot frame decode context went from 8.13 MB to 360 bytes.

Hold one, and 8 MB is noise. Hold 400, because a level is streaming in behind the player, and it was three gigabytes of scratch space.

Where the speedups land matters more than the headline. Decompression up to +39% on silesia, up to 5x on multi-file and small-frame workloads, dictionary decompression 2x on small blocks, small-block HC (0.5–4 KB) up 7% to 79%.

Small frames, read out of order, thousands of them. That is a Unity AssetBundle built with ChunkBasedCompression: LZ4 or LZ4HC, packed as independent 128 KB chunks so the engine unpacks only the chunks it needs.

Ignore the +133% figure doing the rounds. It is for x86-64 builds compiled without SSE4.1 — a floor being raised for platforms left behind, not a general doubling. Most desktops will not see it.

The release notes say LZ4 faced "a deluge of AI-generated requests and contributions of varying quality", costing substantial review time. Yann Collet absorbed 300+ commits in six weeks, then wrote that the effort is "not sustainable in the long term".

Writing a plausible patch for a compression hot loop is now close to free. Deciding it is correct and portable still takes one person who knows the format. LZ4 has one, a BSD licence, and a dependency graph covering most of what ships on console.
