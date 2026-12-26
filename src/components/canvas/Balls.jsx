import { useMemo } from "react";
import { useThree } from "@react-three/fiber";
import { Decal, Float, PresentationControls, useTexture } from "@react-three/drei";

import Scene from "./Scene";

const Ball = ({ map, position }) => (
  <group position={position}>
    <PresentationControls global={false} cursor snap polar={[-0.4, 0.4]} azimuth={[-Infinity, Infinity]}>
      <Float speed={1.75} rotationIntensity={0.7} floatIntensity={0.7}>
        <mesh>
          <icosahedronGeometry args={[1, 1]} />
          <meshStandardMaterial color="#fff8eb" polygonOffset polygonOffsetFactor={-5} flatShading />
          <Decal position={[0, 0, 1]} rotation={[0, 0, 0]} scale={1.05} map={map} />
        </mesh>
      </Float>
    </PresentationControls>
  </group>
);

const Balls = ({ technologies, columns, rows }) => {
  const maps = useTexture(technologies.map((t) => t.icon));
  const { width, height } = useThree((s) => s.viewport);
  const cell = Math.min(width / columns, height / rows);
  const spots = useMemo(
    () =>
      technologies.map((_, i) => {
        const row = Math.floor(i / columns);
        const inRow = Math.min(columns, technologies.length - row * columns);
        return [((i % columns) - (inRow - 1) / 2) * cell, ((rows - 1) / 2 - row) * cell, 0];
      }),
    [technologies, columns, rows, cell]
  );

  return (
    <>
      <ambientLight intensity={0.9} />
      <directionalLight position={[2, 3, 6]} intensity={2} />
      {technologies.map((t, i) => (
        <group key={t.name} position={spots[i]} scale={cell * 0.37}>
          <Ball map={maps[i]} />
        </group>
      ))}
    </>
  );
};

// All the balls share one canvas. Browsers only allow about 16 at a time, and
// one canvas per ball was using nearly all of them.
const BallsCanvas = ({ technologies, columns }) => {
  const rows = Math.ceil(technologies.length / columns);
  return (
    <div className="mx-auto w-full" style={{ aspectRatio: `${columns} / ${rows}`, maxWidth: columns * 142 }}>
      <Scene orthographic camera={{ position: [0, 0, 10], zoom: 60 }} style={{ touchAction: "pan-y" }}>
        <Balls technologies={technologies} columns={columns} rows={rows} />
      </Scene>
    </div>
  );
};

export default BallsCanvas;
