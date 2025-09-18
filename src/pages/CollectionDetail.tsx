import { useParams, Link } from "react-router-dom";
import { useState, useMemo } from "react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ArrowLeft, Star, Verified, Share2, ExternalLink, TrendingUp, Search, Filter, SlidersHorizontal, ChevronDown, X, CheckCircle, Hexagon, Coins, Clock, Activity, ShoppingCart, UserCheck } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import NFTCard from "@/components/NFTCard";

const CollectionDetail = () => {
  const { id } = useParams();

  // Tab State
  const [activeTab, setActiveTab] = useState("items");

  // Filter and Sort State
  const [searchTerm, setSearchTerm] = useState("");
  const [sortOption, setSortOption] = useState("forSaleFirst");
  const [priceFilter, setPriceFilter] = useState("all");
  const [availabilityFilter, setAvailabilityFilter] = useState("all");
  const [rarityFilter, setRarityFilter] = useState("all");
  const [backgroundFilter, setBackgroundFilter] = useState("all");
  const [eyesFilter, setEyesFilter] = useState("all");
  const [accessoriesFilter, setAccessoriesFilter] = useState("all");
  const [clothingFilter, setClothingFilter] = useState("all");
  const [rarityScoreRange, setRarityScoreRange] = useState({ min: "", max: "" });
  const [traitsExpanded, setTraitsExpanded] = useState(false);
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  // Mock collection data - in real app, this would be fetched based on the ID
  const collection = {
    id: id || "1",
    name: "Black Market Dawgs 'Shades'",
    description: "Black Market Dawgs is proud to feature 10 exclusive 1:1 digital art pieces created by renowned artists. Each piece represents a unique vision of street art culture merged with digital innovation.",
    image: "https://images.unsplash.com/photo-1634193295627-1cdddf751ebf?w=400&h=400&fit=crop",
    bannerImage: "https://images.unsplash.com/photo-1634193295627-1cdddf751ebf?w=1200&h=400&fit=crop",
    floorPrice: "2.5 XRP",
    items: 10,
    owners: 8,
    volume24h: 127.5,
    volumeTotal: 1240.8,
    verified: true,
    featured: true,
    honeycomb: true,
    opulStakable: true,
    creator: "ArtistX",
    creatorImage: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=100&h=100&fit=crop"
  };

  // Mock NFTs in this collection with enhanced data including traits
  const allNfts = [
    {
      id: 1,
      title: "Shade #1",
      artist: "ArtistX",
      price: "2.5 XRP",
      image: "https://images.unsplash.com/photo-1634193295627-1cdddf751ebf?w=400&h=400&fit=crop",
      likes: 127,
      verified: true,
      forSale: true,
      rarity: "Rare",
      listedDate: "2024-01-15",
      rarityScore: 75,
      traits: {
        background: "Sky",
        eyes: "Blue",
        accessories: "Glasses",
        clothing: "Casual",
        rarityScore: 75
      }
    },
    {
      id: 2,
      title: "Shade #2",
      artist: "ArtistX",
      price: "3.1 XRP",
      image: "https://images.unsplash.com/photo-1635776062127-d379bfcba9f8?w=400&h=400&fit=crop",
      likes: 89,
      verified: true,
      forSale: true,
      rarity: "Epic",
      listedDate: "2024-01-12",
      rarityScore: 85,
      traits: {
        background: "Forest",
        eyes: "Green",
        accessories: "Hat",
        clothing: "Formal",
        rarityScore: 85
      }
    },
    {
      id: 3,
      title: "Shade #3",
      artist: "ArtistX",
      price: "2.8 XRP",
      image: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=400&h=400&fit=crop",
      likes: 203,
      verified: true,
      forSale: false,
      rarity: "Legendary",
      listedDate: "",
      rarityScore: 95,
      traits: {
        background: "City",
        eyes: "Amber",
        accessories: "Earrings",
        clothing: "Street",
        rarityScore: 95
      }
    },
    {
      id: 4,
      title: "Shade #4",
      artist: "ArtistX",
      price: "2.2 XRP",
      image: "https://images.unsplash.com/photo-1618556450991-2f1af64e8191?w=400&h=400&fit=crop",
      likes: 156,
      verified: true,
      forSale: true,
      rarity: "Common",
      listedDate: "2024-01-18",
      rarityScore: 45,
      traits: {
        background: "Ocean",
        eyes: "Brown",
        accessories: "None",
        clothing: "Vintage",
        rarityScore: 45
      }
    },
    {
      id: 5,
      title: "Shade #5",
      artist: "ArtistX",
      price: "4.0 XRP",
      image: "https://images.unsplash.com/photo-1617791160505-6f00504e3519?w=400&h=400&fit=crop",
      likes: 278,
      verified: true,
      forSale: true,
      rarity: "Epic",
      listedDate: "2024-01-10",
      rarityScore: 80,
      traits: {
        background: "Desert",
        eyes: "Hazel",
        accessories: "Necklace",
        clothing: "Modern",
        rarityScore: 80
      }
    },
    {
      id: 6,
      title: "Shade #6",
      artist: "ArtistX",
      price: "2.9 XRP",
      image: "https://images.unsplash.com/photo-1618005198919-d3d4b5a92ead?w=400&h=400&fit=crop",
      likes: 142,
      verified: true,
      forSale: false,
      rarity: "Rare",
      listedDate: "",
      rarityScore: 70,
      traits: {
        background: "Sky",
        eyes: "Blue",
        accessories: "Hat",
        clothing: "Casual",
        rarityScore: 70
      }
    },
    {
      id: 7,
      title: "Shade #7",
      artist: "ArtistX",
      price: "1.8 XRP",
      image: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=400&h=400&fit=crop",
      likes: 95,
      verified: true,
      forSale: true,
      rarity: "Common",
      listedDate: "2024-01-20",
      rarityScore: 40,
      traits: {
        background: "Forest",
        eyes: "Green",
        accessories: "None",
        clothing: "Street",
        rarityScore: 40
      }
    },
    {
      id: 8,
      title: "Shade #8",
      artist: "ArtistX",
      price: "5.5 XRP",
      image: "https://images.unsplash.com/photo-1635776062127-d379bfcba9f8?w=400&h=400&fit=crop",
      likes: 340,
      verified: true,
      forSale: false,
      rarity: "Legendary",
      listedDate: "",
      rarityScore: 90,
      traits: {
        background: "City",
        eyes: "Amber",
        accessories: "Glasses",
        clothing: "Formal",
        rarityScore: 90
      }
    }
  ];

  // Filter and Sort Logic
  const filteredAndSortedNfts = useMemo(() => {
    let filtered = allNfts;

    // Search filter
    if (searchTerm) {
      filtered = filtered.filter(nft => 
        nft.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        nft.id.toString().includes(searchTerm)
      );
    }

    // Price filter
    if (priceFilter !== "all") {
      filtered = filtered.filter(nft => {
        if (!nft.forSale) return priceFilter === "notListed";
        const price = parseFloat(nft.price.replace(' XRP', ''));
        switch (priceFilter) {
          case "0-5": return price >= 0 && price <= 5;
          case "5-20": return price > 5 && price <= 20;
          case "20+": return price > 20;
          case "forSale": return nft.forSale;
          case "notListed": return !nft.forSale;
          default: return true;
        }
      });
    }

    // Availability filter
    if (availabilityFilter !== "all") {
      filtered = filtered.filter(nft => {
        switch (availabilityFilter) {
          case "forSale": return nft.forSale;
          case "notListed": return !nft.forSale;
          default: return true;
        }
      });
    }

    // Rarity filter
    if (rarityFilter !== "all") {
      filtered = filtered.filter(nft => nft.rarity === rarityFilter);
    }

    // Trait filters
    if (backgroundFilter !== "all") {
      filtered = filtered.filter(nft => nft.traits.background === backgroundFilter);
    }
    
    if (eyesFilter !== "all") {
      filtered = filtered.filter(nft => nft.traits.eyes === eyesFilter);
    }
    
    if (accessoriesFilter !== "all") {
      filtered = filtered.filter(nft => nft.traits.accessories === accessoriesFilter);
    }
    
    if (clothingFilter !== "all") {
      filtered = filtered.filter(nft => nft.traits.clothing === clothingFilter);
    }

    // Rarity score range filter
    if (rarityScoreRange.min || rarityScoreRange.max) {
      filtered = filtered.filter(nft => {
        const score = nft.traits.rarityScore;
        const min = rarityScoreRange.min ? parseInt(rarityScoreRange.min) : 0;
        const max = rarityScoreRange.max ? parseInt(rarityScoreRange.max) : 100;
        return score >= min && score <= max;
      });
    }

    // Sort
    filtered.sort((a, b) => {
      switch (sortOption) {
        case "forSaleFirst":
          if (a.forSale && !b.forSale) return -1;
          if (!a.forSale && b.forSale) return 1;
          if (a.forSale && b.forSale) {
            const priceA = parseFloat(a.price.replace(' XRP', ''));
            const priceB = parseFloat(b.price.replace(' XRP', ''));
            return priceA - priceB;
          }
          return 0;
        case "forSaleFirstHigh":
          if (a.forSale && !b.forSale) return -1;
          if (!a.forSale && b.forSale) return 1;
          if (a.forSale && b.forSale) {
            const priceA = parseFloat(a.price.replace(' XRP', ''));
            const priceB = parseFloat(b.price.replace(' XRP', ''));
            return priceB - priceA;
          }
          return 0;
        case "priceLowHigh":
          const priceA = a.forSale ? parseFloat(a.price.replace(' XRP', '')) : Infinity;
          const priceB = b.forSale ? parseFloat(b.price.replace(' XRP', '')) : Infinity;
          return priceA - priceB;
        case "priceHighLow":
          const priceA2 = a.forSale ? parseFloat(a.price.replace(' XRP', '')) : 0;
          const priceB2 = b.forSale ? parseFloat(b.price.replace(' XRP', '')) : 0;
          return priceB2 - priceA2;
        case "recentlyListed":
          if (!a.listedDate && !b.listedDate) return 0;
          if (!a.listedDate) return 1;
          if (!b.listedDate) return -1;
          return new Date(b.listedDate).getTime() - new Date(a.listedDate).getTime();
        case "mostLiked":
          return b.likes - a.likes;
        case "rarityFirst":
          const rarityOrder = { "Legendary": 0, "Epic": 1, "Rare": 2, "Common": 3 };
          return rarityOrder[a.rarity] - rarityOrder[b.rarity];
        default:
          return 0;
      }
    });

    return filtered;
  }, [allNfts, searchTerm, sortOption, priceFilter, availabilityFilter, rarityFilter, backgroundFilter, eyesFilter, accessoriesFilter, clothingFilter, rarityScoreRange]);

  const clearFilters = () => {
    setSearchTerm("");
    setPriceFilter("all");
    setAvailabilityFilter("all");
    setRarityFilter("all");
    setBackgroundFilter("all");
    setEyesFilter("all");
    setAccessoriesFilter("all");
    setClothingFilter("all");
    setRarityScoreRange({ min: "", max: "" });
  };

  // Get unique trait values for filters
  const getUniqueTraitValues = (trait: keyof typeof allNfts[0]['traits']) => {
    return [...new Set(allNfts.map(nft => String(nft.traits[trait])))].sort();
  };

  return (
    <div className="min-h-screen bg-background text-foreground pt-[88px]">
      {/* Background overlays */}
      <div className="fixed inset-0 bg-gradient-to-br from-gemstones-amethyst/20 via-background to-gemstones-pink-spinel/10 -z-10" />
      
      <Header />
      
      <main>

        {/* Collection Banner */}
        <div className="relative h-64 lg:h-80 overflow-hidden">
          <img 
            src={collection.bannerImage} 
            alt={collection.name}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-background/50 to-transparent"></div>
        </div>

        {/* Collection Info */}
        <div className="container mx-auto px-4 -mt-32 relative z-10">
          <div className="flex flex-col lg:flex-row gap-8 items-start">
            {/* Left Column - Avatar and Badges */}
            <div className="flex flex-col items-center gap-4">
              {/* Collection Avatar */}
              <div className="w-32 h-32 lg:w-40 lg:h-40 rounded-2xl overflow-hidden border-4 border-gemstones-amethyst/30 shadow-luxury bg-card/50 backdrop-blur-sm">
                <img 
                  src={collection.image} 
                  alt={collection.name}
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Icon-only Badges */}
              <div className="flex gap-2 justify-center">
                {collection.featured && (
                  <div className="w-10 h-10 rounded-full bg-gemstones-amethyst/20 border border-gemstones-amethyst/30 flex items-center justify-center">
                    <Star className="w-5 h-5 text-gemstones-amethyst" />
                  </div>
                )}
                {collection.verified && (
                  <div className="w-10 h-10 rounded-full bg-green-500/20 border border-green-500/30 flex items-center justify-center">
                    <CheckCircle className="w-5 h-5 text-green-400" />
                  </div>
                )}
                {collection.honeycomb && (
                  <div className="w-10 h-10 rounded-full bg-gemstones-gold/20 border border-gemstones-gold/30 flex items-center justify-center">
                    <Hexagon className="w-5 h-5 text-gemstones-gold" />
                  </div>
                )}
                {collection.opulStakable && (
                  <div className="w-10 h-10 rounded-full bg-gemstones-sapphire/20 border border-gemstones-sapphire/30 flex items-center justify-center">
                    <Coins className="w-5 h-5 text-gemstones-sapphire" />
                  </div>
                )}
              </div>
            </div>

            {/* Right Column - Collection Details */}
            <div className="flex-1 space-y-6">
              <div>
                <div className="mb-4">
                  <h1 className="text-3xl lg:text-4xl font-bold text-platinum">{collection.name}</h1>
                </div>

                {/* Creator Info */}
                <div className="flex items-center gap-3 mb-4">
                  <img 
                    src={collection.creatorImage} 
                    alt={collection.creator}
                    className="w-8 h-8 rounded-full"
                  />
                  <span className="text-muted-foreground">Created by</span>
                  <span className="text-platinum font-semibold">{collection.creator}</span>
                </div>

                <p className="text-muted-foreground leading-relaxed max-w-3xl">
                  {collection.description}
                </p>
              </div>

              {/* Stats with inline action buttons */}
              <div className="flex flex-col lg:flex-row items-start lg:items-end justify-between gap-6">
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6 flex-1">
                  <div className="text-center">
                    <p className="text-muted-foreground text-sm mb-1">Items</p>
                    <p className="text-platinum text-xl font-bold">{collection.items}</p>
                  </div>
                  <div className="text-center">
                    <p className="text-muted-foreground text-sm mb-1">Owners</p>
                    <p className="text-platinum text-xl font-bold">{collection.owners}</p>
                  </div>
                  <div className="text-center">
                    <p className="text-muted-foreground text-sm mb-1">Floor Price</p>
                    <p className="text-gemstones-pink-spinel text-xl font-bold">{collection.floorPrice}</p>
                  </div>
                  <div className="text-center">
                    <p className="text-muted-foreground text-sm mb-1">24h Volume</p>
                    <div className="flex items-center justify-center gap-1">
                      <TrendingUp className="w-4 h-4 text-green-400" />
                      <p className="text-platinum text-xl font-bold">{collection.volume24h} XRP</p>
                    </div>
                  </div>
                  <div className="text-center">
                    <p className="text-muted-foreground text-sm mb-1">Total Volume</p>
                    <p className="text-platinum text-xl font-bold">{collection.volumeTotal} XRP</p>
                  </div>
                </div>
                
                {/* Action Buttons - moved inline with stats */}
                <div className="flex gap-3 lg:ml-8">
                  <Button className="bg-gradient-to-r from-gemstones-amethyst to-gemstones-pink-spinel hover:from-gemstones-amethyst/90 hover:to-gemstones-pink-spinel/90 text-white font-semibold">
                    <ExternalLink className="w-4 h-4 mr-2" />
                    View on XRPL
                  </Button>
                  <Button variant="outline" className="border-gemstones-sapphire/30 text-platinum hover:text-platinum hover:bg-gemstones-sapphire/10">
                    <Share2 className="w-4 h-4 mr-2" />
                    Share
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Tabbed Content */}
        <div className="container mx-auto px-4 py-16">
          <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
            <TabsList className="grid w-full grid-cols-4 mb-8 bg-card/50 backdrop-blur-xl border border-border">
              <TabsTrigger 
                value="items" 
                className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-gemstones-amethyst data-[state=active]:to-gemstones-pink-spinel data-[state=active]:text-white"
              >
                Items ({collection.items})
              </TabsTrigger>
              <TabsTrigger 
                value="activity"
                className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-gemstones-amethyst data-[state=active]:to-gemstones-pink-spinel data-[state=active]:text-white"
              >
                <Activity className="w-4 h-4 mr-2" />
                Activity
              </TabsTrigger>
              <TabsTrigger 
                value="offers"
                className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-gemstones-amethyst data-[state=active]:to-gemstones-pink-spinel data-[state=active]:text-white"
              >
                <ShoppingCart className="w-4 h-4 mr-2" />
                Create Sell Offers
              </TabsTrigger>
              <TabsTrigger 
                value="whitelist"
                className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-gemstones-amethyst data-[state=active]:to-gemstones-pink-spinel data-[state=active]:text-white"
              >
                <UserCheck className="w-4 h-4 mr-2" />
                Whitelist
              </TabsTrigger>
            </TabsList>

            {/* Items Tab */}
            <TabsContent value="items" className="mt-0">
              <div className="flex items-center gap-4 mb-8">
                <h2 className="text-2xl font-bold text-platinum">Items</h2>
                <Badge variant="secondary" className="bg-gemstones-amethyst/20 text-gemstones-amethyst">
                  {filteredAndSortedNfts.length} found
                </Badge>
              </div>

              {/* Search Section */}
              <div className="mb-8">
                <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between">
                  <div className="flex-1 max-w-md">
                    <div className="relative">
                      <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                      <Input
                        type="text"
                        placeholder="Search by name or ID..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="pl-10 bg-background/50 border-border"
                      />
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-4">
                    <div className="min-w-[200px]">
                      <Select value={sortOption} onValueChange={setSortOption}>
                        <SelectTrigger className="bg-background/50">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="forSaleFirst">For Sale First (Price: Low to High)</SelectItem>
                          <SelectItem value="forSaleFirstHigh">For Sale First (Price: High to Low)</SelectItem>
                          <SelectItem value="priceLowHigh">Price: Low to High (All Items)</SelectItem>
                          <SelectItem value="priceHighLow">Price: High to Low (All Items)</SelectItem>
                          <SelectItem value="recentlyListed">Recently Listed</SelectItem>
                          <SelectItem value="mostLiked">Most Liked</SelectItem>
                          <SelectItem value="rarityFirst">Rarity: Rare First</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    
                    <Button
                      variant="outline"
                      onClick={() => setMobileFiltersOpen(!mobileFiltersOpen)}
                      className="lg:hidden border-gemstones-sapphire/30 text-platinum hover:bg-gemstones-sapphire/10"
                    >
                      <Filter className="w-4 h-4 mr-2" />
                      Filters
                    </Button>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
                {/* Filters Sidebar */}
                <div className={`lg:col-span-1 ${mobileFiltersOpen ? 'block' : 'hidden lg:block'}`}>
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
                          <h3 className="text-lg font-semibold text-card-foreground">Filters</h3>
                        </div>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => setMobileFiltersOpen(false)}
                          className="lg:hidden"
                        >
                          <X className="w-4 h-4" />
                        </Button>
                      </div>

                      {/* Price Range */}
                      <div className="mb-6">
                        <label className="text-sm font-medium text-muted-foreground mb-2 block">Price Range</label>
                        <Select value={priceFilter} onValueChange={setPriceFilter}>
                          <SelectTrigger className="bg-background/50">
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="all">All Prices</SelectItem>
                            <SelectItem value="0-5">0 - 5 XRP</SelectItem>
                            <SelectItem value="5-20">5 - 20 XRP</SelectItem>
                            <SelectItem value="20+">20+ XRP</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>

                      {/* Availability */}
                      <div className="mb-6">
                        <label className="text-sm font-medium text-muted-foreground mb-2 block">Availability</label>
                        <Select value={availabilityFilter} onValueChange={setAvailabilityFilter}>
                          <SelectTrigger className="bg-background/50">
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="all">All Items</SelectItem>
                            <SelectItem value="forSale">For Sale</SelectItem>
                            <SelectItem value="notListed">Not Listed</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>

                      {/* Rarity */}
                      <div className="mb-6">
                        <label className="text-sm font-medium text-muted-foreground mb-2 block">Rarity</label>
                        <Select value={rarityFilter} onValueChange={setRarityFilter}>
                          <SelectTrigger className="bg-background/50">
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="all">All Rarities</SelectItem>
                            <SelectItem value="Common">Common</SelectItem>
                            <SelectItem value="Rare">Rare</SelectItem>
                            <SelectItem value="Epic">Epic</SelectItem>
                            <SelectItem value="Legendary">Legendary</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>

                      {/* NFT Traits */}
                      <Collapsible open={traitsExpanded} onOpenChange={setTraitsExpanded}>
                        <CollapsibleTrigger className="flex items-center justify-between w-full text-sm font-medium text-muted-foreground mb-3 hover:text-foreground transition-colors">
                          <span>NFT Traits</span>
                          <ChevronDown className={`w-4 h-4 transition-transform ${traitsExpanded ? 'rotate-180' : ''}`} />
                        </CollapsibleTrigger>
                        <CollapsibleContent className="space-y-4">
                          {/* Background Trait */}
                          <div>
                            <label className="text-xs font-medium text-muted-foreground mb-2 block">Background</label>
                            <Select value={backgroundFilter} onValueChange={setBackgroundFilter}>
                              <SelectTrigger className="bg-background/50 text-sm">
                                <SelectValue />
                              </SelectTrigger>
                              <SelectContent>
                                <SelectItem value="all">All Backgrounds</SelectItem>
                                {getUniqueTraitValues('background').map((bg) => (
                                  <SelectItem key={bg} value={bg}>{bg}</SelectItem>
                                ))}
                              </SelectContent>
                            </Select>
                          </div>

                          {/* Eyes Trait */}
                          <div>
                            <label className="text-xs font-medium text-muted-foreground mb-2 block">Eyes</label>
                            <Select value={eyesFilter} onValueChange={setEyesFilter}>
                              <SelectTrigger className="bg-background/50 text-sm">
                                <SelectValue />
                              </SelectTrigger>
                              <SelectContent>
                                <SelectItem value="all">All Eyes</SelectItem>
                                {getUniqueTraitValues('eyes').map((eyes) => (
                                  <SelectItem key={eyes} value={eyes}>{eyes}</SelectItem>
                                ))}
                              </SelectContent>
                            </Select>
                          </div>

                          {/* Accessories Trait */}
                          <div>
                            <label className="text-xs font-medium text-muted-foreground mb-2 block">Accessories</label>
                            <Select value={accessoriesFilter} onValueChange={setAccessoriesFilter}>
                              <SelectTrigger className="bg-background/50 text-sm">
                                <SelectValue />
                              </SelectTrigger>
                              <SelectContent>
                                <SelectItem value="all">All Accessories</SelectItem>
                                {getUniqueTraitValues('accessories').map((acc) => (
                                  <SelectItem key={acc} value={acc}>{acc}</SelectItem>
                                ))}
                              </SelectContent>
                            </Select>
                          </div>

                          {/* Clothing Trait */}
                          <div>
                            <label className="text-xs font-medium text-muted-foreground mb-2 block">Clothing</label>
                            <Select value={clothingFilter} onValueChange={setClothingFilter}>
                              <SelectTrigger className="bg-background/50 text-sm">
                                <SelectValue />
                              </SelectTrigger>
                              <SelectContent>
                                <SelectItem value="all">All Clothing</SelectItem>
                                {getUniqueTraitValues('clothing').map((clothing) => (
                                  <SelectItem key={clothing} value={clothing}>{clothing}</SelectItem>
                                ))}
                              </SelectContent>
                            </Select>
                          </div>

                          {/* Rarity Score Range */}
                          <div>
                            <label className="text-xs font-medium text-muted-foreground mb-2 block">Rarity Score</label>
                            <div className="flex gap-2">
                              <Input
                                placeholder="Min"
                                value={rarityScoreRange.min}
                                onChange={(e) => setRarityScoreRange(prev => ({ ...prev, min: e.target.value }))}
                                className="bg-background/50 text-sm"
                              />
                              <Input
                                placeholder="Max"
                                value={rarityScoreRange.max}
                                onChange={(e) => setRarityScoreRange(prev => ({ ...prev, max: e.target.value }))}
                                className="bg-background/50 text-sm"
                              />
                            </div>
                          </div>
                        </CollapsibleContent>
                      </Collapsible>

                      {/* Clear Filters */}
                      <Button 
                        onClick={clearFilters}
                        className="w-full mt-6 bg-gradient-to-r from-gemstones-amethyst to-gemstones-pink-spinel hover:from-gemstones-amethyst/90 hover:to-gemstones-pink-spinel/90 text-white font-semibold"
                      >
                        Clear All Filters
                      </Button>
                    </CardContent>
                  </Card>
                </div>

                {/* Main Content */}
                <div className="lg:col-span-3">
                  {/* NFTs Grid */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 xl:grid-cols-3 gap-6">
                    {filteredAndSortedNfts.length > 0 ? (
                      filteredAndSortedNfts.map((nft) => (
                        <NFTCard key={nft.id} nft={nft} />
                      ))
                    ) : (
                      <div className="col-span-full text-center py-16">
                        <div className="w-16 h-16 bg-muted/20 rounded-full flex items-center justify-center mx-auto mb-4">
                          <Search className="w-8 h-8 text-muted-foreground" />
                        </div>
                        <h3 className="text-lg font-semibold text-platinum mb-2">No NFTs Found</h3>
                        <p className="text-muted-foreground mb-4">
                          No NFTs match your current filters. Try adjusting your search criteria.
                        </p>
                        <Button 
                          onClick={clearFilters}
                          className="bg-gradient-to-r from-gemstones-amethyst to-gemstones-pink-spinel hover:from-gemstones-amethyst/90 hover:to-gemstones-pink-spinel/90 text-white font-semibold"
                        >
                          Clear All Filters
                        </Button>
                      </div>
                    )}
                  </div>

                  {/* Load More Button */}
                  {filteredAndSortedNfts.length > 0 && (
                    <div className="text-center mt-12">
                      <Button 
                        className="bg-gradient-to-r from-gemstones-amethyst to-gemstones-pink-spinel hover:from-gemstones-amethyst/90 hover:to-gemstones-pink-spinel/90 text-white font-semibold px-12"
                      >
                        Load More Items
                      </Button>
                    </div>
                  )}
                </div>
              </div>
            </TabsContent>

            {/* Activity Tab */}
            <TabsContent value="activity" className="mt-0">
              <div className="space-y-6">
                <div className="flex items-center gap-4">
                  <h2 className="text-2xl font-bold text-platinum">Activity</h2>
                  <Badge variant="secondary" className="bg-gemstones-amethyst/20 text-gemstones-amethyst">
                    Recent Transactions
                  </Badge>
                </div>

                {/* Activity Filters */}
                <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center">
                  <Select defaultValue="all">
                    <SelectTrigger className="w-[180px] bg-background/50">
                      <SelectValue placeholder="Filter Activity" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Activity</SelectItem>
                      <SelectItem value="sales">Sales</SelectItem>
                      <SelectItem value="listings">Listings</SelectItem>
                      <SelectItem value="offers">Offers</SelectItem>
                      <SelectItem value="transfers">Transfers</SelectItem>
                    </SelectContent>
                  </Select>
                  
                  <Select defaultValue="24h">
                    <SelectTrigger className="w-[180px] bg-background/50">
                      <SelectValue placeholder="Time Period" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="24h">Last 24 Hours</SelectItem>
                      <SelectItem value="7d">Last 7 Days</SelectItem>
                      <SelectItem value="30d">Last 30 Days</SelectItem>
                      <SelectItem value="all">All Time</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                {/* Activity List */}
                <div className="space-y-4">
                  {[
                    { type: 'Sale', nft: 'Shade #1', price: '2.5 XRP', from: 'ArtistX', to: 'Collector123', time: '2 hours ago' },
                    { type: 'Listing', nft: 'Shade #3', price: '4.0 XRP', from: 'Owner456', to: 'Listed', time: '5 hours ago' },
                    { type: 'Offer', nft: 'Shade #2', price: '2.8 XRP', from: 'Bidder789', to: 'Pending', time: '1 day ago' },
                    { type: 'Transfer', nft: 'Shade #4', price: '—', from: 'Creator', to: 'NewOwner', time: '2 days ago' },
                    { type: 'Sale', nft: 'Shade #5', price: '3.2 XRP', from: 'Seller123', to: 'Buyer456', time: '3 days ago' },
                  ].map((activity, index) => (
                    <Card key={index} className="bg-card/50 backdrop-blur-xl border-border">
                      <CardContent className="p-4">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-4">
                            <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                              activity.type === 'Sale' ? 'bg-green-500/20 text-green-400' :
                              activity.type === 'Listing' ? 'bg-blue-500/20 text-blue-400' :
                              activity.type === 'Offer' ? 'bg-yellow-500/20 text-yellow-400' :
                              'bg-purple-500/20 text-purple-400'
                            }`}>
                              {activity.type === 'Sale' && <TrendingUp className="w-5 h-5" />}
                              {activity.type === 'Listing' && <ShoppingCart className="w-5 h-5" />}
                              {activity.type === 'Offer' && <Clock className="w-5 h-5" />}
                              {activity.type === 'Transfer' && <ExternalLink className="w-5 h-5" />}
                            </div>
                            <div>
                              <div className="flex items-center gap-2">
                                <span className="font-semibold text-platinum">{activity.nft}</span>
                                <Badge variant="outline" className="text-xs">
                                  {activity.type}
                                </Badge>
                              </div>
                              <div className="text-sm text-muted-foreground">
                                {activity.from} → {activity.to}
                              </div>
                            </div>
                          </div>
                          <div className="text-right">
                            <div className="font-semibold text-gemstones-pink-spinel">
                              {activity.price}
                            </div>
                            <div className="text-xs text-muted-foreground">
                              {activity.time}
                            </div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </div>
            </TabsContent>

            {/* Create Sell Offers Tab */}
            <TabsContent value="offers" className="mt-0">
              <div className="space-y-6">
                <div className="flex items-center gap-4">
                  <h2 className="text-2xl font-bold text-platinum">Create Sell Offers</h2>
                  <Badge variant="secondary" className="bg-gemstones-amethyst/20 text-gemstones-amethyst">
                    Make an Offer
                  </Badge>
                </div>

                <Card className="bg-card/50 backdrop-blur-xl border-border">
                  <CardContent className="p-6">
                    <div className="space-y-6">
                      {/* NFT Selection */}
                      <div>
                        <label className="text-sm font-medium text-muted-foreground mb-3 block">
                          Select NFT to Make Offer On
                        </label>
                        <Select>
                          <SelectTrigger className="bg-background/50">
                            <SelectValue placeholder="Choose an NFT from this collection" />
                          </SelectTrigger>
                          <SelectContent>
                            {allNfts.map((nft) => (
                              <SelectItem key={nft.id} value={nft.id.toString()}>
                                {nft.title} - {nft.forSale ? nft.price : 'Not Listed'}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {/* Offer Price */}
                        <div>
                          <label className="text-sm font-medium text-muted-foreground mb-2 block">
                            Offer Price (XRP)
                          </label>
                          <Input 
                            type="number" 
                            placeholder="0.00"
                            className="bg-background/50"
                          />
                        </div>

                        {/* Offer Duration */}
                        <div>
                          <label className="text-sm font-medium text-muted-foreground mb-2 block">
                            Offer Duration
                          </label>
                          <Select>
                            <SelectTrigger className="bg-background/50">
                              <SelectValue placeholder="Select duration" />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="1d">1 Day</SelectItem>
                              <SelectItem value="3d">3 Days</SelectItem>
                              <SelectItem value="7d">7 Days</SelectItem>
                              <SelectItem value="30d">30 Days</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                      </div>

                      {/* Terms */}
                      <div>
                        <label className="text-sm font-medium text-muted-foreground mb-2 block">
                          Additional Terms (Optional)
                        </label>
                        <textarea 
                          className="w-full p-3 bg-background/50 border border-border rounded-md resize-none h-24"
                          placeholder="Add any specific terms or conditions for your offer..."
                        />
                      </div>

                      {/* Submit Button */}
                      <Button className="w-full bg-gradient-to-r from-gemstones-amethyst to-gemstones-pink-spinel hover:from-gemstones-amethyst/90 hover:to-gemstones-pink-spinel/90 text-white font-semibold">
                        Submit Offer
                      </Button>
                    </div>
                  </CardContent>
                </Card>

                {/* Active Offers */}
                <div>
                  <h3 className="text-lg font-semibold text-platinum mb-4">Your Active Offers</h3>
                  <div className="space-y-3">
                    {[
                      { nft: 'Shade #1', offer: '2.2 XRP', status: 'Pending', expires: '2 days' },
                      { nft: 'Shade #3', offer: '3.5 XRP', status: 'Rejected', expires: 'Expired' },
                    ].map((offer, index) => (
                      <Card key={index} className="bg-card/50 backdrop-blur-xl border-border">
                        <CardContent className="p-4">
                          <div className="flex items-center justify-between">
                            <div className="flex items-center gap-4">
                              <div>
                                <div className="font-semibold text-platinum">{offer.nft}</div>
                                <div className="text-sm text-muted-foreground">
                                  Offer: {offer.offer}
                                </div>
                              </div>
                            </div>
                            <div className="flex items-center gap-4">
                              <Badge variant={offer.status === 'Pending' ? 'secondary' : 'destructive'}>
                                {offer.status}
                              </Badge>
                              <div className="text-xs text-muted-foreground">
                                {offer.expires}
                              </div>
                              <Button variant="outline" size="sm">
                                {offer.status === 'Pending' ? 'Cancel' : 'Retry'}
                              </Button>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                </div>
              </div>
            </TabsContent>

            {/* Whitelist Tab */}
            <TabsContent value="whitelist" className="mt-0">
              <div className="space-y-6">
                <div className="flex items-center gap-4">
                  <h2 className="text-2xl font-bold text-platinum">Whitelist</h2>
                  <Badge variant="secondary" className="bg-gemstones-amethyst/20 text-gemstones-amethyst">
                    Exclusive Access
                  </Badge>
                </div>

                {/* Whitelist Status */}
                <Card className="bg-card/50 backdrop-blur-xl border-border">
                  <CardContent className="p-6">
                    <div className="text-center space-y-4">
                      <div className="w-16 h-16 bg-gemstones-amethyst/20 rounded-full flex items-center justify-center mx-auto">
                        <UserCheck className="w-8 h-8 text-gemstones-amethyst" />
                      </div>
                      <div>
                        <h3 className="text-lg font-semibold text-platinum mb-2">
                          Whitelist Status: Not Whitelisted
                        </h3>
                        <p className="text-muted-foreground">
                          Apply for whitelist access to get exclusive benefits and early access to new drops.
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                {/* Whitelist Benefits */}
                <div>
                  <h3 className="text-lg font-semibold text-platinum mb-4">Whitelist Benefits</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {[
                      {
                        icon: <Star className="w-5 h-5" />,
                        title: 'Early Access',
                        description: 'Get first access to new NFT drops and exclusive collections.'
                      },
                      {
                        icon: <TrendingUp className="w-5 h-5" />,
                        title: 'Reduced Fees',
                        description: 'Enjoy lower transaction fees on all marketplace activities.'
                      },
                      {
                        icon: <CheckCircle className="w-5 h-5" />,
                        title: 'Verified Status',
                        description: 'Get a verified badge and enhanced profile visibility.'
                      },
                      {
                        icon: <Hexagon className="w-5 h-5" />,
                        title: 'Exclusive Events',
                        description: 'Invitation to private events and collector meetups.'
                      }
                    ].map((benefit, index) => (
                      <Card key={index} className="bg-card/50 backdrop-blur-xl border-border">
                        <CardContent className="p-4">
                          <div className="flex items-center gap-3">
                            <div className="w-10 h-10 bg-gemstones-amethyst/20 rounded-full flex items-center justify-center text-gemstones-amethyst">
                              {benefit.icon}
                            </div>
                            <div>
                              <div className="font-semibold text-platinum">{benefit.title}</div>
                              <div className="text-sm text-muted-foreground">{benefit.description}</div>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                </div>

                {/* Application Form */}
                <Card className="bg-card/50 backdrop-blur-xl border-border">
                  <CardContent className="p-6">
                    <h3 className="text-lg font-semibold text-platinum mb-4">Apply for Whitelist</h3>
                    <div className="space-y-4">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                          <label className="text-sm font-medium text-muted-foreground mb-2 block">
                            Your Role
                          </label>
                          <Select>
                            <SelectTrigger className="bg-background/50">
                              <SelectValue placeholder="Select your primary role" />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="collector">NFT Collector</SelectItem>
                              <SelectItem value="artist">Digital Artist</SelectItem>
                              <SelectItem value="trader">NFT Trader</SelectItem>
                              <SelectItem value="investor">Crypto Investor</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>

                        <div>
                          <label className="text-sm font-medium text-muted-foreground mb-2 block">
                            Experience Level
                          </label>
                          <Select>
                            <SelectTrigger className="bg-background/50">
                              <SelectValue placeholder="Select experience level" />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="beginner">Beginner (0-1 year)</SelectItem>
                              <SelectItem value="intermediate">Intermediate (1-3 years)</SelectItem>
                              <SelectItem value="advanced">Advanced (3+ years)</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                      </div>

                      <div>
                        <label className="text-sm font-medium text-muted-foreground mb-2 block">
                          Why do you want to join the whitelist?
                        </label>
                        <textarea 
                          className="w-full p-3 bg-background/50 border border-border rounded-md resize-none h-24"
                          placeholder="Tell us about your interest in this collection and the NFT space..."
                        />
                      </div>

                      <Button className="w-full bg-gradient-to-r from-gemstones-amethyst to-gemstones-pink-spinel hover:from-gemstones-amethyst/90 hover:to-gemstones-pink-spinel/90 text-white font-semibold">
                        Submit Application
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default CollectionDetail;