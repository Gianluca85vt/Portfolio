---
title: "Open-IOV runs four VMs on one GeForce, no licence"
date: 2026-12-26
category: Tech
excerpt: Nvidia's kernel maintainers refused it on 24 December. Its own numbers show compute splitting cleanly across four guests, and the display path badly.
cover: /img/blog/open-iov-four-vms-one-geforce/shot-01.jpg
sources:
  - outlet: Tom's Hardware
    url: https://www.tomshardware.com/pc-components/gpu-drivers/nvidia-engineer-rejects-free-geforce-gpu-sharing-driver-for-the-linux-kernel-calls-its-developers-email-nonsensical-llm-word-salad-open-iov-dev-alleges-conflict-of-interest-is-told-to-stop-harassing-this-project
  - outlet: Phoronix
    url: https://www.phoronix.com/news/Mediated-vGPU-Driver-No
  - outlet: Open-IOV vGSP 1.0.9 (project repository)
    url: https://github.com/arthurrasmusson/open-iov/releases/tag/1.0.9
artistView:
  take: "Emulating the GSP per guest is a clever place to cut, because it lets an unmodified Nvidia driver inside the VM behave as though nothing is unusual. The release notes show where the cost sits: three quarters of the 1.0.9 changelog is about getting pixels to a screen, while the compute path needed almost no attention at all."
  works:
    - "Scaling: four guests on an RTX 4090 return 3.87 times the single-guest compute figure, with a fairness index of 0.993. A render node that splits that evenly is worth having."
    - "Honesty of the numbers: the release page publishes per-GPU fault counts, rebind results and a Jain fairness index rather than one headline multiplier, which is the shape of a test somebody expects to be checked."
  misses:
    - "Display path: the Turing result runs at a 34 to 35 millisecond median with a 16.1 millisecond standard deviation. Frame times swinging half the frame again are no basis for judging animation timing in a viewport."
    - "Reproduction: every figure quoted anywhere comes from the authors' own runs. Nobody outside the project has published a benchmark, and the module is unaudited by its own description."
draft: true
---

One RTX 3090, four virtual machines, and a compute score of 89,288 against the
24,811 one guest manages alone. That is 3.6 times the work for four times the
guests, which is the number Open-IOV has been passed around for since it landed.

Two days before Christmas the project shipped version 1.0.9. The day after, an
Nvidia engineer who co-maintains the kernel driver for the same hardware told
it, in the mailing list's vocabulary, no.

## What the module is faking

Nvidia sells GPU partitioning. On datacentre and workstation boards it is a
licensed feature called vGPU, priced per concurrent user, and the mechanism
underneath it is SR-IOV — silicon that presents one card to the system as
several. GeForce cards do not expose SR-IOV. You can pass a whole card through
to one virtual machine and that is the end of the menu.

Arthur Rasmusson's project goes around it from a different side. Modern Nvidia
GPUs carry a GSP, a GPU System Processor, and the host driver talks to it by
message passing. Open-IOV's `vgsp` module gives every KVM guest its own
emulated GSP. The driver inside the guest — the ordinary signed one, Linux or
Windows — sends the messages it always sends, and the module on the host
answers them. No licence server, no patched guest driver, no SR-IOV.

Rasmusson's four-VM demonstration had one guest running a CUDA raytracer and
cuBLAS tensor work, one running WebGL in Chrome, one on Vulkan and OpenGL, and
one encoding video through NVENC. Zero host faults, zero Xid errors, zero IOMMU
errors, by his own count.

## The refusal

Alexandre Courbot, who co-maintains Nova — the Rust driver Nvidia is backing as
the upstream path for this hardware — issued what the coverage describes as a
firm and final NACK. His technical objection is maintenance: an in-kernel GSP
emulator has to track a firmware interface that Nvidia does not document and
changes whenever it likes, and the kernel is a poor place to keep chasing a
moving target. Put it in user space, he said. He also called one of Rasmusson's
follow-up emails nonsensical LLM word salad, which is the line every outlet ran
with. Nova's other maintainer, Danilo Krummrich at Red Hat, had already turned
the idea down on the grounds that the kernel does not carry two drivers for one
job.

