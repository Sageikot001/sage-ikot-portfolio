import { Tilt } from "react-tilt";
import { motion } from "framer-motion";

import { styles } from "../styles";
import { services } from "../constants";
import { fadeIn, textVariant } from "../utils/motion";
import { SectionWrapper } from "../hoc";
import cv from "../assets/cv.pdf";

const ServiceCard = ({ index, title, icon }) => (
  <Tilt className="w-full" options={{ max: 25, scale: 1, speed: 450 }}>
    <motion.div variants={fadeIn("right", "spring", 0.2 * index, 0.75)} className="w-full green-pink-gradient p-[1px] rounded-[20px] shadow-card">
      <div className="bg-tertiary rounded-[20px] py-6 px-6 min-h-[180px] sm:min-h-[260px] flex justify-evenly items-center flex-col">
        <img src={icon} alt="" className="w-16 h-16 object-contain" />
        <h3 className="text-white text-[19px] font-bold text-center">{title}</h3>
      </div>
    </motion.div>
  </Tilt>
);

const button = "bg-tertiary border border-[#2d2657] hover:border-[#915eff] py-3 px-8 rounded-xl text-white font-bold shadow-md shadow-primary";

const About = () => (
  <>
    <motion.div variants={textVariant()}>
      <p className={styles.sectionSubText}>Introduction</p>
      <h2 className={styles.sectionHeadText}>Overview.</h2>
    </motion.div>

    <motion.p variants={fadeIn("", "", 0.1, 1)} className="mt-4 text-secondary text-[17px] max-w-3xl leading-[30px]">
      I&apos;m a full-stack software developer working in TypeScript and Python, with React, Next.js, React Native, Node.js
      and Django. This year I worked on a care app that&apos;s live on the App Store, built a wellness app around an AI coach,
      and built a trading platform on my own from the database up. I like working close to the people who will use the
      software, and I look after it once it ships.
    </motion.p>

    <div className="mt-16 grid grid-cols-1 xs:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-8">
      {services.map((service, index) => (
        <ServiceCard key={service.title} index={index} {...service} />
      ))}
    </div>

    <div className="mt-12 flex flex-col xs:flex-row items-center justify-center gap-5">
      <a href={cv} download="Nsikak_Ikot_CV.pdf" className={button}>Download CV</a>
      <a href={cv} target="_blank" rel="noreferrer" className={button}>View CV</a>
    </div>
  </>
);

export default SectionWrapper(About, "about");
