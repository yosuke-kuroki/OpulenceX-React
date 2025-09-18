import { useState } from "react";
import { Star, Crown, Sparkles, Verified, Gavel } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import NFTCard from "@/components/NFTCard";
import CollectionCard from "@/components/CollectionCard";
import AuctionNFTCard from "@/components/AuctionNFTCard";
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Link } from "react-router-dom";

const FeaturedSection = () => {

  const featuredCollections = [
    {
      id: 1,
      name: "Royal Genesis Collection",
      description: "Luxury NFT collection featuring royal-themed digital art",
      image: "https://images.unsplash.com/photo-1635776062127-d379bfcba9f8?w=400&h=400&fit=crop",
      verified: true,
      featured: true,
      honeycomb: true,
      floorPrice: "4.8 XRP",
      items: 156,
      volume24h: 89.45
    },
    {
      id: 2,
      name: "Golden Artifacts",
      description: "Premium collection of ancient-inspired golden treasures",
      image: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=400&h=400&fit=crop",
      verified: true,
      opulStakable: true,
      floorPrice: "7.2 XRP",
      items: 203,
      volume24h: 124.67
    },
    {
      id: 3,
      name: "Ethereal Visions",
      description: "Dreamlike digital artworks exploring mystical realms",
      image: "https://images.unsplash.com/photo-1617791160505-6f00504e3519?w=400&h=400&fit=crop",
      verified: true,
      featured: true,
      floorPrice: "5.9 XRP",
      items: 89,
      volume24h: 156.23
    }
  ];

  const featuredArtists = [
    {
      id: 1,
      name: "Alexandra Chen",
      username: "@alexchen",
      avatar: "https://images.unsplash.com/photo-1494790108755-2616b612b47c?w=100&h=100&fit=crop&crop=face",
      speciality: "Digital Surrealism",
      verified: true,
      followers: "45.2K",
      artworks: 156,
      totalSales: "1,247 XRP",
      featuredArt: "https://images.unsplash.com/photo-1634193295627-1cdddf751ebf?w=300&h=300&fit=crop"
    },
    {
      id: 2,
      name: "Marcus Rivera",
      username: "@marcusart",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=face",
      speciality: "Abstract Geometry",
      verified: true,
      followers: "32.8K",
      artworks: 203,
      totalSales: "892 XRP",
      featuredArt: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=300&h=300&fit=crop"
    },
    {
      id: 3,
      name: "Luna Martinez",
      username: "@lunaart",
      avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop&crop=face",
      speciality: "Cyberpunk Art",
      verified: true,
      followers: "28.1K",
      artworks: 89,
      totalSales: "567 XRP",
      featuredArt: "https://images.unsplash.com/photo-1635776062127-d379bfcba9f8?w=300&h=300&fit=crop"
    }
  ];

  const featuredNFTs = [
    {
      id: 7,
      title: "The Golden Phoenix",
      artist: "MythicalMinter",
      price: "25.0 XRP",
      image: "https://images.unsplash.com/photo-1617791160588-241658c0f566?w=400&h=400&fit=crop",
      likes: 12450,
      verified: true,
      featured: true,
      opulStakable: true,
      rarityScore: 982
    },
    {
      id: 8,
      title: "Cosmic Empress",
      artist: "StarForge",
      price: "18.7 XRP",
      image: "https://images.unsplash.com/photo-1635776062043-223faf322554?w=400&h=400&fit=crop",
      likes: 9876,
      verified: true,
      honeycomb: true,
      rarityScore: 856
    },
    {
      id: 9,
      title: "Diamond Dreams",
      artist: "LuxeCreator",
      price: "22.3 XRP",
      image: "https://images.unsplash.com/photo-1618172193763-c511deb635ca?w=400&h=400&fit=crop",
      likes: 11203,
      verified: true,
      featured: true,
      honeycomb: true,
      opulStakable: true,
      rarityScore: 945
    }
  ];

  const featuredAuctions = [
    {
      id: 15,
      title: "Imperial Crown Dynasty",
      artist: "RoyalMaster",
      startPrice: "12.0 XRP",
      currentBid: "45.8 XRP",
      image: "https://images.unsplash.com/photo-1635776062127-d379bfcba9f8?w=400&h=400&fit=crop",
      likes: 8742,
      verified: true,
      auctionEnd: new Date(Date.now() + 4 * 60 * 60 * 1000) // 4 hours from now
    },
    {
      id: 16,
      title: "Golden Phoenix Rising",
      artist: "MythicalForge",
      startPrice: "20.0 XRP",
      currentBid: "67.3 XRP",
      image: "https://images.unsplash.com/photo-1617791160588-241658c0f566?w=400&h=400&fit=crop",
      likes: 12456,
      verified: true,
      auctionEnd: new Date(Date.now() + 8 * 60 * 60 * 1000) // 8 hours from now
    },
    {
      id: 17,
      title: "Ethereal Goddess",
      artist: "DivineMinter",
      startPrice: "15.0 XRP",
      currentBid: "52.1 XRP",
      image: "https://images.unsplash.com/photo-1635776062043-223faf322554?w=400&h=400&fit=crop",
      likes: 9834,
      verified: true,
      auctionEnd: new Date(Date.now() + 2 * 60 * 60 * 1000) // 2 hours from now
    },
    {
      id: 18,
      title: "Crystal Palace Dreams",
      artist: "LuxeArtisan",
      startPrice: "18.0 XRP",
      currentBid: "71.9 XRP",
      image: "https://images.unsplash.com/photo-1618172193763-c511deb635ca?w=400&h=400&fit=crop",
      likes: 15203,
      verified: true,
      auctionEnd: new Date(Date.now() + 12 * 60 * 60 * 1000) // 12 hours from now
    }
  ];

  const renderCollectionCarousel = (collections: typeof featuredCollections, title: string) => (
    <div>
      <h3 className="text-2xl font-bold text-foreground mb-6 text-center">{title}</h3>
      <Carousel
        opts={{
          align: "start",
          loop: true,
        }}
        className="w-full"
      >
        <CarouselContent className="-ml-2 md:-ml-4">
          {collections.map((collection, index) => (
            <CarouselItem key={collection.id} className="pl-2 md:pl-4 basis-4/5 sm:basis-2/5 lg:basis-1/4 xl:basis-1/5">
              <div
                className="animate-fade-in scale-95"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <CollectionCard collection={collection} index={index} />
              </div>
            </CarouselItem>
          ))}
        </CarouselContent>
        <CarouselPrevious className="hidden md:flex" />
        <CarouselNext className="hidden md:flex" />
      </Carousel>
    </div>
  );

  const renderNFTCarousel = (items: Array<{
    id: number;
    title: string;
    artist: string;
    price: string;
    image: string;
    likes: number;
    verified: boolean;
    featured?: boolean;
    honeycomb?: boolean;
    opulStakable?: boolean;
    rarityScore?: number;
  }>, title: string) => (
    <div>
      <h3 className="text-2xl font-bold text-foreground mb-6 text-center">{title}</h3>
      <Carousel
        opts={{
          align: "start",
          loop: true,
        }}
        className="w-full"
      >
        <CarouselContent className="-ml-2 md:-ml-4">
          {items.map((nft, index) => (
            <CarouselItem key={nft.id} className="pl-2 md:pl-4 basis-4/5 sm:basis-2/5 lg:basis-1/4 xl:basis-1/5">
              <div
                className="animate-fade-in scale-95"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="[&_.group]:hover:border-purple-400/40 [&_.group]:hover:shadow-purple-400/20 [&_h3]:hover:!text-purple-400 [&_.text-muted-foreground]:hover:!text-purple-400">
                  <NFTCard nft={nft} />
                </div>
              </div>
            </CarouselItem>
          ))}
        </CarouselContent>
        <CarouselPrevious className="hidden md:flex" />
        <CarouselNext className="hidden md:flex" />
      </Carousel>
    </div>
  );

  const renderArtistCarousel = (artists: typeof featuredArtists, title: string) => (
    <div>
      <h3 className="text-2xl font-bold text-foreground mb-6 text-center">{title}</h3>
      <Carousel
        opts={{
          align: "start",
          loop: true,
        }}
        className="w-full"
      >
        <CarouselContent className="-ml-2 md:-ml-4">
          {artists.map((artist, index) => (
            <CarouselItem key={artist.id} className="pl-2 md:pl-4 basis-4/5 sm:basis-2/5 lg:basis-1/4 xl:basis-1/5">
              <div
                className="animate-fade-in scale-95"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <Link to={`/profile/${artist.id}`} className="block">
                  <Card className="bg-card/50 backdrop-blur-xl border-border hover:border-green-400/30 transition-all duration-500 hover:scale-105 hover:shadow-luxury group overflow-hidden cursor-pointer h-full">
                    {/* Artist Image */}
                    <div className="relative overflow-hidden aspect-square">
                      <img 
                        src={artist.featuredArt}
                        alt={artist.name}
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                      
                      {/* Artist Avatar with Verified Badge Overlay */}
                      <div className="absolute bottom-4 left-4">
                        <div className="relative">
                          <img 
                            src={artist.avatar}
                            alt={artist.name}
                            className="w-16 h-16 rounded-full border-3 border-background shadow-2xl object-cover"
                          />
                          {artist.verified && (
                            <div className="absolute -bottom-1 -right-1 p-1.5 bg-green-500 rounded-full border-2 border-background">
                              <Verified className="w-3 h-3 text-white" />
                            </div>
                          )}
                        </div>
                      </div>
                    </div>

                    {/* Artist Info */}
                    <CardContent className="p-4 h-32 flex flex-col justify-between">
                      <div className="space-y-2">
                        <div>
                          <h3 className="font-semibold text-card-foreground group-hover:text-green-400 transition-colors duration-300 font-elegant text-base truncate">
                            {artist.name}
                          </h3>
                          <p className="text-muted-foreground text-xs truncate">{artist.username}</p>
                          <p className="text-muted-foreground text-xs truncate">{artist.speciality}</p>
                        </div>
                      </div>

                      <div className="grid grid-cols-3 gap-2 text-center">
                        <div>
                          <p className="text-xs text-muted-foreground mb-0.5">Followers</p>
                          <p className="font-semibold text-foreground text-xs truncate">
                            {artist.followers}
                          </p>
                        </div>
                        <div>
                          <p className="text-xs text-muted-foreground mb-0.5">Artworks</p>
                          <p className="font-semibold text-foreground text-xs">
                            {artist.artworks}
                          </p>
                        </div>
                        <div>
                          <p className="text-xs text-muted-foreground mb-0.5">Sales</p>
                          <p className="font-semibold text-green-400 text-xs truncate">
                            {artist.totalSales}
                          </p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </Link>
              </div>
            </CarouselItem>
          ))}
        </CarouselContent>
        <CarouselPrevious className="hidden md:flex" />
        <CarouselNext className="hidden md:flex" />
      </Carousel>
    </div>
  );

  const renderAuctionCarousel = (auctions: typeof featuredAuctions, title: string) => (
    <div>
      <h3 className="text-2xl font-bold text-foreground mb-6 text-center">{title}</h3>
      <Carousel
        opts={{
          align: "start",
          loop: true,
        }}
        className="w-full"
      >
        <CarouselContent className="-ml-2 md:-ml-4">
          {auctions.map((auction, index) => (
            <CarouselItem key={auction.id} className="pl-2 md:pl-4 basis-4/5 sm:basis-2/5 lg:basis-1/4 xl:basis-1/5">
              <div
                className="animate-fade-in scale-95"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="[&_.group]:hover:border-orange-400/40 [&_.group]:hover:shadow-orange-400/20 [&_h3]:hover:!text-orange-400 [&_.text-muted-foreground]:hover:!text-orange-400">
                  <AuctionNFTCard nft={auction} />
                </div>
              </div>
            </CarouselItem>
          ))}
        </CarouselContent>
        <CarouselPrevious className="hidden md:flex" />
        <CarouselNext className="hidden md:flex" />
      </Carousel>
    </div>
  );

  return (
    <section className="py-5 relative bg-card/50 backdrop-blur-sm border-b border-border">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          {/* Horizontal Icon + Title Layout */}
          <div className="flex items-center justify-center gap-3 mb-6">
            <div className="p-3 bg-gradient-to-r from-gemstones-amethyst to-gemstones-pink-spinel rounded-xl border border-gemstones-amethyst/30 backdrop-blur-sm">
              <Crown className="w-6 h-6 text-white" />
            </div>
            <h2 className="text-4xl lg:text-5xl font-elegant font-bold">
              <span className="text-platinum">Featured</span>{' '}
              <span className="bg-gradient-to-r from-gemstones-amethyst to-gemstones-pink-spinel bg-clip-text text-transparent">Marketplace</span>
            </h2>
          </div>
          
          <p className="text-muted-foreground text-subtitle max-w-2xl mx-auto">
            Discover handpicked premium collections, renowned artists, and exceptional NFTs
          </p>
        </div>

        <Tabs defaultValue="collections" className="w-full">
          <TabsList className="grid w-full grid-cols-4 mb-8 bg-card/50 backdrop-blur-sm border border-primary/20">
            <TabsTrigger 
              value="collections" 
              className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-primary/20 data-[state=active]:to-accent/20 data-[state=active]:text-primary data-[state=active]:border data-[state=active]:border-primary/30 text-muted-foreground hover:text-primary transition-all duration-300 flex items-center gap-2"
            >
              <Star className="w-4 h-4" />
              Collections
            </TabsTrigger>
            <TabsTrigger 
              value="artists" 
              className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-green-500/20 data-[state=active]:to-green-400/20 data-[state=active]:text-green-400 data-[state=active]:border data-[state=active]:border-green-400/30 text-muted-foreground hover:text-green-400 transition-all duration-300 flex items-center gap-2"
            >
              <Crown className="w-4 h-4" />
              Artists
            </TabsTrigger>
            <TabsTrigger 
              value="nfts" 
              className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-purple-500/20 data-[state=active]:to-purple-400/20 data-[state=active]:text-purple-400 data-[state=active]:border data-[state=active]:border-purple-400/30 text-muted-foreground hover:text-purple-400 transition-all duration-300 flex items-center gap-2"
            >
              <Sparkles className="w-4 h-4" />
              NFTs
            </TabsTrigger>
            <TabsTrigger 
              value="auctions" 
              className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-orange-500/20 data-[state=active]:to-yellow-500/20 data-[state=active]:text-orange-400 data-[state=active]:border data-[state=active]:border-orange-400/30 text-muted-foreground hover:text-orange-400 transition-all duration-300 flex items-center gap-2"
            >
              <Gavel className="w-4 h-4" />
              Auctions
            </TabsTrigger>
          </TabsList>
          
          <TabsContent value="collections" className="mt-0">
            {renderCollectionCarousel(featuredCollections, "Featured Collections")}
          </TabsContent>
          
          <TabsContent value="artists" className="mt-0">
            {renderArtistCarousel(featuredArtists, "Featured Artists")}
          </TabsContent>
          
          <TabsContent value="nfts" className="mt-0">
            {renderNFTCarousel(featuredNFTs, "Featured NFTs")}
          </TabsContent>
          
          <TabsContent value="auctions" className="mt-0">
            {renderAuctionCarousel(featuredAuctions, "Featured Auctions")}
          </TabsContent>
        </Tabs>
      </div>
    </section>
  );
};

export default FeaturedSection;