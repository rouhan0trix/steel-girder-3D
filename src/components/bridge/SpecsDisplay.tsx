import { BridgeParameters } from '@/types/bridge';
import { Badge } from '@/components/ui/badge';

interface SpecsDisplayProps {
  params: BridgeParameters;
}

export function SpecsDisplay({ params }: SpecsDisplayProps) {
  const calculatedDeckWidth = (params.nGirders - 1) * params.girderSpacing + 2 * params.girderOffset;
  
  return (
    <div className="absolute bottom-4 left-4 right-4 md:left-auto md:right-4 md:w-80">
      <div className="bg-card/80 backdrop-blur-md rounded-lg border border-border/50 p-4 space-y-3">
        <div className="flex items-center justify-between">
          <h3 className="text-sm font-semibold text-foreground">Specifications</h3>
          <Badge variant="outline" className="text-xs border-primary/50 text-primary">
            Live Preview
          </Badge>
        </div>
        
        <div className="grid grid-cols-2 gap-2 text-xs">
          <div className="space-y-1">
            <p className="text-muted-foreground">Total Span</p>
            <p className="font-mono text-foreground">{(params.spanLength / 1000).toFixed(1)} m</p>
          </div>
          <div className="space-y-1">
            <p className="text-muted-foreground">Deck Width</p>
            <p className="font-mono text-foreground">{(params.deckWidth / 1000).toFixed(1)} m</p>
          </div>
          <div className="space-y-1">
            <p className="text-muted-foreground">Girders</p>
            <p className="font-mono text-foreground">{params.nGirders} × I-{params.girderDepth}</p>
          </div>
          <div className="space-y-1">
            <p className="text-muted-foreground">Calculated Width</p>
            <p className="font-mono text-foreground">{(calculatedDeckWidth / 1000).toFixed(1)} m</p>
          </div>
        </div>

        <div className="pt-2 border-t border-border/50">
          <p className="text-xs text-muted-foreground">
            Steel Girder Bridge • pythonOCC Reference Model
          </p>
        </div>
      </div>
    </div>
  );
}
