import { useState } from "react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel";
import { Input } from "@/components/ui/input";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import WalletConnectionPrompt from "@/components/WalletConnectionPrompt";
import { useFavorites } from "@/hooks/useFavorites";
import { useSwapManager } from "@/hooks/useSwapManager";
import { useAchievements } from "@/hooks/useAchievements";
import { useWallet } from "@/hooks/useWallet";
import SwapOfferCard from "@/components/SwapOfferCard";
import EnhancedNFTCard from "@/components/EnhancedNFTCard";
import AchievementCard from "@/components/AchievementCard";
import AchievementProgress from "@/components/AchievementProgress";
import RankBadge from "@/components/RankBadge";
import { useNavigate, Link } from "react-router-dom";
import { toast } from "@/hooks/use-toast";

import { 
  Wallet, 
  Trophy, 
  TrendingUp, 
  Heart,
  Coins,
  Droplets,
  Zap,
  Crown,
  ExternalLink,
  Copy,
  Filter,
  Shield,
  Share2,
  Users,
  Calendar,
  MapPin,
  Link as LinkIcon,
  Instagram,
  Twitter,
  Globe,
  Edit,
  Hexagon,
  History,
  ArrowRightLeft,
  Plus,
  Clock,
  CheckCircle,
  Target,
  Search,
  SlidersHorizontal,
  X,
  Gift,
  DollarSign,
  AlertCircle,
  Eye,
  Star
} from "lucide-react";

// Offer interfaces
interface BuyOffer {
  id: string;
  type: 'buy';
  nftId: string;
  nftName: string;
  nftImage: string;
  fromUser: string;
  fromUserAvatar: string;
  price: string;
  expiry: string;
  status: 'pending' | 'accepted' | 'rejected' | 'expired';
  message?: string;
}

interface SellOffer {
  id: string;
  type: 'sell';
  nftId: string;
  nftName: string;
  nftImage: string;
  price: string;
  expiry: string;
  status: 'active' | 'sold' | 'cancelled' | 'expired';
  views: number;
}

interface AirdropOffer {
  id: string;
  type: 'airdrop';
  nftId: string;
  nftName: string;
  nftImage: string;
  fromUser: string;
  fromUserAvatar: string;
  description: string;
  expiry: string;
  status: 'pending' | 'accepted' | 'rejected' | 'expired';
}

type OfferType = BuyOffer | SellOffer | AirdropOffer;

