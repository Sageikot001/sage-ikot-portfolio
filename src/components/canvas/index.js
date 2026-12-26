import { lazy } from "react";

// Three.js is most of the download, so the page text appears before it arrives.
export const ComputersCanvas = lazy(() => import("./Computers"));
export const BallsCanvas = lazy(() => import("./Balls"));
export const EarthCanvas = lazy(() => import("./Earth"));
export const StarsCanvas = lazy(() => import("./Stars"));
