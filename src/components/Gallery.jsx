const shapes = {
  phone: { frame: "w-[210px] sm:w-[240px] rounded-[30px] border-[6px] border-[#0b0b12]", ratio: "aspect-[390/844]" },
  desktop: { frame: "w-[300px] sm:w-[520px] rounded-xl border border-[#2d2657]", ratio: "aspect-[16/10]" },
};

const Gallery = ({ gallery, name }) => {
  const { frame, ratio } = shapes[gallery.shape];
  return (
    <section className="mt-14" aria-label={`${name} screens`}>
      <h2 className="text-white font-black text-[28px]">Inside the {gallery.shape === "phone" ? "app" : "site"}</h2>
      {gallery.note && <p className="mt-2 text-secondary text-[16px]">{gallery.note}</p>}
      <ul tabIndex={0} aria-label="Scroll sideways to see every screen" className="mt-6 flex gap-6 overflow-x-auto pb-5 snap-x">
        {gallery.items.map((item) => (
          <li key={item.src} className="snap-start flex-none">
            <img src={item.src} alt={`${name}: ${item.caption}`} loading="lazy" className={`${frame} ${ratio} object-cover object-top bg-black-200`} />
            <p className="mt-3 text-center text-[#dfd9ff] text-[15px]">{item.caption}</p>
          </li>
        ))}
      </ul>
    </section>
  );
};

export default Gallery;
