interface DeckSlabProps {
  width: number;
  thickness: number;
  length: number;
  position?: [number, number, number];
  color?: string;
}

export function DeckSlab({
  width,
  thickness,
  length,
  position = [0, 0, 0],
  color = '#8a9aa8'
}: DeckSlabProps) {
  const scale = 0.001;

  return (
    <mesh 
      position={[
        position[0] * scale,
        (position[1] + thickness / 2) * scale,
        (position[2] + length / 2) * scale
      ]}
      castShadow
      receiveShadow
    >
      <boxGeometry args={[width * scale, thickness * scale, length * scale]} />
      <meshStandardMaterial 
        color={color} 
        roughness={0.8}
        metalness={0.1}
      />
    </mesh>
  );
}
