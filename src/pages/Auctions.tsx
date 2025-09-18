import { useState, useMemo } from "react";
import { Clock, Gavel, SlidersHorizontal, Grid3X3, LayoutGrid, TrendingUp, TrendingDown, Heart, Calendar, Filter } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import AuctionNFTCard from "@/components/AuctionNFTCard";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

// Enhanced auction data with more comprehensive information
const allAuctions = [
  {
    id: 1,
    title: "Ethereal Landscapes #42",
    artist: "PixelMaster",
    startPrice: "3.0 XRP",
    currentBid: "5.2 XRP",
    image: "https://images.unsplash.com/photo-1618556450991-2f1af64e8191?w=400&h=400&fit=crop",
    likes: 1247,
    verified: true,
    auctionEnd: new Date(Date.now() + 18 * 60 * 60 * 1000), // 18 hours from now
    category: "Art",
    bidCount: 23,
    startDate: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000), // Started 2 days ago
    rarityScore: 842
  },
  {
    id: 2,
    title: "Quantum Dreams",
    artist: "DigitalSage",
    startPrice: "2.5 XRP",
    currentBid: "3.8 XRP",
    image: "https://images.unsplash.com/photo-1618005198919-d3d4b5a92ead?w=400&h=400&fit=crop",
    likes: 892,
    verified: true,
    auctionEnd: new Date(Date.now() + 8 * 60 * 60 * 1000), // 8 hours from now
    category: "Digital Art",
    bidCount: 18,
    startDate: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000),
    rarityScore: 156
  },
  {
    id: 3,
    title: "Neon Synthesis",
    artist: "CyberArtist",
    startPrice: "4.0 XRP",
    currentBid: "7.1 XRP",
    image: "https://images.unsplash.com/photo-1635776062127-d379bfcba9f8?w=400&h=400&fit=crop",
    likes: 2103,
    verified: false,
    auctionEnd: new Date(Date.now() + 12 * 60 * 60 * 1000), // 12 hours from now
    category: "Photography",
    bidCount: 31,
    startDate: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000),
    rarityScore: 23
  },
  {
    id: 4,
    title: "Digital Renaissance",
    artist: "ArtVisioneer",
    startPrice: "3.0 XRP",
    currentBid: "4.5 XRP",
    image: "https://images.unsplash.com/photo-1617791160588-241658c0f566?w=400&h=400&fit=crop",
    likes: 1685,
    verified: true,
    auctionEnd: new Date(Date.now() + 4 * 24 * 60 * 60 * 1000), // 4 days from now
    category: "Art",
    bidCount: 15,
    startDate: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000),
    rarityScore: 687
  },
  {
    id: 5,
    title: "Cosmic Harmony",
    artist: "StarCreator",
    startPrice: "4.0 XRP",
    currentBid: "6.3 XRP",
    image: "https://images.unsplash.com/photo-1635776062043-223faf322554?w=400&h=400&fit=crop",
    likes: 1456,
    verified: true,
    auctionEnd: new Date(Date.now() + 6 * 24 * 60 * 60 * 1000), // 6 days from now
    category: "Digital Art",
    bidCount: 27,
    startDate: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000),
    rarityScore: 345
  },
  {
    id: 6,
    title: "Abstract Future",
    artist: "ModernMint",
    startPrice: "3.5 XRP",
    currentBid: "5.8 XRP",
    image: "https://images.unsplash.com/photo-1618172193622-ae2d025f4032?w=400&h=400&fit=crop",
    likes: 1923,
    verified: false,
    auctionEnd: new Date(Date.now() + 5 * 24 * 60 * 60 * 1000), // 5 days from now
    category: "Art",
    bidCount: 22,
    startDate: new Date(Date.now() - 4 * 24 * 60 * 60 * 1000),
    rarityScore: 789
  },
  {
    id: 7,
    title: "Cyberpunk Dreams",
    artist: "NeonVibe",
    startPrice: "1.5 XRP",
    currentBid: "12.3 XRP",
    image: "https://images.unsplash.com/photo-1618172193763-c511deb635ca?w=400&h=400&fit=crop",
    likes: 3241,
    verified: true,
    auctionEnd: new Date(Date.now() + 2 * 60 * 60 * 1000), // 2 hours from now
    category: "Gaming",
    bidCount: 45,
    startDate: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000),
    rarityScore: 7
  },
  {
    id: 8,
    title: "Ocean Depths",
    artist: "AquaArt",
    startPrice: "2.0 XRP",
    currentBid: "8.7 XRP",
    image: "https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=400&h=400&fit=crop",
    likes: 1876,
    verified: true,
    auctionEnd: new Date(Date.now() + 48 * 60 * 60 * 1000), // 2 days from now
    category: "Photography",
    bidCount: 34,
    startDate: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000),
    rarityScore: 412
  },
  {
    id: 9,
    title: "Retro Gaming #001",
    artist: "PixelLegend",
    startPrice: "5.0 XRP",
    currentBid: "15.2 XRP",
    image: "https://images.unsplash.com/photo-1493711662062-fa541adb3fc8?w=400&h=400&fit=crop",
    likes: 2847,
    verified: false,
    auctionEnd: new Date(Date.now() + 30 * 60 * 1000), // 30 minutes from now
    category: "Gaming",
    bidCount: 67,
    startDate: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000),
    rarityScore: 14
  },
  {
    id: 10,
    title: "Nature's Symphony",
    artist: "EcoCreator",
    startPrice: "3.2 XRP",
    currentBid: "9.4 XRP",
    image: "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=400&h=400&fit=crop",
    likes: 1567,
    verified: true,
    auctionEnd: new Date(Date.now() + 72 * 60 * 60 * 1000), // 3 days from now
    category: "Art",
    bidCount: 28,
    startDate: new Date(Date.now() - 6 * 24 * 60 * 60 * 1000),
    rarityScore: 234
  }
];

