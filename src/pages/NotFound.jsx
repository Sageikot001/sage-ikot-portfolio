import { Link } from "react-router-dom";
import { styles } from "../styles";

const NotFound = () => (
  <div className={`${styles.paddingX} max-w-7xl mx-auto min-h-screen pt-40`}>
    <h1 className={styles.sectionHeadText}>That page isn&apos;t here.</h1>
    <p className="mt-4 text-secondary text-[18px]">It may have moved. <Link to="/#work" className="text-white underline">See all projects</Link></p>
  </div>
);

export default NotFound;
