## LinkedIn

Two reviews of Rayman Legends Retold, filed days apart, point at exactly the same thing and reach opposite conclusions. IGN gave it a 9 and called the visuals striking. Game Informer gave it a 7 and said the original game is buried under them.

Both are right, and the reason is a pipeline decision rather than a taste one.

The 2013 Rayman Legends was drawn, not modelled. UbiArt Framework existed to delete the pipeline: an artist drew a flat vector shape, rigged bones over the drawing, and that drawing was the asset that shipped. The side effect nobody wrote into a design document is that the game taught you one rule in its first minute and never broke it — crisp, saturated, high-contrast paint is floor; soft, desaturated paint is background. A flat shape has no interior shading to confuse you with. You learn that rule in the first world and you are still using it four worlds later, at a sprint, with no time to look.

Ubisoft Milan and Ubisoft Montpellier rebuilt it in Snowdrop as a 2.5D game with real geometry, a camera that moves, and lighting that is calculated rather than painted. That is good rendering, and it deletes the rule. Real geometry has a normal, so it catches light across its own surface: a ledge gets a bright top edge, a mid-tone face, a dark underside, ambient occlusion where it meets anything, a specular highlight that moves with the camera. Background props got the same treatment. The contrast cue that separated floor from scenery is now a cue two objects can share.

Eurogamer's reviewer ties the vaguer visual language directly to collisions reading wrong. Kotaku's says it can be hard to tell which surfaces are jumpable. Neither is describing a bug. The collision is still a plane authored to the 2013 layout, with a rounded, bevelled mesh sitting over it, so the visual edge of a platform and its collidable edge stop being the same pixel.

Six verdicts average 8.5, from 7 to 9. Nobody complains about the level design. That gap is the interesting part of the reception.

#gamedev #3dart #Ubisoft

## X

Two reviews of Rayman Legends Retold, days apart, point at the same thing and disagree completely. IGN: 9, striking visuals. Game Informer: 7, the original is buried under them.

Both readings are defensible, and the reason is in the pipeline.

The 2013 game was drawn, not modelled. UbiArt shipped the artist's flat vector shape as the asset. That gave Legends one visual rule it never broke: crisp saturated paint is floor, soft desaturated paint is background. A flat shape has no interior shading to argue with.

Snowdrop rebuilds it as 2.5D with real geometry and calculated light. A ledge now has a bright top edge, a mid-tone face, a dark underside, AO where it meets anything, a specular that tracks the camera. Good render. One object, many values.

So the contrast cue that used to separate floor from scenery is now a cue that floor and scenery can share. Background props were rebuilt the same way. Eurogamer ties the vaguer visual language straight to collisions reading wrong.

The collision plane is still authored to the 2013 layout. The new mesh is rounded and bevelled on top of it. Visual edge and collidable edge stop being the same pixel, and this is a game that measures jumps in frames.

Six verdicts: 8.5 average, 7 to 9. Not one of them says the level design is worse. The hands agree, the eyes do not — which is the opposite of how remakes usually fail.
