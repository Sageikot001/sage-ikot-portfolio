import { OrbitControls, useGLTF } from "@react-three/drei";

import Scene from "./Scene";

const Earth = () => {
  const earth = useGLTF("/planet/scene.gltf");
  return <primitive object={earth.scene} scale={2.5} />;
};

const EarthCanvas = ({ still }) => (
  <Scene camera={{ fov: 45, near: 0.1, far: 200, position: [-4, 3, 6] }} style={{ touchAction: "pan-y" }}>
    <OrbitControls
      autoRotate={!still}
      enableZoom={false}
      enablePan={false}
      maxPolarAngle={Math.PI / 2}
      minPolarAngle={Math.PI / 2}
    />
    <Earth />
  </Scene>
);

export default EarthCanvas;
