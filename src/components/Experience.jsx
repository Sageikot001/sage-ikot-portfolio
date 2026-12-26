import { VerticalTimeline, VerticalTimelineElement } from "react-vertical-timeline-component";
import { motion } from "framer-motion";
import "react-vertical-timeline-component/style.min.css";

import { styles } from "../styles";
import { SectionWrapper } from "../hoc";
import { textVariant } from "../utils/motion";

const ExperienceCard = ({ experience }) => (
  <VerticalTimelineElement
    contentStyle={{ background: "#1d1836", color: "#fff" }}
    contentArrowStyle={{ borderRight: "7px solid #232631" }}
    date={experience.dates}
    iconStyle={{ background: experience.icon_bg ?? "#383E56" }}
    icon={
      <div className="flex justify-center items-center w-full h-full">
        {experience.icon ? (
          <img src={experience.icon} alt="" className="w-[60%] h-[60%] object-contain" />
        ) : (
          <span aria-hidden="true" className="text-white font-black text-[22px]">{experience.company[0]}</span>
        )}
      </div>
    }
  >
    <h3 className="text-white text-[22px] font-bold leading-tight">{experience.title}</h3>
    <p className="text-secondary text-[16px] font-semibold" style={{ margin: "4px 0 0" }}>{experience.company}</p>
    <ul className="mt-5 list-disc ml-5 space-y-2">
      {experience.points.map((point) => (
        <li key={point} className="text-white-100 text-[15px] pl-1">{point}</li>
      ))}
    </ul>
  </VerticalTimelineElement>
);

const Experience = ({ experience }) => (
  <>
    <motion.div variants={textVariant()}>
      <p className={styles.sectionSubText}>What I have done so far</p>
      <h2 className={styles.sectionHeadText}>Work Experience.</h2>
    </motion.div>
    <div className="mt-14 flex flex-col">
      <VerticalTimeline>
        {experience.map((item) => <ExperienceCard key={item.slug} experience={item} />)}
      </VerticalTimeline>
    </div>
  </>
);

export default SectionWrapper(Experience, "experience");