Rasmusson's counter is that the GSP structures are published, under MIT and
GPLv2, in Nvidia's own open-gpu-kernel-modules repository, and he raised a
conflict of interest: the feature being reimplemented is one Nvidia charges for.

Both technical positions can hold at once. Published structures for the firmware
shipping this month are not the same thing as a promise about next month's, and
a maintainer who has to fix it when it breaks gets to weigh that differently
from the person who wrote it.

Dates in the coverage do not agree. Some outlets put Rasmusson's request for
feedback on 19 December and the rejection on the 24th; others compress it. The
refusal keeps `vgsp` out of mainline. It does not take it off anybody's machine
— the project ships DKMS packages for Debian, Ubuntu and the RHEL 10 family, and
out-of-tree means rebuilding it against every kernel you install.

## Where the split holds, and where it does not

This is the part worth reading the release notes for, because the two halves of
a graphics card come apart very differently under this thing.

Compute scales almost linearly. One guest to four on an RTX 4090 goes 73,153 to
283,356 — 3.87 times — with a Jain fairness index of 0.993, meaning the four
guests got near-identical shares. The 5090 does 3.91 times across four guests at
0.999. The 3090's 3.60 is the weakest of the set and still better than the
arithmetic has any business being.

The display path is a different machine. Look at what 1.0.9 spent its effort on:
a GDDR6 migration bounce buffer widened to 1 MiB, the framebuffer sliding window
to 32 MiB, scanout mirroring moved onto its own high-priority workqueue, timers
switched off jiffies onto `ktime_get_ns()` with a 2 ms flip poll. The payoff
quoted is that display scanout TLB invalidates at 2560x1440 fell from 762 to
somewhere between zero and twelve. That is roughly a 98% reduction in work the
host was doing just to put a guest's framebuffer on a screen, and it tells you
how much was being wasted there before anyone optimised it.

Even after that, the Turing test — an RTX 2080 SUPER Max-Q running Unigine
Heaven in Direct3D 11 at 1440p inside a Windows 10 guest — sits at a 34 to 35
millisecond median with a standard deviation of 16.1 milliseconds. The median is
about 29 frames a second. The deviation is nearly half the median again. The
coverage reports roughly a third less OpenGL throughput than passthrough, from
the developers' own benchmarks, and the jitter figure is the one that explains
why.

For anyone building on this: the split is a render node, not a workstation. CUDA
for Cycles or OptiX, a Houdini sim, an NVENC encode farm, four containers each
getting a quarter of a 5090 — that is the case the numbers actually support, and
it is not a small one. Judging animation timing in a viewport whose frame times
swing by sixteen milliseconds is not. Scanout is the thing an emulated GSP has
to work hardest to fake, and interactivity is made of scanout.

## A caveat that matters more than the scores

Every number above originates with the project. Nobody outside it has published
a reproduction, including of the OpenGL comparison, which came from Luke
Hubbard's Rust fork `open-iov-rs` before that work was folded back into the main
C module in December. The release page itself describes the code as experimental
and unaudited.

Read them as a developer's claims awaiting a result. The project makes that
easier than most: publishing fault counts and fairness indices per card invites
exactly the checking that has not happened yet. [VRAMShare, which documents the
configurations where it runs slower than system
RAM](/blog/vramshare-nvidia-amd-vram-linux/), set the same standard earlier this
month, and it is the standard worth holding these projects to.

The wider pattern is now hard to miss. A Windows driver project is [aiming at
the NVENC session cap and GPU-to-GPU P2P, both locked by
policy](/blog/nvdriver-windows-nvenc-caps-pcie-p2p/) rather than by silicon.
This one aims at partitioning. The features being reimplemented are the ones
Nvidia withholds from consumer cards for commercial reasons, and the people
reimplementing them keep being told, correctly on the technical merits and
awkwardly on everything else, that the kernel is not where it goes.

---

*Version 1.0.9, its changelog, the per-GPU test figures, fault counts and Jain
fairness indices are from the project's own release page on GitHub, read
directly. The mailing-list exchange, the quoted wording and the dates are from
the coverage at Tom's Hardware and Phoronix, which differ on the sequence of
dates as noted above. No independent reproduction of any benchmark had been
published at the time of writing.*
