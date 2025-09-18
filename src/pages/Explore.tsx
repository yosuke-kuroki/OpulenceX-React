import { useState, useEffect, useCallback } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import NFTCard from "@/components/NFTCard";
import AuctionNFTCard from "@/components/AuctionNFTCard";
import CollectionCard from "@/components/CollectionCard";
import LoadingGrid from "@/components/LoadingGrid";
import { useInfiniteScroll } from "@/hooks/useInfiniteScroll";
import { 
  Search, 
  Filter, 
  TrendingUp, 
  TrendingDown,
  Grid3X3,
  List,
  Star,
  Verified,
  Eye,
  ArrowUpDown,
  SlidersHorizontal,
  Crown,
  Sparkles,
  ArrowLeft,
  Palette,
  Users,
  Image,
  Hexagon,
  Coins,
  Compass,
  CheckCircle,
  X
} from "lucide-react";
import { cn } from "@/lib/utils";

const Explore = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState<"collections" | "artists" | "nfts">("collections");
  const [searchTerm, setSearchTerm] = useState("");
  const [sortBy, setSortBy] = useState(activeTab === "nfts" ? "price_asc" : "24h_volume_desc");
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  const [filterStatus, setFilterStatus] = useState<string[]>([]);
  const [priceRange, setPriceRange] = useState({ min: "", max: "" });
  const [issuerAddress, setIssuerAddress] = useState("");
  const [taxonNumber, setTaxonNumber] = useState("");
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);
  
  // Pagination state
  const [pagination, setPagination] = useState({
    collections: { page: 1, hasMore: true, displayedItems: [] as any[] },
    artists: { page: 1, hasMore: true, displayedItems: [] as any[] },
    nfts: { page: 1, hasMore: true, displayedItems: [] as any[] }
  });
  const [isLoading, setIsLoading] = useState(false);
  const ITEMS_PER_PAGE = 8;

  // Mock collection data - in real app this would come from API
  const collections = [
    {
      id: 1,
      name: "Black Market Dawgs 'Shades'",
      description: "Black Market Dawgs is proud to feature 10 exclusive 1:1 digital art pieces",
      image: "https://images.unsplash.com/photo-1634193295627-1cdddf751ebf?w=300&h=300&fit=crop",
      floorPrice: "N/A",
      items: 10,
      volume24h: 0,
      verified: false,
      featured: true,
      status: "announced"
    },
    {
      id: 2,
      name: "Diamond Hands Limited UCS",
      description: "Welcome to the Diamond Hands Ultra Collaboration Series - exclusive premium collection",
      image: "https://images.unsplash.com/photo-1635776062127-d379bfcba9f8?w=300&h=300&fit=crop",
      floorPrice: "10 XRP",
      items: 21,
      volume24h: 46.77,
      verified: true,
      featured: true,
      status: "active"
    },
    {
      id: 3,
      name: "Ripple Riders Gear",
      description: "🏇 Ripple Riders Gear Collection 🏇 Get Ready for the ultimate NFT experience",
      image: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=300&h=300&fit=crop",
      floorPrice: "2 XRP",
      items: 150,
      volume24h: 0,
      verified: false,
      featured: false,
      status: "active"
    },
    {
      id: 4,
      name: "Boones Club Honeycomb",
      description: "Premium honeycomb-themed NFTs with exclusive utility and community access",
      image: "https://images.unsplash.com/photo-1618556450991-2f1af64e8191?w=300&h=300&fit=crop",
      floorPrice: "5 XRP",
      items: 140,
      volume24h: 89.45,
      verified: true,
      featured: true,
      honeycomb: true,
      opulStakable: true,
      status: "active"
    },
    {
      id: 5,
      name: "Fearless Warriors",
      description: "Elite warrior collection featuring hand-crafted digital art with battle-tested provenance",
      image: "https://images.unsplash.com/photo-1617791160505-6f00504e3519?w=300&h=300&fit=crop",
      floorPrice: "7.5 XRP",
      items: 88,
      volume24h: 156.23,
      verified: true,
      featured: false,
      status: "active"
    },
    {
      id: 6,
      name: "Crypto Legends",
      description: "Legendary figures of the crypto world immortalized in stunning digital artwork",
      image: "https://images.unsplash.com/photo-1618005198919-d3d4b5a92ead?w=300&h=300&fit=crop",
      floorPrice: "12 XRP",
      items: 75,
      volume24h: 234.67,
      verified: true,
      featured: true,
      status: "active"
    }
  ];

  // Mock artist data
  const artists = [
    {
      id: 1,
      name: "Alexandra Chen",
      username: "@alexchen",
      avatar: "/female-avatar.jpg",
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

  // Mock NFT data
  const nfts = [
    {
      id: 1,
      title: "Cosmic Dreams #1",
      artist: "Alexandra Chen",
      price: "2.5 XRP",
      image: "https://images.unsplash.com/photo-1634193295627-1cdddf751ebf?w=400&h=400&fit=crop",
      likes: 127,
      verified: true,
      isAuction: false,
      opulStakable: true,
      honeycomb: false,
      featured: false,
      rarityScore: 892
    },
    {
      id: 2,
      title: "Digital Essence",
      artist: "Marcus Rivera",
      price: "1.8 XRP",
      image: "https://images.unsplash.com/photo-1635776062127-d379bfcba9f8?w=400&h=400&fit=crop",
      likes: 89,
      verified: true,
      isAuction: true,
      opulStakable: false,
      honeycomb: true,
      featured: true,
      startPrice: "1.5 XRP",
      currentBid: "2.3 XRP",
      auctionEnd: new Date(Date.now() + 2 * 24 * 60 * 60 * 1000), // 2 days from now
      rarityScore: 567
    },
    {
      id: 3,
      title: "Neon Nights",
      artist: "Luna Martinez",
      price: "3.2 XRP",
      image: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=400&h=400&fit=crop",
      likes: 203,
      verified: false,
      isAuction: true,
      opulStakable: false,
      honeycomb: false,
      featured: false,
      startPrice: "2.0 XRP",
      currentBid: "3.7 XRP",
      auctionEnd: new Date(Date.now() + 5 * 24 * 60 * 60 * 1000), // 5 days from now
      rarityScore: 234
    },
    {
      id: 4,
      title: "Abstract Reality",
      artist: "VisionArt",
      price: "0.9 XRP",
      image: "https://images.unsplash.com/photo-1618556450991-2f1af64e8191?w=400&h=400&fit=crop",
      likes: 156,
      verified: true,
      isAuction: false,
      opulStakable: true,
      honeycomb: true,
      featured: true,
      rarityScore: 789
    }
  ];

  const getCurrentData = useCallback(() => {
    switch (activeTab) {
      case "collections":
        return collections;
      case "artists":
        return artists;
      case "nfts":
        return nfts;
      default:
        return collections;
    }
  }, [activeTab]);

  // Load initial data and reset pagination on tab change
  useEffect(() => {
    if (activeTab === "nfts") {
      setSortBy("price_asc");
    } else if (activeTab === "artists") {
      setSortBy("name_asc");
    } else {
      setSortBy("verified_recent");
    }
    
    // Reset pagination and load initial data for new tab
    const allData = getCurrentData();
    const initialData = allData.slice(0, ITEMS_PER_PAGE);
    const hasMore = allData.length > ITEMS_PER_PAGE;
    
    setPagination(prev => ({
      ...prev,
      [activeTab]: {
        page: 1,
        hasMore,
        displayedItems: initialData
      }
    }));
  }, [activeTab, getCurrentData]);
  
  // Reset pagination when filters or search change
  useEffect(() => {
    const allData = getCurrentData();
    const initialData = allData.slice(0, ITEMS_PER_PAGE);
    const hasMore = allData.length > ITEMS_PER_PAGE;
    
    setPagination(prev => ({
      ...prev,
      [activeTab]: {
        page: 1,
        hasMore,
        displayedItems: initialData
      }
    }));
  }, [searchTerm, filterStatus, priceRange, issuerAddress, taxonNumber, sortBy, getCurrentData]);

  const getSortOptions = () => {
    if (activeTab === "artists") {
      return [
        { value: "name_asc", label: "Artist Name A-Z" },
        { value: "name_desc", label: "Artist Name Z-A" },
        { value: "collections_desc", label: "Collections ↓" },
        { value: "collections_asc", label: "Collections ↑" },
        { value: "nfts_desc", label: "NFTs ↓" },
        { value: "nfts_asc", label: "NFTs ↑" }
      ];
    } else if (activeTab === "collections") {
      return [
        { value: "verified_recent", label: "Verified & Recent" },
        { value: "recent", label: "Most Recent" },
        { value: "oldest", label: "Oldest" },
        { value: "24h_volume_desc", label: "24h Volume ↓" },
        { value: "24h_volume_asc", label: "24h Volume ↑" },
        { value: "items_desc", label: "Items ↓" },
        { value: "items_asc", label: "Items ↑" }
      ];
    }
    return [
      { value: "price_desc", label: "Price ↓" },
      { value: "price_asc", label: "Price ↑" },
      { value: "24h_volume_desc", label: "24h Volume ↓" },
      { value: "24h_volume_asc", label: "24h Volume ↑" },
      { value: "items_desc", label: "Items ↓" },
      { value: "items_asc", label: "Items ↑" }
    ];
  };

  const statusFilters = [
    { id: "featured", label: "Featured" },
    { id: "verified", label: "Verified" },
    { id: "mintable", label: "Random Mintable" },
    { id: "honeycomb", label: "Honeycomb" },
    { id: "opulStakable", label: "Opul Stakable" }
  ];

  const nftStatusFilters = [
    { id: "verified", label: "Verified" },
    { id: "auction", label: "Auction" },
    { id: "opulStakable", label: "OpulStakable" },
    { id: "honeycomb", label: "Honeycomb" }
  ];

  const handleStatusFilter = (status: string) => {
    setFilterStatus(prev => 
      prev.includes(status) 
        ? prev.filter(s => s !== status)
        : [...prev, status]
    );
  };



  // Load more items function
  const loadMoreItems = useCallback(async () => {
    if (isLoading || !pagination[activeTab].hasMore) return;
    
    setIsLoading(true);
    
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 800));
    
    const currentPagination = pagination[activeTab];
    const allData = getCurrentData();
    const nextPage = currentPagination.page + 1;
    const startIndex = (nextPage - 1) * ITEMS_PER_PAGE;
    const endIndex = nextPage * ITEMS_PER_PAGE;
    const newItems = allData.slice(startIndex, endIndex);
    const hasMore = endIndex < allData.length;
    
    setPagination(prev => ({
      ...prev,
      [activeTab]: {
        page: nextPage,
        hasMore,
        displayedItems: [...currentPagination.displayedItems, ...newItems]
      }
    }));
    
    setIsLoading(false);
  }, [activeTab, pagination, getCurrentData, isLoading]);

  // Infinite scroll hook
  const sentinelRef = useInfiniteScroll({
    onLoadMore: loadMoreItems,
    hasMore: pagination[activeTab].hasMore,
    isLoading
  });

  // Transform NFT data for auction cards
  const transformNftToAuction = (nft: any) => ({
    ...nft,
    startPrice: nft.startPrice || nft.price,
    currentBid: nft.currentBid || nft.price,
    auctionEnd: nft.auctionEnd || new Date(Date.now() + 24 * 60 * 60 * 1000),
    opulStakable: nft.opulStakable || nft.opulStake || false
  });

  const getTabIcon = (tab: string) => {
    switch (tab) {
      case "collections":
        return <Sparkles className="w-5 h-5" />;
      case "artists":
        return <Users className="w-5 h-5" />;
      case "nfts":
        return <Image className="w-5 h-5" />;
      default:
        return <Sparkles className="w-5 h-5" />;
    }
  };

  return (
    <div className="min-h-screen bg-background pt-[88px] pb-20 lg:pb-0">
      <Header />
      {/* Header */}
      <div className="bg-gradient-to-r from-background via-card/50 to-background">
        <div className="container mx-auto px-4 py-16">
          <div className="text-center">
            <div className="flex items-center justify-center gap-3 mb-8">
              <div className="w-12 h-12 bg-gradient-to-r from-gemstones-amethyst to-gemstones-pink-spinel rounded-xl flex items-center justify-center shadow-gemstones-amethyst animate-glow">
                <Compass className="w-6 h-6 text-white" />
              </div>
              <h1 className="text-4xl lg:text-6xl font-bold font-elegant">
                <span className="text-platinum">Explore</span>
                <span className="bg-gradient-to-r from-gemstones-amethyst via-gemstones-pink-spinel to-gemstones-sapphire bg-clip-text text-transparent"> Everything</span>
              </h1>
            </div>
            
            <p className="text-muted-foreground text-lg max-w-3xl mx-auto leading-relaxed">
              Discover extraordinary NFT collections, talented artists, and individual masterpieces. Your gateway to the world of digital art.
            </p>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">

        {/* Search Section - Outside of filters */}
        <div className="mb-8">
          <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between">
            <div className="flex-1 max-w-md">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <Input
                  placeholder="Search collections, artists, NFTs..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10 bg-background/50"
                />
              </div>
            </div>
            
            {/* Mobile Filters Toggle */}
            <Button
              variant="outline"
              onClick={() => setMobileFiltersOpen(true)}
              className="lg:hidden border-gemstones-amethyst/30 text-platinum hover:bg-gemstones-amethyst/10"
            >
              <SlidersHorizontal className="w-4 h-4 mr-2" />
              Filters
            </Button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Filters Sidebar */}
          <div className={`lg:col-span-1 ${mobileFiltersOpen ? 'block' : 'hidden lg:block'}`}>
            {/* Mobile Filters Overlay */}
            {mobileFiltersOpen && (
              <div 
                className="fixed inset-0 bg-background/80 backdrop-blur-sm z-50 lg:hidden"
                onClick={() => setMobileFiltersOpen(false)}
              />
            )}
            
            <Card className={`bg-card/50 backdrop-blur-xl border-border lg:sticky lg:top-8 ${
              mobileFiltersOpen 
                ? 'fixed top-0 left-0 right-0 bottom-0 z-50 m-4 overflow-y-auto lg:relative lg:m-0 lg:overflow-y-visible' 
                : ''
            }`}>
              <CardContent className="p-6">
                <div className="flex items-center justify-between mb-6">
                  <div className="flex items-center gap-2">
                    <SlidersHorizontal className="w-5 h-5 text-gemstones-amethyst" />
                    <h3 className="text-lg font-semibold text-card-foreground font-elegant">Filters</h3>
                  </div>
                  {/* Mobile Close Button */}
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => setMobileFiltersOpen(false)}
                    className="lg:hidden"
                  >
                    <X className="w-4 h-4" />
                  </Button>
                </div>

                {/* Status Filters */}
                {(activeTab === "collections" || activeTab === "nfts") && (
                  <div className="mb-6">
                    <label className="text-sm font-medium text-muted-foreground mb-3 block">Status</label>
                    <div className="space-y-2">
                      {(activeTab === "collections" ? statusFilters : nftStatusFilters).map((filter) => (
                        <label key={filter.id} className="flex items-center gap-3 cursor-pointer group">
                          <input
                            type="checkbox"
                            checked={filterStatus.includes(filter.id)}
                            onChange={() => handleStatusFilter(filter.id)}
                            className="w-4 h-4 rounded border-border bg-background text-gemstones-amethyst focus:ring-gemstones-amethyst focus:ring-2"
                          />
                          <span className="text-sm text-muted-foreground group-hover:text-foreground transition-colors">
                            {filter.label}
                          </span>
                        </label>
                      ))}
                    </div>
                    
                    {/* Random Mintable Sub-filters - only for collections */}
                    {activeTab === "collections" && filterStatus.includes("mintable") && (
                      <div className="mt-4 pl-4 space-y-3 border-l-2 border-gemstones-amethyst/30">
                        <div>
                          <label className="text-xs font-medium text-muted-foreground mb-2 block">Issuer Address</label>
                          <Input
                            placeholder="Enter issuer address..."
                            value={issuerAddress}
                            onChange={(e) => setIssuerAddress(e.target.value)}
                            className="bg-background/50 text-sm"
                          />
                        </div>
                        <div>
                          <label className="text-xs font-medium text-muted-foreground mb-2 block">Taxon</label>
                          <Input
                            placeholder="Enter taxon number..."
                            value={taxonNumber}
                            onChange={(e) => setTaxonNumber(e.target.value)}
                            className="bg-background/50 text-sm"
                          />
                        </div>
                      </div>
                    )}
                  </div>
                )}

                {/* Price Range - Hide for artists tab */}
                {activeTab !== "artists" && (
                  <div className="mb-6">
                    <label className="text-sm font-medium text-muted-foreground mb-3 block">Price Range (XRP)</label>
                    <div className="flex gap-2">
                      <Input
                        placeholder="Min"
                        value={priceRange.min}
                        onChange={(e) => setPriceRange(prev => ({ ...prev, min: e.target.value }))}
                        className="bg-background/50"
                      />
                      <Input
                        placeholder="Max"
                        value={priceRange.max}
                        onChange={(e) => setPriceRange(prev => ({ ...prev, max: e.target.value }))}
                        className="bg-background/50"
                      />
                    </div>
                  </div>
                )}

                <Button 
                  className={cn(
                    "w-full mt-6",
                    activeTab === 'collections' && "bg-gradient-to-r from-gemstones-amethyst to-gemstones-pink-spinel hover:from-gemstones-amethyst/90 hover:to-gemstones-pink-spinel/90 text-white font-semibold",
                    activeTab === 'artists' && "bg-gradient-to-r from-gemstones-pink-spinel to-gemstones-sapphire hover:from-gemstones-pink-spinel/90 hover:to-gemstones-sapphire/90 text-white font-semibold",
                    activeTab === 'nfts' && "bg-gradient-to-r from-gemstones-sapphire to-gemstones-amethyst hover:from-gemstones-sapphire/90 hover:to-gemstones-amethyst/90 text-white font-semibold"
                  )}
                >
                  Apply Filters
                </Button>
              </CardContent>
            </Card>
          </div>

          {/* Main Content */}
          <div className="lg:col-span-3">
            {/* Tab Navigation */}
            <Tabs value={activeTab} onValueChange={(value) => setActiveTab(value as "collections" | "artists" | "nfts")} className="mb-8">
              <TabsList className="grid w-full grid-cols-3 bg-card/50 backdrop-blur-xl border border-border">
                <TabsTrigger 
                  value="collections" 
                  className="flex-1 text-center data-[state=active]:bg-gradient-to-r data-[state=active]:from-gemstones-amethyst data-[state=active]:to-gemstones-pink-spinel data-[state=active]:text-white font-medium"
                >
                  <div className="flex items-center justify-center gap-2">
                    {getTabIcon("collections")}
                    Collections
                  </div>
                </TabsTrigger>
                <TabsTrigger 
                  value="artists" 
                  className="flex-1 text-center data-[state=active]:bg-gradient-to-r data-[state=active]:from-gemstones-pink-spinel data-[state=active]:to-gemstones-sapphire data-[state=active]:text-white font-medium"
                >
                  <div className="flex items-center justify-center gap-2">
                    {getTabIcon("artists")}
                    Artists
                  </div>
                </TabsTrigger>
                <TabsTrigger 
                  value="nfts" 
                  className="flex-1 text-center data-[state=active]:bg-gradient-to-r data-[state=active]:from-gemstones-sapphire data-[state=active]:to-gemstones-amethyst data-[state=active]:text-white font-medium"
                >
                  <div className="flex items-center justify-center gap-2">
                    {getTabIcon("nfts")}
                    NFTs
                  </div>
                </TabsTrigger>
              </TabsList>

              {/* Controls Bar */}
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mt-6 mb-8">
                <div className="flex items-center gap-4">
                  <p className="text-muted-foreground">
                    <span className="font-semibold text-foreground">{pagination[activeTab].displayedItems.length}</span> of {getCurrentData().length} {activeTab} shown
                  </p>
                  <div className="flex items-center gap-1 bg-card/30 rounded-lg p-1">
                    <Button
                      variant={viewMode === "grid" ? "default" : "ghost"}
                      size="sm"
                      onClick={() => setViewMode("grid")}
                      className={viewMode === "grid" 
                        ? `text-white ${
                            activeTab === "collections" 
                              ? "bg-gradient-to-r from-gemstones-amethyst to-gemstones-pink-spinel" 
                              : activeTab === "artists"
                              ? "bg-gradient-to-r from-gemstones-pink-spinel to-gemstones-sapphire"
                              : "bg-gradient-to-r from-gemstones-sapphire to-gemstones-amethyst"
                          }`
                        : "text-muted-foreground"
                      }
                    >
                      <Grid3X3 className="w-4 h-4" />
                    </Button>
                    <Button
                      variant={viewMode === "list" ? "default" : "ghost"}
                      size="sm"
                      onClick={() => setViewMode("list")}
                      className={viewMode === "list" 
                        ? `text-white ${
                            activeTab === "collections" 
                              ? "bg-gradient-to-r from-gemstones-amethyst to-gemstones-pink-spinel" 
                              : activeTab === "artists"
                              ? "bg-gradient-to-r from-gemstones-pink-spinel to-gemstones-sapphire"
                              : "bg-gradient-to-r from-gemstones-sapphire to-gemstones-amethyst"
                          }`
                        : "text-muted-foreground"
                      }
                    >
                      <List className="w-4 h-4" />
                    </Button>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <ArrowUpDown className="w-4 h-4 text-muted-foreground" />
                  <select
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value)}
                    className={`bg-card/50 border border-border rounded-lg px-3 py-2 text-foreground text-sm focus:outline-none focus:ring-2 ${
                      activeTab === "collections" 
                        ? "focus:ring-gemstones-amethyst" 
                        : activeTab === "artists"
                        ? "focus:ring-gemstones-pink-spinel"
                        : "focus:ring-gemstones-sapphire"
                    }`}
                  >
                    {getSortOptions().map((option) => (
                      <option key={option.value} value={option.value}>
                        {option.label}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Tab Content */}
              <TabsContent value="collections">
                <div className={`grid gap-4 ${
                  viewMode === "grid" 
                    ? "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4" 
                    : "grid-cols-1"
                }`}>
                  {pagination.collections.displayedItems.map((collection, index) => (
                    <CollectionCard 
                      key={collection.id}
                      collection={collection}
                      index={index}
                      viewMode={viewMode}
                    />
                  ))}
                </div>
                
                {/* Loading Grid */}
                {isLoading && (
                  <div className="mt-8">
                    <LoadingGrid 
                      itemsPerRow={viewMode === "grid" ? 4 : 1} 
                      rows={2}
                      viewMode={viewMode}
                      activeTab="collections"
                    />
                  </div>
                )}
                
                {/* Infinite scroll sentinel */}
                <div ref={sentinelRef} className="h-20 flex items-center justify-center">
                  {!pagination.collections.hasMore && pagination.collections.displayedItems.length > 0 && (
                    <p className="text-muted-foreground text-sm">No more collections to load</p>
                  )}
                </div>
              </TabsContent>

              <TabsContent value="artists">
                <div className={`grid gap-5 ${
                  viewMode === "grid" 
                    ? "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4" 
                    : "grid-cols-1"
                }`}>
                  {pagination.artists.displayedItems.map((artist, index) => (
                    <Link 
                      key={artist.id}
                      to="/dashboard"
                      className="block"
                    >
                      <Card 
                        className="relative bg-card/50 backdrop-blur-xl border-border hover:border-green-400/30 transition-all duration-500 hover:scale-105 hover:shadow-luxury group overflow-hidden cursor-pointer h-full"
                        style={{ animationDelay: `${index * 0.1}s` }}
                      >
                        <div className={`${viewMode === "list" ? "flex gap-6 h-full" : "flex flex-col h-full"}`}>
                          {/* Artist Image */}
                          <div className={`relative overflow-hidden ${viewMode === "list" ? "w-44 h-44 flex-shrink-0" : "aspect-square"}`}>
                            <img 
                              src={artist.featuredArt}
                              alt={artist.name}
                              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 relative z-0"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10 pointer-events-none"></div>

                            {/* Artist Avatar with Verified Badge Overlay */}
                            <div className={`absolute ${viewMode === "list" ? "bottom-3 left-4" : "bottom-4 left-4"} z-50`}>
                              <img 
                                src={artist.avatar}
                                alt={artist.name}
                                className="w-16 h-16 rounded-full border-3 border-background shadow-2xl object-cover"
                              />
                              {/* Verified Badge Overlay */}
                              {artist.verified && (
                                <div className="absolute -bottom-1 -right-1 p-1.5 bg-green-500 rounded-full border-2 border-background">
                                  <Verified className="w-3 h-3 text-white" />
                                </div>
                              )}
                            </div>
                          </div>

                          {/* Artist Info */}
                          <CardContent className={`${viewMode === "list" ? "flex-1 py-3" : "p-4 h-32"} flex flex-col justify-between overflow-hidden relative z-0`}>
                            <div className="space-y-2 min-h-0">
                              <div>
                                <h3 className="font-elegant text-base font-semibold text-card-foreground group-hover:text-green-400 transition-colors duration-300 mb-1 truncate">
                                  {artist.name}
                                </h3>
                                <p className="text-muted-foreground text-xs truncate">{artist.username}</p>
                                <p className="text-muted-foreground text-xs truncate">{artist.speciality}</p>
                              </div>

                              <div className="grid grid-cols-3 gap-1.5 text-center">
                                <div className="min-w-0">
                                  <p className="text-[10px] text-muted-foreground mb-0.5 truncate">Followers</p>
                                  <p className="font-bold text-foreground text-xs font-mono truncate">
                                    {artist.followers}
                                  </p>
                                </div>
                                <div className="min-w-0">
                                  <p className="text-[10px] text-muted-foreground mb-0.5 truncate">Artworks</p>
                                  <p className="font-bold text-foreground text-xs font-mono truncate">
                                    {artist.artworks}
                                  </p>
                                </div>
                                <div className="min-w-0">
                                  <p className="text-[10px] text-muted-foreground mb-0.5 truncate">Total Sales</p>
                                   <p className="font-bold text-green-400 text-xs font-mono truncate">
                                    {artist.totalSales}
                                  </p>
                                </div>
                              </div>
                            </div>
                          </CardContent>
                        </div>
                      </Card>
                    </Link>
                  ))}
                </div>
                
                {/* Loading Grid */}
                {isLoading && (
                  <div className="mt-8">
                    <LoadingGrid 
                      itemsPerRow={viewMode === "grid" ? 4 : 1} 
                      rows={2}
                      viewMode={viewMode}
                      activeTab="artists"
                    />
                  </div>
                )}
                
                {/* Infinite scroll sentinel */}
                <div ref={sentinelRef} className="h-20 flex items-center justify-center">
                  {!pagination.artists.hasMore && pagination.artists.displayedItems.length > 0 && (
                    <p className="text-muted-foreground text-sm">No more artists to load</p>
                  )}
                </div>
              </TabsContent>

              <TabsContent value="nfts">
                <div className={`grid gap-4 items-stretch ${viewMode === "grid" ? "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4" : "grid-cols-1"}`}>
                  {pagination.nfts.displayedItems.map((nft, index) => (
                    <div
                      key={nft.id}
                      className="h-full animate-fade-in"
                      style={{ animationDelay: `${index * 0.1}s` }}
                    >
                      {nft.isAuction ? (
                        <AuctionNFTCard nft={transformNftToAuction(nft)} />
                      ) : (
                        <NFTCard nft={nft} viewMode={viewMode} />
                      )}
                    </div>
                  ))}
                </div>
                
                {/* Loading Grid */}
                {isLoading && (
                  <div className="mt-8">
                    <LoadingGrid 
                      itemsPerRow={viewMode === "grid" ? 4 : 1} 
                      rows={2}
                      viewMode={viewMode}
                      activeTab="nfts"
                    />
                  </div>
                )}
                
                {/* Infinite scroll sentinel */}
                <div ref={sentinelRef} className="h-20 flex items-center justify-center">
                  {!pagination.nfts.hasMore && pagination.nfts.displayedItems.length > 0 && (
                    <p className="text-muted-foreground text-sm">No more NFTs to load</p>
                  )}
                </div>
              </TabsContent>
            </Tabs>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default Explore;