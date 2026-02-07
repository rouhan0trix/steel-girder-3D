interface ParapetProps {
  height: number;
  thickness: number;
  length: number;
  position?: [number, number, number];
  color?: string;
}

export function Parapet({
  height,
  thickness,
  length,
  position = [0, 0, 0],
  color = '#6a7a88'
}: ParapetProps) {
  const scale = 0.001;

  return (
    <mesh 
      position={[
        position[0] * scale,
        (position[1] + height / 2) * scale,
        (position[2] + length / 2) * scale
      ]}
      castShadow
      receiveShadow
    >
      <boxGeometry args={[thickness * scale, height * scale, length * scale]} />
      <meshStandardMaterial 
        color={color} 
        roughness={0.9}
        metalness={0.05}
      />
    </mesh>
  );
}
