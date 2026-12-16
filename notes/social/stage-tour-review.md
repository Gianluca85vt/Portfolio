## LinkedIn

Stage Tour lands tomorrow and the six verdicts I could verify average 8.0 across a three-point spread. That gap is the part worth reading, because the low scores and the high scores are describing the same system.

A rhythm game is a latency product before it is anything else. Between a note leaving the audio buffer and the game deciding whether you hit it, three stages run on three separate clocks: audio playback driven by the hardware, the note's screen position driven by the renderer, and input arriving on its own poll interval. The scoring window has to be measured against audio, because that is the clock the player can hear. Any drift between audio and render reaches the player as a note that looked right and scored wrong.

So when Press Start reports large frame drops, stuttering and crashes, that is not the cosmetic complaint it would be in most genres. Variable frame time in a rhythm game is a scoring error.

The flip side is the feature nearly every reviewer praises: the calibration pass. RedOctane measures the delay between console and television and subtracts it. Correct engineering, and an honest admission that a studio cannot know your display chain. What an offset cannot subtract is jitter. A constant 90ms of lag is arithmetic you can solve once. A frame time that wanders invalidates the number you just measured, the moment the song gets busy.

Compare Fuse Games on Galactic Racer: vehicle tick rate fixed at 60, 60fps as the floor on every platform. Guarantee the interval in the engine rather than measuring around it on a settings screen. It buys no immunity, but it is the decision a timing-critical game is supposed to make early.

The legacy instrument support varies by platform, and that one is less about neglect than about console peripheral certification. Nobody maintains certifications for seventeen-year-old third-party hardware.

#gamedev #performance

## X

Six verdicts for Stage Tour average 8.0 across a three-point spread, 6 to 9. The disagreement is interesting because the top and bottom are describing the same system: timing.

A rhythm game is a latency product. Three stages, three clocks. Audio playback driven by hardware. Note position driven by the renderer. Input on its own poll interval.

The scoring window must be measured against audio, because that is the only clock the player can hear. Drift between audio and render reaches them as a note that looked right and scored wrong.

So Press Start's report of frame drops, stuttering and crashes is not a cosmetic complaint here. In this genre variable frame time is a scoring error. [image: shot-02.jpg]

The praised feature is the calibration pass: measure the console-to-TV delay, subtract it. Good engineering, and an admission a studio can't know your display chain. It cannot subtract jitter.

Constant 90ms lag is arithmetic. A wandering frame time invalidates the offset you just measured as soon as the song gets busy. Fuse Games fixed a 60Hz tick in the engine instead. Different bet, made earlier.
