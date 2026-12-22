## LinkedIn

A solo developer has rebuilt the GIF encoder, and the interesting part is the order of operations.

Every classic GIF encoder — FFmpeg, gifski, gifsicle — decides the colour palette first, then hands the indexed frames to GIF's LZW compressor. Supergif, written from scratch in Rust by Jordan Fulghum, does it the other way round: it uses the cost of compressing each pixel to guide which colour that pixel gets. If nudging a red one step off true closes a longer match in the LZW dictionary, it takes the nudge.

The project reports 25.8% smaller files than gifski, 30.7% than FFmpeg and 32.2% than FFmpeg plus gifsicle --lossy=80, across eleven five-second clips, at comparable measured quality. Those are the developer's own benchmarks on the developer's own corpus, so read them as a claim with a repository attached.

If that trade sounds familiar, it should. BC1 gives you two endpoint colours per 4x4 block and interpolates the rest, which means the compressor decides which greens exist in your foliage atlas, not you. We stopped calling that a compromise a long time ago. Supergif is making the same bargain one pixel at a time.

What I find most useful is where it loses. The hero example is a cloud timelapse — gradient edge to edge, the exact content GIF's 256 colours handle worst, so the most for a smarter palette to recover. Secondary coverage reports one clip where it came out about 3% larger: a screen recording of a web page. Flat blocks of identical pixels, already perfect for LZW, no slack left to find. Same fact seen twice, and it tells you which of your own clips to run it on.

The catch: macOS and Linux only, Python and FFmpeg as dependencies, and it holds the whole video in RAM while encoding. So: short clips, non-Windows.

And it still emits plain GIF89a. Thirty-seven-year-old format, opens anywhere, no support matrix to check.

#gamedev #3dart

## X

Someone rewrote the GIF encoder from scratch in Rust and the trick is the order of operations: instead of picking a palette and then compressing, Supergif uses the cost of compressing each pixel to decide what colour that pixel gets.

LZW stores references to patterns it has already seen. Two pixels that are nearly the same colour are worth money if you make them identical, because identical is what extends a match. A palette-first encoder can't know that yet. Supergif spends the error where it pays.

Claimed: 25.8% smaller than gifski, 30.7% than FFmpeg, 32.2% than FFmpeg + gifsicle --lossy=80. Eleven five-second clips, comparable measured quality. All of it the dev's own corpus, run by the dev. Treat accordingly.

Texture people already made this bargain. BC1 hands you two endpoints per 4x4 block and interpolates — the compressor picks which greens your foliage atlas is allowed. Supergif is the same deal, one pixel at a time, against LZW instead of a fixed-rate block format.

Best detail: the hero clip is a cloud timelapse, gradient edge to edge, the content GIF is worst at and so the most to win back. The reported loss case is a screen recording — flat identical pixels, LZW already nails it, no slack. Tells you which clips to feed it.

Caveats: macOS/Linux only, needs Python 3.11 and FFmpeg, keeps the whole video in memory. 175 stars, week old. But the output is plain GIF89a, so the file opens in everything, which is still why we post GIFs at all.
[image: shot-01.jpg]
