import { useAlgorithms } from "@/hooks/use-algorithms";
import { Link } from "wouter";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ArrowRight, BarChart3, GitGraph, Box } from "lucide-react";
import { motion } from "framer-motion";
import { Layout } from "@/components/Layout";

export default function Home() {
  const { data: algorithms, isLoading, error } = useAlgorithms();

  if (isLoading) return (
    <Layout>
      <div className="flex h-[50vh] items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary"></div>
      </div>
    </Layout>
  );

  if (error) return (
    <Layout>
      <div className="flex flex-col h-[50vh] items-center justify-center text-red-400">
        <h2 className="text-2xl font-bold mb-2">Error Loading Algorithms</h2>
        <p className="text-muted-foreground">{error.message}</p>
      </div>
    </Layout>
  );

  const categories = Array.from(new Set(algorithms?.map(a => a.category) || []));

  return (
    <Layout>
      <section className="space-y-6 pb-8 pt-6 md:pb-12 md:pt-10 lg:py-20">
        <div className="flex flex-col items-center gap-4 text-center">
          <Badge variant="outline" className="h-8 px-4 text-sm bg-primary/10 text-primary border-primary/20 backdrop-blur-md">
            Interactive Learning
          </Badge>
          <h1 className="font-display text-4xl font-extrabold tracking-tight sm:text-5xl md:text-6xl lg:text-7xl bg-clip-text text-transparent bg-gradient-to-r from-white to-white/50">
            Sort <span className="text-glow text-primary">Visualizer</span>
          </h1>
          <p className="max-w-[42rem] mx-auto leading-normal text-muted-foreground sm:text-xl sm:leading-8">
            Understand complex sorting algorithms through beautiful, interactive visualizations. 
            Step through various sorting techniques to master computer science concepts.
          </p>
        </div>
      </section>

      <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3 w-full">
        {algorithms?.map((algo, idx) => (
          <motion.div
            key={algo.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.1 }}
          >
            <Link href={`/algo/${algo.slug}`}>
              <Card className="h-full glass-card hover:border-primary/50 transition-all duration-300 hover:shadow-2xl hover:shadow-primary/10 group cursor-pointer overflow-hidden relative">
                <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                <CardHeader>
                  <div className="flex justify-between items-start mb-2">
                    <div className="p-2 rounded-lg bg-black/40 text-primary border border-white/5">
                      <BarChart3 className="w-5 h-5" />
                    </div>
                    <Badge variant="secondary" className="font-mono text-[10px] uppercase tracking-wider">
                      {algo.category}
                    </Badge>
                  </div>
                  <CardTitle className="font-display text-xl group-hover:text-primary transition-colors">
                    {algo.name}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="line-clamp-3 mb-4">
                    {algo.description}
                  </CardDescription>
                  <div className="flex items-center text-sm font-medium text-primary opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300">
                    Visualize <ArrowRight className="w-4 h-4 ml-1" />
                  </div>
                </CardContent>
              </Card>
            </Link>
          </motion.div>
        ))}
      </div>
    </Layout>
  );
}
