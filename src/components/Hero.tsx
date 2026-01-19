import { ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';

export function Hero() {
  return (
    <section className="relative min-h-[70vh] flex items-center bg-gradient-to-br from-secondary via-background to-muted overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-80 h-80 rounded-full bg-primary/5 blur-3xl" />
        <div className="absolute bottom-0 left-1/4 w-96 h-96 rounded-full bg-accent/10 blur-3xl" />
      </div>

      <div className="container mx-auto px-4 py-20 grid lg:grid-cols-2 gap-12 items-center relative">
        {/* Content */}
        <div className="space-y-6 animate-fade-in">
          <span className="inline-block text-sm font-medium tracking-widest uppercase text-primary">
            New Collection
          </span>
          <h1 className="font-heading text-5xl md:text-6xl lg:text-7xl font-semibold text-foreground leading-tight">
            Curated with
            <span className="block text-primary">intention</span>
          </h1>
          <p className="text-lg text-muted-foreground max-w-md">
            Discover handcrafted pieces designed to elevate your everyday. 
            Each item tells a story of artisanship and timeless design.
          </p>
          <div className="flex flex-wrap gap-4 pt-4">
            <Button size="lg" className="gap-2 group">
              Shop Collection
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Button>
            <Button variant="outline" size="lg">
              View Lookbook
            </Button>
          </div>
        </div>

        {/* Hero Image */}
        <div className="relative animate-scale-in">
          <div className="aspect-[4/5] rounded-2xl overflow-hidden bg-muted shadow-elevated">
            <img
              src="https://images.unsplash.com/photo-1441984904996-e0b6ba687e04?w=800"
              alt="Curated lifestyle products"
              className="w-full h-full object-cover"
            />
          </div>
          {/* Floating badge */}
          <div className="absolute -bottom-6 -left-6 bg-card p-6 rounded-xl shadow-elevated max-w-[200px]">
            <p className="font-heading text-3xl font-semibold text-primary">200+</p>
            <p className="text-sm text-muted-foreground">Artisan crafted pieces</p>
          </div>
        </div>
      </div>
    </section>
  );
}
