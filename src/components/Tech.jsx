import { Suspense } from "react";
import { motion } from "framer-motion";
import { BallsCanvas } from "./canvas";
import { SectionWrapper } from "../hoc";
import { technologies } from "../constants";
import { styles } from "../styles";
import { textVariant } from "../utils/motion";
import { useMedia } from "../lib/useMedia";

const Tech = () => {
  const small = useMedia("(max-width: 640px)");
  const columns = small ? 4 : 8;
  return (
    <>
      <motion.div variants={textVariant()}>
        <p className={styles.sectionSubText}>What I build with</p>
        <h2 className={styles.sectionHeadText}>Tech Stack.</h2>
      </motion.div>
      <div className="mt-10">
        <Suspense fallback={null}>
          <BallsCanvas technologies={technologies} columns={columns} />
        </Suspense>
      </div>
      <p className="mt-6 text-center text-secondary text-[15px]">{technologies.map((t) => t.name).join(", ")}</p>
    </>
  );
};

export default SectionWrapper(Tech, "tech");
