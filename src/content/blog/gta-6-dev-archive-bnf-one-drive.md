---
title: "GTA 6 dev archive: one drive in a French library"
date: 2026-12-08
category: Games
excerpt: Rockstar handed France's national library a drive of GTA 6 development material on 3 December. The sketches will outlive the project files on it.
cover: /img/blog/gta-6-dev-archive-bnf-one-drive/shot-01.jpg
sources:
  - outlet: GamesIndustry.biz
    url: https://www.gamesindustry.biz/rockstar-donates-unique-body-of-gta-6-development-documents-to-national-library-of-france
  - outlet: GamesRadar+
    url: https://www.gamesradar.com/games/grand-theft-auto/gta-6-development-archives-will-be-preserved-at-the-national-library-of-france-alongside-historic-artifacts-from-the-most-famous-artists-of-all-time/
  - outlet: Livres Hebdo
    url: https://www.livreshebdo.fr/article/gta-x-bnf-un-partenariat-inedit
artistView:
  take: "A library taking in development material is new, and the deposit is shaped the way most studio archives are shaped: strongest where the work is flattest. Sketches, briefs and documents are already in a form a reader opens in a century. Project data needs a toolchain that nobody deposited alongside it."
  works:
    - "Pipeline: depositing mid-production material at all is the part that matters. Concept sheets and internal documents are the record of decisions, and the shipped build is the only thing that normally survives a project closing."
    - "Preservation: paper and image files are the cheap half of this. Whatever scans and PDFs are on that drive will still open long after the engine that made the game stops building."
  misses:
    - "Formats: an in-house engine writes scene, rig and material data that only its own build can read, and engine builds are not what a studio hands out. Without the toolchain, those files are bytes with a filename."
    - "Access: consultation on authorisation at a Paris reading room is correct for a research deposit and useless as a teaching resource. The comparison an environment artist would learn from is a greybox beside the shipped level, and that is exactly what stays behind the request form."
draft: true
---

Every studio has the cupboard. Project wraps, the drives come off the floor,
somebody writes a date on a label, and then for about four years nobody opens
it. After that the person who knew what was on it has left, the engine has gone
through three major versions, and the cupboard is a liability on an asset
register. I have watched that clock run down more than once. It is how most of
the record of how games get made quietly stops existing.

On 3 December 2026 Rockstar did something else with its copy. The studio
handed part of the Grand Theft Auto VI creation archive to the Bibliothèque
nationale de France in Paris — internal development documents, sketches,
music, and, per Le Parisien's account that the rest of the coverage is working
from, a hard drive carrying material from midway through production along with
a copy of the game. Xavier de Rosnay of Justice deposited the original score at
the same ceremony. The BnF lit its four towers in the game's colours for it.

Rockstar has not published an inventory, which is worth saying plainly before
anything else here. What is on the drive is known from the library and from one
French newspaper, and the rest of us are reading a press line.

## The library already had the game

<figure>
  <img src="/img/blog/gta-6-dev-archive-bnf-one-drive/shot-01.jpg" loading="lazy" width="1440" height="810" alt="" />
  <figcaption>Bibliothèque nationale de France, site François-Mitterrand. Photo Arthur Weidmann, CC BY-SA, via Wikimedia Commons</figcaption>
</figure>

This is the part that got lost in a week of "GTA next to Voltaire" headlines.
The BnF has been collecting video games since 1992, when French legal deposit
was extended to electronic documents, and the figure the French book trade
press puts on the collection is around twenty-five thousand titles. A copy of
GTA 6 was always going to end up there. It did not need a ceremony.

What the library did not have — what no library has — is the upstream.

A shipped game is a compiled output. It is the answer with the working rubbed
out. You can study it forever and not learn which of the three versions of a
street the team argued about, or that the interior was greyboxed twice, or
which rig got simplified in month thirty because the animation budget moved.
That knowledge lives in source scenes, in blockouts, in the rejected concept
sheets, in commit messages, in a producer's spreadsheet of cuts. Then the
project closes.

Which is why the only reason anyone outside EA has seen a frame of its
cancelled Star Wars projects is that [somebody put a clip of Orca on
Reddit](/blog/orca-leak-ea-star-wars-asset-chain/). Three games shared one
asset lineage, all three died, and a leak was the entire publication history.
A voluntary deposit in a national library is the first time the legitimate
route has been used for anything at this scale.

## A drive is not a shelf

Here is where the technical artist in me starts twitching.

The BnF is extremely good at the problem of keeping a thing readable for four
hundred years, as long as the thing is paper. Ink on rag stock needs a
controlled room and a window. The documents and the sketches on this drive are
in that category too, functionally — a scan is a scan, and a JPEG or a PDF
will still open in 2120 because ten million other institutions depend on those
formats as well.

Production data is a different animal. A scene file from an in-house engine is
readable by exactly one thing: a build of that engine, of roughly the right
version, with the project's own plugins and asset paths wired up. Rockstar
builds GTA on RAGE. RAGE is not something you download. So unless the deposit
includes a toolchain — and nothing in the coverage says it does — the project
files on that drive are a filename and a pile of bytes, preserved perfectly and
openable by nobody.

The physical layer is no kinder. A single spinning or flash drive is the
weakest archival container in professional use, which is why studios that take
this seriously write to tape, and why tape does not save them either: the LTO
roadmap broke backwards compatibility outright, and [an LTO-10 drive will not
read your LTO-9 cartridges](/blog/lto-10-cannot-read-lto-9-tapes/). Nine
generations of being able to read the generation before, and then it stopped.
Every studio with a shelf of tapes found that out by trying.

None of which is an argument against the deposit. It is an argument that the
deposit is the easy half. Migration is the job, it is expensive, it recurs
forever, and the institutions that do it well do it because somebody budgeted
for it in perpetuity. The BnF plausibly has that. Most studios never did.

## Who gets to look

The archive is consultable on authorisation, on site, at the research library.
Reports put researcher access from early 2027. Nothing goes online.

That is the correct handling of material a company still has commercial
interests in, and it also means this is a resource for about forty people.
Running alongside it until 30 December there is a free exhibition in the hall
of the mk2 Bibliothèque cinema, *GTAVI – Création d'un monde*, which from the
descriptions leans on costume and props — the characters' clothing and
accessories, the gallery-friendly end of the material.

I would trade the whole vitrine for twenty greybox screenshots with dates on
them. The thing an environment artist would take from this archive is sequence:
the version of a block before it was readable, the version after, and the note
explaining what changed. That teaches. A jacket in a case does not.

Rockstar's game shipped on 19 November 2026 for PS5 and Xbox Series X|S, and
there is still no announced PC version, which gives the drive in Paris an odd
distinction. Somewhere in a French reading room, from early next year, there
will be a copy of Grand Theft Auto VI that a researcher can request on a form —
and a set of files from the middle of its making that may need a dead build of
a private engine before anybody can see what they say.

---

*Deposit date, contents, access conditions and the exhibition dates from the
BnF's announcement as reported on 3 December 2026 by GamesIndustry.biz,
GamesRadar+ and Livres Hebdo; the hard drive description originates
with Le Parisien. No inventory of the deposit has been published by Rockstar.
The collection figure of roughly 25,000 games is the French book-trade press's
reading of the BnF's own number and is not a count I have been able to verify
against the library directly.*
