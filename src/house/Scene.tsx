import { Canvas } from "@react-three/fiber";
import { memo } from "react";
import { CameraRig } from "./CameraRig";
import { House } from "./House";

const camera = { fov: 28, near: 4, far: 120 };
const gl = { alpha: true, antialias: true };
const dpr: [number, number] = [1, 1.5];
const shadowSize = 2048;

// memo: bölüm ya da dil değişince sahne yeniden kurulmaz.
export default memo(function Scene({ onSelect }: { onSelect: (i: number) => void }) {
  return (
    <Canvas shadows="percentage" dpr={dpr} camera={camera} gl={gl}>
      <hemisphereLight args={["#ffffff", "#c9b8a8", 2.1]} />
      <directionalLight
        position={[6, 17, 15]}
        intensity={1.7}
        color="#fff3e2"
        castShadow
        shadow-mapSize={[shadowSize, shadowSize]}
        shadow-camera-left={-13}
        shadow-camera-right={13}
        shadow-camera-top={14}
        shadow-camera-bottom={-13}
        shadow-camera-near={2}
        shadow-camera-far={48}
        shadow-bias={-0.0003}
        shadow-normalBias={0.04}
        shadow-radius={5}
      />
      <CameraRig />
      <House onSelect={onSelect} />
    </Canvas>
  );
});