type SortOption = "expiring" | "bid-high" | "bid-low" | "likes" | "recent";
type FilterOption = "all" | "1hour" | "6hours" | "24hours" | "7days";
type CategoryFilter = "all" | "Art" | "Digital Art" | "Photography" | "Gaming";
type ArtistFilter = "all" | "verified" | "featured";

const Auctions = () => {
  const [sortBy, setSortBy] = useState<SortOption>("expiring");
  const [timeFilter, setTimeFilter] = useState<FilterOption>("all");
  const [categoryFilter, setCategoryFilter] = useState<CategoryFilter>("all");
  const [artistFilter, setArtistFilter] = useState<ArtistFilter>("all");
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");

  // Filter and sort auctions
  const filteredAndSortedAuctions = useMemo(() => {
    let filtered = [...allAuctions];

    // Apply time filter
    const now = new Date();
    if (timeFilter !== "all") {
      const timeRanges = {
        "1hour": 60 * 60 * 1000,
        "6hours": 6 * 60 * 60 * 1000,
        "24hours": 24 * 60 * 60 * 1000,
        "7days": 7 * 24 * 60 * 60 * 1000,
      };
      const range = timeRanges[timeFilter];
      filtered = filtered.filter(auction => 
        auction.auctionEnd.getTime() - now.getTime() <= range
      );
    }

    // Apply category filter
    if (categoryFilter !== "all") {
      filtered = filtered.filter(auction => auction.category === categoryFilter);
    }

    // Apply artist filter
    if (artistFilter === "verified") {
      filtered = filtered.filter(auction => auction.verified);
    }

    // Apply sorting
    filtered.sort((a, b) => {
      switch (sortBy) {
        case "expiring":
          return a.auctionEnd.getTime() - b.auctionEnd.getTime();
        case "bid-high":
          return parseFloat(b.currentBid.replace(" XRP", "")) - parseFloat(a.currentBid.replace(" XRP", ""));
        case "bid-low":
          return parseFloat(a.currentBid.replace(" XRP", "")) - parseFloat(b.currentBid.replace(" XRP", ""));
        case "likes":
          return b.likes - a.likes;
        case "recent":
          return b.startDate.getTime() - a.startDate.getTime();
        default:
          return 0;
      }
    });

    return filtered;
  }, [sortBy, timeFilter, categoryFilter, artistFilter]);

  // Get stats
  const endingSoonCount = allAuctions.filter(auction => 
    auction.auctionEnd.getTime() - new Date().getTime() <= 60 * 60 * 1000
  ).length;

  const totalBidsCount = allAuctions.reduce((sum, auction) => sum + auction.bidCount, 0);

  return (
    <div className="min-h-screen bg-background text-foreground pt-[88px] pb-20 lg:pb-0">
      <div className="fixed inset-0 bg-[var(--luxury-gradient)] opacity-95 -z-10" />
      <div className="fixed inset-0 bg-[radial-gradient(circle_at_30%_20%,hsl(46_100%_68%/0.1)_0%,transparent_50%),radial-gradient(circle_at_70%_80%,hsl(280_100%_85%/0.15)_0%,transparent_50%)] -z-10" />
      
      <Header />
      
      <main className="container mx-auto px-4 py-8">
        {/* Page Header */}
        <div className="text-center mb-12">
          <div className="flex items-center justify-center gap-3 mb-8">
            <div className="w-12 h-12 bg-gradient-to-r from-gemstones-amethyst to-gemstones-pink-spinel rounded-xl flex items-center justify-center shadow-gemstones-amethyst animate-glow">
              <Gavel className="w-6 h-6 text-white" />
            </div>
            <h1 className="text-4xl lg:text-5xl font-bold font-elegant">
              <span className="text-platinum">Live</span>
              <span className="bg-gradient-to-r from-gemstones-amethyst via-gemstones-pink-spinel to-gemstones-sapphire bg-clip-text text-transparent"> Auctions</span>
            </h1>
          </div>
          
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto mb-8">
            Discover and bid on exclusive NFTs from verified artists and creators
          </p>

          {/* Stats Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            <Card className="bg-card/50 backdrop-blur-sm border-gemstones-amethyst/20">
              <CardContent className="pt-6">
                <div className="flex items-center gap-2 text-gemstones-amethyst mb-2">
                  <Gavel className="w-5 h-5" />
                  <span className="text-2xl font-bold">{filteredAndSortedAuctions.length}</span>
                </div>
                <p className="text-muted-foreground">Active Auctions</p>
              </CardContent>
            </Card>
            
            <Card className="bg-card/50 backdrop-blur-sm border-gemstones-pink-spinel/20">
              <CardContent className="pt-6">
                <div className="flex items-center gap-2 text-gemstones-pink-spinel mb-2">
                  <TrendingUp className="w-5 h-5" />
                  <span className="text-2xl font-bold">{totalBidsCount}</span>
                </div>
                <p className="text-muted-foreground">Total Bids</p>
              </CardContent>
            </Card>
            
            <Card className="bg-card/50 backdrop-blur-sm border-gemstones-sapphire/20">
              <CardContent className="pt-6">
                <div className="flex items-center gap-2 text-gemstones-sapphire mb-2">
                  <Clock className="w-5 h-5" />
                  <span className="text-2xl font-bold">{endingSoonCount}</span>
                </div>
                <p className="text-muted-foreground">Ending Soon</p>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Filters and Controls */}
        <div className="flex flex-col lg:flex-row gap-4 mb-8 items-start lg:items-center justify-between">
          <div className="flex flex-wrap gap-3">
            {/* Sort Dropdown */}
            <Select value={sortBy} onValueChange={(value) => setSortBy(value as SortOption)}>
              <SelectTrigger className="w-[180px] bg-card/50 backdrop-blur-sm border-muted">
                <SelectValue placeholder="Sort by" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="expiring">
                  <div className="flex items-center gap-2">
                    <Clock className="w-4 h-4" />
                    Ending Soon
                  </div>
                </SelectItem>
                <SelectItem value="bid-high">
                  <div className="flex items-center gap-2">
                    <TrendingUp className="w-4 h-4" />
                    Highest Bid
                  </div>
                </SelectItem>
                <SelectItem value="bid-low">
                  <div className="flex items-center gap-2">
                    <TrendingDown className="w-4 h-4" />
                    Lowest Bid
                  </div>
                </SelectItem>
                <SelectItem value="likes">
                  <div className="flex items-center gap-2">
                    <Heart className="w-4 h-4" />
                    Most Liked
                  </div>
                </SelectItem>
                <SelectItem value="recent">
                  <div className="flex items-center gap-2">
                    <Calendar className="w-4 h-4" />
                    Recently Added
                  </div>
                </SelectItem>
              </SelectContent>
            </Select>

            {/* Time Filter */}
            <Select value={timeFilter} onValueChange={(value) => setTimeFilter(value as FilterOption)}>
              <SelectTrigger className="w-[160px] bg-card/50 backdrop-blur-sm border-muted">
                <SelectValue placeholder="Time remaining" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Time</SelectItem>
                <SelectItem value="1hour">Next 1 Hour</SelectItem>
                <SelectItem value="6hours">Next 6 Hours</SelectItem>
                <SelectItem value="24hours">Next 24 Hours</SelectItem>
                <SelectItem value="7days">Next 7 Days</SelectItem>
              </SelectContent>
            </Select>

            {/* Category Filter */}
            <Select value={categoryFilter} onValueChange={(value) => setCategoryFilter(value as CategoryFilter)}>
              <SelectTrigger className="w-[140px] bg-card/50 backdrop-blur-sm border-muted">
                <SelectValue placeholder="Category" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Categories</SelectItem>
                <SelectItem value="Art">Art</SelectItem>
                <SelectItem value="Digital Art">Digital Art</SelectItem>
                <SelectItem value="Photography">Photography</SelectItem>
                <SelectItem value="Gaming">Gaming</SelectItem>
              </SelectContent>
            </Select>

            {/* Artist Filter */}
            <Select value={artistFilter} onValueChange={(value) => setArtistFilter(value as ArtistFilter)}>
              <SelectTrigger className="w-[140px] bg-card/50 backdrop-blur-sm border-muted">
                <SelectValue placeholder="Artists" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Artists</SelectItem>
                <SelectItem value="verified">Verified Only</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* View Toggle */}
          <div className="flex items-center gap-2">
            <Button
              variant={viewMode === "grid" ? "default" : "outline"}
              size="sm"
              onClick={() => setViewMode("grid")}
              className="w-10 h-10 p-0"
            >
              <Grid3X3 className="w-4 h-4" />
            </Button>
            <Button
              variant={viewMode === "list" ? "default" : "outline"}
              size="sm"
              onClick={() => setViewMode("list")}
              className="w-10 h-10 p-0"
            >
              <LayoutGrid className="w-4 h-4" />
            </Button>
          </div>
        </div>

        {/* Active Filters Display */}
        {(timeFilter !== "all" || categoryFilter !== "all" || artistFilter !== "all") && (
          <div className="flex flex-wrap gap-2 mb-6">
            <span className="text-muted-foreground text-sm">Active filters:</span>
            {timeFilter !== "all" && (
              <Badge variant="secondary" className="gap-1">
                <Clock className="w-3 h-3" />
                {timeFilter === "1hour" && "Next 1 Hour"}
                {timeFilter === "6hours" && "Next 6 Hours"}
                {timeFilter === "24hours" && "Next 24 Hours"}
                {timeFilter === "7days" && "Next 7 Days"}
              </Badge>
            )}
            {categoryFilter !== "all" && (
              <Badge variant="secondary" className="gap-1">
                <Filter className="w-3 h-3" />
                {categoryFilter}
              </Badge>
            )}
            {artistFilter !== "all" && (
              <Badge variant="secondary" className="gap-1">
                <Filter className="w-3 h-3" />
                Verified Artists
              </Badge>
            )}
            <Button
              variant="ghost"
              size="sm"
              onClick={() => {
                setTimeFilter("all");
                setCategoryFilter("all");
                setArtistFilter("all");
              }}
              className="h-6 px-2 text-xs"
            >
              Clear all
            </Button>
          </div>
        )}

        {/* Results */}
        <div className="mb-6">
          <p className="text-muted-foreground">
            Showing {filteredAndSortedAuctions.length} auction{filteredAndSortedAuctions.length !== 1 ? 's' : ''}
          </p>
        </div>

        {/* Auction Grid */}
        <div className={`grid gap-6 ${
          viewMode === "grid" 
            ? "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4" 
            : "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3"
        }`}>
          {filteredAndSortedAuctions.map((auction, index) => (
            <div
              key={auction.id}
              className="animate-fade-in"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <AuctionNFTCard nft={auction} />
            </div>
          ))}
        </div>

        {/* Empty State */}
        {filteredAndSortedAuctions.length === 0 && (
          <div className="text-center py-16">
            <Gavel className="w-16 h-16 text-muted-foreground mx-auto mb-4 opacity-50" />
            <h3 className="text-xl font-semibold text-muted-foreground mb-2">No auctions found</h3>
            <p className="text-muted-foreground mb-4">Try adjusting your filters to see more results</p>
            <Button
              onClick={() => {
                setTimeFilter("all");
                setCategoryFilter("all");
                setArtistFilter("all");
              }}
            >
              Clear Filters
            </Button>
          </div>
        )}
      </main>

      <Footer />
    </div>
  );
};

export default Auctions;