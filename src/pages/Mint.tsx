import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Image, Images, Package, Zap, Box } from "lucide-react";
import { Link } from "react-router-dom";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const Mint = () => {
  const collectionOption = {
    title: "Launch Your Art Collection",
    description: "Take your art to the next level! Group your NFTs into a beautiful collection that tells your story. Collections help art lovers discover your work and make it easier for collectors to find and follow your artistic journey.",
    icon: Package,
    buttonText: "Create Collection",
    href: "/mint/collection",
    gradient: "from-pink-500/20 to-purple-500/20"
  };

  const mintOptions = [
    {
      title: "Create Single or Bulk NFTs",
      description: "Perfect for beginners! Start your NFT journey by creating one digital artwork or making multiple copies (bulk) of the same piece. Our simple process makes it easy to turn your art into NFTs on the secure XRPL network. *Note: Dynamic NFTs (that can change over time) can be created using the 'Make NFT Mutable' option in the form.*",
      icon: Image,
      buttonText: "Create NFT",
      href: "/mint/nft",
      gradient: "from-gold/20 to-opalescent/20"
    },
    {
      title: "Create Multiple Unique NFTs",
      description: "Ready to showcase a variety of artworks? Create multiple NFTs at once, each with its own unique image and details. Perfect for artists who want to launch an entire series or collection of different pieces. *Note: For dynamic NFTs that can evolve over time, enable the 'Make NFT Mutable' option when creating your NFTs.*",
      icon: Images,
      buttonText: "Create NFTs",
      href: "/mint/multiple",
      gradient: "from-purple-500/20 to-blue-500/20"
    },
    {
      title: "Create Phygital NFTs",
      description: "Bridge the digital and physical worlds! Create NFTs that come with real, physical items. Perfect for artists selling limited edition prints, merchandise, or collectibles that buyers can hold alongside their digital art.",
      icon: Box,
      buttonText: "Create Phygital",
      href: "/mint/phygital",
      gradient: "from-emerald-500/20 to-teal-500/20"
    }
  ];

  return (
    <div className="min-h-screen bg-background text-foreground pt-[88px]">
      {/* Background overlays */}
      <div className="fixed inset-0 bg-[var(--luxury-gradient)] opacity-95 -z-10" />
      <div className="fixed inset-0 bg-[radial-gradient(circle_at_30%_20%,hsl(46_100%_68%/0.1)_0%,transparent_50%),radial-gradient(circle_at_70%_80%,hsl(280_100%_85%/0.15)_0%,transparent_50%)] -z-10" />
      
      <Header />
      
      <main className="container mx-auto px-4 py-20">
        {/* Header Section */}
        <div className="text-center mb-16">
          <div className="flex items-center justify-center gap-3 mb-6">
            <div className="w-12 h-12 bg-gradient-to-r from-gemstones-amethyst to-gemstones-pink-spinel rounded-xl flex items-center justify-center shadow-gemstones-amethyst animate-glow">
              <Zap className="w-6 h-6 text-white" />
            </div>
            <h1 className="text-4xl lg:text-6xl font-bold font-elegant">
              <span className="text-platinum">Create</span>
              <span className="bg-gradient-to-r from-gemstones-amethyst via-gemstones-pink-spinel to-gemstones-sapphire bg-clip-text text-transparent"> Your NFTs</span>
            </h1>
          </div>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            Turn your digital art into NFTs! Whether you're new to digital art or an experienced creator, we make it simple to share your work with the world.
          </p>
        </div>

        {/* Featured Collection Option */}
        <div className="mb-16">
          <div className="text-center mb-8">
            <h2 className="text-2xl font-bold font-elegant text-foreground mb-2">Start with a Collection</h2>
            <p className="text-muted-foreground">Organize and showcase your art professionally</p>
          </div>
          <div className="max-w-3xl mx-auto">
            <Card className="group relative bg-gradient-to-br from-pink-500/10 to-purple-500/10 backdrop-blur-xl border-2 border-pink-500/30 hover:border-pink-500/60 transition-all duration-700 hover:scale-[1.02] hover:shadow-2xl p-10 rounded-3xl overflow-hidden">
              {/* Enhanced background gradient overlay */}
              <div className={`absolute inset-0 bg-gradient-to-br ${collectionOption.gradient} opacity-50 group-hover:opacity-80 transition-all duration-700 -z-10`} />
              
              <div className="flex flex-col lg:flex-row items-center gap-8">
                {/* Icon */}
                <div className="flex-shrink-0">
                  <div className="w-24 h-24 bg-gradient-to-br from-pink-500/30 to-purple-500/30 border-2 border-pink-500/50 rounded-3xl flex items-center justify-center group-hover:shadow-2xl group-hover:border-pink-500/70 transition-all duration-700 shadow-pink-500/20">
                    <collectionOption.icon className="w-12 h-12 text-pink-400" />
                  </div>
                </div>

                {/* Content */}
                <div className="flex-1 text-center lg:text-left space-y-4">
                  <h3 className="text-2xl font-bold font-elegant text-foreground group-hover:text-pink-400 transition-colors duration-700">
                    {collectionOption.title}
                  </h3>
                  <p className="text-muted-foreground leading-relaxed">
                    {collectionOption.description}
                  </p>
                </div>

                {/* Button */}
                <div className="flex-shrink-0">
                  <Button 
                    asChild
                    size="lg"
                    className="bg-gradient-to-r from-pink-500 to-purple-500 text-white hover:from-pink-600 hover:to-purple-600 hover:scale-105 transition-all duration-300 px-8 py-3 font-semibold text-lg rounded-xl shadow-lg"
                  >
                    <Link to={collectionOption.href}>
                      {collectionOption.buttonText}
                    </Link>
                  </Button>
                </div>
              </div>

              {/* Enhanced hover glow effect */}
              <div className="absolute inset-0 rounded-3xl bg-gradient-to-r from-pink-500/20 to-purple-500/20 opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none" />
            </Card>
          </div>
        </div>

        {/* NFT Creation Options */}
        <div className="mb-16">
          <div className="text-center mb-8">
            <h2 className="text-2xl font-bold font-elegant text-foreground mb-2">Create Individual NFTs</h2>
            <p className="text-muted-foreground">Choose the perfect format for your digital art</p>
          </div>
          <div className="grid lg:grid-cols-2 gap-8 max-w-6xl mx-auto">
            {mintOptions.map((option, index) => (
              <Card 
                key={option.title}
                className="group relative bg-glass-dark/60 backdrop-blur-xl border border-glass-border hover:border-gold/40 transition-all duration-700 hover:scale-[1.02] hover:shadow-luxury p-8 rounded-2xl overflow-hidden"
              >
                {/* Background gradient overlay */}
                <div className={`absolute inset-0 bg-gradient-to-br ${option.gradient} opacity-0 group-hover:opacity-100 transition-all duration-700 -z-10`} />
                
                {/* Icon */}
                <div className="flex justify-center mb-6">
                  <div className="w-20 h-20 bg-gradient-to-br from-gemstones-amethyst/20 to-gemstones-pink-spinel/20 border border-gemstones-amethyst/30 rounded-2xl flex items-center justify-center group-hover:shadow-gemstones-amethyst group-hover:border-gemstones-amethyst/60 transition-all duration-700">
                    <option.icon className="w-10 h-10 text-gemstones-amethyst" />
                  </div>
                </div>

                {/* Content */}
                <div className="text-center space-y-4">
                  <h3 className="text-xl font-bold font-elegant text-foreground group-hover:text-gemstones-amethyst transition-colors duration-700">
                    {option.title}
                  </h3>
                  <p className="text-muted-foreground leading-relaxed text-sm">
                    {option.description}
                  </p>
                </div>

                {/* Button */}
                <div className="mt-8 flex justify-center">
                  <Button 
                    asChild
                    className="bg-gradient-to-r from-gemstones-amethyst to-gemstones-pink-spinel hover:from-gemstones-pink-spinel hover:to-gemstones-amethyst text-white border-none transition-all duration-300 hover:scale-105 shadow-platinum hover:shadow-platinum font-semibold px-8 py-2"
                  >
                    <Link to={option.href}>
                      {option.buttonText}
                    </Link>
                  </Button>
                </div>

                {/* Hover glow effect */}
                <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-gemstones-amethyst/10 to-gemstones-pink-spinel/10 opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none" />
              </Card>
            ))}
          </div>
        </div>

        {/* Additional Info Section */}
        <div className="mt-20 text-center">
          <div className="bg-glass-dark/40 backdrop-blur-xl border border-glass-border rounded-2xl p-8 max-w-4xl mx-auto">
            <h2 className="text-2xl font-bold font-elegant text-foreground mb-4">
              Why Artists Love Creating NFTs with Us
            </h2>
            <div className="grid md:grid-cols-3 gap-6 mt-8">
              <div className="text-center">
                <div className="w-12 h-12 bg-gradient-to-r from-gemstones-amethyst/20 to-gemstones-pink-spinel/20 rounded-xl flex items-center justify-center mx-auto mb-3">
                  <Zap className="w-6 h-6 text-gemstones-amethyst" />
                </div>
                <h3 className="font-semibold text-foreground mb-2">Quick & Safe</h3>
                <p className="text-sm text-muted-foreground">Create your NFTs in minutes on a secure network trusted by artists worldwide</p>
              </div>
              <div className="text-center">
                <div className="w-12 h-12 bg-gradient-to-r from-gemstones-amethyst/20 to-gemstones-pink-spinel/20 rounded-xl flex items-center justify-center mx-auto mb-3">
                  <Package className="w-6 h-6 text-gemstones-amethyst" />
                </div>
                <h3 className="font-semibold text-foreground mb-2">Artist-Friendly Pricing</h3>
                <p className="text-sm text-muted-foreground">Low costs with no hidden fees - more money stays in your pocket</p>
              </div>
              <div className="text-center">
                <div className="w-12 h-12 bg-gradient-to-r from-gemstones-amethyst/20 to-gemstones-pink-spinel/20 rounded-xl flex items-center justify-center mx-auto mb-3">
                  <Images className="w-6 h-6 text-gemstones-amethyst" />
                </div>
                <h3 className="font-semibold text-foreground mb-2">Easy-to-Use Tools</h3>
                <p className="text-sm text-muted-foreground">Simple tools to add descriptions, set prices, and earn royalties from future sales</p>
              </div>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default Mint;