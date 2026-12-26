import { Suspense, useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { styles } from "../styles";
import { ComputersCanvas } from "./canvas";
import { useMedia, useStill } from "../lib/useMedia";

const Hero = ({ projects }) => {
  const featured = useMemo(() => projects.filter((p) => p.tier === "featured" && p.image), [projects]);
  const [index, setIndex] = useState(0);
  const [held, setHeld] = useState(false);
  const isMobile = useMedia("(max-width: 640px)");
  const still = useStill();

  useEffect(() => {
    if (held || still) return undefined;
    const id = setInterval(() => setIndex((i) => (i + 1) % featured.length), 5000);
    return () => clearInterval(id);
  }, [held, still, featured.length]);

  const current = featured[index];

  return (
    <section className="relative w-full h-[100svh] min-h-[640px] mx-auto overflow-hidden">
      <div className={`${styles.paddingX} absolute inset-x-0 top-[100px] sm:top-[120px] max-w-7xl mx-auto flex flex-row items-start gap-5 z-[1] pointer-events-none`}>
        <div className="flex flex-col justify-center items-center mt-5">
          <div className="w-5 h-5 rounded-full bg-[#915eff]" />
          <div className="w-1 sm:h-80 h-40 violet-gradient" />
        </div>
        <div>
          <h1 className={`${styles.heroHeadText} text-white`}>
            Hi, I&apos;m <span className="text-[#915eff]">Ikot</span>
          </h1>
          <p className={`${styles.heroSubText} mt-2 max-w-[24em]`}>
            I build web apps, mobile apps and the AI features inside them
          </p>
        </div>
      </div>

      <div className="absolute inset-x-0 bottom-0 top-20">
        <Suspense fallback={null}>
          <ComputersCanvas isMobile={isMobile} projects={featured} index={index} />
        </Suspense>
      </div>

      <div className="absolute bottom-3 sm:bottom-4 inset-x-0 z-[1] flex justify-center px-4">
        <div className="bg-black-100/90 border border-[#2d2657] rounded-2xl px-5 py-2 flex flex-wrap items-center justify-center gap-x-6 gap-y-1">
          <p className="text-secondary text-[15px]">
            On screen:{" "}
            <Link to={`/work/${current.slug}`} className="text-white font-semibold underline underline-offset-4 decoration-[#915eff]">
              {current.name}
            </Link>
          </p>
          <div className="flex">
            {featured.map((p, i) => (
              <button
                key={p.slug}
                type="button"
                aria-label={`Show ${p.name} on the monitor`}
                aria-pressed={i === index}
                onClick={() => {
                  setIndex(i);
                  setHeld(true);
                }}
                className="p-2.5"
              >
                <span className={`block h-2.5 rounded-full transition-all ${i === index ? "w-6 bg-[#915eff]" : "w-2.5 bg-[#5a5284]"}`} />
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
