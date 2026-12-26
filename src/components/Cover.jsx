const Cover = ({ project, className = "" }) => (
  <div className={`overflow-hidden rounded-2xl bg-black-200 ${className}`} style={{ background: project.image_bg }}>
    {project.image ? (
      <img
        src={project.image}
        alt={project.image_style === "icon" ? `${project.name} logo` : `${project.name} screenshot`}
        loading="lazy"
        className={`w-full h-full ${project.image_style === "icon" ? "object-contain p-[9%]" : "object-cover object-top"}`}
      />
    ) : (
      <div className="w-full h-full flex items-center justify-center text-white font-bold">{project.name}</div>
    )}
  </div>
);

export default Cover;
