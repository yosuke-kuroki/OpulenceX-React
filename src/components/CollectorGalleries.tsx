import { useState } from "react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { 
  Images, 
  Heart, 
  Eye, 
  Star, 
  Settings,
  Grid3X3,
  List,
  Image,
  Crown,
  Share2,
  ArrowRight,
  Palette
} from "lucide-react";

const CollectorGalleries = () => {
  const [selectedLayout, setSelectedLayout] = useState("grid");

  const collectorProfiles = [
    {
      id: 1,
      name: "Victoria Sterling",
      username: "@vsterling",
      avatar: "https://images.unsplash.com/photo-1494790108755-2616b612b47c?w=80&h=80&fit=crop&crop=face",
      coverImage: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=600&h=200&fit=crop",
      bio: "Contemporary Digital Art Collector & Curator",
      totalNFTs: 347,
      totalValue: "892.5 XRP",
      followers: "12.8K",
      following: "2.1K",
      verified: true,
      tier: "Diamond",
      collections: [
        {
          id: 1,
          title: "Abstract Emotions",
          image: "https://images.unsplash.com/photo-1634193295627-1cdddf751ebf?w=150&h=150&fit=crop",
          artist: "Alexandra Chen",
          value: "15.2 XRP"
        },
        {
          id: 2,
          title: "Digital Dreams",
          image: "https://images.unsplash.com/photo-1635776062127-d379bfcba9f8?w=150&h=150&fit=crop",
          artist: "Marcus Rivera",
          value: "8.7 XRP"
        },
        {
          id: 3,
          title: "Neon Nights",
          image: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=150&h=150&fit=crop",
          artist: "Luna Martinez",
          value: "12.1 XRP"
        },
        {
          id: 4,
          title: "Cyber Genesis",
          image: "https://images.unsplash.com/photo-1618556450991-2f1af64e8191?w=150&h=150&fit=crop",
          artist: "Tech Artist",
          value: "6.9 XRP"
        }
      ],
      theme: "dark-gold",
      layout: "masonry"
    },
    {
      id: 2,
      name: "James Mitchell",
      username: "@jmitch_art",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=80&h=80&fit=crop&crop=face",
      coverImage: "https://images.unsplash.com/photo-1617791160505-6f00504e3519?w=600&h=200&fit=crop",
      bio: "Minimalist Art Enthusiast & Web3 Pioneer",
      totalNFTs: 156,
      totalValue: "543.2 XRP",
      followers: "8.4K",
      following: "1.8K",
      verified: true,
      tier: "Platinum",
      collections: [
        {
          id: 1,
          title: "Minimal Spaces",
          image: "https://images.unsplash.com/photo-1617791160505-6f00504e3519?w=150&h=150&fit=crop",
          artist: "Digital Dreamer",
          value: "22.3 XRP"
        },
        {
          id: 2,
          title: "Color Theory",
          image: "https://images.unsplash.com/photo-1618005198919-d3d4b5a92ead?w=150&h=150&fit=crop",
          artist: "Color Master",
          value: "18.9 XRP"
        },
        {
          id: 3,
          title: "Future Forms",
          image: "https://images.unsplash.com/photo-1634193295627-1cdddf751ebf?w=150&h=150&fit=crop",
          artist: "Form Artist",
          value: "14.7 XRP"
        }
      ],
      theme: "minimal-blue",
      layout: "grid"
    }
  ];

  const galleryLayouts = [
    { id: "grid", name: "Grid View", icon: Grid3X3 },
    { id: "masonry", name: "Masonry", icon: Image },
    { id: "list", name: "List View", icon: List }
  ];

  const getTierColor = (tier: string) => {
    switch (tier) {
      case "Diamond":
        return "bg-blue-500/20 text-blue-400 border-blue-500/30";
      case "Platinum":
        return "bg-purple-500/20 text-purple-400 border-purple-500/30";
      case "Gold":
        return "bg-yellow-500/20 text-yellow-400 border-yellow-500/30";
      default:
        return "bg-gray-500/20 text-gray-400 border-gray-500/30";
    }
  };

  const getTierIcon = (tier: string) => {
    switch (tier) {
      case "Diamond":
        return <Crown className="w-3 h-3" />;
      case "Platinum":
        return <Star className="w-3 h-3" />;
      case "Gold":
        return <Crown className="w-3 h-3" />;
      default:
        return <Crown className="w-3 h-3" />;
    }
  };

  return (
    <section className="py-20 relative" id="galleries">
      {/* Background Effects */}
      <div className="absolute inset-0 bg-gradient-to-r from-purple-500/5 via-transparent to-blue-500/5"></div>
      <div className="absolute top-20 left-1/3 w-40 h-40 bg-purple-500/10 rounded-full blur-3xl animate-pulse"></div>
      <div className="absolute bottom-20 right-1/3 w-32 h-32 bg-blue-500/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1.5s' }}></div>

      <div className="container mx-auto px-4 relative z-10">
        {/* Header */}
        <div className="text-center mb-16">
          {/* Futuristic Header Design */}
          <div className="relative mb-8">
            {/* Top decorative line */}
            <div className="flex items-center justify-center mb-6">
              <div className="flex-1 h-px bg-gradient-to-r from-transparent via-purple-400/50 to-transparent"></div>
              <div className="mx-4 p-3 bg-gradient-to-r from-purple-500/20 to-blue-500/20 rounded-xl border border-purple-400/30 backdrop-blur-sm">
                <Images className="w-6 h-6 text-purple-400" />
              </div>
              <div className="flex-1 h-px bg-gradient-to-r from-transparent via-blue-400/50 to-transparent"></div>
            </div>
            
            {/* Main title */}
            <h2 className="text-4xl lg:text-5xl font-bold text-foreground mb-4 font-elegant">
              Personalized <span className="bg-gradient-to-r from-purple-400 via-blue-400 to-gold bg-clip-text text-transparent">Collector Galleries</span>
            </h2>
            
            {/* Geometric separator */}
            <div className="flex items-center justify-center mb-4">
              <div className="w-2 h-2 bg-purple-400 rounded-full animate-pulse"></div>
              <div className="w-16 h-px bg-gradient-to-r from-purple-400 via-blue-400 to-gold mx-3"></div>
              <div className="w-1 h-1 bg-gold rounded-full"></div>
              <div className="w-16 h-px bg-gradient-to-r from-gold via-blue-400 to-purple-400 mx-3"></div>
              <div className="w-2 h-2 bg-purple-400 rounded-full animate-pulse"></div>
            </div>
          </div>
          
          <p className="text-muted-foreground text-lg max-w-3xl mx-auto leading-relaxed">
            Showcase your curated NFT collections with custom layouts, themes, and personalized galleries that reflect your unique taste.
          </p>
        </div>

        {/* Gallery Layout Options */}
        <div className="flex justify-center mb-12">
          <div className="flex items-center gap-2 bg-card/30 backdrop-blur-xl border border-border rounded-xl p-1">
            {galleryLayouts.map((layout) => (
              <Button
                key={layout.id}
                variant={selectedLayout === layout.id ? "default" : "ghost"}
                size="sm"
                onClick={() => setSelectedLayout(layout.id)}
                className={selectedLayout === layout.id 
                  ? "bg-gold text-background hover:bg-gold/90" 
                  : "text-muted-foreground hover:text-foreground"
                }
              >
                <layout.icon className="w-4 h-4 mr-2" />
                {layout.name}
              </Button>
            ))}
          </div>
        </div>

        {/* Collector Profiles */}
        <div className="space-y-12">
          {collectorProfiles.map((collector, index) => (
            <Card 
              key={collector.id}
              className="bg-card/50 backdrop-blur-xl border-border hover:border-gold/30 transition-all duration-500 overflow-hidden group"
              style={{ animationDelay: `${index * 0.2}s` }}
            >
              {/* Cover Image */}
              <div 
                className="h-32 bg-cover bg-center relative"
                style={{ backgroundImage: `url(${collector.coverImage})` }}
              >
                <div className="absolute inset-0 bg-gradient-to-r from-background/80 via-background/40 to-background/80"></div>
                <div className="absolute top-4 right-4">
                  <Button variant="outline" size="sm" className="border-white/20 text-white hover:bg-white/10">
                    <Share2 className="w-4 h-4" />
                  </Button>
                </div>
              </div>

              <CardHeader className="relative -mt-8 pb-4">
                <div className="flex items-start justify-between">
                  {/* Profile Info */}
                  <div className="flex items-start gap-4">
                    <div className="relative">
                      <img 
                        src={collector.avatar}
                        alt={collector.name}
                        className="w-16 h-16 rounded-xl object-cover border-4 border-background shadow-luxury"
                      />
                      {collector.verified && (
                        <div className="absolute -bottom-1 -right-1 p-1 bg-green-500 rounded-full border-2 border-background">
                          <Crown className="w-3 h-3 text-white" />
                        </div>
                      )}
                    </div>
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <h3 className="text-xl font-bold text-card-foreground font-elegant">{collector.name}</h3>
                        <Badge className={`${getTierColor(collector.tier)} border text-xs`}>
                          {getTierIcon(collector.tier)}
                          <span className="ml-1">{collector.tier}</span>
                        </Badge>
                      </div>
                      <p className="text-muted-foreground text-sm mb-1">{collector.username}</p>
                      <p className="text-muted-foreground text-sm max-w-md">{collector.bio}</p>
                    </div>
                  </div>

                  {/* Gallery Settings */}
                  <Button variant="outline" size="sm" className="border-gold/30 text-gold hover:bg-gold/10">
                    <Settings className="w-4 h-4 mr-2" />
                    Customize Gallery
                  </Button>
                </div>

                {/* Stats */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-6 pt-6 border-t border-border/50">
                  <div className="text-center">
                    <p className="text-lg font-bold text-foreground">{collector.totalNFTs}</p>
                    <p className="text-xs text-muted-foreground">NFTs Owned</p>
                  </div>
                  <div className="text-center">
                    <p className="text-lg font-bold text-gold">{collector.totalValue}</p>
                    <p className="text-xs text-muted-foreground">Total Value</p>
                  </div>
                  <div className="text-center">
                    <p className="text-lg font-bold text-foreground">{collector.followers}</p>
                    <p className="text-xs text-muted-foreground">Followers</p>
                  </div>
                  <div className="text-center">
                    <p className="text-lg font-bold text-foreground">{collector.following}</p>
                    <p className="text-xs text-muted-foreground">Following</p>
                  </div>
                </div>
              </CardHeader>

              <CardContent>
                {/* Collection Preview */}
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <h4 className="text-lg font-semibold text-card-foreground font-elegant">Featured Collection</h4>
                    <Badge variant="outline" className="border-gold/30 text-gold">
                      {collector.layout}
                    </Badge>
                  </div>

                  {/* NFT Grid */}
                  <div className={`grid gap-4 ${
                    selectedLayout === "grid" 
                      ? "grid-cols-2 md:grid-cols-4" 
                      : selectedLayout === "masonry"
                      ? "grid-cols-2 md:grid-cols-3"
                      : "grid-cols-1"
                  }`}>
                    {collector.collections.map((nft) => (
                      <Card 
                        key={nft.id}
                        className="bg-background/50 border-border hover:border-gold/30 transition-all duration-300 hover:scale-105 overflow-hidden group/nft"
                      >
                        {/* Art Image Container */}
                        <div className="relative aspect-square overflow-hidden">
                          {/* Blur-load placeholder */}
                          <div className="absolute inset-0 bg-gradient-to-br from-purple-500/20 to-blue-500/20 animate-pulse"></div>
                          
                          <img 
                            src={nft.image}
                            alt={nft.title}
                            className="w-full h-full object-cover transition-all duration-700 group-hover/nft:scale-110 filter group-hover/nft:brightness-75"
                            onLoad={(e) => {
                              e.currentTarget.previousElementSibling?.remove();
                            }}
                          />

                          {/* Rarity Tag - Top Left */}
                          <div className="absolute top-4 left-4">
                            <div className="bg-gradient-to-r from-purple-600/90 to-pink-600/90 text-white text-xs font-bold shadow-lg backdrop-blur-sm px-2 py-1 rounded-full">
                              Rare
                            </div>
                          </div>


                          {/* Price - Bottom Right */}
                          <div className="absolute bottom-4 right-4">
                            <div className="bg-gradient-to-r from-gold/95 to-yellow-500/95 text-black font-bold shadow-lg backdrop-blur-sm px-3 py-1 rounded-full">
                              {nft.value}
                            </div>
                          </div>

                          {/* Hover Overlay */}
                          <div className="absolute inset-0 bg-black/60 opacity-0 group-hover/nft:opacity-100 transition-all duration-300 flex items-center justify-center">
                            <div className="flex gap-4">
                              <button className="w-12 h-12 bg-white/20 hover:bg-white/30 backdrop-blur-sm rounded-full border border-white/30 transition-all duration-300 hover:scale-110 flex items-center justify-center">
                                <Heart className="w-5 h-5 text-white" />
                              </button>
                              <button className="w-12 h-12 bg-white/20 hover:bg-white/30 backdrop-blur-sm rounded-full border border-white/30 transition-all duration-300 hover:scale-110 flex items-center justify-center">
                                <Eye className="w-5 h-5 text-white" />
                              </button>
                            </div>
                            
                            {/* View Details Text */}
                            <div className="absolute bottom-6 left-1/2 transform -translate-x-1/2">
                              <span className="text-white font-medium text-sm bg-black/50 px-4 py-2 rounded-full backdrop-blur-sm">
                                View Details
                              </span>
                            </div>
                          </div>
                        </div>

                        {/* Card Content with Stylish Typography */}
                        <div className="p-6">
                          <div className="flex items-start justify-between mb-4">
                            <div className="flex-1">
                              <h3 className="font-serif text-lg font-bold text-card-foreground group-hover/nft:text-purple-400 transition-colors duration-300 truncate mb-2">
                                {nft.title}
                              </h3>
                              <div className="flex items-center gap-2">
                                <span className="text-muted-foreground text-sm">by {nft.artist}</span>
                              </div>
                            </div>
                          </div>

                          <div className="flex items-center justify-between">
                            <div>
                              <p className="text-muted-foreground text-sm mb-1">Value</p>
                              <p className="text-foreground font-bold text-lg font-mono">{nft.value}</p>
                            </div>
                          </div>
                        </div>
                      </Card>
                    ))}
                  </div>

                  {/* View Full Gallery */}
                  <div className="flex justify-center pt-4">
                    <Button 
                      variant="outline" 
                      className="border-gold/30 text-gold hover:bg-gold/10 hover:border-gold"
                    >
                      View Full Gallery ({collector.totalNFTs} items)
                      <ArrowRight className="w-4 h-4 ml-2" />
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Create Your Gallery CTA */}
        <div className="text-center mt-16">
          <Card className="bg-gradient-to-r from-card/50 to-card/30 backdrop-blur-xl border-gold/20 p-8 max-w-2xl mx-auto">
            <div className="flex justify-center mb-4">
              <div className="p-3 bg-gradient-to-r from-purple-500/20 to-blue-500/20 rounded-xl">
                <Images className="w-8 h-8 text-purple-400" />
              </div>
            </div>
            <h3 className="text-2xl font-bold text-foreground mb-4 font-elegant">Create Your Personal Gallery</h3>
            <p className="text-muted-foreground mb-6 leading-relaxed">
              Showcase your NFT collection with custom themes, layouts, and personalization options. Make your gallery uniquely yours.
            </p>
            <Button className="bg-gradient-to-r from-gemstones-amethyst to-gemstones-pink-spinel hover:from-gemstones-pink-spinel hover:to-gemstones-amethyst text-white shadow-luxury font-semibold">
              <Images className="w-4 h-4 mr-2" />
              Start Customizing
            </Button>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default CollectorGalleries;