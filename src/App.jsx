import { useEffect } from "react";
import { BrowserRouter as Router, Routes, Route, useLocation } from "react-router-dom";
import { MotionConfig } from "framer-motion";
import { SpeedInsights } from "@vercel/speed-insights/react";
import { Footer, Navbar } from "./components";
import Home from "./pages/Home";
import Project from "./pages/Project";
import NotFound from "./pages/NotFound";
import { projects } from "./content/projects";
import { experience } from "./content/experience";

const ScrollToPlace = () => {
  const { pathname, hash, key } = useLocation();
  useEffect(() => {
    if (hash) document.getElementById(hash.slice(1))?.scrollIntoView();
    else window.scrollTo({ top: 0, behavior: "instant" });
  }, [pathname, hash, key]);
  return null;
};

function App() {
  return (
    <MotionConfig reducedMotion="user">
      <Router>
        <SpeedInsights />
        <ScrollToPlace />
        <div className="relative z-0 bg-primary">
          <Navbar />
          <main>
            <Routes>
              <Route path="/" element={<Home projects={projects} experience={experience} />} />
              <Route path="/work/:slug" element={<Project projects={projects} />} />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </main>
          <Footer />
        </div>
      </Router>
    </MotionConfig>
  );
}

export default App;
