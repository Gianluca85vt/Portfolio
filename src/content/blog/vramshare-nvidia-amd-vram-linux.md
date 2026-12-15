---
title: "VRAMShare: Nvidia and AMD swap VRAM on Linux"
date: 2026-12-15
category: Tech
excerpt: An RTX 3080 and a Radeon RX 6800 XT read each other's memory directly. The project's own notes list where that runs slower than system RAM.
cover: /img/blog/vramshare-nvidia-amd-vram-linux/shot-01.jpg
sources:
  - outlet: Tom's Hardware
    url: https://www.tomshardware.com/pc-components/gpus/devs-open-source-program-lets-nvidia-and-amd-gpus-share-vram-directly-in-one-pc-rtx-3080-and-radeon-rx-6800-xt-train-an-ai-model-20-percent-faster-by-skipping-system-ram-using-vramshare
  - outlet: VRAMShare (project repository)
    url: https://github.com/Cinderella-Man/vramshare
artistView:
  take: "Importing the other card's memory as a dma-buf is the right boundary. It borrows a primitive the kernel already has instead of waiting for Nvidia to unlock one, which is how it reaches five GPU generations and two vendors at once. What it improves is the data path, and at 2.9 GB/s against 912 that path pays off only where access is sequential."
  works:
    - "Documentation: the AMD notes publish the configurations where the library loses, including a training run that went slower card-to-card than through system RAM. A page that argues against its own headline is doing the reader's testing for them."
    - "Scope: forking NCCL instead of patching each framework means PyTorch, vLLM and llama.cpp pick it up with no application changes, which is the only version of this a working machine would ever adopt."
  misses:
    - "Failure mode: two cards behind the same chipset produce no data and no error. Silent is the worst thing a memory path can be, and the most common two-GPU desktop layout walks straight into it."
    - "Reach: Linux only, no WSL2, one tested kernel, and a module that hooks amdgpu functions by name. Nothing in a Windows DCC pipeline can touch this."
draft: true
---

A 27-billion-parameter model split across an RTX 3080 and a Radeon RX 6800 XT in
one desktop, reading at 31 tokens a second. Stock llama.cpp on the same machine,
with the overflow pushed onto the CPU, manages 9.

Both figures come from the test notes of VRAMShare, an experimental Linux project
that lets two graphics cards read and write each other's memory without the data
detouring through system RAM. Tom's Hardware picked it up this week for the part
that reads as impossible — an Nvidia card and an AMD card, in the same box,
handing buffers to each other. Everything precise below comes from the project's
own README and its AMD page, which are unusually frank about where the thing
loses.

## The mechanism is a dma-buf, and CUDA is not invited

<figure>
  <img src="/img/blog/vramshare-nvidia-amd-vram-linux/shot-02.jpg" loading="lazy" width="1440" height="810" alt="" />
  <figcaption>ASUS ROG Strix GeForce RTX 3080, via Wikimedia Commons</figcaption>
</figure>

One opt-in option in `nvidia-drm` lets the Nvidia driver import another device's
memory as a dma-buf. A small GPL-2 kernel module does the same job on the AMD
side, hooking `amdgpu` functions by name. Above both sits a fork of NCCL, and
that fork is what lets PyTorch, vLLM and llama.cpp use any of this without a line
of application code changing.

Note what is absent from that description. CUDA still does not see the two cards
as peers — no peer access is enabled, nothing in Nvidia's user-space stack has
been persuaded of anything, and the project's own documentation is careful to say
this is not CUDA P2P. It routes around the restriction. That is the only move
available while [Nvidia keeps GPU-to-GPU P2P locked on
purpose](/blog/nvdriver-windows-nvenc-caps-pcie-p2p/). Tested across Maxwell,
Pascal, Volta, Turing and Ampere, on drivers 580 through 620. Linux only. No
Windows, no WSL2.

## The division that decides what this is for

Both cards in the headline test sat on PCIe 3.0 x4 links. That is 3.94 GB/s on
paper, and the project measures real reads from the AMD card's memory at 2.5 to
2.9 GB/s. An RTX 3080 12GB reads its own memory at 912 GB/s.

Borrowed memory therefore arrives about **314 times slower** than local memory.
Drop a card behind the chipset rather than on CPU lanes and the figure falls to
roughly 0.5 GB/s, around eighteen hundred times slower, at which point the
library stops trying and falls back to system RAM.

That ratio maps the whole territory. Language model inference streams a layer's
weights once, sequentially, in large contiguous blocks, then does a great deal of
arithmetic on them — feeding that from a neighbouring card over a thin pipe is
survivable, because the pipe is busy for a short fraction of each layer. A path
tracer has the opposite shape. It walks a BVH with effectively random access,
several times per bounce, for every sample, and nothing about 2.9 GB/s survives
contact with that.

So nobody is getting a 28GB render card out of this, and the 20% in the headlines
is a PyTorch training result rather than a Cycles one. The wins land where access
is sequential: llama.cpp prompt processing 14 to 22% faster across both cards,
vLLM running a model too large for the 3080 at 49 tok/s, a LoRA job on an RTX 3060
paired with the 6800 XT hitting 4.23 images a second against 2.41 on the 3060
alone — with identical final weights, which is the detail that makes it a result
rather than a demo. Text generation moves 2 to 4%. And a model that fits on the
Nvidia card runs fastest on the Nvidia card by itself, which the page states
plainly.

## The slot thing will eat an afternoon

Two cards behind the same chipset do not work. The README's phrasing is better
than anything I'd write: nothing arrives, and nothing says so.

Consumer boards put the second long slot on chipset lanes almost without
exception — the x16 that is really an x4, the one your second card ends up in
because the first is three slots thick and the cooler fouls everything above it.
The most common two-GPU desktop in existence is the configuration this silently
cannot do. At least one card has to sit in a slot wired to the CPU, and working
out which of yours qualify is a motherboard-manual afternoon before you have
compiled anything.

## A project honest about itself

The AMD page lists, unprompted, every place the library runs slower. Two cards
across two CPU sockets: 71% slower prompt reads in one user's report. Three or
more mismatched cards in a single job: 8 to 19% slower than stock NCCL. The
llama.cpp offload patch on a 6800 XT: 827 tokens a second against 1,096 without
it, a quarter gone, with the accompanying advice to leave the patch off when the
second card is fast. And the one that undercuts its own headline most directly —
in a training test with the AMD card copying in both directions card-to-card, the
run took longer than going through system RAM.

There is more. A shared buffer stays pinned in the AMD card's memory for as long
as it is in use. Idle power climbs, because something has to hold the card awake
at full clocks. The module was tested on exactly one kernel version. `vllm serve`,
SGLang, DeepSpeed and fp8 sit on an untested list, as do other boards and other
drivers.

I have read enough GitHub READMEs written to make something sound finished to
notice when one reads like lab notes instead. MIT on the core, GPL-2 on the AMD
shim, and a table of its own losing configurations: anyone can check the claims
against their own hardware, which is more than most benchmark posts offer.

For anyone eyeing a second-hand card as the route to running [a 30B model on a
desktop GPU](/blog/meta-put-a-30b-model-on-your-desktop/) without buying into a
32GB price bracket, this is real. It wants Linux, the right slots, one of five
tested generations and a free weekend. Narrow, and it did not exist last month.
