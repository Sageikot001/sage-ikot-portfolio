import { Suspense } from "react";
import { About, Contact, Experience, Feedbacks, Hero, PriceRange, Tech, Works } from "../components";
import { StarsCanvas } from "../components/canvas";
import { useStill } from "../lib/useMedia";

const Home = ({ projects, experience }) => {
  const still = useStill();
  return (
    <>
      <div className="bg-hero-pattern bg-cover bg-no-repeat bg-center">
        <Hero projects={projects} />
      </div>
      <About />
      <Experience experience={experience} />
      <Tech />
      <Works projects={projects} />
      <Feedbacks />
      <div className="relative z-0">
        <PriceRange />
        <Contact />
        <Suspense fallback={null}><StarsCanvas still={still} /></Suspense>
      </div>
    </>
  );
};

export default Home;
