import { Play, Pause, SkipBack, SkipForward, RotateCcw } from "lucide-react";
import { Slider } from "@/components/ui/slider";
import { Button } from "@/components/ui/button";

interface ControlsProps {
  isPlaying: boolean;
  onPlay: () => void;
  onPause: () => void;
  onNext: () => void;
  onPrev: () => void;
  onReset: () => void;
  speed: number;
  onSpeedChange: (val: number) => void;
  progress: number;
  onSeek: (val: number) => void;
  disabled?: boolean;
}

export function Controls({
  isPlaying,
  onPlay,
  onPause,
  onNext,
  onPrev,
  onReset,
  speed,
  onSpeedChange,
  progress,
  onSeek,
  disabled = false,
}: ControlsProps) {
  return (
    <div className="glass-card rounded-2xl p-6 border border-white/10 flex flex-col gap-6">
      {/* Progress Bar */}
      <div className="w-full space-y-2">
        <div className="flex justify-between text-xs text-muted-foreground font-mono uppercase tracking-wider">
          <span>Progress</span>
          <span>{Math.round(progress)}%</span>
        </div>
        <Slider
          value={[progress]}
          max={100}
          step={1}
          onValueChange={(vals) => onSeek(vals[0])}
          className="cursor-pointer"
          disabled={disabled}
        />
      </div>

      <div className="flex items-center justify-between flex-wrap gap-4">
        {/* Playback Controls */}
        <div className="flex items-center gap-2">
          <Button
            variant="outline"
            size="icon"
            onClick={onPrev}
            disabled={disabled}
            className="rounded-full w-10 h-10 hover:bg-white/5 hover:text-white border-white/10"
          >
            <SkipBack className="w-4 h-4" />
          </Button>

          <Button
            size="icon"
            onClick={isPlaying ? onPause : onPlay}
            disabled={disabled}
            className="rounded-full w-14 h-14 bg-gradient-to-br from-primary to-blue-600 hover:scale-105 transition-transform shadow-lg shadow-primary/20"
          >
            {isPlaying ? (
              <Pause className="w-6 h-6 fill-current" />
            ) : (
              <Play className="w-6 h-6 fill-current ml-1" />
            )}
          </Button>

          <Button
            variant="outline"
            size="icon"
            onClick={onNext}
            disabled={disabled}
            className="rounded-full w-10 h-10 hover:bg-white/5 hover:text-white border-white/10"
          >
            <SkipForward className="w-4 h-4" />
          </Button>
          
          <Button
            variant="ghost"
            size="icon"
            onClick={onReset}
            disabled={disabled}
            className="rounded-full w-10 h-10 text-muted-foreground hover:text-white hover:bg-white/5 ml-2"
          >
            <RotateCcw className="w-4 h-4" />
          </Button>
        </div>

        {/* Speed Control */}
        <div className="flex items-center gap-4 min-w-[180px]">
          <span className="text-xs font-mono text-muted-foreground whitespace-nowrap">SPEED</span>
          <Slider
            value={[speed]}
            min={1}
            max={1000}
            step={10}
            onValueChange={(vals) => onSpeedChange(vals[0])}
            disabled={disabled}
          />
        </div>
      </div>
    </div>
  );
}
