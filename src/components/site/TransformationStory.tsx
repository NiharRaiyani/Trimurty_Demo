import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
gsap.registerPlugin(ScrollTrigger);
import emptyLand from "@/assets/hero-empty-land.jpg";
import wallImg from "@/assets/wall-cinematic.jpg";
import aerial from "@/assets/aerial-protected.jpg";
import boundary from "@/assets/boundary.jpg";

const chapters = [
  {
    n: "01",
    title: "Uncertainty",
    body: "An empty plot is vulnerable to disputes, encroachment and the slow erosion of ownership.",
    img: emptyLand,
  },
  {
    n: "02",
    title: "Boundary",
    body: "A line is drawn. Survey markers go down. Ownership takes a physical form.",
    img: boundary,
  },
  {
    n: "03",
    title: "Protection",
    body: "Precast wall segments rise. Each panel locks the perimeter into place.",
    img: wallImg,
  },
  {
    n: "04",
    title: "Confidence",
    body: "Your land. Your future. Permanent. Documented. Defended.",
    img: aerial,
  },
];

export function TransformationStory() {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!root.current) return;
    const mm = gsap.matchMedia();

    mm.add("(min-width: 768px)", () => {
      const ctx = gsap.context(() => {
        const panels = gsap.utils.toArray<HTMLElement>(".story-panel");
        const tween = gsap.to(panels, {
          xPercent: -100 * (panels.length - 1),
          ease: "none",
          scrollTrigger: {
            trigger: root.current,
            pin: true,
            scrub: 1,
            end: () => "+=" + (root.current!.offsetWidth * (panels.length - 1)),
          },
        });
        panels.forEach((p) => {
          gsap.from(p.querySelectorAll(".reveal"), {
            opacity: 0,
            y: 30,
            stagger: 0.08,
            duration: 0.8,
            scrollTrigger: {
              trigger: p,
              containerAnimation: tween,
              start: "left center",
            },
          });
        });
      }, root);
      return () => ctx.revert();
    });

    return () => mm.revert();
  }, []);

  return (
    <section id="story" className="relative bg-background">
      <div className="mx-auto max-w-[1600px] px-5 pt-24 pb-10 md:px-10 md:pt-32">
        <p className="eyebrow"><span className="text-highlight">02 /</span> The Transformation Story</p>
        <h2 className="h-display mt-4 text-[36px] md:text-[68px] max-w-3xl">
          From uncertainty <br className="hidden md:block" />to <span className="text-highlight">ownership.</span>
        </h2>
      </div>

      {/* Desktop: pinned horizontal */}
      <div ref={root} className="hidden md:block overflow-hidden">
        <div className="flex w-[400vw] h-[100svh]">
          {chapters.map((c) => (
            <div key={c.n} className="story-panel relative w-screen h-full shrink-0">
              <img src={c.img} alt={c.title} className="absolute inset-0 h-full w-full object-cover" loading="lazy" />
              <div className="absolute inset-0 bg-gradient-to-r from-background via-background/30 to-transparent" />
              <div className="absolute inset-0 bg-survey-fine opacity-30" />
              <div className="relative z-10 flex h-full flex-col justify-end p-10 md:p-16 max-w-2xl">
                <div className="reveal font-mono text-highlight text-[12px] tracking-[0.3em]">CHAPTER {c.n}</div>
                <h3 className="reveal h-display text-foreground text-[80px] md:text-[140px] mt-3">{c.title}</h3>
                <p className="reveal mt-6 max-w-md text-muted-foreground text-base">{c.body}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Mobile: stacked */}
      <div className="md:hidden">
        {chapters.map((c) => (
          <div key={c.n} className="relative h-[80svh] w-full overflow-hidden">
            <img src={c.img} alt={c.title} className="absolute inset-0 h-full w-full object-cover" loading="lazy" />
            <div className="absolute inset-0 bg-gradient-to-t from-background via-background/40 to-transparent" />
            <div className="relative z-10 flex h-full flex-col justify-end p-6">
              <div className="font-mono text-highlight text-[11px] tracking-[0.3em]">CHAPTER {c.n}</div>
              <h3 className="h-display text-[56px] mt-2">{c.title}</h3>
              <p className="mt-3 text-sm text-muted-foreground max-w-sm">{c.body}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
