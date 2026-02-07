export interface BridgeParameters {
  // Geometry & Layout
  spanLength: number;
  nGirders: number;
  girderSpacing: number;
  girderOffset: number;
  skewAngle: number;

  // Girder I-Section
  girderDepth: number;
  girderFlangeWidth: number;
  girderFlangeThickness: number;
  girderWebThickness: number;

  // Deck
  deckThickness: number;
  deckWidth: number;

  // Parapet
  parapetHeight: number;
  parapetThickness: number;
}

export const defaultBridgeParameters: BridgeParameters = {
  spanLength: 12000,
  nGirders: 3,
  girderSpacing: 3000,
  girderOffset: 500,
  skewAngle: 0,

  girderDepth: 900,
  girderFlangeWidth: 300,
  girderFlangeThickness: 16,
  girderWebThickness: 10,

  deckThickness: 200,
  deckWidth: 7000,

  parapetHeight: 1000,
  parapetThickness: 150,
};
