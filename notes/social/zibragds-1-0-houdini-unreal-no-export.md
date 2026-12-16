## LinkedIn

A fractured building is cheap to simulate and expensive to keep. That is the bit the destruction tutorials skip.

The sim runs overnight, somebody signs it off, and then you look at the cache: a geometry sequence where every frame on disk carries a fresh copy of every chunk of concrete, because the format has no notion that the chunks are the same chunks in new positions. Four hundred pieces across three hundred frames and you are holding a hundred and twenty thousand meshes that are really four hundred meshes and a pile of matrices.

Zibra AI shipped ZibraGDS 1.0 in early December, their first release badged long-term support, and the change I care about is not the compression ratio on the box. It is where the compression now happens. There are Compress and Decompress nodes inside Houdini writing their .gdsm format, and a sequence compressed in the graph plays back in Unreal Engine with no separate export. The cache stops being a folder on a share and becomes an output of the network that produced it. Anyone who has chased a destruction shot through three rounds of notes knows which of those two things breaks.

Second thing, further down the feature list: rigid pieces can be stored as transforms instead of repeated geometry. Which is what an RBD solve actually is — the shard never deforms, only its matrix changes. Every studio works this out eventually and writes its own exporter, and that exporter becomes somebody's unpaid second job for five years. Having it as a node removes a recurring one.

What I would check before buying in: the Unreal plugin covers 5.3 to 5.8, and UE6 is being rebuilt in public with Blueprints and the Actor framework out. A product whose promise is that your cache keeps opening is making a long bet on a runtime with a cliff in front of it. It is Windows only too, which writes off Linux farms, and farms are where sims get cached.

The speed figures (5x compression, 3x decompression versus 0.7) are vendor numbers. Worth saying.

#houdini #vfx #gamedev

## X

ZibraGDS 1.0 is out, and the useful change is where the compression lives: Compress and Decompress nodes inside Houdini, writing .gdsm, playing back in Unreal with no separate export step.

Why that matters: a destruction cache in a plain geometry sequence re-writes every chunk of concrete on every frame. 400 pieces x 300 frames = 120,000 meshes on disk that are really 400 meshes and a lot of matrices.

1.0 can store rigid pieces as transforms instead of repeated geometry. Which is the honest description of an RBD solve — the shard doesn't deform, only its matrix changes. Most studios hand-roll this exporter once and then maintain it forever.

Specs: Unreal 5.3-5.8, Houdini 20-22, Windows only, per seat. Zibra quotes up to 5x faster compression and 3x faster decompression vs 0.7. Vendor figures, not measured here.

[image: shot-01.jpg]

The caveat I keep circling: a plugin pinned to the 5.x branch, promising your files keep opening, while UE6 drops Blueprints and the Actor framework. The format outliving the plugin is the outcome that matters, and nothing in the announcement covers it.
