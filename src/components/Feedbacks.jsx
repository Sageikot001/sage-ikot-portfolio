import { motion } from "framer-motion";

import { styles } from "../styles";
import { SectionWrapper } from "../hoc";
import { textVariant } from "../utils/motion";
import { testimonials } from "../content/testimonials";

const Feedbacks = () => (
  <div className="bg-black-100 rounded-[20px]">
    <div className={`${styles.padding} bg-tertiary rounded-2xl min-h-[260px]`}>
      <motion.div variants={textVariant()}>
        <p className={styles.sectionSubText}>What clients say</p>
        <h2 className={styles.sectionHeadText}>Testimonials.</h2>
      </motion.div>
      <p className="mt-3 text-secondary text-[16px]">
        Verified on{" "}
        <a href="https://www.upwork.com/freelancers/~01f45ba51c73c37876" target="_blank" rel="noreferrer" className="text-white underline underline-offset-4">
          my Upwork profile
        </a>
      </p>
    </div>
    <div className={`${styles.paddingX} -mt-10 pb-14 grid md:grid-cols-2 gap-6`}>
      {testimonials.map((t) => (
        <figure key={t.name} className="bg-black-200 p-8 sm:p-10 rounded-3xl flex flex-col">
          <span aria-hidden="true" className="text-white font-black text-[48px] leading-none">&ldquo;</span>
          <blockquote className="text-white text-[17px] leading-[28px] flex-1">{t.text}</blockquote>
          <figcaption className="mt-6">
            <p className="text-white font-semibold">{t.name}</p>
            <p className="text-secondary text-[14px]">{t.role}</p>
          </figcaption>
        </figure>
      ))}
    </div>
  </div>
);

export default SectionWrapper(Feedbacks, "");
