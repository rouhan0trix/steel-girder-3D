import { BridgeParameters } from '@/types/bridge';
import { Slider } from '@/components/ui/slider';
import { Label } from '@/components/ui/label';
import { Separator } from '@/components/ui/separator';
import { Settings2, Ruler, Layers, Box } from 'lucide-react';

interface ParameterPanelProps {
  params: BridgeParameters;
  onChange: (params: BridgeParameters) => void;
}

interface ParameterSliderProps {
  label: string;
  value: number;
  min: number;
  max: number;
  step: number;
  unit?: string;
  onChange: (value: number) => void;
}

function ParameterSlider({ label, value, min, max, step, unit = 'mm', onChange }: ParameterSliderProps) {
  return (
    <div className="space-y-2">
      <div className="flex justify-between items-center">
        <Label className="text-xs text-muted-foreground">{label}</Label>
        <span className="text-xs font-mono text-primary">{value.toLocaleString()} {unit}</span>
      </div>
      <Slider
        value={[value]}
        min={min}
        max={max}
        step={step}
        onValueChange={([v]) => onChange(v)}
        className="cursor-pointer"
      />
    </div>
  );
}

export function ParameterPanel({ params, onChange }: ParameterPanelProps) {
  const update = (key: keyof BridgeParameters) => (value: number) => {
    onChange({ ...params, [key]: value });
  };

  return (
    <div className="h-full overflow-y-auto p-4 space-y-6 bg-card/50 backdrop-blur-sm">
      {/* Header */}
      <div className="flex items-center gap-2 text-primary">
        <Settings2 className="w-5 h-5" />
        <h2 className="font-semibold tracking-tight">Bridge Parameters</h2>
      </div>

      {/* Layout Section */}
      <div className="space-y-4">
        <div className="flex items-center gap-2 text-sm font-medium text-foreground">
          <Ruler className="w-4 h-4 text-accent" />
          <span>Geometry & Layout</span>
        </div>
        <div className="space-y-4 pl-6">
          <ParameterSlider
            label="Span Length"
            value={params.spanLength}
            min={6000}
            max={24000}
            step={500}
            onChange={update('spanLength')}
          />
          <ParameterSlider
            label="Number of Girders"
            value={params.nGirders}
            min={2}
            max={6}
            step={1}
            unit=""
            onChange={update('nGirders')}
          />
          <ParameterSlider
            label="Girder Spacing"
            value={params.girderSpacing}
            min={1500}
            max={5000}
            step={100}
            onChange={update('girderSpacing')}
          />
          <ParameterSlider
            label="Skew Angle"
            value={params.skewAngle}
            min={-45}
            max={45}
            step={5}
            unit="°"
            onChange={update('skewAngle')}
          />
        </div>
      </div>

      <Separator className="bg-border/50" />

      {/* Girder Section */}
      <div className="space-y-4">
        <div className="flex items-center gap-2 text-sm font-medium text-foreground">
          <Box className="w-4 h-4 text-accent" />
          <span>I-Section Girder</span>
        </div>
        <div className="space-y-4 pl-6">
          <ParameterSlider
            label="Girder Depth (d)"
            value={params.girderDepth}
            min={400}
            max={1500}
            step={50}
            onChange={update('girderDepth')}
          />
          <ParameterSlider
            label="Flange Width (bf)"
            value={params.girderFlangeWidth}
            min={150}
            max={500}
            step={10}
            onChange={update('girderFlangeWidth')}
          />
          <ParameterSlider
            label="Flange Thickness (tf)"
            value={params.girderFlangeThickness}
            min={8}
            max={40}
            step={2}
            onChange={update('girderFlangeThickness')}
          />
          <ParameterSlider
            label="Web Thickness (tw)"
            value={params.girderWebThickness}
            min={6}
            max={25}
            step={1}
            onChange={update('girderWebThickness')}
          />
        </div>
      </div>

      <Separator className="bg-border/50" />

      {/* Deck Section */}
      <div className="space-y-4">
        <div className="flex items-center gap-2 text-sm font-medium text-foreground">
          <Layers className="w-4 h-4 text-accent" />
          <span>Deck & Parapet</span>
        </div>
        <div className="space-y-4 pl-6">
          <ParameterSlider
            label="Deck Thickness"
            value={params.deckThickness}
            min={100}
            max={400}
            step={10}
            onChange={update('deckThickness')}
          />
          <ParameterSlider
            label="Deck Width"
            value={params.deckWidth}
            min={4000}
            max={12000}
            step={100}
            onChange={update('deckWidth')}
          />
          <ParameterSlider
            label="Parapet Height"
            value={params.parapetHeight}
            min={500}
            max={1500}
            step={50}
            onChange={update('parapetHeight')}
          />
          <ParameterSlider
            label="Parapet Thickness"
            value={params.parapetThickness}
            min={100}
            max={300}
            step={10}
            onChange={update('parapetThickness')}
          />
        </div>
      </div>

      {/* Footer info */}
      <div className="pt-4 border-t border-border/50">
        <p className="text-xs text-muted-foreground text-center">
          All dimensions in millimeters (mm)
        </p>
      </div>
    </div>
  );
}
