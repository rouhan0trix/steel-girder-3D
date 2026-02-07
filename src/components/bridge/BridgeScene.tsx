import { Canvas } from '@react-three/fiber';
import { OrbitControls, PerspectiveCamera, Grid, Environment } from '@react-three/drei';
import { BridgeModel } from './BridgeModel';
import { BridgeParameters } from '@/types/bridge';

interface BridgeSceneProps {
  params: BridgeParameters;
}

export function BridgeScene({ params }: BridgeSceneProps) {
  return (
    <Canvas shadows className="w-full h-full">
      <color attach="background" args={['#1a1f2e']} />
      
      <PerspectiveCamera makeDefault position={[15, 8, 15]} fov={45} />
      <OrbitControls 
        enablePan 
        enableZoom 
        enableRotate
        minDistance={5}
        maxDistance={50}
        target={[0, 1, 6]}
      />

      {/* Lighting */}
      <ambientLight intensity={0.4} />
      <directionalLight
        position={[10, 20, 10]}
        intensity={1}
        castShadow
        shadow-mapSize={[2048, 2048]}
      />
      <directionalLight position={[-5, 10, -5]} intensity={0.3} />
      
      {/* Grid floor */}
      <Grid
        position={[0, -0.01, 6]}
        args={[30, 30]}
        cellSize={1}
        cellThickness={0.5}
        cellColor="#2a3a4a"
        sectionSize={5}
        sectionThickness={1}
        sectionColor="#3a5a7a"
        fadeDistance={50}
        fadeStrength={1}
        followCamera={false}
      />

      {/* The Bridge */}
      <BridgeModel params={params} />

      <Environment preset="city" />
    </Canvas>
  );
}