const Dashboard = () => {
  const [activeTab, setActiveTab] = useState("portfolio");
  const [portfolioView, setPortfolioView] = useState<"nfts" | "collections">("nfts");
  const [filterProgram, setFilterProgram] = useState<string>("all");
  const [showFavoritesOnly, setShowFavoritesOnly] = useState(false);
  
  // Filter states for NFTs
  const [searchTerm, setSearchTerm] = useState("");
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);
  const [filterStatus, setFilterStatus] = useState<string[]>([]);
  const [priceRange, setPriceRange] = useState({ min: "", max: "" });
  
  // Collection-specific filter states
  const [collectionSearchTerm, setCollectionSearchTerm] = useState("");
  const [collectionMobileFiltersOpen, setCollectionMobileFiltersOpen] = useState(false);
  const [collectionFilterStatus, setCollectionFilterStatus] = useState<string[]>([]);
  const [collectionPriceRange, setCollectionPriceRange] = useState({ min: "", max: "" });
  const [collectionSortBy, setCollectionSortBy] = useState("name_asc");
  
  // NFT status filters
  const nftStatusFilters = [
    { id: "OpulStake", label: "🪙 OpulStake Eligible" },
    { id: "SocietyStake", label: "👑 SocietyStake Eligible" },
    { id: "OpulFaucet", label: "💧 OpulFaucet Eligible" },
    { id: "Opuldrip", label: "⚡ Opuldrip Eligible" },
    { id: "Honeycomb", label: "🍯 Honeycomb Eligible" },
  ];

  // Collection status filters
  const collectionStatusFilters = [
    { id: "featured", label: "Featured" },
    { id: "verified", label: "Verified" },
    { id: "honeycomb", label: "Honeycomb" },
    { id: "opulStakable", label: "Opul Stakable" }
  ];

  // Collection sort options
  const collectionSortOptions = [
    { value: "name_asc", label: "Name A-Z" },
    { value: "name_desc", label: "Name Z-A" },
    { value: "floor_price_desc", label: "Floor Price ↓" },
    { value: "floor_price_asc", label: "Floor Price ↑" },
    { value: "nft_count_desc", label: "NFT Count ↓" },
    { value: "nft_count_asc", label: "NFT Count ↑" },
    { value: "total_value_desc", label: "Total Value ↓" },
    { value: "total_value_asc", label: "Total Value ↑" }
  ];

  // Handle status filter changes
  const handleStatusFilter = (status: string) => {
    setFilterStatus(prev => 
      prev.includes(status) 
        ? prev.filter(s => s !== status)
        : [...prev, status]
    );
  };

  // Handle collection status filter changes
  const handleCollectionStatusFilter = (status: string) => {
    setCollectionFilterStatus(prev => 
      prev.includes(status) 
        ? prev.filter(s => s !== status)
        : [...prev, status]
    );
  };

  // Clear collection filters
  const clearCollectionFilters = () => {
    setCollectionSearchTerm("");
    setCollectionFilterStatus([]);
    setCollectionPriceRange({ min: "", max: "" });
    setCollectionSortBy("name_asc");
  };
  
  // Hooks
  const { favorites, toggleFavorite, isFavorite, favoriteCount, clearAllFavorites } = useFavorites();
  const { getMyOffers, getReceivedOffers, getPendingOffersCount, respondToOffer, getAllUsers } = useSwapManager();
  const { getAchievementStats, getEarnedAchievements, getNearCompletionAchievements } = useAchievements();
  const { isConnected, walletAddress, balance, formatBalance } = useWallet();
  const achievementStats = getAchievementStats();
  const navigate = useNavigate();

  // Mock offers data
  const mockOffers: OfferType[] = [
    {
      id: 'airdrop-1',
      type: 'airdrop',
      nftId: 'rare-gem-001',
      nftName: 'Sapphire Genesis',
      nftImage: '/female-avatar.jpg',
      fromUser: 'CryptoKing',
      fromUserAvatar: '/female-avatar.jpg',
      description: 'Congratulations! You\'ve been selected for our exclusive sapphire airdrop.',
      expiry: '2024-09-05T12:00:00Z',
      status: 'pending'
    },
    {
      id: 'buy-1',
      type: 'buy',
      nftId: 'ruby-crown-002',
      nftName: 'Ruby Crown Supreme',
      nftImage: '/female-avatar.jpg',
      fromUser: 'GemCollector88',
      fromUserAvatar: '/female-avatar.jpg',
      price: '2.5 ETH',
      expiry: '2024-09-10T18:00:00Z',
      status: 'pending',
      message: 'I love this piece! Would you consider this offer?'
    },
    {
      id: 'sell-1',
      type: 'sell',
      nftId: 'emerald-scepter-003',
      nftName: 'Emerald Scepter Rare',
      nftImage: '/female-avatar.jpg',
      price: '3.2 ETH',
      expiry: '2024-09-15T20:00:00Z',
      status: 'active',
      views: 24
    },
    {
      id: 'sell-2',
      type: 'sell',
      nftId: 'diamond-tiara-004',
      nftName: 'Diamond Tiara Elite',
      nftImage: '/female-avatar.jpg',
      price: '5.0 ETH',
      expiry: '2024-09-20T16:00:00Z',
      status: 'active',
      views: 89
    }
  ];

  const incomingOffers = mockOffers.filter(offer => 
    (offer.type === 'airdrop' || offer.type === 'buy') && offer.status === 'pending'
  );

  const outgoingOffers = mockOffers.filter(offer => 
    offer.type === 'sell' && offer.status === 'active'
  );

  const handleAcceptOffer = (offerId: string) => {
    toast({
      title: "Offer Accepted",
      description: "The offer has been successfully accepted.",
    });
  };

  const handleRejectOffer = (offerId: string) => {
    toast({
      title: "Offer Rejected", 
      description: "The offer has been rejected.",
    });
  };

  const handleCancelOffer = (offerId: string) => {
    toast({
      title: "Offer Cancelled",
      description: "Your offer has been cancelled.",
    });
  };

  // Handle swap creation from NFT card
  const handleSwapClick = (nft: any) => {
    toast({
      title: "Swap Feature",
      description: `Starting swap for ${nft.name || 'NFT'}. Redirecting to swap page...`,
    });
    navigate('/swap');
  };
  const [honeycombExpanded, setHoneycombExpanded] = useState(false);
  const [opulstakeExpanded, setOpulstakeExpanded] = useState(false);
  const [societystakeExpanded, setSocietystakeExpanded] = useState(false);
  const [opulfaucetExpanded, setOpulfaucetExpanded] = useState(false);
  const [opuldripExpanded, setOpuldripExpanded] = useState(false);

  // Mock user data with profile information - use connected wallet data when available
  const userProfile = {
    name: isConnected ? `User ${walletAddress?.slice(-6)}` : "Connect Your Wallet",
    username: isConnected ? `@${walletAddress?.slice(-8)}` : "@connect_wallet",
    avatar: "/female-avatar.jpg",
    coverImage: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=1200&h=400&fit=crop",
    bio: isConnected ? `XRPL collector and creator. Wallet: ${walletAddress}` : "Connect your wallet to see your profile and NFTs.",
    verified: isConnected,
    rank: "Diamond",
    location: "San Francisco, CA",
    website: "https://alexchen.art",
    joinDate: "March 2023",
    social: {
      twitter: "@alexchen_art",
      instagram: "@alexchen.creates",
    }
  };

  const userStats = {
    walletAddress: walletAddress || "Not Connected",
    issued: 0,
    owned: isConnected ? 174 : 0,
    minted: "0%",
    followers: "45.2K",
    following: "892",
    stakeable: isConnected ? 146 : 0,
    totalValue: isConnected ? `${formatBalance(balance)} XRP` : "0.00 XRP",
    stakeRewards: "126.45 XRP"
  };

  const userNFTs = [
    {
      id: 1,
      name: "Baby Moo",
      number: 39,
      image: "https://images.unsplash.com/photo-1634193295627-1cdddf751ebf?w=300&h=300&fit=crop",
      issuer: "rN7JhS...RZxb",
      taxon: 0,
      stakingPrograms: ["OpulStake", "SocietyStake"],
      value: "15.2 XRP",
      lastStakeReward: "2.3 XRP",
      verified: false,
      featured: false,
      honeycomb: false,
      opulStakable: true,
      likes: 127,
      rarityScore: 247
    },
    {
      id: 2,
      name: "Baby Moo",
      number: 1,
      image: "https://images.unsplash.com/photo-1635776062127-d379bfcba9f8?w=300&h=300&fit=crop",
      issuer: "rN7JhS...RZxb",
      taxon: 1,
      stakingPrograms: ["OpulStake", "OpulFaucet"],
      value: "12.8 XRP",
      lastStakeReward: "1.9 XRP",
      verified: false,
      featured: false,
      honeycomb: false,
      opulStakable: true,
      likes: 84,
      rarityScore: 892
    },
    {
      id: 3,
      name: "Moo Deng Magnate",
      number: 1,
      image: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=300&h=300&fit=crop",
      issuer: "rwpm8G...M4nh",
      taxon: 2,
      stakingPrograms: ["SocietyStake", "Opuldrip"],
      value: "8.7 XRP",
      lastStakeReward: "0.8 XRP",
      verified: true,
      featured: false,
      honeycomb: false,
      opulStakable: false,
      likes: 203,
      rarityScore: 333
    },
    {
      id: 4,
      name: "Alex 3D Coin Collectible",
      number: 11,
      image: "https://images.unsplash.com/photo-1618556450991-2f1af64e8191?w=300&h=300&fit=crop",
      issuer: "rKa2ba...RoiF",
      taxon: 222,
      stakingPrograms: ["OpulStake", "OpulFaucet", "Opuldrip", "Honeycomb"],
      value: "22.1 XRP",
      lastStakeReward: "4.2 XRP",
      verified: true,
      featured: true,
      honeycomb: true,
      opulStakable: true,
      likes: 341,
      rarityScore: 78
    },
    {
      id: 5,
      name: "Steampunk",
      number: 1,
      image: "https://images.unsplash.com/photo-1617791160505-6f00504e3519?w=300&h=300&fit=crop",
      issuer: "rSteam...punk",
      taxon: 101,
      stakingPrograms: ["SocietyStake", "Honeycomb"],
      value: "18.5 XRP",
      lastStakeReward: "2.1 XRP",
      verified: true,
      featured: false,
      honeycomb: true,
      opulStakable: false,
      likes: 156,
      rarityScore: 101
    },
    {
      id: 6,
      name: "OpulPunk Comet",
      number: 1,
      image: "https://images.unsplash.com/photo-1618005198919-d3d4b5a92ead?w=300&h=300&fit=crop",
      issuer: "rOpul...punk",
      taxon: 8911,
      stakingPrograms: ["OpulStake", "SocietyStake", "OpulFaucet", "Opuldrip", "Honeycomb"],
      value: "45.7 XRP",
      lastStakeReward: "8.9 XRP",
      verified: true,
      featured: true,
      honeycomb: true,
      opulStakable: true,
      likes: 512,
      rarityScore: 12
    }
  ];

  const stakingPrograms = [
    {
      id: "OpulStake",
      name: "OpulStake",
      icon: Coins,
      color: "bg-teal-500/20 text-teal-400 border-teal-500/30",
      description: "Earn rewards by staking eligible NFTs",
      apy: "12%",
      totalStaked: 89
    },
    {
      id: "SocietyStake", 
      name: "SocietyStake",
      icon: Crown,
      color: "bg-green-500/20 text-green-400 border-green-500/30",
      description: "Exclusive staking for verified society members",
      apy: "18%",
      totalStaked: 34
    },
    {
      id: "OpulFaucet",
      name: "OpulFaucet",
      icon: Droplets,
      color: "bg-blue-500/20 text-blue-400 border-blue-500/30",
      description: "Daily rewards for active NFT holders",
      apy: "8%",
      totalStaked: 67
    },
    {
      id: "Opuldrip",
      name: "Opuldrip",
      icon: Zap,
      color: "bg-purple-500/20 text-purple-400 border-purple-500/30",
      description: "Dynamic rewards based on collection rarity",
      apy: "Variable",
      totalStaked: 23
    },
    {
      id: "Honeycomb",
      name: "Honeycomb",
      icon: Hexagon,
      color: "bg-gemstones-gold/20 text-gemstones-gold border-gemstones-gold/30",
      description: "Premium staking rewards for Honeycomb eligible NFTs",
      apy: "15%",
      totalStaked: 42
    }
  ];

  const getFilteredNFTs = () => {
    let filteredNFTs = userNFTs;
    
    // Filter by staking program
    if (filterProgram !== "all") {
      filteredNFTs = filteredNFTs.filter(nft => nft.stakingPrograms.includes(filterProgram));
    }
    
    // Filter by favorites if enabled
    if (showFavoritesOnly) {
      filteredNFTs = filteredNFTs.filter(nft => isFavorite(nft.id));
    }
    
    return filteredNFTs;
  };

  const getFilteredCollections = () => {
    let collections = getPortfolioCollections();
    
    // Filter by search term
    if (collectionSearchTerm) {
      collections = collections.filter(collection =>
        collection.name.toLowerCase().includes(collectionSearchTerm.toLowerCase())
      );
    }
    
    // Filter by status
    if (collectionFilterStatus.length > 0) {
      collections = collections.filter(collection => {
        return collectionFilterStatus.some(status => {
          switch (status) {
            case 'featured':
              return collection.featured;
            case 'verified':
              return collection.verified;
            case 'honeycomb':
              return collection.honeycomb;
            case 'opulStakable':
              return collection.opulStakable;
            default:
              return false;
          }
        });
      });
    }
    
    // Filter by floor price range
    if (collectionPriceRange.min || collectionPriceRange.max) {
      collections = collections.filter(collection => {
        const floorPrice = parseFloat(collection.floorPrice.replace(' XRP', ''));
        const minPrice = collectionPriceRange.min ? parseFloat(collectionPriceRange.min) : 0;
        const maxPrice = collectionPriceRange.max ? parseFloat(collectionPriceRange.max) : Infinity;
        return floorPrice >= minPrice && floorPrice <= maxPrice;
      });
    }
    
    // Sort collections
    collections.sort((a, b) => {
      switch (collectionSortBy) {
        case 'name_asc':
          return a.name.localeCompare(b.name);
        case 'name_desc':
          return b.name.localeCompare(a.name);
        case 'floor_price_desc':
          return parseFloat(b.floorPrice.replace(' XRP', '')) - parseFloat(a.floorPrice.replace(' XRP', ''));
        case 'floor_price_asc':
          return parseFloat(a.floorPrice.replace(' XRP', '')) - parseFloat(b.floorPrice.replace(' XRP', ''));
        case 'nft_count_desc':
          return b.count - a.count;
        case 'nft_count_asc':
          return a.count - b.count;
        case 'total_value_desc':
          return parseFloat(b.totalValue.replace(' XRP', '')) - parseFloat(a.totalValue.replace(' XRP', ''));
        case 'total_value_asc':
          return parseFloat(a.totalValue.replace(' XRP', '')) - parseFloat(b.totalValue.replace(' XRP', ''));
        default:
          return 0;
      }
    });
    
    return collections;
  };

  const getPortfolioCollections = () => {
    const collections = userNFTs.reduce((acc: Record<string, { 
      name: string; 
      count: number; 
      nfts: any[]; 
      totalValue: string;
      floorPrice: string;
      totalItems: number;
      verified: boolean;
      featured: boolean;
      honeycomb: boolean;
      opulStakable: boolean;
      image: string;
      artistName: string;
    }>, nft) => {
      const collection = nft.name.split(' ')[0]; // Get first part of name as collection
      if (!acc[collection]) {
        // Mock data for collection properties
        const mockFloorPrices = { "Baby": "1.5 XRP", "Moo": "1.2 XRP", "Alex": "2.8 XRP", "Steampunk": "1.9 XRP", "OpulPunk": "3.5 XRP" };
        const mockTotalItems = { "Baby": 200, "Moo": 150, "Alex": 75, "Steampunk": 500, "OpulPunk": 300 };
        const mockImages = { 
          "Baby": "/placeholder.svg",
          "Moo": "/placeholder.svg", 
          "Alex": "/placeholder.svg",
          "Steampunk": "/placeholder.svg",
          "OpulPunk": "/placeholder.svg"
        };
        const mockArtistNames = {
          "Baby": "BabyNFT Studio",
          "Moo": "MooArt Collective", 
          "Alex": "Alex Digital",
          "Steampunk": "Steampunk Society",
          "OpulPunk": "OpulPunk Labs"
        };
        const mockStatuses = {
          "Baby": { verified: true, featured: false, honeycomb: false, opulStakable: true },
          "Moo": { verified: false, featured: false, honeycomb: false, opulStakable: false },
          "Alex": { verified: true, featured: true, honeycomb: true, opulStakable: true },
          "Steampunk": { verified: true, featured: false, honeycomb: true, opulStakable: false },
          "OpulPunk": { verified: true, featured: true, honeycomb: true, opulStakable: true },
        };
        
        acc[collection] = {
          name: collection,
          count: 0,
          nfts: [],
          totalValue: "0",
          floorPrice: mockFloorPrices[collection] || "1.0 XRP",
          totalItems: mockTotalItems[collection] || 1000,
          verified: mockStatuses[collection]?.verified || false,
          featured: mockStatuses[collection]?.featured || false,
          honeycomb: mockStatuses[collection]?.honeycomb || false,
          opulStakable: mockStatuses[collection]?.opulStakable || false,
          image: mockImages[collection] || "/placeholder.svg",
          artistName: mockArtistNames[collection] || "Unknown Artist"
        };
      }
      acc[collection].count++;
      acc[collection].nfts.push(nft);
      // Calculate total value for the collection
      const totalValue = acc[collection].nfts.reduce((sum, nft) => {
        const value = parseFloat(nft.value.replace(' XRP', ''));
        return sum + value;
      }, 0);
      acc[collection].totalValue = `${totalValue.toFixed(1)} XRP`;
      return acc;
    }, {});
    return Object.values(collections);
  };

  const getCollectionsByProgram = (programId: string) => {
    const programNFTs = userNFTs.filter(nft => nft.stakingPrograms.includes(programId));
    const collections = programNFTs.reduce((acc: Record<string, { name: string; count: number; nfts: any[] }>, nft) => {
      const collection = nft.name.split(' ')[0]; // Get first part of name as collection
      if (!acc[collection]) {
        acc[collection] = {
          name: collection,
          count: 0,
          nfts: []
        };
      }
      acc[collection].count++;
      acc[collection].nfts.push(nft);
      return acc;
    }, {});
    return Object.values(collections);
  };

  const getHoneycombCollections = () => getCollectionsByProgram("Honeycomb");

  const getRankIcon = (rank: string) => {
    switch (rank) {
      case "Diamond":
        return <Crown className="w-4 h-4 text-blue-400" />;
      case "Platinum":
        return <Crown className="w-4 h-4 text-purple-400" />;
      case "Gold":
        return <Crown className="w-4 h-4 text-gold" />;
      default:
        return <Shield className="w-4 h-4 text-gray-400" />;
    }
  };

  const getCollectionStatusBadge = (collection: any) => {
    const badges = [];
    
    if (collection.featured) {
      badges.push(
        <div 
          key="featured"
          className="w-8 h-8 bg-purple-500/20 text-purple-400 border border-purple-500/30 rounded-full flex items-center justify-center hover:bg-purple-500/30 transition-colors"
          title="Featured"
        >
          <Star className="w-4 h-4" />
        </div>
      );
    }
    
    if (collection.verified) {
      badges.push(
        <div 
          key="verified"
          className="w-8 h-8 bg-green-500/20 text-green-400 border border-green-500/30 rounded-full flex items-center justify-center hover:bg-green-500/30 transition-colors"
          title="Verified"
        >
          <CheckCircle className="w-4 h-4" />
        </div>
      );
    }
    
    if (collection.honeycomb) {
      badges.push(
        <div 
          key="honeycomb"
          className="w-8 h-8 bg-yellow-500/20 text-yellow-400 border border-yellow-500/30 rounded-full flex items-center justify-center hover:bg-yellow-500/30 transition-colors"
          title="Honeycomb"
        >
          <Hexagon className="w-4 h-4" />
        </div>
      );
    }
    
    if (collection.opulStakable) {
      badges.push(
        <div 
          key="opul"
          className="w-8 h-8 bg-blue-500/20 text-blue-400 border border-blue-500/30 rounded-full flex items-center justify-center hover:bg-blue-500/30 transition-colors"
          title="Opul Stakable"
        >
          <Coins className="w-4 h-4" />
        </div>
      );
    }
    
    return badges;
  };

  const getRankColor = (rank: string) => {
    switch (rank) {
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

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
  };

  return (
    <div className="min-h-screen bg-background text-foreground pt-[88px] pb-20 lg:pb-0">
      <div className="fixed inset-0 bg-[var(--luxury-gradient)] opacity-95 -z-10" />
      <div className="fixed inset-0 bg-[radial-gradient(circle_at_30%_20%,hsl(46_100%_68%/0.1)_0%,transparent_50%),radial-gradient(circle_at_70%_80%,hsl(280_100%_85%/0.15)_0%,transparent_50%)] -z-10" />
      
      <Header />
      
      {!isConnected ? (
        <WalletConnectionPrompt />
      ) : (
        <div className="container mx-auto px-4 py-8">
        {/* Enhanced Profile Header */}
        <div className="relative mb-12">
          {/* Profile Info Card */}
          <Card className="relative bg-gradient-to-br from-card/80 via-card/60 to-card/40 backdrop-blur-xl border-2 border-gold/20 shadow-2xl overflow-hidden">
            {/* Cover Image Background */}
            <div 
              className="absolute inset-0 bg-cover bg-center bg-no-repeat"
              style={{ backgroundImage: `url(${userProfile.coverImage})` }}
            />
            {/* Gradient Overlay */}
            <div className="absolute inset-0 bg-gradient-to-b from-transparent from-20% via-background/60 to-background/95" />
            <CardHeader className="pb-8 relative z-10">
              <div className="flex flex-col lg:flex-row lg:items-end gap-8">
                {/* Avatar and Basic Info */}
                <div className="relative flex flex-col sm:flex-row items-center sm:items-end gap-4 sm:gap-6 text-center sm:text-left">
                  <div className="relative flex-shrink-0">
                    <img 
                      src={userProfile.avatar} 
                      alt={userProfile.name}
                      className="w-20 h-20 sm:w-32 sm:h-32 rounded-2xl object-cover border-4 border-background shadow-2xl"
                    />
                    {userProfile.verified && (
                      <div className="absolute -bottom-1 -right-1 sm:-bottom-2 sm:-right-2 p-1.5 sm:p-2 bg-green-500 rounded-full border-2 sm:border-4 border-background">
                        <Shield className="w-3 h-3 sm:w-4 sm:h-4 text-white" />
                      </div>
                    )}
                  </div>
                  
                  <div className="pb-0 sm:pb-4 flex-1">
                    <div className="flex flex-col sm:flex-row items-center sm:items-center gap-2 sm:gap-3 mb-3">
                      <h1 className="text-2xl sm:text-3xl font-bold text-foreground font-elegant drop-shadow-sm">{userProfile.name}</h1>
                      <RankBadge rank={achievementStats.rank} size="large" className="shadow-lg backdrop-blur-sm" />
                    </div>
                    <div className="bg-background/80 backdrop-blur-sm rounded-lg px-3 py-2 mb-4">
                      <p className="text-foreground/90 text-base sm:text-lg font-medium mb-2">{userProfile.username}</p>
                      <p className="text-foreground/80 max-w-2xl leading-relaxed text-sm sm:text-base">{userProfile.bio}</p>
                    </div>
                    
                    <div className="flex flex-wrap justify-center sm:justify-start items-center gap-4 sm:gap-6 text-xs sm:text-sm bg-background/60 backdrop-blur-sm rounded-lg px-3 py-2 mb-4">
                      <div className="flex items-center gap-1 text-foreground/80">
                        <MapPin className="w-3 h-3 sm:w-4 sm:h-4" />
                        <span className="font-medium">{userProfile.location}</span>
                      </div>
                      <div className="flex items-center gap-1 text-foreground/80">
                        <Calendar className="w-3 h-3 sm:w-4 sm:h-4" />
                        <span className="font-medium">Joined {userProfile.joinDate}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <LinkIcon className="w-3 h-3 sm:w-4 sm:h-4 text-gold" />
                        <a href={userProfile.website} className="text-gold hover:text-gold-muted transition-colors font-medium">
                          {userProfile.website.replace('https://', '')}
                        </a>
                      </div>
                    </div>

                    <div className="flex justify-center sm:justify-start items-center gap-3 sm:gap-4">
                      <a href={`https://twitter.com/${userProfile.social.twitter.replace('@', '')}`} className="text-foreground/70 hover:text-blue-400 transition-colors p-2 bg-background/50 rounded-lg hover:bg-background/70">
                        <Twitter className="w-4 h-4 sm:w-5 sm:h-5" />
                      </a>
                      <a href={`https://instagram.com/${userProfile.social.instagram.replace('@', '')}`} className="text-foreground/70 hover:text-pink-400 transition-colors p-2 bg-background/50 rounded-lg hover:bg-background/70">
                        <Instagram className="w-4 h-4 sm:w-5 sm:h-5" />
                      </a>
                      <a href={userProfile.website} className="text-foreground/70 hover:text-gold transition-colors p-2 bg-background/50 rounded-lg hover:bg-background/70">
                        <Globe className="w-4 h-4 sm:w-5 sm:h-5" />
                      </a>
                    </div>
                  </div>
                </div>

                {/* Action Buttons and Wallet Info */}
                <div className="flex-1 space-y-4 sm:space-y-6 mt-6 lg:mt-0">
                  <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center lg:justify-end">
                    <Button variant="outline" className="border-gold/30 text-gold hover:text-platinum hover:bg-gold/10 hover:border-gold text-sm sm:text-base">
                      <Share2 className="w-4 h-4 mr-2" />
                      Share Profile
                    </Button>
                    <Button 
                      className="bg-gradient-to-r from-gemstones-amethyst to-gemstones-pink-spinel hover:from-gemstones-pink-spinel hover:to-gemstones-amethyst text-white text-sm sm:text-base"
                      onClick={() => navigate("/profile/edit")}
                    >
                      <Edit className="w-4 h-4 mr-2" />
                      Edit Profile
                    </Button>
                  </div>

                  {/* Wallet Address Section */}
                  <div className="bg-gradient-to-r from-background/90 to-background/95 backdrop-blur-sm rounded-xl p-4 border border-gold/30 shadow-lg">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm font-medium text-foreground/90">Wallet Address</span>
                      <div className="flex gap-2">
                        <Button 
                          variant="ghost" 
                          size="sm" 
                          className="w-8 h-8 p-0 bg-gold/20 hover:bg-gold/30 border border-gold/40 rounded-lg transition-all duration-300 hover:scale-110"
                          onClick={() => copyToClipboard(userStats.walletAddress)}
                        >
                          <Copy className="w-3 h-3 text-gold" />
                        </Button>
                        <Button 
                          variant="ghost" 
                          size="sm" 
                          className="w-8 h-8 p-0 bg-purple-500/20 hover:bg-purple-500/30 border border-purple-500/40 rounded-lg transition-all duration-300 hover:scale-110"
                        >
                          <ExternalLink className="w-3 h-3 text-purple-400" />
                        </Button>
                      </div>
                    </div>
                    <code className="text-sm sm:text-lg font-mono text-gold font-bold break-all">
                      {userStats.walletAddress}
                    </code>

                    {/* Stats Grid moved under wallet address */}
                    <div className="grid grid-cols-3 md:grid-cols-6 gap-2 sm:gap-3 mt-4 sm:mt-6 pt-4 sm:pt-6 border-t border-gold/20">
                      <div className="text-center group">
                        <div className="w-10 h-10 sm:w-12 sm:h-12 mx-auto mb-1 sm:mb-2 bg-gradient-to-br from-orange-400 to-red-500 rounded-xl flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300">
                          <span className="text-xs sm:text-sm font-bold text-white">{userStats.issued}</span>
                        </div>
                        <p className="text-xs text-foreground/80 font-medium">Issued</p>
                      </div>
                      
                      <div className="text-center group">
                        <div className="w-10 h-10 sm:w-12 sm:h-12 mx-auto mb-1 sm:mb-2 bg-gradient-to-br from-blue-400 to-purple-500 rounded-xl flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300">
                          <span className="text-xs sm:text-sm font-bold text-white">{userStats.owned}</span>
                        </div>
                        <p className="text-xs text-foreground/80 font-medium">Owned</p>
                      </div>
                      
                      <div className="text-center group">
                        <div className="w-10 h-10 sm:w-12 sm:h-12 mx-auto mb-1 sm:mb-2 bg-gradient-to-br from-pink-400 to-rose-500 rounded-xl flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300">
                          <span className="text-xs font-bold text-white">{userStats.followers}</span>
                        </div>
                        <p className="text-xs text-foreground/80 font-medium">Followers</p>
                      </div>

                      <div className="text-center group">
                        <div className="w-10 h-10 sm:w-12 sm:h-12 mx-auto mb-1 sm:mb-2 bg-gradient-to-br from-green-400 to-teal-500 rounded-xl flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300">
                          <span className="text-xs font-bold text-white">{userStats.following}</span>
                        </div>
                        <p className="text-xs text-foreground/80 font-medium">Following</p>
                      </div>

                      <div className="text-center group">
                        <div className="w-10 h-10 sm:w-12 sm:h-12 mx-auto mb-1 sm:mb-2 bg-gradient-to-br from-purple-400 to-indigo-500 rounded-xl flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300">
                          <span className="text-xs font-bold text-white">2.5K</span>
                        </div>
                        <p className="text-xs text-foreground/80 font-medium">Portfolio</p>
                      </div>

                      <div className="text-center group">
                        <div className="w-12 h-12 mx-auto mb-2 bg-gradient-to-br from-rose-400 to-pink-500 rounded-xl flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300">
                          <span className="text-xs font-bold text-white">{favoriteCount}</span>
                        </div>
                        <p className="text-xs text-muted-foreground font-medium">Favorites</p>
                      </div>
                      
                      <div className="text-center group">
                        <div className="w-12 h-12 mx-auto mb-2 bg-gemstones-gold rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                          <span className="text-sm font-bold text-white">{userStats.stakeable}</span>
                        </div>
                        <p className="text-xs text-muted-foreground font-medium">Stakeable</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </CardHeader>
          </Card>
        </div>

        {/* Enhanced Dashboard Tabs - Featured Collections Style */}

        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-8">
          <TabsList className="grid w-full grid-cols-2 sm:grid-cols-6 gap-2 sm:gap-1 mb-8 bg-card/50 backdrop-blur-sm border border-primary/20 rounded-xl min-h-16 sm:min-h-14 auto-rows-fr p-2">
            <TabsTrigger 
              value="portfolio" 
              className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-gold/20 data-[state=active]:to-yellow-500/20 data-[state=active]:text-gold data-[state=active]:border data-[state=active]:border-gold/30 text-muted-foreground hover:text-gold transition-all duration-300 flex items-center justify-center gap-2 px-3 py-2 min-w-0 h-full rounded-lg"
            >
              <Wallet className="w-4 h-4 flex-shrink-0" />
              <span className="truncate">Portfolio</span>
            </TabsTrigger>
            <TabsTrigger 
              value="swaps" 
              className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-blue-500/20 data-[state=active]:to-cyan-500/20 data-[state=active]:text-blue-400 data-[state=active]:border data-[state=active]:border-blue-400/30 text-muted-foreground hover:text-blue-400 transition-all duration-300 flex items-center justify-center gap-2 px-3 py-2 min-w-0 h-full rounded-lg relative"
            >
              <ArrowRightLeft className="w-4 h-4 flex-shrink-0" />
              <span className="truncate">Swaps</span>
              {getPendingOffersCount() > 0 && (
                <Badge className="absolute -top-2 -right-2 bg-gold text-background text-xs min-w-[18px] h-4 flex items-center justify-center p-0 rounded-full">
                  {getPendingOffersCount()}
                </Badge>
              )}
            </TabsTrigger>
            <TabsTrigger 
              value="staking" 
              className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-purple-500/20 data-[state=active]:to-blue-500/20 data-[state=active]:text-purple-400 data-[state=active]:border data-[state=active]:border-purple-400/30 text-muted-foreground hover:text-purple-400 transition-all duration-300 flex items-center justify-center gap-2 px-3 py-2 min-w-0 h-full rounded-lg"
            >
              <Coins className="w-4 h-4 flex-shrink-0" />
              <span className="truncate">Staking</span>
            </TabsTrigger>
            <TabsTrigger 
              value="achievements" 
              className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-gold/20 data-[state=active]:to-gold-muted/20 data-[state=active]:text-gold data-[state=active]:border data-[state=active]:border-gold/30 text-muted-foreground hover:text-gold transition-all duration-300 flex items-center justify-center gap-2 px-3 py-2 min-w-0 h-full rounded-lg"
            >
              <Trophy className="w-4 h-4 flex-shrink-0" />
              <span className="truncate">Achievements</span>
            </TabsTrigger>
            <TabsTrigger 
              value="offers" 
              className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-orange-500/20 data-[state=active]:to-red-500/20 data-[state=active]:text-orange-400 data-[state=active]:border data-[state=active]:border-orange-400/30 text-muted-foreground hover:text-orange-400 transition-all duration-300 flex items-center justify-center gap-2 px-3 py-2 min-w-0 h-full rounded-lg relative"
            >
              <Gift className="w-4 h-4 flex-shrink-0" />
              <span className="truncate">Offers</span>
              {(incomingOffers.length > 0) && (
                <Badge className="absolute -top-2 -right-2 bg-orange-500 text-white text-xs min-w-[18px] h-4 flex items-center justify-center p-0 rounded-full">
                  {incomingOffers.length}
                </Badge>
              )}
            </TabsTrigger>
            <TabsTrigger 
              value="history" 
              className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-green-500/20 data-[state=active]:to-emerald-500/20 data-[state=active]:text-green-400 data-[state=active]:border data-[state=active]:border-green-400/30 text-muted-foreground hover:text-green-400 transition-all duration-300 flex items-center justify-center gap-2 px-3 py-2 min-w-0 h-full rounded-lg"
            >
              <History className="w-4 h-4 flex-shrink-0" />
              <span className="truncate">History</span>
            </TabsTrigger>
          </TabsList>

          {/* Portfolio Tab */}
          <TabsContent value="portfolio" className="space-y-8">
            {/* Dynamic Portfolio Stats */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
              <Card className="relative overflow-hidden bg-gradient-to-br from-purple-600/20 via-blue-600/20 to-teal-600/20 backdrop-blur-xl border-2 border-purple-400/30 hover:border-purple-400/50 transition-all duration-500 hover:scale-105 group">
                <div className="absolute top-0 right-0 w-20 h-20 bg-gradient-to-br from-purple-400/30 to-blue-400/30 rounded-full blur-xl group-hover:scale-150 transition-transform duration-500"></div>
                <CardContent className="p-6 relative z-10">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-blue-500 rounded-xl flex items-center justify-center shadow-lg">
                      <Wallet className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <p className="text-2xl font-bold text-white drop-shadow-lg">{userStats.totalValue}</p>
                      <p className="text-sm text-purple-200">Total Portfolio Value</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="relative overflow-hidden bg-gradient-to-br from-green-600/20 via-emerald-600/20 to-teal-600/20 backdrop-blur-xl border-2 border-green-400/30 hover:border-green-400/50 transition-all duration-500 hover:scale-105 group">
                <div className="absolute top-0 right-0 w-20 h-20 bg-gradient-to-br from-green-400/30 to-emerald-400/30 rounded-full blur-xl group-hover:scale-150 transition-transform duration-500"></div>
                <CardContent className="p-6 relative z-10">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-gradient-to-br from-green-500 to-emerald-500 rounded-xl flex items-center justify-center shadow-lg animate-pulse">
                      <TrendingUp className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <p className="text-2xl font-bold text-white drop-shadow-lg">+{userStats.stakeRewards}</p>
                      <p className="text-sm text-green-200">Total Rewards Earned</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="relative overflow-hidden bg-gradient-to-br from-orange-600/20 via-red-600/20 to-pink-600/20 backdrop-blur-xl border-2 border-orange-400/30 hover:border-orange-400/50 transition-all duration-500 hover:scale-105 group">
                <div className="absolute top-0 right-0 w-20 h-20 bg-gradient-to-br from-orange-400/30 to-red-400/30 rounded-full blur-xl group-hover:scale-150 transition-transform duration-500"></div>
                <CardContent className="p-6 relative z-10">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-gradient-to-br from-orange-500 to-red-500 rounded-xl flex items-center justify-center shadow-lg">
                      <Trophy className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <p className="text-2xl font-bold text-white drop-shadow-lg">{userStats.owned}</p>
                      <p className="text-sm text-orange-200">NFTs Owned</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="relative overflow-hidden bg-gradient-to-br from-yellow-600/20 via-gold/20 to-orange-600/20 backdrop-blur-xl border-2 border-gold/40 hover:border-gold/60 transition-all duration-500 hover:scale-105 group">
                <div className="absolute top-0 right-0 w-20 h-20 bg-gradient-to-br from-gold/40 to-yellow-400/40 rounded-full blur-xl group-hover:scale-150 transition-transform duration-500"></div>
                <CardContent className="p-6 relative z-10">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-gemstones-gold rounded-xl flex items-center justify-center">
                      <Coins className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <p className="text-2xl font-bold text-white drop-shadow-lg">{userStats.stakeable}</p>
                      <p className="text-sm text-yellow-200">Stakeable NFTs</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Portfolio View Switcher */}
            <div className="flex flex-col lg:flex-row gap-4 lg:justify-between lg:items-center p-6 bg-gradient-to-r from-card/60 to-card/40 backdrop-blur-xl rounded-2xl border-2 border-gold/20 mb-6">
              {/* Portfolio View Toggle */}
              <div className="flex flex-col lg:flex-row lg:justify-between lg:items-center gap-4 w-full">
                <div className="flex items-center gap-2 bg-gradient-to-r from-purple-900/80 to-blue-900/80 rounded-xl p-2 border border-purple-500/30">
                  <Button
                    variant={portfolioView === "nfts" ? "default" : "ghost"}
                    size="sm"
                    onClick={() => setPortfolioView("nfts")}
                    className={portfolioView === "nfts" 
                      ? "bg-gradient-to-r from-purple-500 to-blue-500 text-white hover:from-blue-500 hover:to-purple-500" 
                      : "text-purple-300 hover:text-white hover:bg-purple-700/50"
                    }
                  >
                    NFTs
                  </Button>
                  <Button
                    variant={portfolioView === "collections" ? "default" : "ghost"}
                    size="sm"
                    onClick={() => setPortfolioView("collections")}
                    className={portfolioView === "collections" 
                      ? "bg-gradient-to-r from-purple-500 to-blue-500 text-white hover:from-blue-500 hover:to-purple-500" 
                      : "text-purple-300 hover:text-white hover:bg-purple-700/50"
                    }
                  >
                    <Users className="w-4 h-4 mr-2" />
                    Collections
                  </Button>
                </div>

                {/* Collections Counter - Desktop */}
                {portfolioView === "collections" && (
                  <div className="hidden lg:block bg-card/50 backdrop-blur-xl border-border rounded-xl px-4 py-2">
                    <p className="text-card-foreground font-semibold">
                      🗂️ <span className="text-gemstones-amethyst">{getPortfolioCollections().length}</span> Collections Found
                    </p>
                  </div>
                )}
              </div>

              {/* Collections Counter - Mobile (below toggle) */}
              {portfolioView === "collections" && (
                <div className="lg:hidden bg-card/50 backdrop-blur-xl border-border rounded-xl px-4 py-2">
                  <p className="text-card-foreground font-semibold">
                    🗂️ <span className="text-gemstones-amethyst">{getPortfolioCollections().length}</span> Collections Found
                  </p>
                </div>
              )}

              {/* Bottom Row - Search and View Mode (Only for NFTs) */}
              {portfolioView === "nfts" && (
                <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center lg:justify-end">
                  {/* Search Bar */}
                  <div className="flex-1 sm:flex-none sm:w-80 lg:w-64">
                    <div className="relative">
                      <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                      <Input
                        placeholder="Search NFTs..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="pl-10 bg-background/50"
                      />
                    </div>
                  </div>

                  {/* NFTs Found Counter */}
                  <div className="bg-card/50 backdrop-blur-xl border-border rounded-xl px-4 py-2">
                    <p className="text-card-foreground font-semibold">
                      ✨ <span className="text-gemstones-amethyst">{getFilteredNFTs().length}</span> NFTs Found
                      {showFavoritesOnly && favoriteCount > 0 && (
                        <span className="text-rose-400 ml-2">❤️ {favoriteCount} Favorites</span>
                      )}
                    </p>
                  </div>

                </div>
              )}
            </div>

            {/* Main Portfolio Grid Layout */}
            <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
              {/* Left Sidebar - Filters (Only for NFTs view) */}
              {portfolioView === "nfts" && (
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
                      <div className="mb-6">
                        <label className="text-sm font-medium text-muted-foreground mb-3 block">Status</label>
                        <div className="space-y-2">
                          {nftStatusFilters.map((filter) => (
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
                      </div>

                      {/* Price Range */}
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

                      {/* Favorites Toggle */}
                      <div className="mb-6">
                        <Button
                          onClick={() => setShowFavoritesOnly(!showFavoritesOnly)}
                          variant={showFavoritesOnly ? "default" : "outline"}
                          className={`w-full ${showFavoritesOnly 
                            ? "bg-gradient-to-r from-rose-500 to-pink-500 text-white hover:from-pink-500 hover:to-rose-500 border-none shadow-lg" 
                            : "border-rose-500/40 text-rose-300 bg-rose-500/5 hover:bg-rose-500/20 hover:border-rose-400 hover:text-rose-200 backdrop-blur-sm shadow-md"
                          }`}
                        >
                          <Heart className={`w-4 h-4 mr-2 ${showFavoritesOnly ? 'fill-current' : ''}`} />
                          Favorites {favoriteCount > 0 && `(${favoriteCount})`}
                        </Button>
                      </div>

                      {/* Clear Favorites Button - Only show when favorites exist */}
                      {favoriteCount > 0 && showFavoritesOnly && (
                        <div className="mb-6">
                          <Button
                            onClick={clearAllFavorites}
                            variant="outline"
                            className="w-full border-red-500/30 text-red-400 hover:bg-red-500/10 hover:border-red-500"
                          >
                            Clear All Favorites
                          </Button>
                        </div>
                      )}

                      <Button 
                        className="w-full bg-gradient-to-r from-gemstones-amethyst to-gemstones-pink-spinel hover:from-gemstones-amethyst/90 hover:to-gemstones-pink-spinel/90 text-white font-semibold"
                        onClick={() => setMobileFiltersOpen(false)}
                      >
                        Apply Filters
                      </Button>
                    </CardContent>
                  </Card>
                </div>
              )}

              {/* Right Content Area */}
              <div className={portfolioView === "nfts" ? "lg:col-span-3" : "lg:col-span-4"}>
                {portfolioView === "nfts" && (
                  <>
                    {/* Content Header - Mobile Filters Only */}
                    <div className="flex justify-between items-center mb-6 lg:hidden">
                      {/* Mobile Filters Toggle */}
                      <Button
                        variant="outline"
                        onClick={() => setMobileFiltersOpen(true)}
                        className="border-gemstones-amethyst/30 text-platinum hover:bg-gemstones-amethyst/10"
                      >
                        <SlidersHorizontal className="w-4 h-4 mr-2" />
                        Filters
                      </Button>
                    </div>
                  </>
                )}

                {/* Portfolio Content */}
                {portfolioView === "nfts" ? (
                  /* Enhanced NFT Grid */
                  <div className="grid gap-7 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
                    {getFilteredNFTs().map((nft, index) => (
                      <div 
                        key={nft.id}
                        style={{ animationDelay: `${index * 0.1}s` }}
                        className="animate-fade-in"
                      >
                        <EnhancedNFTCard 
                          nft={{
                            ...nft,
                            title: nft.name,
                            artist: "OpulX Creator",
                            verified: true,
                            isAvailableForSwap: true,
                            likes: Math.floor(Math.random() * 100) + 10
                          }}
                          onSwapClick={handleSwapClick}
                          showSwapActions={true}
                        />
                      </div>
                    ))}
                  </div>
                ) : (
                  /* Collections with Filters */
                  <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
                    {/* Collection Filters Sidebar */}
                    <div className={`lg:col-span-1 ${collectionMobileFiltersOpen ? 'block' : 'hidden lg:block'}`}>
                      {/* Mobile Filters Overlay */}
                      {collectionMobileFiltersOpen && (
                        <div 
                          className="fixed inset-0 bg-background/80 backdrop-blur-sm z-50 lg:hidden"
                          onClick={() => setCollectionMobileFiltersOpen(false)}
                        />
                      )}
                      
                      <Card className={`bg-card/50 backdrop-blur-xl border-border lg:sticky lg:top-8 ${
                        collectionMobileFiltersOpen 
                          ? 'fixed top-0 left-0 right-0 bottom-0 z-50 m-4 overflow-y-auto lg:relative lg:m-0 lg:overflow-y-visible' 
                          : ''
                      }`}>
                        <CardContent className="p-6">
                          <div className="flex items-center justify-between mb-6">
                            <div className="flex items-center gap-2">
                              <SlidersHorizontal className="w-5 h-5 text-purple-400" />
                              <h3 className="text-lg font-semibold text-card-foreground font-elegant">Collection Filters</h3>
                            </div>
                            {/* Mobile Close Button */}
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() => setCollectionMobileFiltersOpen(false)}
                              className="lg:hidden"
                            >
                              <X className="w-4 h-4" />
                            </Button>
                          </div>

                          {/* Collection Search */}
                          <div className="mb-6">
                            <label className="text-sm font-medium text-muted-foreground mb-3 block">Search Collections</label>
                            <div className="relative">
                              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                              <Input
                                placeholder="Search collection names..."
                                value={collectionSearchTerm}
                                onChange={(e) => setCollectionSearchTerm(e.target.value)}
                                className="pl-10 bg-background/50"
                              />
                            </div>
                          </div>

                          {/* Collection Status Filters */}
                          <div className="mb-6">
                            <label className="text-sm font-medium text-muted-foreground mb-3 block">Status</label>
                            <div className="space-y-2">
                              {collectionStatusFilters.map((filter) => (
                                <label key={filter.id} className="flex items-center gap-3 cursor-pointer group">
                                  <input
                                    type="checkbox"
                                    checked={collectionFilterStatus.includes(filter.id)}
                                    onChange={() => handleCollectionStatusFilter(filter.id)}
                                    className="w-4 h-4 rounded border-border bg-background text-purple-400 focus:ring-purple-400 focus:ring-2"
                                  />
                                  <span className="text-sm text-muted-foreground group-hover:text-foreground transition-colors">
                                    {filter.label}
                                  </span>
                                </label>
                              ))}
                            </div>
                          </div>

                          {/* Collection Price Range */}
                          <div className="mb-6">
                            <label className="text-sm font-medium text-muted-foreground mb-3 block">Floor Price Range (XRP)</label>
                            <div className="flex gap-2">
                              <Input
                                placeholder="Min"
                                value={collectionPriceRange.min}
                                onChange={(e) => setCollectionPriceRange(prev => ({ ...prev, min: e.target.value }))}
                                className="bg-background/50"
                              />
                              <Input
                                placeholder="Max"
                                value={collectionPriceRange.max}
                                onChange={(e) => setCollectionPriceRange(prev => ({ ...prev, max: e.target.value }))}
                                className="bg-background/50"
                              />
                            </div>
                          </div>

                          {/* Collection Sort */}
                          <div className="mb-6">
                            <label className="text-sm font-medium text-muted-foreground mb-3 block">Sort By</label>
                            <select
                              value={collectionSortBy}
                              onChange={(e) => setCollectionSortBy(e.target.value)}
                              className="w-full p-2 rounded-md border border-border bg-background/50 text-foreground"
                            >
                              {collectionSortOptions.map((option) => (
                                <option key={option.value} value={option.value}>
                                  {option.label}
                                </option>
                              ))}
                            </select>
                          </div>

                          {/* Clear Filters */}
                          <Button 
                            onClick={clearCollectionFilters}
                            variant="outline"
                            className="w-full mb-4 border-purple-500/30 text-purple-400 hover:bg-purple-500/10"
                          >
                            Clear All Filters
                          </Button>

                          <Button 
                            className="w-full bg-gradient-to-r from-purple-500 to-blue-500 hover:from-blue-500 hover:to-purple-500 text-white font-semibold"
                            onClick={() => setCollectionMobileFiltersOpen(false)}
                          >
                            Apply Filters
                          </Button>
                        </CardContent>
                      </Card>
                    </div>

                    {/* Collection Content Area */}
                    <div className="lg:col-span-3">
                      {/* Collection Search and Mobile Filters - Mobile Only */}
                      <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between mb-6 lg:hidden">
                        <div className="flex-1 max-w-md">
                          <div className="relative">
                            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                            <Input
                              placeholder="Search collections..."
                              value={collectionSearchTerm}
                              onChange={(e) => setCollectionSearchTerm(e.target.value)}
                              className="pl-10 bg-background/50"
                            />
                          </div>
                        </div>
                        
                        {/* Mobile Filters Toggle */}
                        <Button
                          variant="outline"
                          onClick={() => setCollectionMobileFiltersOpen(true)}
                          className="border-purple-500/30 text-platinum hover:bg-purple-500/10"
                        >
                          <SlidersHorizontal className="w-4 h-4 mr-2" />
                          Filters
                        </Button>
                      </div>

                      {/* Collections Results Count */}
                      <div className="mb-4">
                        <p className="text-sm text-muted-foreground">
                          Showing {getFilteredCollections().length} of {getPortfolioCollections().length} collections
                        </p>
                      </div>

                      {/* Collections Grid */}
                      <div className="grid gap-6 grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 xl:grid-cols-3">
                        {getFilteredCollections().map((collection, index) => (
                          <Card 
                            key={collection.name}
                            className="relative overflow-hidden bg-gradient-to-br from-card/80 via-card/60 to-card/40 backdrop-blur-2xl border-2 border-border hover:border-purple-500/50 transition-all duration-700 hover:scale-105 hover:shadow-2xl hover:shadow-purple-500/20 group"
                            style={{ animationDelay: `${index * 0.1}s` }}
                          >
                            <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-purple-500/20 to-blue-500/20 rounded-full blur-2xl group-hover:scale-150 group-hover:opacity-60 transition-all duration-700"></div>
                            
            {/* Collection Name and Artist Header */}
            <CardHeader className="relative z-10 pb-2">
              <div className="flex items-center gap-3">
                <div className="relative w-16 h-16 sm:w-20 sm:h-20 overflow-hidden rounded-xl border-2 border-border/50 group-hover:border-purple-500/50 transition-all duration-300">
                  <div className="absolute inset-0 bg-gradient-to-br from-purple-500/10 to-blue-500/10 animate-pulse"></div>
                  <img 
                    src={collection.image} 
                    alt={collection.name}
                    className="w-full h-full object-cover transition-all duration-500 group-hover:scale-110 group-hover:brightness-90"
                    onLoad={(e) => {
                      const target = e.currentTarget as HTMLImageElement;
                      const placeholder = target.previousElementSibling as HTMLElement;
                      if (placeholder) placeholder.remove();
                    }}
                  />
                </div>
                <div className="flex-1">
                  <Link to={`/collection/${collection.name.toLowerCase()}`}>
                    <CardTitle className="text-xl text-card-foreground font-elegant group-hover:text-purple-400 transition-colors duration-300 hover:underline cursor-pointer">
                      {collection.name}
                    </CardTitle>
                  </Link>
                  <p className="text-sm text-muted-foreground">by {collection.artistName}</p>
                </div>
              </div>
            </CardHeader>

                            {/* Badge Row */}
                            <div className="flex items-center justify-between px-6 py-2 min-h-[3rem]">
                              <div className="flex items-center gap-2">
                                {getCollectionStatusBadge(collection).map((badge, badgeIndex) => (
                                  <div key={badgeIndex}>
                                    {badge}
                                  </div>
                                ))}
                              </div>
                            </div>

                            <CardContent className="relative z-10 space-y-4">
                              {/* Collection Stats */}
                              <div className="grid grid-cols-2 gap-4">
                                <div className="text-center p-3 bg-gradient-to-br from-emerald-500/20 to-teal-500/20 rounded-xl border border-emerald-400/30">
                                  <p className="text-lg font-bold text-emerald-400">{collection.floorPrice}</p>
                                  <p className="text-xs text-emerald-200">Floor Price</p>
                                </div>
                                <div className="text-center p-3 bg-gradient-to-br from-purple-500/20 to-blue-500/20 rounded-xl border border-purple-400/30">
                                  <p className="text-lg font-bold text-purple-400">{collection.count} / {collection.totalItems}</p>
                                  <p className="text-xs text-purple-200">NFTs Held</p>
                                </div>
                              </div>
                              
                              {/* Total Value Display */}
                              <div className="text-center p-3 bg-gradient-to-br from-gold/20 to-yellow-500/20 rounded-xl border border-gold/30">
                                <p className="text-lg font-bold text-gold">{collection.totalValue}</p>
                                <p className="text-xs text-yellow-200">Total Value</p>
                              </div>

                              {/* NFT Carousel */}
                              <div>
                                <p className="text-sm text-muted-foreground mb-3">Your NFTs ({collection.nfts.length}):</p>
                                <Carousel className="w-full">
                                  <CarouselContent className="-ml-2 md:-ml-4">
                                    {collection.nfts.map((nft, idx) => (
                                      <CarouselItem key={idx} className="pl-2 md:pl-4 basis-1/2 md:basis-1/3">
                                        <Link to={`/nft/${nft.id}`}>
                                          <div className="relative aspect-square rounded-lg overflow-hidden group/preview">
                                            <img 
                                              src={nft.image}
                                              alt={nft.name}
                                              className="w-full h-full object-cover transition-all duration-300 group-hover/preview:scale-110"
                                            />
                                            <div className="absolute inset-0 bg-black/0 group-hover/preview:bg-black/30 transition-all duration-300"></div>
                                            <div className="absolute bottom-2 left-2 right-2">
                                              <p className="text-xs text-white bg-black/50 backdrop-blur-sm px-2 py-1 rounded truncate">
                                                {nft.name}
                                              </p>
                                            </div>
                                          </div>
                                        </Link>
                                      </CarouselItem>
                                    ))}
                                  </CarouselContent>
                                  <CarouselPrevious className="left-2" />
                                  <CarouselNext className="right-2" />
                                </Carousel>
                              </div>

                              {/* View Collection Button */}
                              <Button className="w-full bg-gradient-to-r from-purple-500 to-blue-500 hover:from-blue-500 hover:to-purple-500 text-white font-medium py-3 rounded-xl transition-all duration-300 hover:scale-105">
                                View Collection
                              </Button>
                            </CardContent>
                          </Card>
                        ))}
                      </div>

                      {/* No Results Message */}
                      {getFilteredCollections().length === 0 && (
                        <div className="text-center py-12">
                          <div className="w-16 h-16 bg-muted rounded-full flex items-center justify-center mx-auto mb-4">
                            <Search className="w-8 h-8 text-muted-foreground" />
                          </div>
                          <h3 className="text-lg font-semibold text-foreground mb-2">No collections found</h3>
                          <p className="text-muted-foreground mb-4">
                            Try adjusting your filters or search terms
                          </p>
                          <Button 
                            onClick={clearCollectionFilters}
                            variant="outline"
                            className="border-purple-500/30 text-purple-400 hover:bg-purple-500/10"
                          >
                            Clear All Filters
                          </Button>
                        </div>
                      )}
                    </div>
                  </div>
                )}
              </div>
            </div>
          </TabsContent>

          {/* Enhanced Staking Tab */}
          <TabsContent value="staking" className="space-y-8">
            <div className="text-center mb-8">
              <h2 className="text-3xl font-bold text-foreground mb-4 font-elegant">
                💰 Staking <span className="bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent">Programs</span>
              </h2>
              <p className="text-muted-foreground text-lg">
                Maximize your rewards with our premium staking ecosystem
              </p>
            </div>
            
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8">
              {stakingPrograms.map((program, index) => (
                <Card 
                  key={program.id} 
                  className="relative overflow-hidden bg-gradient-to-br from-card/80 via-card/60 to-card/40 backdrop-blur-2xl border-2 border-border hover:border-gold/50 transition-all duration-700 hover:scale-105 hover:shadow-2xl group"
                  style={{ animationDelay: `${index * 0.2}s` }}
                >
                  <div className="absolute top-0 right-0 w-40 h-40 bg-gradient-to-br from-purple-500/20 to-blue-500/20 rounded-full blur-2xl group-hover:scale-150 transition-transform duration-700"></div>
                  <CardHeader className="relative z-10">
                    <div className="flex items-center gap-6">
                      <div className={`relative p-4 rounded-2xl ${program.color.replace('text-', 'bg-').replace('border-', '').split(' ')[0]} shadow-2xl group-hover:scale-110 transition-transform duration-500`}>
                        <program.icon className="w-8 h-8 drop-shadow-lg" />
                        <div className="absolute inset-0 bg-gradient-to-br from-white/20 to-transparent rounded-2xl"></div>
                      </div>
                      <div className="flex-1">
                        <CardTitle className="text-2xl text-card-foreground font-elegant mb-2 group-hover:text-gold transition-colors duration-300">
                          {program.name}
                        </CardTitle>
                        <p className="text-muted-foreground">{program.description}</p>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent className="relative z-10">
                    <div className="text-center p-4 bg-gradient-to-br from-blue-500/20 to-purple-500/20 rounded-2xl border border-blue-400/30 mb-6">
                      <p className="text-sm text-blue-200 mb-2">Your Stakeable</p>
                      <p className="text-3xl font-bold text-blue-400 drop-shadow-lg">{program.totalStaked}</p>
                    </div>
                    
                    <div className="space-y-4">
                      {program.id !== "Honeycomb" && (
                        <Button className="w-full bg-gradient-to-r from-gemstones-amethyst to-gemstones-pink-spinel hover:from-gemstones-amethyst/90 hover:to-gemstones-pink-spinel/90 text-white font-bold py-4 rounded-xl shadow-lg hover:shadow-2xl hover:scale-105 transition-all duration-300">
                          📝 Register Now
                        </Button>
                      )}
                      
                      <Collapsible 
                        open={
                          program.id === "Honeycomb" ? honeycombExpanded :
                          program.id === "OpulStake" ? opulstakeExpanded :
                          program.id === "SocietyStake" ? societystakeExpanded :
                          program.id === "OpulFaucet" ? opulfaucetExpanded :
                          program.id === "Opuldrip" ? opuldripExpanded : false
                        } 
                        onOpenChange={(open) => {
                          if (program.id === "Honeycomb") setHoneycombExpanded(open);
                          else if (program.id === "OpulStake") setOpulstakeExpanded(open);
                          else if (program.id === "SocietyStake") setSocietystakeExpanded(open);
                          else if (program.id === "OpulFaucet") setOpulfaucetExpanded(open);
                          else if (program.id === "Opuldrip") setOpuldripExpanded(open);
                        }}
                      >
                        <CollapsibleTrigger asChild>
                          <Button variant="outline" className="w-full border-gold/30 text-gold hover:text-platinum hover:bg-gold/10 hover:border-gold py-3 rounded-xl transition-all duration-300">
                            {program.id === "Honeycomb" ? "🍯" :
                             program.id === "OpulStake" ? "🪙" :
                             program.id === "SocietyStake" ? "👑" :
                             program.id === "OpulFaucet" ? "💧" :
                             program.id === "Opuldrip" ? "⚡" : "📦"} View Collections {
                              (program.id === "Honeycomb" ? honeycombExpanded :
                               program.id === "OpulStake" ? opulstakeExpanded :
                               program.id === "SocietyStake" ? societystakeExpanded :
                               program.id === "OpulFaucet" ? opulfaucetExpanded :
                               program.id === "Opuldrip" ? opuldripExpanded : false) ? '▲' : '▼'
                            }
                          </Button>
                        </CollapsibleTrigger>
                        <CollapsibleContent className="space-y-4 mt-4">
                          <div className={`bg-gradient-to-r ${
                            program.id === "Honeycomb" ? "from-gold/20 to-yellow-500/20 border-gold/30" :
                            program.id === "OpulStake" ? "from-teal-500/20 to-cyan-500/20 border-teal-500/30" :
                            program.id === "SocietyStake" ? "from-green-500/20 to-emerald-500/20 border-green-500/30" :
                            program.id === "OpulFaucet" ? "from-blue-500/20 to-sky-500/20 border-blue-500/30" :
                            "from-purple-500/20 to-violet-500/20 border-purple-500/30"
                          } rounded-xl p-4 border`}>
                            <h4 className={`text-sm font-semibold mb-3 ${
                              program.id === "Honeycomb" ? "text-gold" :
                              program.id === "OpulStake" ? "text-teal-400" :
                              program.id === "SocietyStake" ? "text-green-400" :
                              program.id === "OpulFaucet" ? "text-blue-400" :
                              "text-purple-400"
                            }`}>Your {program.name} Collections:</h4>
                            <div className="space-y-2">
                              {getCollectionsByProgram(program.id).map((collection, idx) => (
                                <div key={idx} className="flex items-center justify-between p-2 bg-background/50 rounded-lg">
                                  <div className="flex items-center gap-3">
                                    <program.icon className={`w-4 h-4 ${
                                      program.id === "Honeycomb" ? "text-gold" :
                                      program.id === "OpulStake" ? "text-teal-400" :
                                      program.id === "SocietyStake" ? "text-green-400" :
                                      program.id === "OpulFaucet" ? "text-blue-400" :
                                      "text-purple-400"
                                    }`} />
                                    <span className="text-foreground font-medium">{collection.name}</span>
                                  </div>
                                  <Badge className={`${
                                    program.id === "Honeycomb" ? "bg-gold/20 text-gold border-gold/30" :
                                    program.id === "OpulStake" ? "bg-teal-500/20 text-teal-400 border-teal-500/30" :
                                    program.id === "SocietyStake" ? "bg-green-500/20 text-green-400 border-green-500/30" :
                                    program.id === "OpulFaucet" ? "bg-blue-500/20 text-blue-400 border-blue-500/30" :
                                    "bg-purple-500/20 text-purple-400 border-purple-500/30"
                                  }`}>
                                    {collection.count} NFT{collection.count !== 1 ? 's' : ''}
                                  </Badge>
                                </div>
                              ))}
                            </div>
                          </div>
                        </CollapsibleContent>
                      </Collapsible>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          {/* Swaps Tab */}
          <TabsContent value="swaps" className="space-y-6">
            {/* Swap Overview Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
              <Card className="relative overflow-hidden bg-gradient-to-br from-blue-600/20 via-cyan-600/20 to-teal-600/20 backdrop-blur-xl border-2 border-blue-400/30 hover:border-blue-400/50 transition-all duration-500 hover:scale-105 group">
                <div className="absolute top-0 right-0 w-20 h-20 bg-gradient-to-br from-blue-400/30 to-cyan-400/30 rounded-full blur-xl group-hover:scale-150 transition-transform duration-500"></div>
                <CardContent className="p-6 relative z-10">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-xl flex items-center justify-center shadow-lg">
                      <Clock className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <p className="text-2xl font-bold text-white drop-shadow-lg">{getPendingOffersCount()}</p>
                      <p className="text-sm text-blue-200">Pending Offers</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="relative overflow-hidden bg-gradient-to-br from-emerald-600/20 via-green-600/20 to-teal-600/20 backdrop-blur-xl border-2 border-emerald-400/30 hover:border-emerald-400/50 transition-all duration-500 hover:scale-105 group">
                <div className="absolute top-0 right-0 w-20 h-20 bg-gradient-to-br from-emerald-400/30 to-green-400/30 rounded-full blur-xl group-hover:scale-150 transition-transform duration-500"></div>
                <CardContent className="p-6 relative z-10">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-gradient-to-br from-emerald-500 to-green-500 rounded-xl flex items-center justify-center shadow-lg">
                      <ArrowRightLeft className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <p className="text-2xl font-bold text-white drop-shadow-lg">{getMyOffers().length}</p>
                      <p className="text-sm text-emerald-200">My Offers</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="relative overflow-hidden bg-gradient-to-br from-violet-600/20 via-purple-600/20 to-indigo-600/20 backdrop-blur-xl border-2 border-violet-400/30 hover:border-violet-400/50 transition-all duration-500 hover:scale-105 group">
                <div className="absolute top-0 right-0 w-20 h-20 bg-gradient-to-br from-violet-400/30 to-purple-400/30 rounded-full blur-xl group-hover:scale-150 transition-transform duration-500"></div>
                <CardContent className="p-6 relative z-10">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-gradient-to-br from-violet-500 to-purple-500 rounded-xl flex items-center justify-center shadow-lg">
                      <CheckCircle className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <p className="text-2xl font-bold text-white drop-shadow-lg">{getMyOffers().filter(offer => offer.status === 'accepted').length}</p>
                      <p className="text-sm text-violet-200">Completed</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="relative overflow-hidden bg-gradient-to-br from-amber-600/20 via-yellow-600/20 to-orange-600/20 backdrop-blur-xl border-2 border-amber-400/30 hover:border-amber-400/50 transition-all duration-500 hover:scale-105 group">
                <div className="absolute top-0 right-0 w-20 h-20 bg-gradient-to-br from-amber-400/30 to-yellow-400/30 rounded-full blur-xl group-hover:scale-150 transition-transform duration-500"></div>
                <CardContent className="p-6 relative z-10">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-gradient-to-br from-amber-500 to-yellow-500 rounded-xl flex items-center justify-center shadow-lg">
                      <Users className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <p className="text-2xl font-bold text-white drop-shadow-lg">{getReceivedOffers().length}</p>
                      <p className="text-sm text-amber-200">Received</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Quick Actions */}
            <div className="flex flex-col sm:flex-row gap-4">
              <Button 
                onClick={() => navigate('/swap')} 
                className="bg-gradient-to-r from-blue-500 to-cyan-500 hover:from-cyan-500 hover:to-blue-500 text-white"
              >
                <Plus className="w-4 h-4 mr-2" />
                Create New Swap
              </Button>
              <Button 
                variant="outline" 
                onClick={() => navigate('/swap')}
                className="border-blue-400/30 text-blue-400 hover:bg-blue-400/10 hover:border-blue-400"
              >
                <ArrowRightLeft className="w-4 h-4 mr-2" />
                View All Swaps
              </Button>
            </div>

            {/* Recent Swap Activity */}
            <Card className="bg-card/50 backdrop-blur-xl border-border">
              <CardHeader>
                <CardTitle className="text-card-foreground font-elegant flex items-center gap-2">
                  <ArrowRightLeft className="w-5 h-5" />
                  Recent Swap Activity
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {getReceivedOffers().slice(0, 3).map((offer) => (
                    <SwapOfferCard 
                      key={offer.id} 
                      offer={offer} 
                      isReceived={true}
                    />
                  ))}
                  {getMyOffers().slice(0, 2).map((offer) => (
                    <SwapOfferCard 
                      key={offer.id} 
                      offer={offer} 
                      isReceived={false}
                    />
                  ))}
                  {(getReceivedOffers().length === 0 && getMyOffers().length === 0) && (
                    <div className="text-center py-8">
                      <ArrowRightLeft className="w-12 h-12 text-muted-foreground mx-auto mb-4 opacity-50" />
                      <p className="text-muted-foreground">No swap activity yet</p>
                      <p className="text-sm text-muted-foreground mt-2">Create your first swap offer to get started!</p>
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>
          </TabsContent>


          {/* Achievements Tab */}
          <TabsContent value="achievements" className="space-y-6">
            <div className="text-center mb-8">
              <h2 className="text-3xl font-bold text-foreground mb-4 font-elegant">
                🏆 <span className="bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent">Achievements</span>
              </h2>
              <p className="text-muted-foreground text-lg">
                Track your progress and unlock exclusive rewards
              </p>
            </div>

            {(() => {
              const stats = getAchievementStats();
              const earnedAchievements = getEarnedAchievements();
              const nearCompletion = getNearCompletionAchievements();
              
              return (
                <div className="space-y-8">
                  {/* Achievement Progress Overview */}
                  <AchievementProgress stats={stats} nearCompletion={nearCompletion} />
                  
                  {/* Recent Achievements */}
                  {earnedAchievements.length > 0 && (
                    <div className="space-y-4">
                      <h3 className="text-xl font-semibold text-foreground font-elegant flex items-center gap-2">
                        <Trophy className="w-5 h-5 text-gold" />
                        Recent Achievements
                      </h3>
                      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                        {earnedAchievements.slice(0, 6).map((achievement) => (
                          <AchievementCard
                            key={achievement.id}
                            achievement={achievement}
                            showProgress={false}
                            size="medium"
                          />
                        ))}
                      </div>
                      {earnedAchievements.length > 6 && (
                        <div className="text-center">
                          <Button 
                            variant="outline" 
                            className="border-gold/30 text-gold hover:bg-gold/10 hover:border-gold"
                            onClick={() => navigate('/achievements')}
                          >
                            View All Achievements
                          </Button>
                        </div>
                      )}
                    </div>
                  )}
                  
                  {/* In Progress Achievements */}
                  {nearCompletion.length > 0 && (
                    <div className="space-y-4">
                      <h3 className="text-xl font-semibold text-foreground font-elegant flex items-center gap-2">
                        <Target className="w-5 h-5 text-primary" />
                        Almost There
                      </h3>
                      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                        {nearCompletion.map((achievement) => (
                          <AchievementCard
                            key={achievement.id}
                            achievement={achievement}
                            showProgress={true}
                            size="medium"
                          />
                        ))}
                      </div>
                    </div>
                  )}
                  
                  {/* No Achievements Yet */}
                  {earnedAchievements.length === 0 && (
                    <Card className="p-8 text-center bg-card/50 backdrop-blur-xl border-border">
                      <CardContent className="space-y-4">
                        <Trophy className="w-16 h-16 text-muted-foreground mx-auto opacity-50" />
                        <div>
                          <h3 className="font-semibold text-foreground mb-2">Start Your Achievement Journey</h3>
                          <p className="text-sm text-muted-foreground mb-4">
                            Complete actions in the marketplace to unlock achievements and earn rewards.
                          </p>
                          <Button 
                            className="bg-gradient-to-r from-gold to-gold-muted hover:from-gold-muted hover:to-gold text-white"
                            onClick={() => navigate('/achievements')}
                          >
                            Explore All Achievements
                          </Button>
                        </div>
                      </CardContent>
                    </Card>
                  )}
                </div>
              );
            })()}
          </TabsContent>

          {/* Offers Tab */}
          <TabsContent value="offers" className="space-y-8">
            {/* Incoming Offers Section */}
            <div className="space-y-6">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 bg-gradient-to-r from-orange-500 to-red-500 rounded-lg flex items-center justify-center">
                  <Gift className="w-4 h-4 text-white" />
                </div>
                <h2 className="text-2xl font-bold text-foreground">Incoming Offers</h2>
                <Badge variant="outline" className="bg-orange-500/10 text-orange-400 border-orange-400/30">
                  {incomingOffers.length}
                </Badge>
              </div>

              {incomingOffers.length > 0 ? (
                <div className="grid gap-4">
                  {incomingOffers.map((offer) => (
                    <Card key={offer.id} className="bg-card/50 backdrop-blur-xl border-border hover:border-primary/50 transition-all">
                      <CardContent className="p-6">
                        <div className="flex flex-col md:flex-row gap-6">
                          <div className="flex-shrink-0">
                            <img 
                              src={offer.nftImage}
                              alt={offer.nftName}
                              className="w-24 h-24 rounded-lg object-cover"
                            />
                          </div>
                          
                          <div className="flex-1">
                            <div className="flex items-start justify-between mb-3">
                              <div>
                                <h3 className="text-lg font-semibold text-foreground">{offer.nftName}</h3>
                                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                                  <img 
                                    src={offer.type === 'airdrop' ? offer.fromUserAvatar : offer.type === 'buy' ? offer.fromUserAvatar : ''}
                                    alt=""
                                    className="w-4 h-4 rounded-full"
                                  />
                                  <span>From {offer.type === 'airdrop' ? offer.fromUser : offer.type === 'buy' ? offer.fromUser : ''}</span>
                                </div>
                              </div>
                              <Badge 
                                variant="outline" 
                                className={
                                  offer.type === 'airdrop' 
                                    ? "bg-purple-500/10 text-purple-400 border-purple-400/30" 
                                    : "bg-green-500/10 text-green-400 border-green-400/30"
                                }
                              >
                                {offer.type === 'airdrop' ? 'Airdrop' : `Buy Offer: ${(offer as BuyOffer).price}`}
                              </Badge>
                            </div>
                            
                            <p className="text-sm text-muted-foreground mb-4">
                              {offer.type === 'airdrop' 
                                ? (offer as AirdropOffer).description 
                                : (offer as BuyOffer).message || 'No message provided'
                              }
                            </p>
                            
                            <div className="flex items-center justify-between">
                              <div className="flex items-center gap-2 text-xs text-muted-foreground">
                                <Clock className="w-3 h-3" />
                                <span>Expires: {new Date(offer.expiry).toLocaleDateString()}</span>
                              </div>
                              
                              <div className="flex gap-2">
                                <Button
                                  variant="outline"
                                  size="sm"
                                  onClick={() => handleRejectOffer(offer.id)}
                                  className="border-red-400/30 text-red-400 hover:bg-red-500/10"
                                >
                                  Decline
                                </Button>
                                {offer.type === 'buy' && (
                                  <Button
                                    variant="outline"
                                    size="sm"
                                    className="border-blue-400/30 text-blue-400 hover:bg-blue-500/10"
                                  >
                                    Counter
                                  </Button>
                                )}
                                <Button
                                  size="sm"
                                  onClick={() => handleAcceptOffer(offer.id)}
                                  className="bg-gradient-to-r from-green-500 to-emerald-500 hover:from-green-600 hover:to-emerald-600 text-white"
                                >
                                  Accept
                                </Button>
                              </div>
                            </div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              ) : (
                <Card className="bg-card/50 backdrop-blur-xl border-border">
                  <CardContent className="p-8 text-center">
                    <Gift className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
                    <p className="text-muted-foreground">No incoming offers at the moment</p>
                  </CardContent>
                </Card>
              )}
            </div>

            {/* Outgoing Offers Section */}
            <div className="space-y-6">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 bg-gradient-to-r from-blue-500 to-purple-500 rounded-lg flex items-center justify-center">
                  <DollarSign className="w-4 h-4 text-white" />
                </div>
                <h2 className="text-2xl font-bold text-foreground">Outgoing Offers</h2>
                <Badge variant="outline" className="bg-blue-500/10 text-blue-400 border-blue-400/30">
                  {outgoingOffers.length}
                </Badge>
              </div>

              {outgoingOffers.length > 0 ? (
                <div className="grid gap-4">
                  {outgoingOffers.map((offer) => (
                    <Card key={offer.id} className="bg-card/50 backdrop-blur-xl border-border hover:border-primary/50 transition-all">
                      <CardContent className="p-6">
                        <div className="flex flex-col md:flex-row gap-6">
                          <div className="flex-shrink-0">
                            <img 
                              src={offer.nftImage}
                              alt={offer.nftName}
                              className="w-24 h-24 rounded-lg object-cover"
                            />
                          </div>
                          
                          <div className="flex-1">
                            <div className="flex items-start justify-between mb-3">
                              <div>
                                <h3 className="text-lg font-semibold text-foreground">{offer.nftName}</h3>
                                <div className="flex items-center gap-4 text-sm text-muted-foreground">
                                  <div className="flex items-center gap-1">
                                    <DollarSign className="w-3 h-3" />
                                    <span>Listed for {(offer as SellOffer).price}</span>
                                  </div>
                                  <div className="flex items-center gap-1">
                                    <Eye className="w-3 h-3" />
                                    <span>{(offer as SellOffer).views} views</span>
                                  </div>
                                </div>
                              </div>
                              <Badge 
                                variant="outline" 
                                className="bg-green-500/10 text-green-400 border-green-400/30"
                              >
                                Active
                              </Badge>
                            </div>
                            
                            <div className="flex items-center justify-between">
                              <div className="flex items-center gap-2 text-xs text-muted-foreground">
                                <Clock className="w-3 h-3" />
                                <span>Expires: {new Date(offer.expiry).toLocaleDateString()}</span>
                              </div>
                              
                              <div className="flex gap-2">
                                <Button
                                  variant="outline"
                                  size="sm"
                                  className="border-blue-400/30 text-blue-400 hover:bg-blue-500/10"
                                >
                                  Edit Price
                                </Button>
                                <Button
                                  variant="outline"
                                  size="sm"
                                  onClick={() => handleCancelOffer(offer.id)}
                                  className="border-red-400/30 text-red-400 hover:bg-red-500/10"
                                >
                                  Cancel
                                </Button>
                              </div>
                            </div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              ) : (
                <Card className="bg-card/50 backdrop-blur-xl border-border">
                  <CardContent className="p-8 text-center">
                    <DollarSign className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
                    <p className="text-muted-foreground">No active listings or outgoing offers</p>
                  </CardContent>
                </Card>
              )}
            </div>
          </TabsContent>

          {/* History Tab */}
          <TabsContent value="history" className="space-y-6">
            <Card className="bg-card/50 backdrop-blur-xl border-border">
              <CardHeader>
                <CardTitle className="text-card-foreground font-elegant">Transaction History</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground text-center py-8">
                  Transaction history coming soon...
                </p>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
        </div>
      )}

      <Footer />
    </div>
  );
};

export default Dashboard;