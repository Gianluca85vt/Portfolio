## LinkedIn

Digital Foundry put a stopwatch on Sony's new QSSR upscaler on a standard PlayStation 5, and the number is the thing I keep thinking about: taking an 864p internal image up to a 1440p output cost roughly 1.5 to 1.8ms more per frame than Insomniac's existing upscaler in Marvel's Wolverine. At a 4K output, about 4.4ms.

A 60fps frame is 16.67ms long. So the cheap case spends a tenth of the frame reconstructing pixels, and the 4K case spends a quarter of it.

That cost exists because of what the base PS5 does not have. The PS5 Pro carries dedicated machine-learning silicon and PSSR runs its network there. The standard console has no such unit, so whatever QSSR is doing, it is doing on the same compute units already rasterising geometry, shading it and resolving the post stack. The bill arrives as frame time instead of disappearing into idle hardware.

Which turns an image-quality feature into a budget conversation. Spend 1.8ms on reconstruction and that is 1.8ms not spent on a shadow cascade, a denser particle pass, a second bounce, more draw calls. Insomniac had already assembled a 60fps ray-traced budget on that machine millisecond by millisecond. Adding a pass to a sheet like that is not a toggle.

The uneven part is the payoff. Wolverine gained a lot. Ghost of Yotei's uncapped performance mode reportedly came out almost level with its stock FSR 3 path. Reconstruction rescues games that were already starved of pixels; a game that was not starved has nothing to buy back.

Hello Games is next, with No Man's Sky due in the coming weeks — procedural terrain, thin alien foliage, a sky of individually visible stars. High-frequency detail with nothing hand-authored to hide behind. One of their developers called the difference night and day.

I want one line in those patch notes: which mode, and at what internal resolution. That says whether the image quality was bought with frame time or found lying around.

#gamedev #graphics #PlayStation

## X

Digital Foundry timed Sony's QSSR on a standard PS5. Lifting an 864p image to 1440p in Marvel's Wolverine cost ~1.5-1.8ms a frame more than Insomniac's own upscaler. At 4K output: ~4.4ms.

A 60fps frame is 16.67ms. Do that maths.

Why it costs anything at all: the PS5 Pro has dedicated ML silicon and PSSR runs its network there. The base PS5 has none. QSSR runs on the same compute units already rasterising, shading and resolving post. The bill shows up as frame time.

Reconstruction cost scales with output pixels, not source pixels. 864p to 1440p is 2.8x. 864p to 4K is six times the source, and the measured cost roughly tripled. Hence DF's read that 1440p is the natural target on a standard console.

The payoff is not even. Wolverine gained a lot. Ghost of Yotei's uncapped performance mode came out almost level with stock FSR 3. Reconstruction rescues games already starved of pixels. A game that wasn't has nothing to buy back.

No Man's Sky is next in the queue — procedural terrain, thin foliage, a sky full of individually visible stars. Worst case for temporal reconstruction, best case for a win. A Hello Games dev called it night and day.

What I want from the patch notes: which mode gets it, and at what internal resolution. One line, and it tells you whether the sharpness was paid for in frame time or found lying around.
