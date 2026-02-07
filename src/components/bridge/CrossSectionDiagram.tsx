import { BridgeParameters } from '@/types/bridge';

interface CrossSectionDiagramProps {
  params: BridgeParameters;
}

export function CrossSectionDiagram({ params }: CrossSectionDiagramProps) {
  const { girderDepth, girderFlangeWidth, girderFlangeThickness, girderWebThickness } = params;

  // SVG dimensions and scaling
  const svgWidth = 280;
  const svgHeight = 200;
  const padding = 40;
  
  // Scale to fit
  const maxDimension = Math.max(girderDepth, girderFlangeWidth);
  const scale = (Math.min(svgWidth, svgHeight) - padding * 2) / maxDimension;
  
  // Scaled dimensions
  const d = girderDepth * scale;
  const bf = girderFlangeWidth * scale;
  const tf = girderFlangeThickness * scale;
  const tw = girderWebThickness * scale;
  
  // Center position
  const cx = svgWidth / 2;
  const cy = svgHeight / 2;
  
  // I-beam path (centered)
  const halfBf = bf / 2;
  const halfTw = tw / 2;
  const halfD = d / 2;
  
  const iBeamPath = `
    M ${cx - halfBf} ${cy + halfD}
    L ${cx - halfBf} ${cy + halfD - tf}
    L ${cx - halfTw} ${cy + halfD - tf}
    L ${cx - halfTw} ${cy - halfD + tf}
    L ${cx - halfBf} ${cy - halfD + tf}
    L ${cx - halfBf} ${cy - halfD}
    L ${cx + halfBf} ${cy - halfD}
    L ${cx + halfBf} ${cy - halfD + tf}
    L ${cx + halfTw} ${cy - halfD + tf}
    L ${cx + halfTw} ${cy + halfD - tf}
    L ${cx + halfBf} ${cy + halfD - tf}
    L ${cx + halfBf} ${cy + halfD}
    Z
  `;

  // Dimension line offset
  const dimOffset = 12;

  return (
    <div className="bg-card/80 backdrop-blur-md rounded-lg border border-border/50 p-3">
      <h4 className="text-xs font-semibold text-foreground mb-2 text-center">I-Section Cross-Section</h4>
      <svg width={svgWidth} height={svgHeight} className="mx-auto">
        {/* I-beam shape */}
        <path
          d={iBeamPath}
          fill="hsl(var(--primary) / 0.3)"
          stroke="hsl(var(--primary))"
          strokeWidth={1.5}
        />
        
        {/* Depth dimension (d) - right side */}
        <line
          x1={cx + halfBf + dimOffset}
          y1={cy - halfD}
          x2={cx + halfBf + dimOffset}
          y2={cy + halfD}
          stroke="hsl(var(--accent))"
          strokeWidth={1}
          markerStart="url(#arrowStart)"
          markerEnd="url(#arrowEnd)"
        />
        <text
          x={cx + halfBf + dimOffset + 8}
          y={cy}
          fill="hsl(var(--foreground))"
          fontSize={10}
          dominantBaseline="middle"
          className="font-mono"
        >
          d={girderDepth}
        </text>
        
        {/* Flange width dimension (bf) - bottom */}
        <line
          x1={cx - halfBf}
          y1={cy + halfD + dimOffset}
          x2={cx + halfBf}
          y2={cy + halfD + dimOffset}
          stroke="hsl(var(--accent))"
          strokeWidth={1}
          markerStart="url(#arrowStart)"
          markerEnd="url(#arrowEnd)"
        />
        <text
          x={cx}
          y={cy + halfD + dimOffset + 12}
          fill="hsl(var(--foreground))"
          fontSize={10}
          textAnchor="middle"
          className="font-mono"
        >
          bf={girderFlangeWidth}
        </text>
        
        {/* Flange thickness dimension (tf) - top left */}
        <line
          x1={cx - halfBf - dimOffset}
          y1={cy - halfD}
          x2={cx - halfBf - dimOffset}
          y2={cy - halfD + tf}
          stroke="hsl(var(--muted-foreground))"
          strokeWidth={1}
        />
        <text
          x={cx - halfBf - dimOffset - 4}
          y={cy - halfD + tf / 2}
          fill="hsl(var(--muted-foreground))"
          fontSize={9}
          textAnchor="end"
          dominantBaseline="middle"
          className="font-mono"
        >
          tf={girderFlangeThickness}
        </text>
        
        {/* Web thickness dimension (tw) - center */}
        <line
          x1={cx - halfTw}
          y1={cy}
          x2={cx + halfTw}
          y2={cy}
          stroke="hsl(var(--muted-foreground))"
          strokeWidth={1}
        />
        <text
          x={cx}
          y={cy - 8}
          fill="hsl(var(--muted-foreground))"
          fontSize={9}
          textAnchor="middle"
          className="font-mono"
        >
          tw={girderWebThickness}
        </text>
        
        {/* Arrow markers */}
        <defs>
          <marker
            id="arrowStart"
            markerWidth={6}
            markerHeight={6}
            refX={3}
            refY={3}
            orient="auto"
          >
            <path d="M6,0 L6,6 L0,3 Z" fill="hsl(var(--accent))" />
          </marker>
          <marker
            id="arrowEnd"
            markerWidth={6}
            markerHeight={6}
            refX={3}
            refY={3}
            orient="auto"
          >
            <path d="M0,0 L0,6 L6,3 Z" fill="hsl(var(--accent))" />
          </marker>
        </defs>
      </svg>
      <p className="text-[10px] text-muted-foreground text-center mt-1">All dimensions in mm</p>
    </div>
  );
}
