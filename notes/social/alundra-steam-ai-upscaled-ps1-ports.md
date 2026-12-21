## LinkedIn

You cannot upscale a sprite, because there is nothing underneath it to recover.

Two PlayStation 1 games turned up on Steam this month — Alundra, made by Matrix
Software in 1997, and Team Buddies, made by Psygnosis in 2000. Neither ever had
an official PC release. Neither original studio is credited on the store page
now. PC Gamer reports that SteamDB showed Matrix Software as Alundra's developer
until a couple of days before the story ran, then the name stopped appearing.
Time Extension traced a since-removed trailer to a studio with no connection to
the rights holders. Kotaku found no AI declaration on a page that visibly has AI
in it. Sony, which holds what is left of Psygnosis, has said nothing.

The provenance is one problem. The craft one is more instructive.

When you upscale a photograph, you are approximating information the lens
recorded and the sensor discarded. When you upscale 1997 sprite work, there is
no such information. 320 pixels across was the artwork. An artist placed a checkerboard of two palette
colours where a gradient was wanted, because a 4-bit palette and composite video
out to a CRT meant the display did the blending. The dither was the shading. A model trained on photographs reads it as
noise and removes it, and hands back a surface nobody drew.

The outline goes the same way. A single-pixel edge is what let a character
separate from the floor at that resolution; softened to three pixels, the read
is gone. Players also report the protagonist drawn in front of a fence that should
occlude him — in a top-down game with no depth buffer, that is a per-tile
priority flag. One bit, set by hand. Invisible until someone walks into a fence.

Reverse-engineering a game whose sources are lost is legitimate work. SNEG
rebuilt Pool of Radiance off retail discs in November and credited the people
whose game it was. The method is the same either way. What differs is whether
you put your name on it.

#gamedev #gameart #preservation

## X

Dithering on the PS1 was a shading technique, not an artefact. A 4-bit palette
and composite video out to a CRT meant the display did the blending. Two PS1
games just turned up on Steam with that dither run through an upscaler.

You cannot upscale a sprite. Upscaling a photo approximates what the sensor
threw away. 1997 sprite work has nothing underneath — 320px across WAS the
artwork. The pixel is the mark itself.

So the model reads hand-placed dither as noise and cleans it. The gradient the
artist was faking disappears. The single-pixel outline that let a character
separate from the floor softens to three, and the read goes with it.

Players report the protagonist drawn in front of a fence that should occlude
him. In a top-down game with no depth buffer that is a per-tile priority flag.
One bit, set by hand, encoding where the foreground starts. Free to carry over
if you know it is there.

Alundra (Matrix Software, 1997) and Team Buddies (Psygnosis, 2000). Neither
studio credited on Steam now. No AI disclosure. Sony silent. PC Gamer, Time
Extension and Kotaku do not agree on who built them.

SNEG rebuilt Pool of Radiance off retail discs with no source code and credited
the original team. Same technical problem, same method. The difference is
whose name goes on the store page.
