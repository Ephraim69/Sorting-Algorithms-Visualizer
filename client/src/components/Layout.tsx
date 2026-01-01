import { Link, useLocation } from "wouter";
import { cn } from "@/lib/utils";
import { Github, Menu } from "lucide-react";
import { Button } from "./ui/button";
import {
  Sheet,
  SheetContent,
  SheetTrigger,
} from "@/components/ui/sheet";
import { useAlgorithms } from "@/hooks/use-algorithms";

export function Layout({ children }: { children: React.ReactNode }) {
  const [location] = useLocation();
  const { data: algorithms } = useAlgorithms();

  const navItems = [
    { label: "Home", href: "/" },
    // Dynamically generated links would go here in a real sidebar
  ];

  return (
    <div className="min-h-screen bg-background flex flex-col font-sans">
      <header className="sticky top-0 z-50 w-full border-b border-white/5 bg-background/80 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container flex h-16 items-center">
          <div className="mr-4 hidden md:flex">
            <Link href="/" className="mr-6 flex items-center space-x-2">
              <span className="hidden font-bold font-display text-xl tracking-tight sm:inline-block">
                Sort <span className="text-primary">Visualizer</span>
              </span>
            </Link>
            <nav className="flex items-center space-x-6 text-sm font-medium">
              <Link href="/" className={cn("transition-colors hover:text-foreground/80", location === "/" ? "text-foreground" : "text-foreground/60")}>
                Dashboard
              </Link>
            </nav>
          </div>
          
          <div className="flex flex-1 items-center justify-between space-x-2 md:justify-end">
             {/* Mobile Menu */}
            <Sheet>
              <SheetTrigger asChild>
                <Button variant="ghost" className="mr-2 px-0 text-base hover:bg-transparent focus-visible:bg-transparent focus-visible:ring-0 focus-visible:ring-offset-0 md:hidden">
                  <Menu className="h-6 w-6" />
                  <span className="sr-only">Toggle Menu</span>
                </Button>
              </SheetTrigger>
              <SheetContent side="left" className="pr-0 bg-background/95 backdrop-blur-xl border-r-white/10">
                <Link href="/" className="flex items-center">
                  <span className="font-bold font-display text-2xl">Sort <span className="text-primary">Visualizer</span></span>
                </Link>
                <div className="my-8 flex flex-col space-y-4">
                  <h4 className="font-mono text-xs uppercase text-muted-foreground tracking-wider mb-2">Algorithms</h4>
                  {algorithms?.map(algo => (
                    <Link 
                      key={algo.id} 
                      href={`/algo/${algo.slug}`}
                      className={cn(
                        "text-lg font-medium transition-colors hover:text-primary",
                        location === `/algo/${algo.slug}` ? "text-primary" : "text-muted-foreground"
                      )}
                    >
                      {algo.name}
                    </Link>
                  ))}
                </div>
              </SheetContent>
            </Sheet>

            <div className="w-full flex-1 md:w-auto md:flex-none">
              {/* Could add search here */}
            </div>
            
            <nav className="flex items-center">
              <Link href="https://github.com" target="_blank" rel="noreferrer">
                <div className="inline-flex items-center justify-center rounded-md text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50 hover:bg-accent hover:text-accent-foreground h-9 py-2 w-9">
                  <Github className="h-5 w-5" />
                  <span className="sr-only">GitHub</span>
                </div>
              </Link>
            </nav>
          </div>
        </div>
      </header>
      <main className="flex-1 w-full max-w-7xl mx-auto py-6 md:py-10 px-4">
        {children}
      </main>
      <footer className="border-t border-white/5 py-6 md:py-0">
        <div className="container flex flex-col items-center justify-between gap-4 md:h-24 md:flex-row">
          <p className="text-center text-sm leading-loose text-muted-foreground md:text-left">
            Built by <span className="font-medium underline underline-offset-4">Design Engineer</span>. 
            The source code is available on GitHub.
          </p>
        </div>
      </footer>
    </div>
  );
}
