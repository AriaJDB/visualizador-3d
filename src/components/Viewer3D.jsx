import React, { Suspense, useEffect, useState } from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls, Sky, Environment, useGLTF } from '@react-three/drei';

function DefaultCube() {
  return (
    <mesh castShadow receiveShadow>
      <boxGeometry args={[2, 2, 2]} />
      <meshStandardMaterial color="#646cff" roughness={0.2} metalness={0.8} />
    </mesh>
  );
}

function Model({ url }) {
  const { scene } = useGLTF(url);
  return <primitive object={scene} scale={1} />;
}

export default function Viewer3D({
  bgType,
  bgColor,
  bgImageUrl,
  ambientIntensity,
  directionalIntensity,
  environmentIntensity,
  directionalColor,
  modelFile
}) {
  const [modelUrl, setModelUrl] = useState(null);

  useEffect(() => {
    if (modelFile) {
      const url = URL.createObjectURL(modelFile);
      setModelUrl(url);
      return () => {
        URL.revokeObjectURL(url);
      };
    } else {
      setModelUrl(null);
    }
  }, [modelFile]);

  return (
    <div className="canvas-container">
      <Canvas shadows camera={{ position: [5, 5, 5], fov: 50 }}>

        {bgType === 'color' && <color attach="background" args={[bgColor]} />}
        {bgType === 'sky' && <Sky distance={450000} sunPosition={[0, 10, -50]} turbidity={0.1} rayleigh={0.5} mieCoefficient={0.002} mieDirectionalG={0.9} />}
        {/* If image background is needed, we could use an Environment map or simple plane, but for now we set the scene background */}

        {/* Environment for reflections (Crucial for metallic materials and textures) */}
        <Environment preset="city" environmentIntensity={environmentIntensity} />

        {/* Lighting */}
        <ambientLight intensity={ambientIntensity} />
        <directionalLight
          castShadow
          position={[10, 10, 5]}
          intensity={directionalIntensity}
          color={directionalColor}
          shadow-mapSize={[1024, 1024]}
        />

        {/* Controls */}
        <OrbitControls makeDefault autoRotate autoRotateSpeed={0.5} />

        {/* Model */}
        <Suspense fallback={null}>
          {modelUrl ? <Model url={modelUrl} /> : <DefaultCube />}
        </Suspense>

      </Canvas>
    </div>
  );
}
