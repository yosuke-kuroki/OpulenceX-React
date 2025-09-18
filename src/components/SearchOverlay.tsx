import React, { useState, useCallback, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import {
  CommandDialog,
  CommandInput,
  CommandList,
  CommandEmpty,
  CommandGroup,
  CommandItem,
  CommandSeparator,
} from "@/components/ui/command";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  Search,
  Image as ImageIcon,
  Users,
  Sparkles,
  Eye,
  Star,
  Verified,
  Hexagon,
  Coins,
  ArrowRight,
} from "lucide-react";

interface SearchOverlayProps {
  open: boolean;
  setOpen: (open: boolean) => void;
}

// Mock data - same as in Explore page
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
  }
];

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
    opulStake: true,
    honeycomb: false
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
    opulStake: false,
    honeycomb: true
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
    opulStake: false,
    honeycomb: false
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
    opulStake: true,
    honeycomb: true
  }
];

export default function SearchOverlay({ open, setOpen }: SearchOverlayProps) {
  const navigate = useNavigate();
  const [query, setQuery] = useState("");
  const [recentSearches, setRecentSearches] = useState<string[]>([]);

  // Load recent searches from localStorage
  useEffect(() => {
    const saved = localStorage.getItem("nft-recent-searches");
    if (saved) {
      setRecentSearches(JSON.parse(saved));
    }
  }, []);

  // Save search to recent searches
  const saveSearch = useCallback((searchTerm: string) => {
    if (!searchTerm.trim()) return;
    
    const updated = [searchTerm, ...recentSearches.filter(s => s !== searchTerm)].slice(0, 5);
    setRecentSearches(updated);
    localStorage.setItem("nft-recent-searches", JSON.stringify(updated));
  }, [recentSearches]);

  // Filter data based on query
  const filterData = useCallback((data: any[], query: string, searchFields: string[]) => {
    if (!query) return [];
    
    return data.filter(item =>
      searchFields.some(field =>
        item[field]?.toLowerCase().includes(query.toLowerCase())
      )
    );
  }, []);

  const filteredCollections = filterData(collections, query, ['name', 'description']);
  const filteredArtists = filterData(artists, query, ['name', 'username', 'speciality']);
  const filteredNFTs = filterData(nfts, query, ['title', 'artist']);

  const hasResults = filteredCollections.length > 0 || filteredArtists.length > 0 || filteredNFTs.length > 0;

  const handleItemSelect = (type: string, id: number, searchTerm?: string) => {
    if (searchTerm) saveSearch(searchTerm);
    setOpen(false);
    setQuery("");
    
    switch (type) {
      case 'collection':
        navigate(`/collection/${id}`);
        break;
      case 'artist':
        navigate(`/profile/${id}`);
        break;
      case 'nft':
        navigate(`/nft/${id}`);
        break;
    }
  };

  const handleRecentSearch = (searchTerm: string) => {
    setQuery(searchTerm);
  };

  return (
    <CommandDialog open={open} onOpenChange={setOpen}>
      <div className="flex items-center border-b border-border px-3">
        <Search className="mr-2 h-4 w-4 shrink-0 opacity-50" />
        <CommandInput
          placeholder="Search NFTs, collections, and artists..."
          value={query}
          onValueChange={setQuery}
          className="flex h-11 w-full rounded-md bg-transparent py-3 text-sm outline-none placeholder:text-muted-foreground"
        />
        <div className="ml-2 flex items-center gap-1">
          <kbd className="pointer-events-none inline-flex h-5 select-none items-center gap-1 rounded border border-border bg-muted px-1.5 font-mono text-xs font-medium text-muted-foreground">
            <span className="text-xs">⌘</span>K
          </kbd>
        </div>
      </div>
      
      <CommandList>
        {!query && recentSearches.length > 0 && (
          <CommandGroup heading="Recent Searches">
            {recentSearches.map((search, index) => (
              <CommandItem
                key={index}
                onSelect={() => handleRecentSearch(search)}
                className="flex items-center gap-2"
              >
                <Search className="h-4 w-4 text-muted-foreground" />
                <span>{search}</span>
              </CommandItem>
            ))}
          </CommandGroup>
        )}

        {!query && (
          <CommandEmpty className="py-6 text-center text-sm text-muted-foreground">
            <div className="flex flex-col items-center gap-2">
              <Search className="h-8 w-8 text-muted-foreground/50" />
              <p>Start typing to search NFTs, collections, and artists</p>
              <p className="text-xs">Use ⌘K to quickly open search</p>
            </div>
          </CommandEmpty>
        )}

        {query && !hasResults && (
          <CommandEmpty className="py-6 text-center text-sm">
            <div className="flex flex-col items-center gap-2">
              <Search className="h-8 w-8 text-muted-foreground/50" />
              <p>No results found for "{query}"</p>
              <p className="text-xs text-muted-foreground">Try different keywords</p>
            </div>
          </CommandEmpty>
        )}

        {/* Collections Results */}
        {filteredCollections.length > 0 && (
          <CommandGroup heading="Collections">
            {filteredCollections.map((collection) => (
              <CommandItem
                key={`collection-${collection.id}`}
                onSelect={() => handleItemSelect('collection', collection.id, query)}
                className="flex items-center gap-3 p-3"
              >
                <img
                  src={collection.image}
                  alt={collection.name}
                  className="h-10 w-10 rounded-lg object-cover"
                />
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <h4 className="font-medium truncate">{collection.name}</h4>
                    <div className="flex items-center gap-1">
                      {collection.featured && (
                        <Badge className="bg-gold/20 text-gold border-gold/30 text-xs">
                          <Star className="w-3 h-3 mr-1" />
                          Featured
                        </Badge>
                      )}
                      {collection.verified && (
                        <Badge className="bg-green-500/20 text-green-400 border-green-500/30 text-xs">
                          <Verified className="w-3 h-3 mr-1" />
                        </Badge>
                      )}
                    </div>
                  </div>
                  <div className="flex items-center gap-4 text-sm text-muted-foreground">
                    <span>{collection.items} items</span>
                    <span>Floor: {collection.floorPrice}</span>
                  </div>
                </div>
                <ArrowRight className="h-4 w-4 text-muted-foreground" />
              </CommandItem>
            ))}
          </CommandGroup>
        )}

        {filteredCollections.length > 0 && (filteredArtists.length > 0 || filteredNFTs.length > 0) && (
          <CommandSeparator />
        )}

        {/* Artists Results */}
        {filteredArtists.length > 0 && (
          <CommandGroup heading="Artists">
            {filteredArtists.map((artist) => (
              <CommandItem
                key={`artist-${artist.id}`}
                onSelect={() => handleItemSelect('artist', artist.id, query)}
                className="flex items-center gap-3 p-3"
              >
                <div className="flex items-center gap-3">
                  <Avatar className="h-10 w-10">
                    <AvatarImage src={artist.avatar} alt={artist.name} />
                    <AvatarFallback>{artist.name.charAt(0)}</AvatarFallback>
                  </Avatar>
                  <img
                    src={artist.featuredArt}
                    alt="Featured artwork"
                    className="h-10 w-10 rounded-lg object-cover"
                  />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <h4 className="font-medium">{artist.name}</h4>
                    {artist.verified && (
                      <Badge className="bg-green-500/20 text-green-400 border-green-500/30 text-xs">
                        <Verified className="w-3 h-3 mr-1" />
                      </Badge>
                    )}
                  </div>
                  <div className="flex items-center gap-4 text-sm text-muted-foreground">
                    <span>{artist.username}</span>
                    <span>{artist.speciality}</span>
                    <span>{artist.followers} followers</span>
                  </div>
                </div>
                <ArrowRight className="h-4 w-4 text-muted-foreground" />
              </CommandItem>
            ))}
          </CommandGroup>
        )}

        {filteredArtists.length > 0 && filteredNFTs.length > 0 && (
          <CommandSeparator />
        )}

        {/* NFTs Results */}
        {filteredNFTs.length > 0 && (
          <CommandGroup heading="NFTs">
            {filteredNFTs.map((nft) => (
              <CommandItem
                key={`nft-${nft.id}`}
                onSelect={() => handleItemSelect('nft', nft.id, query)}
                className="flex items-center gap-3 p-3"
              >
                <img
                  src={nft.image}
                  alt={nft.title}
                  className="h-10 w-10 rounded-lg object-cover"
                />
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <h4 className="font-medium truncate">{nft.title}</h4>
                    <div className="flex items-center gap-1">
                      {nft.verified && (
                        <Badge className="bg-green-500/20 text-green-400 border-green-500/30 text-xs">
                          <Verified className="w-3 h-3 mr-1" />
                        </Badge>
                      )}
                      {nft.honeycomb && (
                        <Badge variant="secondary" className="text-xs">
                          <Hexagon className="w-3 h-3 mr-1" />
                        </Badge>
                      )}
                      {nft.opulStake && (
                        <Badge variant="secondary" className="text-xs">
                          <Coins className="w-3 h-3 mr-1" />
                        </Badge>
                      )}
                    </div>
                  </div>
                  <div className="flex items-center gap-4 text-sm text-muted-foreground">
                    <span>by {nft.artist}</span>
                    <span className="text-primary font-medium">{nft.price}</span>
                    {nft.isAuction && (
                      <Badge variant="outline" className="text-xs">Auction</Badge>
                    )}
                  </div>
                </div>
                <ArrowRight className="h-4 w-4 text-muted-foreground" />
              </CommandItem>
            ))}
          </CommandGroup>
        )}
      </CommandList>
    </CommandDialog>
  );
}