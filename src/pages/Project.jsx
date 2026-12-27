import { useEffect } from "react";
import { Link, useParams } from "react-router-dom";
import { styles } from "../styles";
import Cover from "../components/Cover";
import Gallery from "../components/Gallery";
import Tags from "../components/Tags";
import NotFound from "./NotFound";

const box = "bg-tertiary border border-[#2d2657] rounded-xl px-5 py-4";

const SystemMap = ({ system }) => (
  <section className="mt-16">
    <h2 className="text-white font-black text-[28px]">How it fits together</h2>
    <div className="mt-6 grid md:grid-cols-[1fr_3rem_1fr_3rem_1fr] items-center">
      {[system.app, system.api].map(([title, detail]) => (
        <div key={title} className="contents">
          <div className={box}>
            <p className="text-white font-bold">{title}</p>
            <p className="text-secondary text-[15px]">{detail}</p>
          </div>
          <div aria-hidden="true" className="bg-[#915eff] mx-auto w-[2px] h-6 md:w-full md:h-[2px]" />
        </div>
      ))}
      <ul className="grid gap-2">
        {system.services.map((s) => <li key={s} className={`${box} !py-2.5 text-white`}>{s}</li>)}
      </ul>
    </div>
  </section>
);

const Project = ({ projects }) => {
  const { slug } = useParams();
  const i = projects.findIndex((p) => p.slug === slug);
  const project = projects[i];

  useEffect(() => {
    const before = document.title;
    if (project) document.title = `${project.name} | Ikot`;
    return () => {
      document.title = before;
    };
  }, [project]);

  if (!project) return <NotFound />;
  const next = projects[(i + 1) % projects.length];
  const facts = [["Role", project.role], ["Status", project.status]].filter(([, v]) => v);

  return (
    <article className={`${styles.paddingX} max-w-7xl mx-auto pt-32 pb-20`}>
      <Link to="/#work" className="text-secondary hover:text-white">All projects</Link>
      <h1 className="mt-4 text-white font-black text-[40px] sm:text-[60px] leading-tight">{project.name}<span className="text-[#915eff]">.</span></h1>
      <p className="mt-4 text-[#dfd9ff] text-[18px] sm:text-[22px] max-w-3xl">{project.summary}</p>
      <Tags items={project.stack} className="mt-5" />
      {project.links.length > 0 && (
        <div className="mt-7 flex flex-wrap gap-4">
          {project.links.map((l) => (
            <a key={l.url} href={l.url} target="_blank" rel="noreferrer" className="bg-[#7a45e6] hover:bg-[#915eff] text-white font-bold py-3 px-6 rounded-xl">{l.label}</a>
          ))}
        </div>
      )}
      <div className="green-pink-gradient p-[1px] rounded-[17px] mt-10">
        <Cover project={project} className={`w-full ${project.image_style === "icon" ? "aspect-[16/8]" : "aspect-[16/10]"}`} />
      </div>
      {project.gallery && <Gallery gallery={project.gallery} name={project.name} />}
      <div className="mt-14 grid lg:grid-cols-[2fr_1fr] gap-12">
        <div>
          {project.problem && (
            <>
              <h2 className="text-white font-black text-[28px]">The problem</h2>
              <p className="mt-3 mb-10 text-white-100 text-[17px] leading-[30px]">{project.problem}</p>
            </>
          )}
          {project.did?.length > 0 && (
            <>
              <h2 className="text-white font-black text-[28px]">{project.did_title ?? "What I built"}</h2>
              <ul className="mt-4 list-disc ml-5 space-y-3 marker:text-[#915eff]">
                {project.did.map((d) => <li key={d} className="text-white-100 text-[17px] leading-[28px] pl-1">{d}</li>)}
              </ul>
            </>
          )}
        </div>
        {facts.length > 0 && (
          <dl className={`${box} h-fit space-y-4`}>
            {facts.map(([k, v]) => (
              <div key={k}><dt className="text-secondary text-[15px]">{k}</dt><dd className="text-white font-semibold">{v}</dd></div>
            ))}
          </dl>
        )}
      </div>
      {project.system && <SystemMap system={project.system} />}
      <p className="mt-20 pt-8 border-t border-[#2d2657] text-secondary text-[18px]">
        Next: <Link to={`/work/${next.slug}`} className="text-white font-bold underline underline-offset-4 decoration-[#915eff]">{next.name}</Link>
      </p>
    </article>
  );
};

export default Project;
