## LinkedIn

A headline went round this weekend saying Windows is getting the open-source
Nvidia driver that unlocks huge performance gains. I opened the repository it
pointed at. It was two days old, the Releases page was empty, and every
progress cell in the GPU support table — Maxwell through to Rubin — was blank.
The project's own status line reads "Early Architecture & Planning".

Worth reading anyway, because of what is on the roadmap.

nvdriver, the Linux one, is a Rust kernel driver from Eric Hartford at QuixiAI,
tagged v0.1.0 on 29 November. It replaces Nvidia's proprietary kernel module
and nothing above it — Nvidia's user-space libraries still have to be
installed. For anyone with CUDA or OptiX in a pipeline, that boundary is the
only version of this idea that could ever be adopted on a working machine.

The performance claim deserves a second look. Its benchmarks run from parity
with Nvidia's R580 driver to about 1.23x in memory-bound tests, on Tesla V100
cards, headless. The reason is that the driver lifts the V100's memory clock
from 877.5 MHz to 1107 MHz by default. That is an overclock, reported as a
driver win. Memory errors in a render don't crash the job — they ship in it,
and you find the corrupt tile in frame 1,840 the next morning.

The two roadmap items I actually care about are NVENC session caps and PCIe
peer-to-peer. Both are enforced in Nvidia's driver, not in the silicon. The
precedent is real: tinygrad forked Nvidia's open kernel modules in 2024 and got
P2P working on RTX 4090s, 14.7 GB/s AllReduce, once large BAR was on and IOMMU
and ACS were off.

But display output is Phase 3 on Windows, NVENC is Phase 4, and the Linux
version it shares a core with still has no display output at all. Windows also
won't load an unsigned kernel driver, so Phase 1 is a test-signed VM harness.

Interesting project. Not a thing you put on the box you earn with.

#gamedev #vfx #gpu

## X

A headline said Windows is getting the open-source Nvidia driver that "unlocks
huge performance gains". The repo is two days old. Releases page empty. Every
cell in the GPU support table blank, Maxwell to Rubin. Status: "Early
Architecture & Planning".

nvdriver on Linux is a Rust kernel driver from Eric Hartford at QuixiAI, v0.1.0
tagged 29 Nov 2026, built as nvidia_rs.ko. It swaps Nvidia's proprietary kernel
module and stops there — the user-space libs still have to be installed or
nothing runs.

Where the speed comes from: benchmarks on Tesla V100, headless, parity up to
~1.23x in memory-bound tests. Because the driver raises the V100 memory clock
877.5 → 1107 MHz by default. That's an overclock reported as a driver win.

On a render box that matters. Memory errors don't crash the job, they ship in
it. You find the corrupt tile in frame 1,840 the next morning.

The two roadmap items worth watching are NVENC session caps and PCIe P2P — both
driver-side locks, not silicon. tinygrad proved the point in 2024: forked
Nvidia's open kernel modules, got P2P on 4090s, 14.7 GB/s AllReduce, with large
BAR on and IOMMU/ACS off.

Reality check: display output is Phase 3 on Windows, NVENC/NVDEC Phase 4, 38
commits, and the Linux core it shares has no display output. Windows won't load
unsigned kernel drivers either, so Phase 1 is a test-signed VM harness.
