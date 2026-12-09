## LinkedIn

Jagex has RuneScape running on Vulkan in an open beta, and the brief for that work is that nobody should be able to tell.

That is the part I find interesting. A renderer swap on a live game is a parity exercise before it is anything else. Twenty-five years of assets in Gielinor were authored by people looking at an OpenGL frame, and a lot of what they authored is a reaction to how that frame came out. A texture pushed a shade darker because the old blend looked washed. A particle that reads correctly only because of a sorting order nobody wrote down. An alpha-tested fence that has been fine for a decade and shimmers the moment something changes about how it gets sampled.

None of that lives in a design document. It lives in the files, and the only way to find it is for a human to stand in the same spot in both clients and look.

Jagex's stated reason for moving is specific rather than vague: OpenGL's threading model is behind the stutter players have complained about for years, and OpenGL 4.6 was the last version of the spec, back in 2017. Vulkan buys lower CPU overhead, real multi-threaded submission and faster streaming. The goals are frame times, not pixels.

Two decisions I would defend. Shipping it as an opt-in Graphics Mode with OpenGL left in the box, because the old path is also your reference image — studios that delete the old backend end up arguing from memory about what a scene used to look like. And aiming at stutter instead of average frame rate, because in a crowded city the frame you notice is the slow one.

The awkward part comes next. Vulkan gives the engine access to hardware ray and path tracing, and Jagex wants to use it for RuneScape's indirect lighting. Real bounce light would change how that world feels, and some of the charm people are attached to is the absence of global illumination. The roadmap talks about capability. The document I want to read is the one about art direction.

#gamedev #graphics #Vulkan

## X

Jagex has RuneScape running on Vulkan in an open beta. The brief for a renderer swap on a live MMO: nobody should be able to tell. Easily the least glamorous job in graphics.

Why they moved, in Jagex's own words: OpenGL's threading model is behind years of stuttering. One context owns the GPU, work from other threads queues behind it, and a world streaming geometry while you run hitches exactly when you notice.

Also: OpenGL 4.6 shipped in 2017 and the spec stopped there. Vulkan 1.0 landed Feb 2016 and is where new hardware features go. RuneScape's NXT client was born onto a backend already at the end of its life.

Making Vulkan draw Gielinor is the fun part. The long part is making it draw Gielinor wrong in all the same ways. 25 years of assets authored against one backend's quirks — a dark texture compensating for a washed blend, a particle that reads only because of a sort order nobody documented.

OpenGL stays as the default and the fallback. That keeps a reference renderer alive, which matters more than it sounds: you can put the two side by side instead of arguing from memory about how a scene used to look.
[image: shot-01.jpg]

Then the tension. Vulkan opens up hardware path tracing, and Jagex wants it for indirect lighting. Varrock's flat, stagey light IS the memory people have of that place. Capability is on the roadmap. Art direction isn't, yet.
