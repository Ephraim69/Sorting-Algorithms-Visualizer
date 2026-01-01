import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { type Algorithm } from "@shared/schema";
import { Clock, Database, Info } from "lucide-react";

interface AlgorithmInfoProps {
  algorithm: Algorithm;
}

export function AlgorithmInfo({ algorithm }: AlgorithmInfoProps) {
  // Safe cast for complexity as it comes as jsonb
  const complexity = algorithm.complexity as {
    time: { best: string; average: string; worst: string };
    space: string;
  };

  return (
    <Card className="glass-card border-none bg-card/40">
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle className="text-2xl font-display">{algorithm.name}</CardTitle>
          <Badge variant="outline" className="uppercase font-mono tracking-widest text-[10px]">
            {algorithm.category}
          </Badge>
        </div>
      </CardHeader>
      <CardContent className="space-y-6">
        <p className="text-muted-foreground leading-relaxed">
          {algorithm.description}
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="p-4 rounded-xl bg-black/20 border border-white/5 space-y-3">
            <div className="flex items-center gap-2 text-primary">
              <Clock className="w-4 h-4" />
              <h4 className="font-semibold text-sm uppercase tracking-wider">Time Complexity</h4>
            </div>
            <div className="grid grid-cols-[80px_1fr] gap-y-2 text-sm font-mono">
              <span className="text-muted-foreground">Best</span>
              <span className="text-green-400">{complexity.time.best}</span>
              <span className="text-muted-foreground">Average</span>
              <span className="text-yellow-400">{complexity.time.average}</span>
              <span className="text-muted-foreground">Worst</span>
              <span className="text-red-400">{complexity.time.worst}</span>
            </div>
          </div>

          <div className="p-4 rounded-xl bg-black/20 border border-white/5 space-y-3">
            <div className="flex items-center gap-2 text-accent">
              <Database className="w-4 h-4" />
              <h4 className="font-semibold text-sm uppercase tracking-wider">Space Complexity</h4>
            </div>
            <div className="text-2xl font-mono text-white">
              {complexity.space}
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
