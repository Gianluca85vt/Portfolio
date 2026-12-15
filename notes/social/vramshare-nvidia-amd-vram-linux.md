## LinkedIn

An RTX 3080 and a Radeon RX 6800 XT, in the same desktop, reading each other's video memory directly. No detour through system RAM. That is VRAMShare, an experimental Linux project that landed this week, and the headline result is a PyTorch training step running 20% faster across the two cards.

The mechanism is quietly clever. One opt-in option in nvidia-drm lets the Nvidia driver import another device's memory as a dma-buf, a small GPL-2 kernel module does the same on the amdgpu side, and a fork of NCCL sits on top so PyTorch, vLLM and llama.cpp pick it all up with no application changes. CUDA never sees the two cards as peers. The project routes around the restriction rather than waiting for Nvidia to lift it, which is why it reaches five GPU generations and two vendors at once.

Then there is the number that decides what this is actually good for. Both test cards sat on PCIe 3.0 x4 links, and measured reads from the AMD card's memory come in at 2.5 to 2.9 GB/s. An RTX 3080 12GB reads its own memory at 912 GB/s. Borrowed memory arrives roughly 314 times slower than local memory.

So language model inference benefits, because it streams a layer's weights once in big sequential blocks. A path tracer does not, because it walks a BVH with random access several times per bounce. Nobody is getting a 28GB render card out of this.

What I like most is the documentation. The project's AMD page lists, unprompted, every configuration where the library loses: two CPU sockets, 71% slower; three mismatched cards, 8 to 19% slower than stock NCCL; and a training test where an AMD card copying in both directions was slower than going through system RAM at all. A README that argues against its own headline is doing your testing for you.

One trap worth knowing before you try it: two cards behind the same chipset produce no data and no error. On most consumer boards, that is where your second card already lives.

#gamedev #Linux #GPU

## X

An RTX 3080 and a Radeon RX 6800 XT in one desktop, reading each other's VRAM directly, no bounce through system RAM. VRAMShare is experimental, MIT licensed, Linux only — and the headline is a PyTorch training step 20% faster across the pair.

How: an opt-in option in nvidia-drm imports the other device's memory as a dma-buf, a small GPL-2 module does the AMD side, and an NCCL fork means PyTorch, vLLM and llama.cpp need no changes. CUDA still does not see the cards as peers. It routes around the lock.

The number that matters: both test cards were on PCIe 3.0 x4. Measured reads from the AMD card land at 2.5-2.9 GB/s. An RTX 3080 12GB reads its own memory at 912 GB/s. Borrowed VRAM arrives about 314x slower than local.

Which is why LLM inference gains and rendering does not. Inference streams a layer's weights once, sequentially, in big blocks. A path tracer walks a BVH with random access several times per bounce. No 28GB render card is coming out of this.

Best part is the honesty. The AMD page lists where it loses: two CPU sockets 71% slower, three mismatched cards 8-19% below stock NCCL, and one training test where card-to-card copying was slower than going through system RAM.

The trap: two cards behind the same chipset produce no data and no error. At least one has to sit on CPU-wired lanes. On most consumer boards your second card is in the wrong slot already.
