import { Html, useProgress } from "@react-three/drei";

const Loader = () => {
  const { progress } = useProgress();

  return (
    <Html center>
      <div className="flex flex-col items-center">
        <span className="canvas-loader" />
        <p className="mt-10 text-[14px] font-extrabold text-[#f1f1f1]">{Math.round(progress)}%</p>
      </div>
    </Html>
  );
};

export default Loader;
