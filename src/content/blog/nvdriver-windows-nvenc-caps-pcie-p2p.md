---
title: nvdriver for Windows targets NVENC caps and P2P
date: 2026-12-07
category: Tech
excerpt: Two days old, empty support table, nothing to install. What it aims at — unlocked NVENC sessions and GPU-to-GPU P2P — is what Nvidia locks on purpose.
cover: /img/blog/nvdriver-windows-nvenc-caps-pcie-p2p/cover.svg
sources:
  - outlet: Tom's Hardware
    url: https://www.tomshardware.com/pc-components/gpu-drivers/windows-is-getting-the-open-source-nvidia-gpu-driver-that-unlocks-huge-performance-gains-and-locked-features-in-linux-targets-desktop-and-gaming-use-while-unlocking-software-limitations
  - outlet: Phoronix
    url: https://phoronix.com/news/NVDRIVER-0.1
  - outlet: nvdriver-windows (project repository)
    url: https://github.com/nvdriver/nvdriver-windows
artistView:
  take: "Replacing only the kernel module and leaving Nvidia's user-space alone is the right boundary for anyone with CUDA in their pipeline, and it is the one honest thing about the way this project is being reported. The headline number is a memory overclock, and the Windows repo is a roadmap with no code behind the parts an artist would use."
  works:
    - "Scope: the support table is blank from Maxwell to Rubin and the legend reserves 100% for 'verified on silicon'. A driver project that refuses to tick its own boxes is telling you something useful."
    - "Pipeline: swapping the kernel module while keeping Nvidia's user-space libraries means CUDA and OptiX keep working, which is the only version of this that a render box could ever adopt."
  misses:
    - "Performance: the 26% figure is the V100's memory clock raised from 877.5 to 1107 MHz, applied by default. That is an overclock reported as a driver win."
    - "Display: there is no display output on Linux and it sits at Phase 3 on Windows, so a workstation cannot use this for the thing a workstation does."
draft: true
---

Tom's Hardware ran this on Sunday under a headline saying Windows is getting the
open-source Nvidia driver "that unlocks huge performance gains and locked
features in Linux". The repository it links to was two days old. Every progress
cell in its GPU support table is blank, the Releases and Packages pages are
empty, and the status line at the top of the README says "Early Architecture &
Planning" — the project's own words are that it is "not yet installable or ready
for daily-driver desktop, gaming, or CUDA use".

Nothing to install, then. There is a roadmap, and two items on it are worth
reading properly, because both are locks Nvidia put in the driver on purpose
rather than limits of the silicon.

## The Linux one came first

nvdriver is a Rust kernel driver for Nvidia GPUs from Eric Hartford of QuixiAI,
tagged v0.1.0 on 29 November 2026 and built as `nvidia_rs.ko`. It replaces
Nvidia's proprietary kernel module and stops there: Nvidia's user-space
libraries still have to be installed or nothing runs.

Phoronix filed it as "AI Generated, Reverse Engineered", which describes the
method accurately and sits awkwardly beside the project's own "clean-room"
label. Accounts of its development describe studying Nvidia's closed binary
next to the published interface definitions from the open kernel modules.
Clean-room usually means nobody looked at the original. Somebody looked here,
with AI assistance, so the term is carrying less weight than it normally does.

The benchmarks are the project's own, run on Tesla V100 cards, headless. They
range from roughly parity with Nvidia's R580 driver up to about 1.23x in
memory-bound tests. The reason sits in one line of the coverage: the driver
lifts the V100's memory clock from 877.5 MHz to 1107 MHz, around 26%, and
applies it by default.

That is an overclock wearing a driver's clothes. The blog's position on this
hasn't changed since [Hydra shipped direct VRAM control for RTX 50-series
cards](/blog/vram-overclocking-hydra-rtx-50-series-artist-risk/) — unvalidated
memory clocks are a fine hobby and a bad idea on a machine you render on,
because memory errors in a render don't crash, they ship. A corrupt tile in
frame 1,840 of an overnight sequence is the expensive kind of bug.

## The two locks

**NVENC session caps.** Nvidia limits how many simultaneous encode sessions a
GeForce card will accept, and the limit lives in the driver rather than the
encoder block. I could not confirm where the current number sits — it has been
revised more than once across driver releases — so take the principle and not a
figure from me. The practical shape is familiar to anyone who has priced a
machine that records, streams and transcodes at the same time, and found that
the card was capable and the driver was not.

**PCIe peer-to-peer.** This one is documented well. The RTX 4090 will not do
P2P transfers between cards, and in 2024 tinygrad forked Nvidia's open kernel
modules to turn it back on, reporting 14.7 GB/s AllReduce once it worked. The
gate was in the kernel module. It needed large BAR support, IOMMU off and ACS
disabled on the root ports, which tells you how much of the stack has to agree
before two GPUs talk to each other directly. nvdriver-windows lists P2P "where
supported by silicon" — a careful phrasing, given that precedent.

## What the Windows plan actually contains

A WDDM kernel miniport, the shared `no_std` GPU core lifted from the Linux
project, and user-mode layers for Direct3D, Vulkan and OpenGL. Display support
is Phase 3: EDID, VidPn topology, multi-monitor modesetting, VRR, DWM
composition. NVENC and NVDEC acceleration are Phase 4.

The desktop ambitions quoted in the coverage — HDR, high refresh rates,
VRR/G-Sync — are phase headings on a repository with 38 commits, and the Linux
version they share a core with still has no display output at all.

Keeping Nvidia's user-space is what makes any of this interesting rather than
academic. An artist's toolchain is bolted to that layer now, not to the kernel
module: [Flo-Dynamics wants a CUDA card before it will simulate
anything](/blog/flo-dynamics-blender-gpu-multiphysics/), and it is one add-on
among many that assume the same. Replacing the bottom of the stack and leaving
the top intact is the only shape of this that a working box could swallow.

One last practical thing, for anyone reading the roadmap as an invitation.
Windows will not load an unsigned kernel-mode driver, which is why Phase 1 is a
test-signed VM and VFIO passthrough harness rather than an installer. Running
this on real hardware means test-signing mode and what that does to Secure
Boot. On the machine you earn with, that is a bigger ask than a driver swap.
