import { useState } from 'react';
import { BridgeScene } from '@/components/bridge/BridgeScene';
import { ParameterPanel } from '@/components/bridge/ParameterPanel';
import { SpecsDisplay } from '@/components/bridge/SpecsDisplay';
import { CrossSectionDiagram } from '@/components/bridge/CrossSectionDiagram';
import { BridgeParameters, defaultBridgeParameters } from '@/types/bridge';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import { Settings2, RotateCcw, Layers } from 'lucide-react';

const Index = () => {
  const [params, setParams] = useState<BridgeParameters>(defaultBridgeParameters);
  const [isOpen, setIsOpen] = useState(false);
  const [showCrossSection, setShowCrossSection] = useState(false);

  const resetParams = () => setParams(defaultBridgeParameters);

  return (
    <div className="h-screen w-screen flex flex-col bg-background overflow-hidden">
      {/* Header */}
      <header className="flex-shrink-0 border-b border-border/50 bg-card/50 backdrop-blur-sm">
        <div className="flex items-center justify-between px-4 py-3">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded bg-gradient-to-br from-primary to-accent flex items-center justify-center">
              <span className="text-xs font-bold text-primary-foreground">3D</span>
            </div>
            <div>
              <h1 className="text-lg font-semibold tracking-tight text-foreground">
                Steel Girder Bridge Configurator
              </h1>
              <p className="text-xs text-muted-foreground hidden sm:block">
                Interactive parametric CAD visualization
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setShowCrossSection(!showCrossSection)}
              className="text-muted-foreground hover:text-foreground"
            >
              <Layers className="w-4 h-4 mr-1" />
              <span className="hidden sm:inline">Cross-Section</span>
            </Button>
            <Button
              variant="ghost"
              size="sm"
              onClick={resetParams}
              className="text-muted-foreground hover:text-foreground"
            >
              <RotateCcw className="w-4 h-4 mr-1" />
              <span className="hidden sm:inline">Reset</span>
            </Button>
            
            {/* Mobile menu trigger */}
            <Sheet open={isOpen} onOpenChange={setIsOpen}>
              <SheetTrigger asChild>
                <Button variant="outline" size="sm" className="lg:hidden">
                  <Settings2 className="w-4 h-4 mr-1" />
                  Parameters
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="w-80 p-0">
                <ParameterPanel params={params} onChange={setParams} />
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </header>

      {/* Main content */}
      <div className="flex-1 flex overflow-hidden">
        {/* 3D Viewport */}
        <div className="flex-1 relative">
          <BridgeScene params={params} />
          <SpecsDisplay params={params} />
          
          {/* Cross-section diagram overlay */}
          {showCrossSection && (
            <div className="absolute top-16 right-4 z-10">
              <CrossSectionDiagram params={params} />
            </div>
          )}
          
          {/* Controls hint */}
          <div className="absolute top-4 left-4 bg-card/60 backdrop-blur-sm rounded-lg px-3 py-2 border border-border/30">
            <p className="text-xs text-muted-foreground">
              <span className="text-foreground font-medium">Controls:</span> Drag to rotate • Scroll to zoom • Shift+drag to pan
            </p>
          </div>
        </div>

        {/* Desktop parameter panel */}
        <aside className="hidden lg:block w-80 border-l border-border/50 bg-card/30">
          <ParameterPanel params={params} onChange={setParams} />
        </aside>
      </div>
    </div>
  );
};

export default Index;
