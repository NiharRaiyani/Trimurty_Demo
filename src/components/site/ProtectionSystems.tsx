import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import wallImg from "@/assets/wall-cinematic.jpg";
import cabin from "@/assets/cabin.jpg";
import room from "@/assets/room.jpg";
import fence from "@/assets/fence.jpg";
import panels from "@/assets/panels.jpg";

const systems = [
  { n: "01", verb: "Protect the", noun: "Boundary", product: "Compound Walls", img: wallImg, h: "Up to 12 ft tall, single-pour RCC panels with H-section posts." },
  { n: "02", verb: "Protect the", noun: "Entrance", product: "Security Cabins", img: cabin, h: "Modular precast cabins, wired and ready in 48 hours on site." },
  { n: "03", verb: "Protect the", noun: "Workforce", product: "Precast Rooms", img: room, h: "Ready-made rooms for site office, storage and labour quarters." },
  { n: "04", verb: "Protect the", noun: "Perimeter", product: "Fencing Systems", img: fence, h: "Concrete-post fencing with mesh or barbed crown options." },
  { n: "05", verb: "Protect the", noun: "Future", product: "Ready-Made Structures", img: panels, h: "Custom precast modules manufactured at our Dadri facility." },
];

export function ProtectionSystems() {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!root.current) return;
    const mm = gsap.matchMedia();
    mm.add("(min-width: 1024px)", () => {
      const ctx = gsap.context(() => {
        const track = root.current!.querySelector<HTMLElement>(".sys-track")!;
        gsap.to(track, {
          x: () => -(track.scrollWidth - window.innerWidth + 40),
          ease: "none",
          scrollTrigger: {
            trigger: root.current,
            pin: true,
            scrub: 1,
            end: () => "+=" + (track.scrollWidth - window.innerWidth),
          },
        });
      }, root);
      return () => ctx.revert();
    });
    return () => mm.revert();
  }, []);

  return (
    <section
      id="systems"
      ref={root}
      className="relative bg-background overflow-hidden lg:h-[100svh]"
    >
      <div className="lg:h-full lg:flex lg:items-center">
        <div className="sys-track flex gap-5 px-5 md:px-10 lg:px-0 lg:pl-10 pt-20 pb-20 lg:py-0 lg:w-max lg:items-center">
          {/* Intro slide — replaces the stacked heading on desktop */}
          <div className="hidden lg:flex shrink-0 w-[42vw] xl:w-[36vw] h-[72svh] flex-col justify-between pr-10">
            <p className="eyebrow">
              <span className="text-highlight">03 /</span> Protection Systems
            </p>
            <div>
              <h2 className="h-display text-[56px] xl:text-[72px]">
                Five systems.<br /><span className="text-highlight">Five layers</span> of protection.
              </h2>
              <div className="mt-6 h-px w-16 bg-highlight" />
              <p className="mt-6 max-w-md text-sm text-muted-foreground">
                Scroll horizontally — each system locks a different edge of your property into place.
              </p>
            </div>
          </div>

          {/* Mobile heading */}
          <div className="lg:hidden w-full px-1 mb-2">
            <p className="eyebrow">
              <span className="text-highlight">03 /</span> Protection Systems
            </p>
            <h2 className="h-display mt-3 text-[36px] md:text-[56px]">
              Five systems.<br /><span className="text-highlight">Five layers</span> of protection.
            </h2>
          </div>

          {systems.map((s) => (
            <article
              key={s.n}
              className="group relative w-[78vw] sm:w-[58vw] md:w-[42vw] lg:w-[30vw] xl:w-[26vw] h-[68svh] sm:h-[70svh] lg:h-[72svh] shrink-0 overflow-hidden border border-border bg-card"
            >
              <img
                src={s.img}
                alt={s.product}
                className="absolute inset-0 h-full w-full object-cover transition-transform duration-[1.4s] group-hover:scale-105"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background via-background/30 to-transparent" />
              <div className="absolute inset-x-0 top-0 flex justify-between p-5 md:p-7">
                <span className="font-mono text-highlight text-[12px] tracking-[0.3em]">{s.n}</span>
                <span className="font-mono text-muted-foreground text-[10px] tracking-[0.22em] uppercase">System</span>
              </div>
              <div className="absolute inset-x-0 bottom-0 p-5 md:p-7">
                <div className="font-mono text-[10px] tracking-[0.28em] uppercase text-highlight">{s.verb}</div>
                <h3 className="h-display text-[32px] md:text-[44px] mt-1">{s.noun}</h3>
                <div className="mt-3 h-px w-12 bg-highlight" />
                <div className="mt-3 text-sm text-foreground/80">{s.product}</div>
                <p className="mt-2 text-sm text-muted-foreground max-w-sm">{s.h}</p>
              </div>
            </article>
          ))}
          <div className="hidden lg:block w-10 shrink-0" />
        </div>
      </div>
    </section>
  );
}
