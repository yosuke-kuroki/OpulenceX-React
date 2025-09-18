import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Package, Layers, Archive } from "lucide-react";
import { Link } from "react-router-dom";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const CreateNFT = () => {
  return (
    <div className="min-h-screen bg-background text-foreground pt-[88px]">
      {/* Background overlays */}
      <div className="fixed inset-0 bg-[var(--luxury-gradient)] -z-20" />
      <div className="fixed inset-0 bg-gradient-radial from-transparent via-background/5 to-background/20 -z-10" />
      
      <Header />
      
      <main className="container mx-auto px-4 py-20">
        {/* Main Content Grid */}
        <div className="grid lg:grid-cols-3 gap-8 max-w-6xl mx-auto mt-16">
          
          {/* Issue Single or Bulk NFTokens */}
          <Card className="group bg-glass-dark/60 backdrop-blur-xl border border-glass-border hover:border-gemstones-amethyst/40 rounded-2xl p-8 text-center hover:scale-[1.02] transition-all duration-700 hover:shadow-luxury">
            <div className="space-y-6">
              {/* Icon */}
              <div className="flex justify-center">
                <div className="w-20 h-20 bg-gradient-to-br from-gemstones-amethyst/20 to-gemstones-pink-spinel/20 border border-gemstones-amethyst/30 rounded-xl flex items-center justify-center group-hover:shadow-gemstones-amethyst transition-all duration-700">
                  <Package className="w-10 h-10 text-gemstones-amethyst" />
                </div>
              </div>
              
              {/* Title */}
              <h2 className="text-xl font-bold text-gemstones-amethyst">
                Issue Single or Bulk NFTokens
              </h2>
              
              {/* Description */}
              <p className="text-sm text-muted-foreground leading-relaxed px-2">
                Experience the convenience of minting NFTs on the XRPL network with our marketplace. Whether you prefer to mint a single NFT or create multiple identical NFTs in bulk, our platform offers seamless issuance options to cater to your needs.
              </p>
              
              {/* Button */}
              <div className="pt-4">
                <Button 
                  asChild
                  className="bg-gradient-to-r from-gemstones-amethyst to-gemstones-pink-spinel hover:from-gemstones-pink-spinel hover:to-gemstones-amethyst text-white border-none transition-all duration-300 hover:scale-105 shadow-platinum hover:shadow-platinum font-semibold px-8 py-2"
                >
                  <Link to="/mint/single-form">
                    Issue NFT
                  </Link>
                </Button>
              </div>
            </div>
          </Card>

          {/* Issue Multi NFTokens */}
          <Card className="group bg-glass-dark/60 backdrop-blur-xl border border-glass-border hover:border-gemstones-amethyst/40 rounded-2xl p-8 text-center hover:scale-[1.02] transition-all duration-700 hover:shadow-luxury">
            <div className="space-y-6">
              {/* Icon */}
              <div className="flex justify-center">
                <div className="w-20 h-20 bg-gradient-to-br from-gemstones-amethyst/20 to-gemstones-pink-spinel/20 border border-gemstones-amethyst/30 rounded-xl flex items-center justify-center group-hover:shadow-gemstones-amethyst transition-all duration-700">
                  <Layers className="w-10 h-10 text-gemstones-amethyst" />
                </div>
              </div>
              
              {/* Title */}
              <h2 className="text-xl font-bold text-gemstones-amethyst">
                Issue Multi NFTokens
              </h2>
              
              {/* Description */}
              <p className="text-sm text-muted-foreground leading-relaxed px-2">
                Unlock the potential of showcasing diverse NFTs with unique metadata and media on our marketplace. Our multi-minting feature allows you to publish multiple NFTs simultaneously, each with its distinct characteristics, enhancing the variety and creativity of your digital assets.
              </p>
              
              {/* Button */}
              <div className="pt-4">
                <Button 
                  asChild
                  className="bg-gradient-to-r from-gemstones-amethyst to-gemstones-pink-spinel hover:from-gemstones-pink-spinel hover:to-gemstones-amethyst text-white border-none transition-all duration-300 hover:scale-105 shadow-platinum hover:shadow-platinum font-semibold px-8 py-2"
                >
                  <Link to="/mint/multiple">
                    Issue NFT
                  </Link>
                </Button>
              </div>
            </div>
          </Card>

          {/* List new collection */}
          <Card className="group bg-glass-dark/60 backdrop-blur-xl border border-glass-border hover:border-gemstones-amethyst/40 rounded-2xl p-8 text-center hover:scale-[1.02] transition-all duration-700 hover:shadow-luxury">
            <div className="space-y-6">
              {/* Icon */}
              <div className="flex justify-center">
                <div className="w-20 h-20 bg-gradient-to-br from-gemstones-amethyst/20 to-gemstones-pink-spinel/20 border border-gemstones-amethyst/30 rounded-xl flex items-center justify-center group-hover:shadow-gemstones-amethyst transition-all duration-700">
                  <Archive className="w-10 h-10 text-gemstones-amethyst" />
                </div>
              </div>
              
              {/* Title */}
              <h2 className="text-xl font-bold text-gemstones-amethyst">
                List new collection
              </h2>
              
              {/* Description */}
              <p className="text-sm text-muted-foreground leading-relaxed px-2">
                Curate and showcase your NFT collection on our marketplace effortlessly. List your NFTs as a collection to attract collectors and enthusiasts, providing a decentralized platform for users to explore and engage with your unique digital creations.
              </p>
              
              {/* Button */}
              <div className="pt-4">
                <Button 
                  asChild
                  className="bg-gradient-to-r from-gemstones-amethyst to-gemstones-pink-spinel hover:from-gemstones-pink-spinel hover:to-gemstones-amethyst text-white border-none transition-all duration-300 hover:scale-105 shadow-platinum hover:shadow-platinum font-semibold px-8 py-2"
                >
                  <Link to="/mint/collection">
                    List Collection
                  </Link>
                </Button>
              </div>
            </div>
          </Card>

        </div>
      </main>

      <Footer />
    </div>
  );
};

export default CreateNFT;