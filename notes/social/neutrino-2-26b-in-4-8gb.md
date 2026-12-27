## LinkedIn

A 26.4-billion-parameter reasoning model now ships as a 4.8GB file. That is about 1.45 bits for every weight, which is less than two coin flips to store a number that started as sixteen bits of floating point.

Fermion Research released it over Christmas as Neutrino-2, a compressed copy of Inkling-2-Mini, the model Thinking Machines Lab put out in November. The official download is roughly 19.5GB and wants 32GB of memory. This one runs on a fanless 16GB MacBook Air at 102 tokens a second.

The coverage says it also runs on an Nvidia card with 8GB of VRAM, and that is the line I want to slow down on, because 8GB is what a lot of us are rendering on.

The weights plus the full 131,072-token context take about 6.3GB. On the 16GB laptop that leaves 9.7GB and everything is fine. On an 8GB card it leaves 1.7GB. A Blender viewport with a real scene in it will eat more than that before you have asked the model anything, and when VRAM runs out the allocator starts evicting textures rather than politely declining. The community guides that do target 8GB cards run it at 32K context, not 131K — a quieter claim, and a more honest one.

Two other things worth knowing. The headline 102 tokens a second needs a 131MB speculative decoding head; without it the same machine does 44.4. Good trade, well chosen for a chip with no fan. And every accuracy figure in circulation is Fermion's own — 98.8% of the original's nine-benchmark average, with a drop from 85.6% to 78.8% on graduate-level science. Nobody outside the company has replicated it, and Fermion has not named the quantization format.

Compression costs you stored facts before it costs you procedure. That is a specific kind of tool, and a reasonable one to want on your own machine. It is also four days old.

#localllm #3d #gamedev

## X

A 26.4B reasoning model in a 4.8GB file. That is ~1.45 bits per weight — less than two coin flips to store a number that began as 16 bits of float.

Fermion Research shipped it over Christmas as Neutrino-2.

[image: cover.svg]

It is a squeeze of Thinking Machines Lab's Inkling-2-Mini. Official download ~19.5GB, 32GB RAM recommended.

Note the base was already quantized: 19.5GB over 26.4B params is ~5.9 bits a weight. Fermion went to 1.45 on a file that had been squeezed once.

The headline says it runs on an 8GB Nvidia card. Do the memory arithmetic.

Weights + the full 131,072-token context = ~6.3GB. On the tested 16GB M5 Air that leaves 9.7GB. On an 8GB card it leaves 1.7GB.

1.7GB is nothing if a viewport is open. The guides that target 8GB cards run 32K context, not 131K — quieter claim, more honest one. Cut the context and the sums work. Keep it and the card is full.

102.1 tok/s sustained on a fanless laptop needs a 131MB speculative decoding head. Without it: 44.4. A 2.3x multiplier for 131MB of disk is the right optimisation for a chip with no fan.

Accuracy is all vendor-reported: 98.8% of the original's nine-benchmark average, but GPQA-Diamond falls 85.6% to 78.8%.

Compression costs stored facts before it costs procedure. Fermion has not named the format. Four days old.
