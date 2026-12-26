import { useEffect, useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { OrbitControls, useGLTF } from "@react-three/drei";
import * as THREE from "three";

import Scene from "./Scene";

const MODEL = "/desktop_pc/scene.gltf";
// The monitor in the model is 1.906 times as wide as it is tall.
const W = 1280;
const H = 672;

const loadImage = (src) =>
  new Promise((resolve) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = () => resolve(null);
    img.src = src;
  });

function drawProject(ctx, project, img) {
  ctx.fillStyle = project.image_bg ?? "#050816";
  ctx.fillRect(0, 0, W, H);
  if (!img) return;
  const icon = project.image_style === "icon";
  const scale = icon ? (H * 0.74) / img.height : Math.max(W / img.width, H / img.height);
  const w = img.width * scale;
  const h = img.height * scale;
  ctx.drawImage(img, (W - w) / 2, icon ? (H - h) / 2 : 0, w, h);
}

// Plays the featured projects on the model's own monitor, in place of the
// screenshot it shipped with.
function useMonitor(scene, projects, index) {
  const screen = useMemo(() => {
    const canvas = document.createElement("canvas");
    canvas.width = W;
    canvas.height = H;
    const texture = new THREE.CanvasTexture(canvas);
    texture.colorSpace = THREE.SRGBColorSpace;
    texture.anisotropy = 8;
    // toneMapped off keeps screenshots at their real colours
    return { ctx: canvas.getContext("2d"), texture, material: new THREE.MeshBasicMaterial({ map: texture, toneMapped: false }) };
  }, []);
  const next = useRef(null);
  const fade = useRef(1);

  useEffect(() => {
    scene.traverse((node) => {
      if (node.isMesh && node.name.startsWith("MY_SCREEN")) node.material = screen.material;
    });
  }, [scene, screen]);

  useEffect(() => {
    let live = true;
    const project = projects[index];
    if (!project) return undefined;
    loadImage(project.image).then((img) => {
      if (!live) return;
      const frame = document.createElement("canvas");
      frame.width = W;
      frame.height = H;
      drawProject(frame.getContext("2d"), project, img);
      next.current = frame;
      fade.current = 0;
    });
    return () => {
      live = false;
    };
  }, [projects, index]);

  useFrame((_, delta) => {
    if (!next.current || fade.current >= 1) return;
    fade.current = Math.min(1, fade.current + delta * 2.2);
    screen.ctx.globalAlpha = fade.current;
    screen.ctx.drawImage(next.current, 0, 0);
    screen.ctx.globalAlpha = 1;
    screen.texture.needsUpdate = true;
  });
}

const Computers = ({ isMobile, projects, index }) => {
  const computer = useGLTF(MODEL);
  useMonitor(computer.scene, projects, index);

  return (
    <group>
      <hemisphereLight intensity={1.1} groundColor="black" />
      <pointLight intensity={8} />
      <directionalLight position={[10, 10, 10]} intensity={2} />
      <ambientLight intensity={0.6} />
      <primitive
        object={computer.scene}
        scale={isMobile ? 0.7 : 0.75}
        position={isMobile ? [0, -3, -2.2] : [0, -3.65, -1.5]}
        rotation={[-0.01, -0.2, -0.1]}
      />
    </group>
  );
};

const ComputersCanvas = ({ isMobile, projects, index }) => (
  <Scene
    camera={{ position: [20, 3, 5], fov: 25 }}
    // On phones the scene would swallow swipes, so it leaves scrolling alone.
    style={isMobile ? { pointerEvents: "none" } : undefined}
    fallback={
      <img
        src={projects[index]?.image}
        alt=""
        className="absolute left-1/2 bottom-40 -translate-x-1/2 w-[min(80%,560px)] rounded-2xl"
      />
    }
  >
    {!isMobile && (
      <OrbitControls enableZoom={false} enablePan={false} maxPolarAngle={Math.PI / 2} minPolarAngle={Math.PI / 2} />
    )}
    <Computers isMobile={isMobile} projects={projects} index={index} />
  </Scene>
);

export default ComputersCanvas;
