import { styles } from "../styles";

const links = [
  ["GitHub", "https://github.com/Sageikot001"],
  ["LinkedIn", "https://www.linkedin.com/in/nsikakabasi-ikot-bb7434168/"],
  ["Upwork", "https://www.upwork.com/freelancers/~01f45ba51c73c37876"],
  ["X", "https://x.com/Ikotnsikak"],
];
const credit = "underline underline-offset-2 hover:text-white";

const Footer = () => (
  <footer className={`${styles.paddingX} relative py-10 bg-primary`}>
    <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between gap-6 text-secondary text-[14px]">
      <ul className="flex flex-wrap gap-6 text-[16px]">
        {links.map(([name, url]) => (
          <li key={name}><a href={url} target="_blank" rel="noreferrer" className="hover:text-white">{name}</a></li>
        ))}
      </ul>
      <p className="max-w-xl">
        3D models: <a className={credit} href="https://sketchfab.com/3d-models/gaming-desktop-pc-d1d8282c9916438091f11aeb28787b66">Gaming Desktop PC</a> by
        Yolala1232, monitor image changed, and <a className={credit} href="https://sketchfab.com/3d-models/stylized-planet-789725db86f547fc9163b00f302c3e70">Stylized planet</a> by cmzw. Both <a className={credit} href="http://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a>.
      </p>
    </div>
  </footer>
);

export default Footer;
