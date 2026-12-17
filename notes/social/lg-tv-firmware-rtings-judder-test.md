## LinkedIn

RTINGS decompiled the firmware of a shipping LG G6 OLED and found a detector
tuned to the brightness histogram of its own judder test. When the pattern is
on screen, the TV adjusts frame timing and 24p motion holds almost perfectly.
Feed it real 25fps film and the judder comes back.

The detail that convinced me it was deliberate: change the test pattern's
background from black to a very dark grey, and the improvement disappears.
Nudge the black floor a few steps and the histogram no longer matches.

Worth saying how cheap this is to build. Every modern set already computes a
per-frame brightness histogram — it feeds tone mapping, local dimming, scene
change detection. The data is there for free. RTINGS' judder test is a white
square on a black field, which is a histogram piled at one end with a thin
spike at the other. That signature appears in test patterns and almost nowhere
else, so it makes a reliable key.

Which means the frame-timing path was written, working, and gated behind a
pattern most owners will never put on screen.

Not every brand came out the same. Samsung's firmware mentioned RTINGS too and
RTINGS cleared it — its judder fix worked on test and real content alike.
Hisense called the references engineering notes. TCL has not responded. LG
issued a statement that did not address the finding, and per RTINGS supplied
firmware 43.22.38 on 1 December 2026 that fixes real content properly.

For anyone who grades or judges motion on a panel, this is the part that
matters: a panel is only useful for work while it transforms a signal the same
way every time, whatever the signal contains. This one varies with the content.
It is the same assumption a colour chart exists to protect, and this is what
happens when a device learns to recognise the reference.

RTINGS has now changed the affected patterns and will keep some parameters
secret. Correct call, and it costs something — the value of that site was that
you could read the method and repeat it.

#displaytech #colourscience #vfx

## X

RTINGS decompiled a shipping LG G6 OLED and found a detector matched to the brightness histogram of its own judder test. Pattern on screen: 24p motion holds almost perfectly. Real 25fps film: judder.

Change the test background from black to a very dark grey and the fix vanishes. Moving the black floor off zero changes the shape of the histogram enough to miss the match. That one modification is what rules out coincidence.

A white square on a black field is a distribution piled at one end with a thin spike at the other. Film never looks like that. Test cards do, which makes it a reliable key.
[image: shot-02.jpg]

And it is cheap to build. Every modern TV already computes a per-frame histogram — tone mapping, local dimming, scene detection all run off it. Matching against it is a few comparisons. The frame-timing path was already written. It opened for one test card.

Samsung's firmware named RTINGS too and got cleared: its judder fix worked on real content. Hisense called the references engineering notes. TCL no comment. LG issued a statement that dodged it, then per RTINGS shipped firmware 43.22.38 on 1 Dec 2026.

If you grade or sign off cadence on a panel, the stake is simple: a display whose motion path shifts with image statistics breaks the assumption the work rests on. RTINGS is now keeping some test parameters secret. Right call, and a real cost.
