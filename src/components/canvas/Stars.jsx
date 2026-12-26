import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { Points, PointMaterial } from "@react-three/drei";
import * as random from "maath/random/dist/maath-random.esm";

import Scene from "./Scene";

const Stars = ({ still }) => {
  const ref = useRef();
  // Three numbers per star, so the length has to divide by three.
  const sphere = useMemo(() => random.inSphere(new Float32Array(1667 * 3), { radius: 1.2 }), []);

  useFrame((_, delta) => {
    if (still) return;
    ref.current.rotation.x -= delta / 10;
    ref.current.rotation.y += delta / 15;
  });

  return (
    <group rotation={[0, 0, Math.PI / 4]}>
      <Points ref={ref} positions={sphere} stride={3} frustumCulled>
        <PointMaterial transparent color="#f272c8" size={0.002} sizeAttenuation depthWrite={false} />
      </Points>
    </group>
  );
};

const StarsCanvas = ({ still }) => (
  <Scene className="absolute inset-0 z-[-1]" loader={null} camera={{ position: [0, 0, 1] }}>
    <Stars still={still} />
  </Scene>
);

export default StarsCanvas;
