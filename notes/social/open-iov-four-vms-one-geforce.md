## LinkedIn

Nvidia sells GPU partitioning as a licensed feature. On datacentre and workstation boards it is called vGPU, priced per concurrent user, and it rests on SR-IOV — silicon that presents one card as several. GeForce cards do not expose SR-IOV at all.

Open-IOV goes around it from another side. Modern Nvidia GPUs carry a GPU System Processor, and the host driver talks to it by message passing. The project's vgsp module gives every KVM guest its own emulated GSP, so the ordinary signed driver inside the guest — Linux or Windows — sends the messages it always sends and the host answers them. No licence server. No patched guest driver.

Version 1.0.9 shipped on 23 December. The day after, Alexandre Courbot, who co-maintains Nvidia's Nova driver, refused it for the mainline kernel: emulating a firmware interface Nvidia neither documents nor freezes is not something he wants to maintain in kernel space. That argument is reasonable. It also happens to protect a paid feature, which the developer raised.

What interests me more is how unevenly a graphics card comes apart under this thing. Compute scales almost linearly — four guests on an RTX 4090 return 3.87 times the single-guest figure, with a fairness index of 0.993. The display path does not. Three quarters of the 1.0.9 changelog is scanout work, and the payoff quoted is TLB invalidates at 1440p falling from 762 to under twelve.

Even after that, the Turing test sits at a 34 ms median with a 16.1 ms standard deviation. Nearly half the frame again, either way.

So this is a render node, not a workstation. Four containers each holding a quarter of a 5090 for Cycles, OptiX or an NVENC farm is a real and useful thing. Judging animation timing in a viewport that jitters by sixteen milliseconds is not. Scanout is what an emulated GSP works hardest to fake, and interactivity is made of scanout.

One caveat worth more than any score: every number here is the project's own. Nobody outside it has published a reproduction.

#gamedev #vfx #linux

## X

Nvidia sells GPU partitioning as a per-user licence and GeForce cards don't expose SR-IOV at all. Open-IOV gets four VMs onto one RTX 3090 anyway, by giving each guest an emulated GSP. Nvidia's kernel maintainers refused it on 24 December.

How it works: modern Nvidia GPUs have a GPU System Processor the host driver talks to by message passing. vgsp emulates one per KVM guest. The ordinary signed driver inside the VM, Linux or Windows, sends its usual messages and the host answers. No licence server.

The refusal is technical and fair. Alexandre Courbot, co-maintainer of Nvidia's Nova driver: an in-kernel GSP emulator has to chase a firmware interface Nvidia doesn't document and changes at will. Belongs in user space. It stays out-of-tree, as DKMS packages.

The interesting split is in the numbers. Compute scales nearly linearly — four guests on a 4090 return 3.87x the single-guest figure, Jain fairness 0.993. The 5090 does 3.91x at 0.999. Fine shares, evenly handed out.

The display path is another story. 1.0.9 is mostly scanout work: 1 MiB bounce buffer, 32 MiB framebuffer window, dedicated workqueue. Result quoted: TLB invalidates at 1440p from 762 down to 0-12. ~98% of that work was waste before anyone looked.

[image: shot-01.jpg]

Even so, the Turing run sits at a 34 ms median with 16.1 ms deviation. So: render node, yes — four containers on a quarter of a 5090 each for Cycles or NVENC. Workstation viewport, no. Scanout is what the emulated GSP fakes hardest, and interactivity is scanout.

Caveat bigger than any of the scores: every figure originates with the project. No outside reproduction has been published, and the release page calls the code experimental and unaudited. Read them as claims awaiting a result.
