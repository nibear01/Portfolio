import { useEffect, useRef, type CSSProperties } from "react";
import profilePhoto from "@/assets/portrait.webp";

/**
 * Night hero. The name is set huge across the bottom, and the portrait stands
 * behind it in hard black and white light. On load the light flickers on once.
 */
const HeroSection = () => {
  const ref = useRef<HTMLElement>(null);

  // Desktop only: the photo and the name drift apart slightly with the mouse.
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (!window.matchMedia("(pointer: fine)").matches) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let frame = 0;
    const onMove = (e: PointerEvent) => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const r = el.getBoundingClientRect();
        el.style.setProperty("--mx", (((e.clientX - r.left) / r.width) * 2 - 1).toFixed(3));
        el.style.setProperty("--my", (((e.clientY - r.top) / r.height) * 2 - 1).toFixed(3));
      });
    };
    const onLeave = () => {
      el.style.setProperty("--mx", "0");
      el.style.setProperty("--my", "0");
    };
    el.addEventListener("pointermove", onMove);
    el.addEventListener("pointerleave", onLeave);
    return () => {
      cancelAnimationFrame(frame);
      el.removeEventListener("pointermove", onMove);
      el.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  const mask = {
    WebkitMaskImage: `url(${profilePhoto})`,
    maskImage: `url(${profilePhoto})`,
    WebkitMaskSize: "100% 100%",
    maskSize: "100% 100%",
  } as const;

  return (
    <section ref={ref} id="top" className="relative isolate flex min-h-[100svh] flex-col overflow-hidden bg-night">
      {/* A cold pool of light on the wall behind */}
      <div
        aria-hidden
        className="absolute inset-0 -z-10"
        style={{
          background:
            "radial-gradient(55% 65% at 72% 20%, hsl(40 12% 92% / 0.13), hsl(40 12% 92% / 0.04) 45%, transparent 70%)",
        }}
      />

      {/* Intro, top left */}
      <div className="relative z-30 mx-auto w-full max-w-[1320px] px-6 pt-28 lg:px-10 lg:pt-36">
        <div className="hero-fade max-w-[32rem]" style={{ "--d": "1250ms" } as CSSProperties}>
          <p className="type-statement text-2xl leading-[1.2] text-ink sm:text-[28px]">
            Full-stack developer in Dhaka. I build the parts that have to hold up: payments, ledgers,
            permissions, and the tests behind them.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href="#projects"
              className="inline-flex h-12 items-center rounded-md bg-ink px-6 text-[15px] font-semibold text-slab transition-colors duration-150 hover:bg-white"
            >
              See the work
            </a>
            <a
              href="mailto:navedabrar80@gmail.com"
              className="inline-flex h-12 items-center rounded-md border border-ink/30 px-6 text-[15px] font-semibold text-ink transition-colors duration-150 hover:border-ink"
            >
              Email me
            </a>
          </div>
        </div>
      </div>

      {/* Portrait in black and white, behind the name */}
      <div className="parallax-photo pointer-events-none absolute bottom-0 right-[-8%] z-20 h-[min(58%,calc(100%-340px))] sm:right-[4%] sm:h-[78%] lg:right-[10%] lg:h-[84%]">
        <div
          className="hero-photo relative h-full"
          style={{
            WebkitMaskImage: "linear-gradient(to bottom, #000 78%, transparent 100%)",
            maskImage: "linear-gradient(to bottom, #000 78%, transparent 100%)",
          }}
        >
          <img
            src={profilePhoto}
            alt="Naved Abrar Nibir"
            width={521}
            height={943}
            {...{ fetchpriority: "high" }}
            className="h-full w-auto object-contain object-bottom"
            style={{ filter: "grayscale(1) contrast(1.2) brightness(1)" }}
          />
          {/* Light falling evenly from above, clipped to the figure: brighter face, darker body */}
          <div
            aria-hidden
            className="absolute inset-0 mix-blend-soft-light"
            style={{
              ...mask,
              background: "linear-gradient(180deg, #ffffff 0%, #a0a0a0 38%, #000000 100%)",
            }}
          />
        </div>
      </div>

      {/* The name, crossing in front of the portrait */}
      <h1 className="parallax-name type-block relative z-30 mx-auto mt-auto w-full max-w-[1320px] select-none px-5 pb-6 text-[24.5vw] text-ink sm:text-[23vw] lg:px-8 lg:pb-8 lg:text-[min(23vw,330px)]">
        <span className="hero-line">
          <span style={{ "--d": "700ms" } as CSSProperties}>Naved</span>
        </span>
        <span className="hero-line">
          <span style={{ "--d": "860ms" } as CSSProperties}>Abrar Nibir</span>
        </span>
      </h1>

      {/* Darkness before the lamp warms up */}
      <div aria-hidden className="lamp-on pointer-events-none absolute inset-0 z-40 bg-night" />
    </section>
  );
};

export default HeroSection;
