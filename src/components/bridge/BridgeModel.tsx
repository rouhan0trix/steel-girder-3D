import { BridgeParameters } from '@/types/bridge';
import { IBeam } from './IBeam';
import { DeckSlab } from './DeckSlab';
import { Parapet } from './Parapet';

interface BridgeModelProps {
  params: BridgeParameters;
}

export function BridgeModel({ params }: BridgeModelProps) {
  const {
    spanLength,
    nGirders,
    girderSpacing,
    girderDepth,
    girderFlangeWidth,
    girderFlangeThickness,
    girderWebThickness,
    deckThickness,
    deckWidth,
    parapetHeight,
    parapetThickness,
    skewAngle,
  } = params;

  // Convert skew angle to radians
  const skewRadians = (skewAngle * Math.PI) / 180;

  // Calculate girder positions (centered)
  const totalGirderSpan = (nGirders - 1) * girderSpacing;
  const startX = -totalGirderSpan / 2;

  const girders = [];
  for (let i = 0; i < nGirders; i++) {
    const xPos = startX + i * girderSpacing - girderFlangeWidth / 2;
    girders.push(
      <IBeam
        key={`girder-${i}`}
        length={spanLength}
        depth={girderDepth}
        flangeWidth={girderFlangeWidth}
        flangeThickness={girderFlangeThickness}
        webThickness={girderWebThickness}
        position={[xPos, 0, 0]}
      />
    );
  }

  // Deck position - on top of girders
  const deckY = girderDepth;

  // Parapet positions - on edges of deck
  const parapetY = deckY + deckThickness;
  const leftParapetX = -deckWidth / 2 + parapetThickness / 2;
  const rightParapetX = deckWidth / 2 - parapetThickness / 2;

  return (
    <group rotation={[0, skewRadians, 0]}>
      {/* Steel Girders */}
      {girders}

      {/* Concrete Deck */}
      <DeckSlab
        width={deckWidth}
        thickness={deckThickness}
        length={spanLength}
        position={[0, deckY, 0]}
      />

      {/* Left Parapet */}
      <Parapet
        height={parapetHeight}
        thickness={parapetThickness}
        length={spanLength}
        position={[leftParapetX, parapetY, 0]}
      />

      {/* Right Parapet */}
      <Parapet
        height={parapetHeight}
        thickness={parapetThickness}
        length={spanLength}
        position={[rightParapetX, parapetY, 0]}
      />
    </group>
  );
}
