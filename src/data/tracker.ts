/**
 * The release tracker: the latest version of each 3D and VFX tool the blog
 * covers, what changed in it, and what to watch for.
 *
 * The growth plan of 5 October named this the lead magnet: nobody keeps one
 * page that answers what every studio asks at every update, and the searches
 * that already find the blog ("what did blender 5.2.1 lts add") say the
 * question is there. Signing up to the newsletter from it is how a reader gets
 * told when it changes.
 *
 * Every fact here comes from a Backdrop article and the sources it cites. The
 * daily writer ADDS an entry when it covers a release (notes/tracker.md); the
 * page shows, for each tool, the newest entry whose article is published, so
 * an entry for a draft waits until the draft is approved. Nothing goes in that
 * the article does not say, and "watch" stays empty rather than guessed.
 */

export type TrackedRelease = {
  /** The tool, as its maker names it. */
  tool: string;
  maker: string;
  version: string;
  status: 'stable' | 'beta';
  /** YYYY-MM-DD: the release, or the beta build the entry describes. */
  date: string;
  /** What changed that matters to someone using it for work. */
  changed: string[];
  /** Limits, caveats and breakages the coverage found. Empty when none were reported. */
  watch: string[];
  /** Our article on it. */
  piece: string;
  /** Outside sources the article relied on. */
  sources: { label: string; url: string }[];
};

