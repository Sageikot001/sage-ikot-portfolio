import { Component, Suspense, useEffect, useRef, useState } from "react";
import { Canvas } from "@react-three/fiber";
import CanvasLoader from "../Loader";

const canRender = (() => {
  try {
    return Boolean(document.createElement("canvas").getContext("webgl2"));
  } catch {
    return false;
  }
})();

class Boundary extends Component {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  render() {
    return this.state.failed ? this.props.fallback : this.props.children;
  }
}

// One wrapper for every 3D canvas. It draws only while on screen, and shows the
// fallback if the browser can't do WebGL or a model fails to load.
const Scene = ({ children, fallback = null, loader = <CanvasLoader />, className = "w-full h-full", ...canvas }) => {
  const box = useRef();
  const [seen, setSeen] = useState(false);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const watch = new IntersectionObserver(
      ([entry]) => {
        setVisible(entry.isIntersecting);
        if (entry.isIntersecting) setSeen(true);
      },
      { rootMargin: "150px" }
    );
    watch.observe(box.current);
    return () => watch.disconnect();
  }, []);

  return (
    <div ref={box} className={className}>
      {!canRender && fallback}
      {canRender && seen && (
        <Boundary fallback={fallback}>
          <Canvas dpr={[1, 1.75]} frameloop={visible ? "always" : "never"} {...canvas}>
            <Suspense fallback={loader}>{children}</Suspense>
          </Canvas>
        </Boundary>
      )}
    </div>
  );
};

export default Scene;
