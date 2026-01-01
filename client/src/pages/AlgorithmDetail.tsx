import { useEffect, useState } from "react";
import { useRoute, useLocation } from "wouter";
import { useAlgorithm, usePresets } from "@/hooks/use-algorithms";
import { Layout } from "@/components/Layout";
import { bubbleSort, insertionSort, selectionSort } from "@/lib/algorithms/sorting";
import { useAlgorithmExecutor } from "@/lib/engine";
import { ArrayVisualizer } from "@/components/visualizers/ArrayVisualizer";
import { Controls } from "@/components/Controls";
import { AlgorithmInfo } from "@/components/AlgorithmInfo";
import { Button } from "@/components/ui/button";
import { RefreshCw, Shuffle } from "lucide-react";

// Mapping from slug to implementation
const ALGORITHMS: Record<string, (arr: number[]) => Generator<any>> = {
  'bubble-sort': bubbleSort,
  'insertion-sort': insertionSort,
  'selection-sort': selectionSort,
};

// Default random array generator
const generateRandomArray = (size = 20, max = 100) => 
  Array.from({ length: size }, () => Math.floor(Math.random() * max) + 5);

export default function AlgorithmDetail() {
  const [match, params] = useRoute("/algo/:slug");
  const [, setLocation] = useLocation();
  const slug = params?.slug || "";

  // Data Fetching
  const { data: algorithm, isLoading } = useAlgorithm(slug);
  const { data: presets } = usePresets(algorithm?.id);

  // Local State
  const [data, setData] = useState<number[]>(generateRandomArray());
  const implementation = ALGORITHMS[slug];

  // Engine Hook
  const engine = useAlgorithmExecutor(
    implementation,
    data
  );

  // Reset engine when algorithm or data changes
  useEffect(() => {
    if (implementation) {
      engine.reset(data);
    }
  }, [data, slug, implementation]); // Added implementation to dependencies

  if (!match) {
    setLocation("/404");
    return null;
  }

  if (isLoading) {
     return (
      <Layout>
        <div className="flex h-[80vh] items-center justify-center">
          <div className="animate-spin rounded-full h-16 w-16 border-t-2 border-b-2 border-primary"></div>
        </div>
      </Layout>
    );
  }

  if (!algorithm || !implementation) {
    return (
      <Layout>
        <div className="flex flex-col items-center justify-center h-[50vh] space-y-4">
          <h1 className="text-3xl font-display font-bold">Algorithm Not Found</h1>
          <p className="text-muted-foreground">This algorithm hasn't been implemented yet.</p>
          <Button onClick={() => setLocation("/")}>Go Back Home</Button>
        </div>
      </Layout>
    );
  }

  const handleRandomize = () => {
    const newData = generateRandomArray();
    setData(newData);
    engine.reset(newData);
  };

  const handlePresetSelect = (presetData: any) => {
    if (Array.isArray(presetData)) {
      setData(presetData);
      engine.reset(presetData);
    }
  };

  return (
    <Layout>
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Main Visualization Area */}
        <div className="lg:col-span-8 space-y-6">
          <div className="flex items-center justify-between mb-4">
            <h1 className="text-3xl md:text-4xl font-display font-bold text-white tracking-tight">
              {algorithm.name}
            </h1>
            <div className="flex gap-2">
               {/* Preset Buttons */}
               {presets?.map((preset) => (
                 <Button 
                   key={preset.id} 
                   variant="outline" 
                   size="sm"
                   onClick={() => handlePresetSelect(preset.data)}
                   className="hidden sm:flex"
                 >
                   {preset.name}
                 </Button>
               ))}
              <Button onClick={handleRandomize} variant="secondary" size="sm">
                <Shuffle className="w-4 h-4 mr-2" />
                Randomize
              </Button>
            </div>
          </div>

          <ArrayVisualizer step={engine.currentStep as any} />
          
          <div className="mt-8">
             <Controls 
               isPlaying={engine.isPlaying}
               onPlay={engine.play}
               onPause={engine.pause}
               onNext={engine.next}
               onPrev={engine.prev}
               onReset={() => engine.reset(data)}
               speed={engine.speed}
               onSpeedChange={engine.setSpeed}
               progress={engine.progress}
               onSeek={engine.seek}
             />
          </div>

          {/* Current Step Description */}
          <div className="glass-card p-6 rounded-xl border-l-4 border-primary">
            <h3 className="text-sm font-mono text-muted-foreground uppercase mb-2">Current Operation</h3>
            <p className="text-lg font-medium font-mono text-white min-h-[1.75rem]">
              {engine.currentStep?.description || "Ready to start..."}
            </p>
          </div>
        </div>

        {/* Sidebar Info */}
        <div className="lg:col-span-4 space-y-6">
          <AlgorithmInfo algorithm={algorithm} />
          
          {/* Legend */}
          <div className="glass-card p-6 rounded-xl space-y-4">
             <h3 className="font-display font-bold text-lg">Color Legend</h3>
             <div className="grid grid-cols-2 gap-3">
               <div className="flex items-center gap-2">
                 <div className="w-4 h-4 rounded bg-[hsl(var(--vis-default))]" />
                 <span className="text-sm text-muted-foreground">Default</span>
               </div>
               <div className="flex items-center gap-2">
                 <div className="w-4 h-4 rounded bg-[hsl(var(--vis-compare))]" />
                 <span className="text-sm text-muted-foreground">Compare</span>
               </div>
               <div className="flex items-center gap-2">
                 <div className="w-4 h-4 rounded bg-[hsl(var(--vis-swap))]" />
                 <span className="text-sm text-muted-foreground">Swap</span>
               </div>
               <div className="flex items-center gap-2">
                 <div className="w-4 h-4 rounded bg-[hsl(var(--vis-sorted))]" />
                 <span className="text-sm text-muted-foreground">Sorted</span>
               </div>
             </div>
          </div>
        </div>
      </div>
    </Layout>
  );
}