export const tracker: TrackedRelease[] = [
  {
    tool: 'UVPackmaster',
    maker: 'glukoz',
    version: '4.0',
    status: 'stable',
    date: '2026-01-19',
    changed: [
      'Dynamic Tiles lets the packer decide how many UV tiles the islands need, instead of being given a tile count up front.',
      'A group layout mode aimed at texture atlases, and a set of texel density operations (Show TD, Set TD) inside the packing tool rather than as a separate measuring pass.',
      'The codebase was refactored, which the developer frames as unblocking features the 3.x architecture could not carry; the heuristic search still runs across the CPU and all GPUs at once, over CUDA or Vulkan.',
    ],
    watch: [
      'Sources disagree on price: CG Channel reported a single-user licence at $53, up $9 on version 3, while the storefront listings show $55 with studio tiers above it.',
      'Supports Blender 2.83 and up on Windows, Linux and macOS; whether the GPU acceleration path is available on macOS is not something this coverage could confirm.',
      'Packing efficiency figures are quoted without a stated margin or texture resolution, and margin is what decides whether a dense sheet survives mipping.',
    ],
    piece: '/blog/uvpackmaster-uv-packing-every-gpu/',
    sources: [
      { label: 'CG Channel', url: 'https://www.cgchannel.com/2026/01/uvpackmaster-4-for-blender-is-out/' },
      { label: 'Digital Production', url: 'https://digitalproduction.com/2026/01/23/uvpackmaster-4-unwraps-a-smarter-way-to-pack/' },
    ],
  },
  {
    tool: 'ZibraGDS',
    maker: 'Zibra AI',
    version: '1.0',
    status: 'stable',
    date: '2026-12-04',
    changed: [
      'Compress and Decompress nodes now run inside Houdini, reading and writing the .gdsm format, so a sequence compressed in the graph plays back in Unreal Engine without a separate export step.',
      'Rigid-body pieces can be stored as transforms rather than as repeated geometry, which is how an RBD solve behaves in the first place and cuts what a destruction cache costs on disk.',
      'Zibra quotes up to 5x faster compression and 3x faster decompression than version 0.7, and up to 92% off animated geometry.',
    ],
    watch: [
      'Windows only, on both the Houdini and Unreal sides, which rules out Linux render farms.',
      'The Unreal plugin covers 5.3 to 5.8 and the Houdini plugin covers Houdini 20 to 22; no UE6 path has been stated.',
      'Licensing is per seat, and the speed and ratio figures are vendor-reported rather than independently measured.',
      'Forward compatibility of .gdsm files is a vendor promise attached to the LTS badge, not a demonstrated property.',
      'Sources disagree on the release date: CG Channel puts the Windows launch at 4 December 2026, while Zibra announced it on 11 December.',
    ],
    piece: '/blog/zibragds-1-0-houdini-unreal-no-export/',
    sources: [
      { label: '80 Level', url: 'https://80.lv/articles/zibragds-1-0-tackles-the-handoff-between-houdini-and-unreal-engine/' },
      { label: 'CG Channel', url: 'https://www.cgchannel.com/2026/12/film-quality-simulation-in-real-time-zibragds-1-0-debuts-at-siggraph-asia/' },
    ],
  },
  {
    tool: 'Substance 3D Painter',
    maker: 'Adobe',
    version: '12.2',
    status: 'stable',
    date: '2026-10-21',
    changed: [
      'The baking cage distance can be painted directly onto the low-poly mesh, per pixel with a brush or across a whole sub-object with Polygon Fill, instead of only a global distance or an imported cage mesh.',
      'Polygon Fill gains Rectangular Marquee, Polygon Loop and Partial Polygon Loop selection modes, plus a Visible Polygons Only option that stops a rectangular drag selecting through to the far side of the mesh.',
      'Order Independent Transparency improves viewport rendering where low-opacity materials such as glass and ice overlap; a Texture Set Highlighter lights up the geometry belonging to a set on hover.',
    ],
    watch: [
      'The painted cage is a Painter asset and does not travel in an FBX, so pipelines that bake in Marmoset Toolbag, xNormal or an in-house baker get none of it.',
      'A painted cage is stored against the UV layout rather than the topology, so re-unwrapping an asset displaces the offsets.',
      'As of 22 October only 80.lv had covered the release, and the Texture Set Highlighter appears in that write-up alone.',
    ],
    piece: '/blog/substance-painter-12-2-cage-painting/',
    sources: [
      { label: '80.lv', url: 'https://80.lv/articles/substance-3d-painter-12-2-lets-artists-paint-baking-cages-directly-on-models/' },
      { label: 'Adobe Experience League', url: 'https://experienceleague.adobe.com/en/docs/substance-3d-painter/using/release-notes/version-12-1' },
    ],
  },
  {
    tool: 'Bento UV',
    maker: 'AlexAGC Tools',
    version: 'Open Beta',
    status: 'beta',
    date: '2026-12-08',
    changed: [
      'A standalone native C++20 UV unwrapper and packer that runs the solve on the GPU: Live SLIM and ARAP relax, a Live Wire tool for drawing seams, and Rectify for straightening trim strips.',
      'The packer works to concave island outlines rather than their bounding boxes.',
      'One-click live bridges send geometry to and from Blender 3.0 and up, Maya, 3ds Max and ZBrush over GoZ, which skips the FBX round trip on dense meshes.',
      'Aimed at heavy geometry — dense scans, raw sculpts and Nanite assets — with a stress test quoted at 20 million triangles.',
    ],
    watch: [
      'Every performance figure, including the 20 million triangle stress test, is the developer\'s own; no independent benchmark had been published as of 10 December 2026.',
      'Free for personal and commercial work only until 15 January 2027, when the beta expires and v1.0 becomes a paid product on terms not yet announced.',
      'The build is unsigned, so Windows SmartScreen flags it as an unrecognised app.',
      'Otherwise offline-first, but it needs a brief internet connection every few days to check the beta expiry date.',
      'The site lists Windows and Linux; the announced beta download is the Windows build.',
    ],
    piece: '/blog/bento-uv-gpu-unwrapper-beta/',
    sources: [
      { label: 'BlenderNation', url: 'https://www.blendernation.com/2026/12/08/bento-uv-standalone-gpu-uv-unwrapper-packer-with-a-1-click-blender-bridge-free-open-beta/' },
      { label: 'Polycount', url: 'https://polycount.com/discussion/239616/open-beta-bento-uv-standalone-gpu-uv-unwrapper-packer-live-bridges-blender-maya-3ds-max-zbrush' },
    ],
  },
  {
    tool: 'RizomUV',
    maker: 'Rizom-Lab',
    version: '2027.0',
    status: 'stable',
    date: '2026-10-08',
    changed: [
      'A headless mode runs the scripting surface with no interface, reporting through console output and exit codes, for batch jobs, automated builds and render-farm work.',
      'Python replaces Lua as the default scripting language, and RizomUVLink now works on every platform rather than Windows only.',
      'Align Borders straightens island borders along the U and V axes during Unfold or Optimize; Live Update recalculates an island as soon as an edge constraint changes.',
      'Islands can be processed in parallel, the Scene Outliner spans objects, materials and polygon groups, large FBX scenes load partially, and there are texture-budget controls.',
    ],
    watch: [
      'The "up to five times faster" Optimize figure is Rizom-Lab\'s own, applies to large islands, and no independent measurement has been published.',
      'Nothing in the release places seams, so an unattended job starts from a mesh that already carries its cuts.',
    ],
    piece: '/blog/rizomuv-2027-headless-mode-python/',
    sources: [
      { label: '80.lv', url: 'https://80.lv/articles/rizomuv-2027-introduces-faster-unfolding-live-updates-full-ui-customization/' },
      { label: 'CGChannel', url: 'https://www.cgchannel.com/2026/10/rizom-lab-releases-rizom-uv-2027-0/' },
    ],
  },
  {
    tool: 'Tripo',
    maker: 'Tripo AI',
    version: 'P2.0',
    status: 'stable',
    date: '2026-09-21',
    changed: [
      'Generates quad-dominant meshes natively, rather than triangulating and leaving retopology to a separate pass.',
      'Quad output runs 500 to 25,000 faces; triangle output runs 500 to 50,000. Choosing quads halves the face ceiling.',
      'Adds several variants per prompt and a Mesh Edit mode over the August P2.0 Preview, which produced triangles only.',
    ],
    watch: [
      'The output is described as quad-dominant, not pure quad, so some triangles remain in the mesh.',
      'At 25,000 quad faces the budget suits props and set dressing; a hero character head can use most of it on its own.',
      'The quad percentages and the part-separation claim are the maker\'s own, reported by the trade press; no independent test has been published.',
    ],
    piece: '/blog/tripo-p2-native-quad-meshes-face-cap/',
    sources: [
      { label: 'VoxelMatters', url: 'https://www.voxelmatters.com/tripo-ai-launches-p2-0-model-to-generate-native-quad-meshes-for-production-pipelines/' },
      { label: '3Dnatives', url: 'https://www.3dnatives.com/de/tripo-ai-sammelt-3-milliarden-yuan-3d-modellgenerator-23092026/' },
    ],
  },
  {
    tool: 'Cinema 4D',
    maker: 'Maxon',
    version: '2026.4',
    status: 'stable',
    date: '2026-09-30',
    changed: [
      'A Model Context Protocol server built in, so Claude Desktop or ChatGPT can drive Cinema 4D in words.',
      'Authentication on the connection, permission groups for which tools the assistant may call, separate controls for Python, and a local audit log.',
    ],
    watch: [
      'The MCP server is off after install and runs on your own machine; reaching another machine on the network is a second, separate opt-in.',
    ],
    piece: '/blog/cinema-4d-2026-4-mcp-server/',
    sources: [
      { label: 'CG Channel', url: 'https://www.cgchannel.com/2026/09/maxon-releases-cinema-4d-2026-4-with-a-new-mcp-server/' },
      { label: 'DEVELOP3D', url: 'https://develop3d.com/visualisation/cinema-4d-mcp-server/' },
    ],
  },
  {
    tool: 'Mari',
    maker: 'Foundry',
    version: '8.0 beta 2',
    status: 'beta',
    date: '2026-09-24',
    changed: [
      'A Hex Tile node that breaks up texture repetition on a hexagonal grid, plus a Tri-Planar Tiled node and a Compare node for A/B wipes.',
      'Over fifty new nodes across the 8.0 cycle, most of them small maths operations.',
    ],
    watch: [
      'Still an open beta, with no stable date; CG Channel estimates three to six months.',
      'Priced at $86 a month or $689 a year for an individual when the beta was announced.',
    ],
    piece: '/blog/mari-8-hex-tile-node/',
    sources: [{ label: 'CG Channel', url: 'https://www.cgchannel.com/2026/09/foundry-releases-mari-8-0-in-open-beta/' }],
  },
  {
    tool: 'ArmorPaint',
    maker: 'Lubos Lenco',
    version: '1.0 (26.09)',
    status: 'stable',
    date: '2026-09-03',
    changed: [
      'The first 1.0, after eight years of early access.',
      'Builds for Windows, Linux, macOS, iOS, Android and WebAssembly, painting on the GPU through Direct3D 12, Vulkan and Metal.',
    ],
    watch: ['The source stays free under zlib; the ready-made binaries cost $19.'],
    piece: '/blog/armorpaint-1-0-eight-years-six-build-targets/',
    sources: [],
  },
  {
    tool: 'tyFlow',
    maker: 'Tyson Ibele',
    version: '2.100',
    status: 'stable',
    date: '2026-09-02',
    changed: [
      'A PhysX Vehicles operator: chassis, wheels, suspension and tyre model driven by PhysX in the same flow graph as particles and rigid bodies.',
      'The usual round of Inferno improvements.',
    ],
    watch: [],
    piece: '/blog/tyflow-2-100-physx-vehicles-3ds-max/',
    sources: [],
  },
  {
    tool: 'Marvelous Designer',
    maker: 'CLO Virtual Fashion',
    version: '2026.1',
    status: 'stable',
    date: '2026-08-24',
    changed: [
      'A Seamline Ripping Tool that tears a garment along a seam, the way real fabric fails.',
      'Brush Pinching and a Pinching Simulation Override, for shaping cloth by hand while the simulation runs.',
    ],
    watch: [],
    piece: '/blog/marvelous-designer-2026-1-seamline-ripping-tool/',
    sources: [],
  },
  {
    tool: 'Nuke',
    maker: 'Foundry',
    version: '17.1 beta',
    status: 'beta',
    date: '2026-08-21',
    changed: [
      'Basic relighting for Gaussian splats: Direct, Point and Spot lights rendered through the updated SplatRender node.',
      'A GeoSequencer node that turns a splat sequence into an animatable USD stream, .splat export, and a 3D viewer on Hydra 2.0.',
    ],
    watch: [
      'The relighting needs no normals or position data, because a splat has none: expect an approximation, not light falling on real geometry.',
    ],
    piece: '/blog/nuke-17-1-gaussian-splat-relighting/',
    sources: [
      { label: 'CG Channel', url: 'https://www.cgchannel.com/2026/08/foundry-releases-nuke-17-1/' },
      { label: 'Radiance Fields', url: 'https://radiancefields.com/nuke-17.1-open-beta-adds-dynamic-gaussian-splats-and-basic-relighting' },
    ],
  },
  {
    tool: 'Blender',
    maker: 'Blender Foundation',
    version: '5.2 LTS',
    status: 'stable',
    date: '2026-07-14',
    changed: [
      'Long-term support until July 2028.',
      'Colour management: HDR output, ACES 1.3 and 2.0, and an ACEScg or Rec.2020 working space.',
      'Cycles: an unbiased null-scattering method for volumes, faster GPU volume sampling, adaptive subdivision out of experimental, thin-film interference on metals.',
    ],
    watch: [],
    piece: '/blog/blender-5-2-lts-what-changed/',
    sources: [],
  },
  {
    tool: 'Blender',
    maker: 'Blender Foundation',
    version: '5.3 beta',
    status: 'beta',
    date: '2026-10-12',
    changed: [
      'The LoopTools operators are rewritten from scratch in C++ and moved into core, so they no longer need enabling as an add-on: To Circle, Space Edge Loops Evenly, Flatten, To Curve and Relax, with GStretch renamed To Annotation.',
      'Blender\'s tracker task gives the reason as LoopTools being the most downloaded add-on, at roughly 1.5 million downloads, and the port as an opportunity to fix long-standing bugs.',
      'The release notes attribute the C++ rewrite to improved performance, which lands on the dense retopology meshes where the Python per-vertex loops were the cost.',
    ],
    watch: [
      'Relax becomes contextual: the LoopTools algorithm in vertex and edge mode, Blender\'s own Smooth in face mode. One menu entry, two behaviours.',
      'The port is staged across releases and the sources disagree on which operators are native in which build: blender.org\'s 5.2 LTS page is reported to list three as built in to 5.2, while the 5.3 notes describe the same three as now native. Check the build you are running.',
    ],
    piece: '/blog/blender-5-3-looptools-native-cpp/',
    sources: [
      { label: 'BlenderNation', url: 'https://www.blendernation.com/2026/10/12/all-loop-tools-now-native-in-blender-5-3/' },
      { label: 'Blender Projects', url: 'https://projects.blender.org/blender/blender/issues/153880' },
    ],
  },
  {
    tool: 'Blender',
    maker: 'Blender Foundation',
    version: '5.3',
    status: 'stable',
    date: '2026-11-11',
    changed: [
      'Gaussian splats import natively from PLY and SPZ as a tagged PointCloud, and render in Workbench solid mode, EEVEE and Cycles with no add-on.',
      'Geometry Nodes gains an Import SPZ node and a Set Point Cloud Type node, so a capture can be a procedural input rather than a baked object.',
      'Cycles gains DLSS 4.5 Ray Reconstruction as a denoiser option alongside OptiX; native dispersion lands in the Principled BSDF; the LoopTools operators are now core C++.',
    ],
    watch: [
      'No splat export in 5.3: neither PLY nor SPZ writes, and there is no built-in splat to mesh conversion, so a capture cannot be handed on as geometry from Blender alone.',
      'Apply Transform does not handle the splat scale, rotation and spherical harmonics attributes.',
      'Most splat authoring tools work in sRGB while Blender works linear, and the release notes say the mismatch can cause rendering inaccuracies. Splat viewport performance is still being optimised.',
      'Per the release coverage, the Vulkan backend becomes the default on Windows and Linux. Blender.org was unreachable from the writing environment, so confirm the exact feature list and the glTF splat import route in the build you download.',
    ],
    piece: '/blog/blender-5-3-gaussian-splats-native/',
    sources: [
      { label: '80 Level', url: 'https://80.lv/articles/blender-5-3-has-finally-arrived/' },
      { label: 'Radiance Fields', url: 'https://radiancefields.com/blender-5.3-will-bring-native-3d-gaussian-splat-import-and-rendering' },
      { label: 'heise online', url: 'https://www.heise.de/en/news/Blender-5-3-imports-and-edits-Gaussian-Splats-11520011.html' },
    ],
  },
  {
    tool: 'Maya',
    maker: 'Autodesk',
    version: '2027.3',
    status: 'stable',
    date: '2026-11-19',
    changed: [
      'An MCP server, in tech preview, lets external MCP clients drive Maya; the coverage names Claude and ChatGPT as examples. It runs on the local machine with token-based authentication.',
      'The built-in Autodesk Assistant moves from inspecting a scene to changing it. Read-write access is off by default, the Assistant previews what it intends to run and waits for an Allow click, and each agent action can be undone as a single step.',
      'Ships with MtoA 5.6.4, which adds an Accelerated Mode for the Arnold viewport, for lookdev and lighting without a separate render window.',
      'A pointValues node arrives for the Dynamic Geometry Attributes workflows.',
    ],
    watch: [
      'The MCP server and the agentic Assistant features are a tech preview, included with a Maya subscription; per the reporting the external agent itself is the artist’s own expense.',
      'No audit log of agent actions is described in any write-up found, which is the record a facility needs when a publish goes wrong.',
      'Autodesk’s blog, help and press hosts were all unreachable from the writing environment, so confirm the exact feature list against the release notes in the build you download.',
    ],
    piece: '/blog/maya-3ds-max-2027-3-mcp-servers/',
    sources: [
      { label: 'CG Channel', url: 'https://www.cgchannel.com/2026/11/autodesk-releases-maya-2027-3-with-new-agentic-ai-features/' },
      { label: 'Animation World Network', url: 'https://www.awn.com/news/autodesk-adds-agentic-ai-and-mcp-servers-maya-and-3ds-max' },
      { label: 'Digital Production', url: 'https://digitalproduction.com/2026/11/20/maya-3ds-max-mcp-arnold-viewport/' },
    ],
  },
  {
    tool: '3ds Max',
    maker: 'Autodesk',
    version: '2027.3',
    status: 'stable',
    date: '2026-11-19',
    changed: [
      'An MCP server, in tech preview, lets external MCP clients read and change the 3ds Max scene; Autodesk names Claude and Cursor as examples. It runs locally with token-based authentication.',
      'The Autodesk Assistant can now edit scenes as well as inspect them, with read-write off by default, a preview-then-Allow approval step, and one undo step per agent action.',
      'Arnold can be used as a viewport renderer instead of running in a separate ActiveShade window.',
      'Gaussian splat work is listed for this release, including 4D Gaussian splat sequence loading and PLY export, plus new point object types and a Dead Vertices option in the Mesh Cleaner.',
    ],
    watch: [
      'The write-ups disagree on how far the splat support goes: one reading of Autodesk’s help page has splats drawing in the viewport through a splat shader with their real colours, another describes PLY import and export and import segmentation without viewport display. Confirm against the release notes before planning a pipeline around it.',
      'The MCP server and the agentic Assistant features are a tech preview, included with a 3ds Max subscription; per the reporting the external agent itself is the artist’s own expense.',
      'No audit log of agent actions is described in any write-up found.',
      'Autodesk’s blog, help and press hosts were all unreachable from the writing environment, so every feature here is as reported rather than as read.',
    ],
    piece: '/blog/maya-3ds-max-2027-3-mcp-servers/',
    sources: [
      { label: 'CG Channel', url: 'https://www.cgchannel.com/2026/11/autodesk-releases-3ds-max-2027-3/' },
      { label: 'Animation World Network', url: 'https://www.awn.com/news/autodesk-adds-agentic-ai-and-mcp-servers-maya-and-3ds-max' },
      { label: 'Digital Production', url: 'https://digitalproduction.com/2026/11/20/maya-3ds-max-mcp-arnold-viewport/' },
    ],
  },
  {
    tool: 'FFmpeg',
    maker: 'FFmpeg project',
    version: '9.1',
    status: 'stable',
    date: '2026-11-20',
    changed: [
      'A new fruc_vulkan filter does frame rate up-conversion on Nvidia optical flow hardware through the VK_NV_optical_flow Vulkan extension: the GPU returns motion vectors and an FFmpeg Vulkan compute shader warps and blends the in-between frames. Useful for bringing a 24fps turntable or playblast up for review without a vendor SDK.',
      'apv_encode_vulkan, the first Vulkan encoder for the intra-only APV professional codec, merged in July 2026. Vulkan APV decoding had landed earlier in the year, so capture and mastering in APV can now run encode and decode on the GPU.',
    ],
    watch: [
      'Reports put fruc_vulkan at Ampere (RTX 30) and newer, while Nvidia\u2019s own Optical Flow SDK documentation places the hardware accelerator in every GPU from Turing onward. The sources do not reconcile this, so RTX 20 owners should test before planning around it.',
      'The filter needs a driver exposing VK_NV_optical_flow, an FFmpeg built with Vulkan support, a compute queue and an optical flow queue, and VK_KHR_maintenance9.',
      'Interpolated frames are inferred, not rendered. Cuts, baked motion blur, alpha-heavy geometry and burned-in overlays are the documented weak spots, so this belongs in previs and review rather than in a deliverable.',
      'phoronix.com, ffmpeg.org and heise.de were all unreachable from the writing environment, so the feature list here is as reported rather than as read from the changelog.',
    ],
    piece: '/blog/ffmpeg-9-1-nvidia-gpu-frame-interpolation/',
    sources: [
      { label: 'Phoronix', url: 'https://www.phoronix.com/news/FFmpeg-9.1-Released' },
      { label: 'heise online', url: 'https://www.heise.de/en/news/FFmpeg-9-1-adds-frames-with-help-from-an-Nvidia-GPU-11532651.html' },
    ],
  },
  {
    tool: 'Rumba',
    maker: 'Mercenaries Engineering',
    version: '3.0',
    status: 'stable',
    date: '2026-12-17',
    changed: [
      'A modular procedural rigging framework now lives inside the animation workspace, so characters can be rigged in the same application the animators work in. Until now the rig was built in Maya and exported to Rumba through the mtorba plugin, which put every rig fix on a re-export and re-sync round trip.',
      'Reported from the beta announcement: a visual node editor, a node library folded into the existing Library panel, layered reference editing with its own viewer, rig templates and examples, and vertex-level selection for sculpting.',
      'mtorba covers more Maya nodes, including mathematical operations, colour correction, skinning and curve functionality, so existing Maya rigs keep coming across.',
    ],
    watch: [
      'The Unreal Engine Live Link is labelled beta, and it is one-way: it writes a Geometry Cache, so the engine receives baked deformed meshes and shot-specific deformation rather than the rig or its controls. Usable for layout, lighting and cinematics, not for posing in-engine.',
      'Windows and Linux only. No macOS build.',
      'Licensing as reported is a free non-commercial licence plus commercial plans and perpetual licensing options. Current commercial pricing could not be confirmed; the last dated figures are CG Channel\u2019s from February 2023, when Rumba was rental-only at \u20ac200/year Freelance (one per facility or project) and \u20ac600/year Studio. Treat those as history.',
      'Rig content is a partnership rather than shipped library: rigging artist Ramon Arango\u2019s M-rigs are to be sold to Rumba users through his Gumroad shop.',
      'Mercenaries Engineering\u2019s own site and digitalproduction.com were both unreachable from the writing environment, so every feature here is as reported rather than as read from the release notes.',
    ],
    piece: '/blog/rumba-3-0-rigging-leaves-maya/',
    sources: [
      { label: 'CG Channel', url: 'https://www.cgchannel.com/2026/12/mercenaries-engineering-adds-character-rigging-to-rumba-3-0/' },
      { label: 'Digital Production', url: 'https://digitalproduction.com/2026/12/17/rumba-3-0-procedural-rigging-unreal-live-link/' },
    ],
  },
  {
    tool: 'Reevee',
    maker: 'Chris Weiler',
    version: '0.1.3',
    status: 'beta',
    date: '2026-12-30',
    changed: [
      'A new independent renderer for animated Blender scenes, written in Rust and Metal and running only on Macs with Apple chips. It installs as a Blender add-on, is selected in Render properties and renders with F12; the 3D viewport keeps showing EEVEE output while Reevee writes frames to disk.',
      'On the author\u2019s own film \u2014 87 shots, 11,242 frames at 2560x1440 and 16 samples a pixel, on an M3 Max with a 40-core GPU and 48 GB \u2014 EEVEE in Blender 5.2.2 took 4 h 29 min and Reevee took 44.2 minutes, 1.43 s a frame against 0.24 s. The experimental --tween 16 flag, which fully draws every sixteenth frame and fills the rest from neighbours, brought that to 26.1 minutes.',
      'Four releases in seven days: 0.1.0 on 24 December 2026, then 0.1.1 on the 26th (bug fixes, up to about 40% lower memory use in large scenes, macOS floor raised to 15), 0.1.2 on the 27th (smoother soft sun shadows on brick and plaster) and 0.1.3 on the 30th (opt-in faster lighting for shots with large moving objects).',
    ],
    watch: [
      'Apple silicon only, macOS 15 or later, and Blender 5.2 for the add-on workflow. The author has tested on one machine, an M3 Max; M1 and M2 are expected to work with slower ray tracing and nobody has confirmed it.',
      'Not supported: volumes, hair, subsurface scattering, caustics and displacement. Motion blur applies to the camera only, not to moving objects. Point and spot lamps render invisible, where EEVEE and Cycles draw them as bright balls. Video file output is absent, and .blend files cannot be opened directly.',
      'Rooms render about 12 to 14% darker than a Cycles reference at the default three bounces; --bounces raises this at a cost. A closed mesh is lit inside only if a camera stands in it or one of its faces is glass, transparent or single-sided, so other closed shells get no interior light. The log names every mesh treated as a room.',
      'Memory is the practical gate: one shot peaks as high as 16 GB and two at once up to 32 GB, so a 16 GB Mac cannot render the largest shots at 1440p. The benchmark above used the two-shots-at-once mode against a single-process EEVEE, and Blender export time is excluded.',
      'MIT licensed, except the exporter and add-on folders, which use Blender\u2019s Python API and are GPL-3.0-or-later. The project is independent and not affiliated with Blender or the Blender Foundation.',
      'Only BlenderNation has covered the release so far; every figure here comes from the project\u2019s own repository and release notes and has not been independently verified.',
    ],
    piece: '/blog/reevee-renderer-6x-faster-than-eevee/',
    sources: [
      { label: 'BlenderNation', url: 'https://www.blendernation.com/2026/12/30/reevee-a-new-renderer-written-in-rust-and-metal/' },
      { label: 'Reevee project repository', url: 'https://github.com/Lacuno/reevee' },
    ],
  },
];
