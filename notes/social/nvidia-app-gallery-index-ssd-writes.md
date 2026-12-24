## LinkedIn

Twenty-seven thousand files in a capture folder is an ordinary number if you make things for a living. Four years of ShadowPlay on a box that does turntables, breakdown clips and a screenshot every time a viewport finally looks right will get you there without trying.

That folder is what the Nvidia App walks when it starts, and a report on the GeForce forums written up by Tom's Hardware on 23 December describes what that walk costs. The overlay keeps an index of your gallery in a single file, UGCTracker.json, around 5.3MB. One user measured it being rewritten about 30,000 times per launch, and a full rebuild on their 27,000-file gallery taking roughly forty minutes.

The mechanism is the interesting part for anyone who has ever written a cache. The index is validated with a cyclic redundancy check over the gallery folder — a cheap number that changes when the contents change. Launch, recompute, compare, rebuild on a mismatch. Correct design. The problem is when the number gets taken: saving a screenshot makes the overlay compute the checksum twice, about 0.4 seconds apart, and it keeps the first one, captured while the write is still settling. So the stored value describes a state the folder was passing through. Next launch the comparison fails, the overlay decides a perfectly good index is stale, and rebuilds it.

This is the third version of the same story since November. First NVDisplay.Container.exe rewriting nvlog.nvlgstg at idle, acknowledged by Nvidia as bug 7116722 and patched twice. Then Guru3D reporting Log.nvcontainer.exe.log accumulating up to 34GB a day on 2 December. Now the gallery index.

A word on the headline write figures: Windows counts logical writes, not NAND writes, so the terabyte totals going around overstate what reaches the flash. Check your drive's own SMART host-write counter instead. The cost worth caring about is not wear. It is forty minutes of a workstation doing something you did not ask for, scaling with the size of the archive you have spent years building.

Nvidia, Micron, Blender, Autodesk

#gamedev #3dart #workstation

## X

Twenty-seven thousand screenshots in a capture folder is a normal number if you make things for a living. It is also, per a GeForce forums report written up on 23 Dec, the number that makes the Nvidia App stall your machine for forty minutes at startup.

The overlay keeps a gallery index in one file, UGCTracker.json, ~5.3MB. One user measured it being rewritten about 30,000 times per launch. The rebuild on their 27,000-file gallery took roughly 40 minutes.

The cache design is right: validate the index with a CRC over the gallery folder, rebuild only on a mismatch. The bug is in the timing. Saving a screenshot computes the checksum twice ~0.4s apart, and the stored value is the first one, taken mid-write.

So the saved number describes a state the folder was passing through. Next launch, the comparison fails, the overlay decides a good index is stale, rebuilds it, and stores another wrong number the same way. Forever.

Third round since November. nvlog.nvlgstg via NVDisplay.Container.exe, acknowledged as bug 7116722 and patched twice. Then Log.nvcontainer.exe.log at up to 34GB/day on 2 Dec. Now the gallery index.

On the terabyte figures: Windows counts logical writes, not NAND. Read your drive's SMART host-write counter instead. The real cost here is 40 minutes of a workstation busy with something you never asked for, scaling with your archive.
