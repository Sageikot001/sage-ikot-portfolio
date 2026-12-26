import { useState } from "react";
import { Link } from "react-router-dom";
import { styles } from "../styles";
import { navLinks } from "../constants";
import { logo, menu, close } from "../assets";

const Navbar = () => {
  const [open, setOpen] = useState(false);

  return (
    <nav aria-label="Main" className={`${styles.paddingX} w-full flex items-center py-4 fixed top-0 z-20 bg-primary`}>
      <div className="w-full flex justify-between items-center max-w-7xl mx-auto">
        <Link to="/" aria-label="Sage Ikot, home" className="flex items-center text-white text-[18px] font-bold">
          S
          <img src={logo} alt="" className="w-9 h-9 object-contain" />
          GE<span className="sm:block hidden">_Ikot</span>
        </Link>
        <ul className="list-none hidden sm:flex flex-row gap-6 md:gap-10">
          {navLinks.map((link) => (
            <li key={link.id}>
              <Link to={`/#${link.id}`} className="text-secondary hover:text-white text-[17px] font-medium">
                {link.title}
              </Link>
            </li>
          ))}
        </ul>

        <div className="sm:hidden">
          <button type="button" className="p-2 -mr-2" aria-expanded={open} aria-label={open ? "Close menu" : "Open menu"} onClick={() => setOpen(!open)}>
            <img src={open ? close : menu} alt="" className="w-7 h-7 object-contain" />
          </button>
          {open && (
            <ul className="p-6 black-gradient absolute top-16 right-0 mx-4 my-2 min-w-[180px] rounded-xl flex flex-col gap-4">
              {navLinks.map((link) => (
                <li key={link.id}>
                  <Link to={`/#${link.id}`} onClick={() => setOpen(false)} className="block text-secondary hover:text-white font-medium text-[16px]">
                    {link.title}
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
