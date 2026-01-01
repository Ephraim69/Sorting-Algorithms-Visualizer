import { useState, useRef, useEffect, useCallback } from 'react';
import { Step } from './algorithms/sorting';

export interface AlgorithmExecutorHook {
  currentStep: Step | null;
  stepIndex: number;
  totalSteps: number;
  isPlaying: boolean;
  isFinished: boolean;
  next: () => void;
  prev: () => void;
  play: () => void;
  pause: () => void;
  reset: (newArray: number[]) => void;
  setSpeed: (speed: number) => void;
  speed: number;
  progress: number;
  seek: (percentage: number) => void;
}

export function useAlgorithmExecutor(
  generatorFn: (arr: number[]) => Generator<Step>,
  initialData: number[]
): AlgorithmExecutorHook {
  // Store all steps in memory (for this scale of app, it's fine)
  const [steps, setSteps] = useState<Step[]>([]);
  const [stepIndex, setStepIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [speed, setSpeed] = useState(500); // ms delay

  const timerRef = useRef<NodeJS.Timeout | null>(null);

  // Initialize/Reset
  const generateSteps = useCallback((data: number[]) => {
    const gen = generatorFn(data);
    const allSteps: Step[] = [];
    
    // Initial state
    allSteps.push({
      array: [...data],
      indices: {},
      description: "Initial State"
    });

    for (const step of gen) {
      allSteps.push(step);
    }
    return allSteps;
  }, [generatorFn]);

  // Reset effect
  useEffect(() => {
    const newSteps = generateSteps(initialData);
    setSteps(newSteps);
    setStepIndex(0);
    setIsPlaying(false);
    if (timerRef.current) clearInterval(timerRef.current);
  }, [initialData, generateSteps]);

  // Playback Loop
  useEffect(() => {
    if (isPlaying) {
      timerRef.current = setInterval(() => {
        setStepIndex((prev) => {
          if (prev >= steps.length - 1) {
            setIsPlaying(false);
            return prev;
          }
          return prev + 1;
        });
      }, Math.max(50, 1050 - speed)); // Speed: 1000 = 50ms, 1 = 1049ms
    } else {
      if (timerRef.current) clearInterval(timerRef.current);
    }
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [isPlaying, steps.length, speed]);

  const next = () => {
    setIsPlaying(false);
    setStepIndex((prev) => Math.min(prev + 1, steps.length - 1));
  };

  const prev = () => {
    setIsPlaying(false);
    setStepIndex((prev) => Math.max(prev - 1, 0));
  };

  const play = () => {
    if (stepIndex >= steps.length - 1) {
      setStepIndex(0); // Restart if at end
    }
    setIsPlaying(true);
  };

  const pause = () => setIsPlaying(false);

  const reset = (newArray: number[]) => {
    const newSteps = generateSteps(newArray);
    setSteps(newSteps);
    setStepIndex(0);
    setIsPlaying(false);
  };

  const seek = (percentage: number) => {
    const newIndex = Math.floor((percentage / 100) * (steps.length - 1));
    setStepIndex(Math.max(0, Math.min(newIndex, steps.length - 1)));
  };

  return {
    currentStep: steps[stepIndex] || null,
    stepIndex,
    totalSteps: steps.length,
    isPlaying,
    isFinished: stepIndex === steps.length - 1 && steps.length > 0,
    next,
    prev,
    play,
    pause,
    reset,
    setSpeed,
    speed,
    progress: steps.length > 1 ? (stepIndex / (steps.length - 1)) * 100 : 0,
    seek,
  };
}
