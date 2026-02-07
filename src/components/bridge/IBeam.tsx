import * as THREE from 'three';
import { useMemo } from 'react';

interface IBeamProps {
  length: number;
  depth: number;
  flangeWidth: number;
  flangeThickness: number;
  webThickness: number;
  position?: [number, number, number];
  color?: string;
}

export function IBeam({
  length,
  depth,
  flangeWidth,
  flangeThickness,
  webThickness,
  position = [0, 0, 0],
  color = '#5a7fa8'
}: IBeamProps) {
  const scale = 0.001; // Convert mm to meters for display

  const geometry = useMemo(() => {
    const shape = new THREE.Shape();
    
    const d = depth * scale;
    const bf = flangeWidth * scale;
    const tf = flangeThickness * scale;
    const tw = webThickness * scale;

    // Draw I-section profile (centered)
    const halfBf = bf / 2;
    const halfTw = tw / 2;
    
    // Bottom flange - left
    shape.moveTo(-halfBf, 0);
    shape.lineTo(-halfBf, tf);
    shape.lineTo(-halfTw, tf);
    
    // Web - left side going up
    shape.lineTo(-halfTw, d - tf);
    
    // Top flange - left to right
    shape.lineTo(-halfBf, d - tf);
    shape.lineTo(-halfBf, d);
    shape.lineTo(halfBf, d);
    shape.lineTo(halfBf, d - tf);
    
    // Web - right side going down
    shape.lineTo(halfTw, d - tf);
    shape.lineTo(halfTw, tf);
    
    // Bottom flange - right
    shape.lineTo(halfBf, tf);
    shape.lineTo(halfBf, 0);
    shape.lineTo(-halfBf, 0);

    const extrudeSettings = {
      steps: 1,
      depth: length * scale,
      bevelEnabled: false,
    };

    return new THREE.ExtrudeGeometry(shape, extrudeSettings);
  }, [length, depth, flangeWidth, flangeThickness, webThickness, scale]);

  return (
    <mesh 
      geometry={geometry} 
      position={[position[0] * scale, position[1] * scale, position[2] * scale]}
      castShadow
      receiveShadow
    >
      <meshStandardMaterial 
        color={color} 
        metalness={0.8} 
        roughness={0.3}
      />
    </mesh>
  );
}
