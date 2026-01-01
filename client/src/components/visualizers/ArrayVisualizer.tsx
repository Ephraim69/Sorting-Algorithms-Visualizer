import { motion, AnimatePresence } from "framer-motion";
import { Step } from "@/lib/algorithms/sorting";
import { cn } from "@/lib/utils";

interface ArrayVisualizerProps {
  step: Step | null;
  maxVal?: number;
}

export function ArrayVisualizer({ step, maxVal = 100 }: ArrayVisualizerProps) {
  if (!step) {
    return (
      <div className="h-64 flex items-center justify-center text-muted-foreground font-mono">
        Waiting for input...
      </div>
    );
  }

  const { array, indices } = step;
  
  // Calculate dynamic max value if not provided, to scale bars nicely
  const effectiveMax = maxVal || Math.max(...array, 1);

  return (
    <div className="h-[400px] w-full flex items-end justify-center gap-[2px] sm:gap-1 p-4 bg-black/20 rounded-xl border border-white/5 overflow-hidden">
      <AnimatePresence mode='popLayout'>
        {array.map((value, idx) => {
          let state = 'default';
          if (indices.sorted?.includes(idx)) state = 'sorted';
          else if (indices.swapped?.includes(idx)) state = 'swap';
          else if (indices.compared?.includes(idx)) state = 'compare';
          else if (indices.pivot === idx) state = 'pivot';

          return (
            <motion.div
              layout
              key={idx} // Using index as key might cause issues with complex reorders but fine for simple sorting vis where array size is constant
              initial={false}
              animate={{
                height: `${(value / effectiveMax) * 100}%`,
                backgroundColor: getBarColor(state),
              }}
              transition={{
                type: "spring",
                stiffness: 300,
                damping: 25,
              }}
              className={cn(
                "flex-1 min-w-[4px] max-w-[40px] rounded-t-sm opacity-90 hover:opacity-100 relative group",
                state === 'compare' && "z-10 shadow-[0_0_15px_rgba(255,200,0,0.5)]",
                state === 'swap' && "z-10 shadow-[0_0_15px_rgba(255,50,50,0.5)]",
                state === 'pivot' && "z-10 shadow-[0_0_15px_rgba(150,50,255,0.5)]"
              )}
            >
              <div className="opacity-0 group-hover:opacity-100 absolute -top-8 left-1/2 -translate-x-1/2 bg-black/80 text-white text-[10px] px-2 py-1 rounded pointer-events-none whitespace-nowrap z-20 font-mono transition-opacity">
                {value}
              </div>
            </motion.div>
          );
        })}
      </AnimatePresence>
    </div>
  );
}

function getBarColor(state: string) {
  switch (state) {
    case 'compare': return 'hsl(var(--vis-compare))';
    case 'swap': return 'hsl(var(--vis-swap))';
    case 'sorted': return 'hsl(var(--vis-sorted))';
    case 'pivot': return 'hsl(var(--vis-pivot))';
    default: return 'hsl(var(--vis-default))';
  }
}
