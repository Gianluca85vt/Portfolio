---
title: "Nvidia App SSD writes: 30,000 rewrites per launch"
date: 2026-12-24
category: Tech
excerpt: One 5.3MB index file, rewritten around 30,000 times every time the Nvidia App starts. The bigger your capture folder, the longer the machine stalls.
cover: /img/blog/nvidia-app-gallery-index-ssd-writes/shot-01.jpg
sources:
  - outlet: Tom's Hardware
    url: https://www.tomshardware.com/pc-components/gpu-drivers/nvidia-app-reportedly-rewrites-one-5-3mb-file-about-30-000-times-after-a-single-screenshot-windows-logged-nearly-7-terabytes-of-overlay-writes-in-seven-weeks
  - outlet: Guru3D
    url: https://www.guru3d.com/story/now-the-nvidia-app-generates-up-to-34-gb-of-unnecessary-ssd-writes-daily/
artistView:
  take: "Nvidia built a cache to avoid reading a folder twice, then taught it to distrust itself. The checksum that decides whether the cache is stale is computed before the thing it is checking has finished changing, so a correct cache looks wrong and gets thrown away — once per launch, forever."
  works:
    - "Design intent: an index with a folder checksum is the right shape. Reading 27,000 files to draw a gallery would be worse than anything described here."
    - "Diagnosis from outside: the people who found this did it with Resource Monitor and a drive's own counters, which is the whole toolkit most of us have."
  misses:
    - "Validation: the checksum is taken 0.4 seconds after a write, while the folder is still settling. Saving the first of two values that disagree bakes that race into every boot after it."
    - "Scaling: the cost of being wrong grows with the gallery, so the users who capture most are punished most. A rebuild should have been incremental from the first version."
    - "Release discipline: three different files in six weeks, each found by users rather than by whatever runs before a driver ships."
draft: true
---

Twenty-seven thousand files in a capture folder is an ordinary number for this
job. Four years of ShadowPlay on a machine that does turntables, breakdown clips
and a screenshot every time a viewport finally looks right gets you there
without trying. Nobody prunes that folder. It is the cheapest archive in the building.

Which is the folder the Nvidia App walks on startup, and according to a report
on the GeForce forums written up by Tom's Hardware on **23 December 2026**, that
walk has been going badly. The index the overlay keeps of your gallery is a
single file called `UGCTracker.json`, about 5.3MB. The user who dug into it
measured it being rewritten roughly **30,000 times per launch**. On their
gallery of about 27,000 files, the full rebuild took around forty minutes.

Forty minutes of your machine doing nothing you asked for, every time you turn
it on.

## What the index is solving

Fine — the index exists for a good reason, and I want to be fair about that
before taking it apart. Drawing a gallery of 27,000 screenshots means knowing
what is in 27,000 files: dimensions, dates, which game, which thumbnail. Reading
all of that off disk every time the overlay opens would be slower than anything
in this story. So Nvidia caches it, which is what you do.

The cache needs to know when it has gone stale. The chosen method is a cyclic
redundancy check over the gallery folder — a cheap number that changes when the
contents change. Launch the overlay, recompute the CRC, compare it to the stored
one. Match, carry on. Mismatch, rebuild.

The failure is in when that number gets taken. Per the forum analysis, saving a
screenshot makes the overlay compute the checksum twice, about 0.4 seconds
apart, and the value it keeps is the first one — taken while the write is still
settling. So the stored number describes a state the folder was passing through
rather than the state it ended in. Next launch, the comparison fails, and the
overlay concludes the index is out of date when it is perfectly good. Rebuild.
Forty minutes. New checksum, taken the same way, equally wrong.

The same user reported that recording a one-second video before shutting down
sidesteps it, which is the kind of workaround that tells you the race is real
and narrow.

Windows, over seven weeks, logged close to **7TB** of application-level writes
attributed to the Nvidia Overlay on that machine. About a terabyte a week. That
figure is one person's measurement relayed by one outlet, and I have not seen it
reproduced elsewhere — treat the number as an illustration of the shape rather
than a constant.

## Six weeks, three files

This is the third round of the same argument since November.

It opened with GeForce 621.14 and 621.24, where `NVDisplay.Container.exe` was
found rewriting a log file named `nvlog.nvlgstg` while the machine sat idle.
Users reported anywhere from about 3GB an hour to 30GB an hour; one laptop owner
counted roughly 27TB against a two-terabyte Micron drive bought months earlier.
Nvidia acknowledged it as bug 7116722, shipped Hotfix 621.35 on **20 November
2026**, then listed the same bug as fixed again in Game Ready 621.40 on **24
November** after people kept measuring writes on the hotfix. By **2 December**,
Guru3D was reporting a different file — `Log.nvcontainer.exe.log` — accumulating
up to 34GB a day. Now the gallery index.

Three files, three paths, one habit: something in the Nvidia background stack
writes far more than it needs to, and nothing inside Nvidia catches it before
users do. There is precedent going back years, too. Driver 471.96 in 2021 fixed
`NVDisplay.Container.exe` hammering a file in the `nvtopps` folder. AMD had its
own version of this a few days before Nvidia's November round, which makes it an
industry-wide blind spot about what the telemetry layer costs.

It also explains why people keep trying to cut that layer out. The
[third-party nvdriver project that strips Nvidia's Windows stack back to the
parts it can replace](/blog/nvdriver-windows-nvenc-caps-pcie-p2p/) is a response
to exactly this feeling — that a large amount of software you did not ask for is
running between your GPU and your work.

## What to check on your own drive

Here is where I want to slow the panic down, because the big numbers are being
read wrong.

Windows counts **logical** writes — bytes a process handed to the filesystem.
NAND writes are a different quantity. A 5.3MB file rewritten repeatedly can sit
in the page cache and be coalesced by the controller, so 7TB of reported
application writes is not 7TB through the flash. One tester watching both
numbers saw 515MB from the process against 270MB of total writes to C: over the
same five minutes. The discrepancy is the system working as designed.

So check the drive itself. CrystalDiskInfo reads the SMART host-write
counter and the percentage-used figure the controller keeps; note both, leave
the machine idle for an hour with nothing running, read them again. That
difference is a fact about your hardware. Resource Monitor's Disk tab — `resmon`
— tells you which process is responsible.

And for a modern TLC drive, the wear case is weak even at the headline figures.
A terabyte a week against a 600TBW rating is eleven years. What should bother a working
artist is the forty minutes: a startup stall on the box you are trying to open
Maya on, scaling with the size of the folder you have spent four years filling.

Which is the recurring theme whenever consumer GPU software meets a production
machine. The assumptions are built around somebody with a dozen clips of a
headshot, not somebody with four years of turntables, and the same mismatch
turns up in [tools that treat a render box like a gaming rig](/blog/vram-overclocking-hydra-rtx-50-series-artist-risk/).
This is software sized for a different
user, running on yours.

If you capture a lot and your mornings have felt slow since November, the
gallery folder is worth a look before you blame the project file.
