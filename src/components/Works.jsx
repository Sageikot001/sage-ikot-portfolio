import { Link } from "react-router-dom";
import { Tilt } from "react-tilt";
import { motion } from "framer-motion";

import { styles } from "../styles";
import { SectionWrapper } from "../hoc";
import { textVariant } from "../utils/motion";
import Cover from "./Cover";
import Tags from "./Tags";

const ProjectCard = ({ project }) => (
  <Tilt options={{ max: 14, scale: 1, speed: 450 }} className="bg-tertiary p-5 rounded-2xl w-full h-full flex flex-col">
    <Link to={`/work/${project.slug}`} tabIndex={-1} aria-hidden="true">
      <Cover project={project} className="w-full aspect-[16/10]" />
    </Link>
    <div className="mt-5 flex-1">
      <h3 className="text-white font-bold text-[24px] leading-tight">
        <Link to={`/work/${project.slug}`} className="hover:text-[#b795ff]">{project.name}</Link>
      </h3>
      {project.status && <p className="text-[#b795ff] text-[14px] mt-1">{project.status}</p>}
      <p className="mt-2 text-secondary text-[15px]">{project.summary}</p>
    </div>
    <Tags items={project.stack.slice(0, 4)} className="mt-4" />
  </Tilt>
);

const Grid = ({ projects }) => (
  <ul className="mt-10 grid sm:grid-cols-2 lg:grid-cols-3 gap-7">
    {projects.map((p) => <li key={p.slug}><ProjectCard project={p} /></li>)}
  </ul>
);

const Works = ({ projects }) => {
  const recent = projects.filter((p) => p.tier !== "earlier");
  const earlier = projects.filter((p) => p.tier === "earlier");
  return (
    <>
      <motion.div variants={textVariant()}>
        <p className={styles.sectionSubText}>My work</p>
        <h2 className={styles.sectionHeadText}>Projects.</h2>
      </motion.div>
      <p className="mt-3 text-secondary text-[17px] max-w-3xl leading-[30px]">
        What I built this year, for clients and for myself. Open any project for the problem, my part in it and the stack.
      </p>
      <Grid projects={recent} />
      {earlier.length > 0 && (
        <>
          <h3 className="mt-20 text-white font-black text-[30px] sm:text-[40px]">Earlier builds.</h3>
          <Grid projects={earlier} />
        </>
      )}
    </>
  );
};

export default SectionWrapper(Works, "work");
