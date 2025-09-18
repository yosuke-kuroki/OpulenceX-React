
import { Button } from "@/components/ui/button";
import { ArrowRight, Play } from "lucide-react";
import { Link } from "react-router-dom";

const Hero = () => {
  return (
    <section className="relative py-20 lg:py-32 overflow-hidden">
      {/* Animated Background Elements */}
      <div className="absolute inset-0">
        <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-gemstones-amethyst/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-gemstones-pink-spinel/15 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }}></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-gemstones-sapphire/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '2s' }}></div>
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center max-w-4xl mx-auto">
          <h1 className="text-display font-bold text-foreground mb-6 leading-tight">
            Discover Opulent
            <br />
            <span className="bg-gradient-to-r from-gemstones-amethyst via-gemstones-pink-spinel to-gemstones-sapphire bg-clip-text text-transparent">
              Digital Art
            </span>
          </h1>
          
          <p className="text-subtitle text-muted-foreground mb-8 max-w-2xl mx-auto leading-relaxed">
            Explore, collect, and trade extraordinary NFTs from the world's most talented digital artists. Join the future of art ownership.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Button 
              size="lg" 
              className="bg-gradient-to-r from-gemstones-amethyst to-gemstones-pink-spinel hover:from-gemstones-pink-spinel hover:to-gemstones-amethyst text-white border-none px-8 py-4 text-lg transition-all duration-300 hover:scale-105 hover:shadow-xl hover:shadow-platinum/25 group"
              asChild
            >
              <Link to="/explore">
                Explore
                <ArrowRight className="w-5 h-5 ml-2 transition-transform duration-300 group-hover:translate-x-1" />
              </Link>
            </Button>
            
            <Button 
              size="lg" 
              variant="outline" 
              className="border-platinum/20 text-foreground hover:bg-platinum/10 backdrop-blur-sm px-8 py-4 text-lg transition-all duration-300 hover:scale-105 group"
            >
              <Play className="w-5 h-5 mr-2 transition-transform duration-300 group-hover:scale-110" />
              Watch Demo
            </Button>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mt-16 pt-16 border-t border-platinum/20">
            <div className="text-center">
              <div className="text-headline font-bold text-foreground mb-2">250K+</div>
              <div className="text-muted-foreground">Artworks</div>
            </div>
            <div className="text-center">
              <div className="text-headline font-bold text-foreground mb-2">50K+</div>
              <div className="text-muted-foreground">Artists</div>
            </div>
            <div className="text-center">
              <div className="text-headline font-bold text-foreground mb-2">120K+</div>
              <div className="text-muted-foreground">Collectors</div>
            </div>
            <div className="text-center">
              <div className="text-headline font-bold text-foreground mb-2">$2.5M</div>
              <div className="text-muted-foreground">Volume</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
