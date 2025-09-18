
import { Palette } from "lucide-react";
import NFTCard from "@/components/NFTCard";
import SearchFilters from "@/components/SearchFilters";

const FeaturedNFTs = () => {
  const featuredNFTs = [
    {
      id: 1,
      title: "Cosmic Dreams #1",
      artist: "ArtistX",
      price: "2.5 XRP",
      image: "https://images.unsplash.com/photo-1634193295627-1cdddf751ebf?w=400&h=400&fit=crop",
      likes: 127,
      verified: true,
      rarityScore: 975
    },
    {
      id: 2,
      title: "Digital Essence",
      artist: "CreatorY",
      price: "1.8 XRP",
      image: "https://images.unsplash.com/photo-1635776062127-d379bfcba9f8?w=400&h=400&fit=crop",
      likes: 89,
      verified: true,
      rarityScore: 834
    },
    {
      id: 3,
      title: "Neon Nights",
      artist: "PixelMaster",
      price: "3.2 XRP",
      image: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=400&h=400&fit=crop",
      likes: 203,
      verified: false,
      rarityScore: 923
    },
    {
      id: 4,
      title: "Abstract Reality",
      artist: "VisionArt",
      price: "0.9 XRP",
      image: "https://images.unsplash.com/photo-1618556450991-2f1af64e8191?w=400&h=400&fit=crop",
      likes: 156,
      verified: true,
      rarityScore: 756
    },
    {
      id: 5,
      title: "Future Landscapes",
      artist: "DigitalDreamer",
      price: "4.1 XRP",
      image: "https://images.unsplash.com/photo-1617791160505-6f00504e3519?w=400&h=400&fit=crop",
      likes: 278,
      verified: true,
      rarityScore: 987
    },
    {
      id: 6,
      title: "Quantum Art",
      artist: "TechArtist",
      price: "2.7 XRP",
      image: "https://images.unsplash.com/photo-1618005198919-d3d4b5a92ead?w=400&h=400&fit=crop",
      likes: 142,
      verified: false,
      rarityScore: 678
    }
  ];

  return (
    <section className="py-20 relative" id="explore">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-16">
          {/* Futuristic Header Design */}
          <div className="relative mb-8">
            {/* Top decorative line */}
            <div className="flex items-center justify-center mb-6">
              <div className="flex-1 h-px bg-gradient-to-r from-transparent via-gold/50 to-transparent"></div>
              <div className="mx-4 p-3 bg-gradient-to-r from-gold/20 to-opalescent/20 rounded-xl border border-gold/30 backdrop-blur-sm">
                <Palette className="w-6 h-6 text-gold" />
              </div>
              <div className="flex-1 h-px bg-gradient-to-r from-transparent via-opalescent/50 to-transparent"></div>
            </div>
            
            {/* Main title */}
            <h2 className="text-4xl lg:text-5xl font-bold text-foreground mb-4 font-elegant">
              Explore Premium <span className="bg-gradient-to-r from-gold to-opalescent bg-clip-text text-transparent">Digital Art</span>
            </h2>
            
            {/* Geometric separator */}
            <div className="flex items-center justify-center mb-4">
              <div className="w-2 h-2 bg-gold rounded-full animate-pulse"></div>
              <div className="w-16 h-px bg-gradient-to-r from-gold to-opalescent mx-3"></div>
              <div className="w-1 h-1 bg-opalescent rounded-full"></div>
              <div className="w-16 h-px bg-gradient-to-r from-opalescent to-gold mx-3"></div>
              <div className="w-2 h-2 bg-gold rounded-full animate-pulse"></div>
            </div>
          </div>
          
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto leading-relaxed">
            Discover extraordinary NFTs from the world's most talented digital artists. Each piece represents the pinnacle of creative excellence.
          </p>
        </div>

        {/* Search and Filters */}
        <div className="mb-12">
          <SearchFilters />
        </div>

        {/* NFT Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {featuredNFTs.map((nft, index) => (
            <div
              key={nft.id}
              className="animate-fade-in"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <NFTCard nft={nft} />
            </div>
          ))}
        </div>

        {/* View More Button */}
        <div className="text-center mt-16">
          <button className="bg-gradient-to-r from-gemstones-amethyst to-gemstones-pink-spinel text-white px-8 py-4 rounded-xl hover:from-gemstones-pink-spinel hover:to-gemstones-amethyst transition-all duration-300 hover:scale-105 shadow-gold hover:shadow-luxury font-semibold">
            Explore All Masterpieces
          </button>
        </div>
      </div>
    </section>
  );
};

export default FeaturedNFTs;
