
import { Heart, CheckCircle, Star, Hexagon, Coins, TrendingUp, TrendingDown, BadgeCheck } from "lucide-react";
import { useState } from "react";
import { Link } from "react-router-dom";

interface NFT {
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
  // Collection statistics (optional for individual NFTs)
  floorPrice?: string;
  items?: number;
  volume24h?: number;
  volume7d?: number;
}

interface NFTCardProps {
  nft: NFT;
  viewMode?: "grid" | "list";
}

const NFTCard = ({ nft, viewMode = "grid" }: NFTCardProps) => {
  const [isLiked, setIsLiked] = useState(false);

  return (
    <Link to={`/nft/${nft.id}`} className="block h-full">
      <div className={`group bg-card/80 backdrop-blur-xl border border-border rounded-2xl overflow-hidden transition-all duration-700 hover:scale-[1.02] hover:border-gemstones-amethyst/40 hover:shadow-luxury hover:bg-glass-dark hover:backdrop-blur-2xl shadow-lg hover:shadow-2xl hover:shadow-gemstones-amethyst/20 cursor-pointer ${viewMode === "list" ? "flex gap-3" : "flex flex-col h-full"}`}>
        {viewMode === "list" ? (
          <>
            {/* List View Layout */}
            <div className="w-40 h-40 flex-shrink-0 relative overflow-hidden">
              {/* Blur-load placeholder */}
              <div className="absolute inset-0 bg-gradient-to-br from-purple-500/20 to-blue-500/20 animate-pulse"></div>
              
              <img
                src={nft.image}
                alt={nft.title}
                className="w-full h-full object-cover transition-all duration-700 group-hover:scale-110 filter group-hover:brightness-75"
                onLoad={(e) => {
                  e.currentTarget.previousElementSibling?.remove();
                }}
              />

              {/* Hover Overlay with Interaction */}
              <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-all duration-300 flex items-center justify-center">
                <div className="flex gap-2">
                  <button
                    onClick={(e) => {
                      e.preventDefault();
                      e.stopPropagation();
                      setIsLiked(!isLiked);
                    }}
                    className="w-8 h-8 bg-white/20 hover:bg-white/30 backdrop-blur-sm rounded-full border border-white/30 transition-all duration-300 hover:scale-110 flex items-center justify-center"
                  >
                    <Heart
                      className={`w-4 h-4 transition-colors duration-300 ${
                        isLiked ? "fill-gemstones-pink-spinel text-gemstones-pink-spinel" : "text-white"
                      }`}
                    />
                  </button>
                  <button className="w-8 h-8 bg-white/20 hover:bg-white/30 backdrop-blur-sm rounded-full border border-white/30 transition-all duration-300 hover:scale-110 flex items-center justify-center">
                    <CheckCircle className="w-4 h-4 text-white" />
                  </button>
                </div>
              </div>
            </div>
            
            {/* Badge Column */}
            <div className="w-12 flex flex-col justify-center gap-2 py-3">
              {nft.featured && (
                <div className="w-8 h-8 bg-purple-500/20 text-purple-500 border border-purple-500/30 rounded-full flex items-center justify-center">
                  <Star className="w-4 h-4" />
                </div>
              )}
              {nft.verified && (
                <div className="w-8 h-8 bg-green-500/20 text-green-500 border border-green-500/30 rounded-full flex items-center justify-center">
                  <CheckCircle className="w-4 h-4" />
                </div>
              )}
              {nft.honeycomb && (
                <div className="w-8 h-8 bg-yellow-500/20 text-yellow-500 border border-yellow-500/30 rounded-full flex items-center justify-center">
                  <Hexagon className="w-4 h-4" />
                </div>
              )}
              {nft.opulStakable && (
                <div className="w-8 h-8 bg-blue-500/20 text-blue-500 border border-blue-500/30 rounded-full flex items-center justify-center">
                  <Coins className="w-4 h-4" />
                </div>
              )}
            </div>
            
            {/* List Content */}
            <div className="flex-1 p-3 flex flex-col justify-center">
              {/* Title and Artist */}
              <div className="mb-3">
                <h3 className="font-serif text-sm font-bold text-card-foreground group-hover:text-gemstones-amethyst transition-colors duration-300 truncate mb-1">
                  {nft.title}
                </h3>
                <div className="flex items-center gap-2">
                  <span className="text-muted-foreground text-sm">by {nft.artist}</span>
                  {nft.verified && (
                    <BadgeCheck className="w-4 h-4 text-emerald-500" />
                  )}
                </div>
              </div>

              {/* Statistics and Likes */}
              {nft.floorPrice && nft.items !== undefined && (nft.volume24h !== undefined || nft.volume7d !== undefined) ? (
                <div className="grid grid-cols-3 gap-1.5 text-center mb-2">
                  <div>
                    <p className="text-xs text-muted-foreground font-medium mb-0.5">Floor</p>
                    <p className="font-semibold text-gemstones-amethyst text-sm font-mono truncate">
                      {nft.floorPrice}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground font-medium mb-0.5">Items</p>
                    <p className="font-semibold text-foreground text-sm font-mono truncate">
                      {nft.items}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground font-medium mb-0.5">
                      {nft.volume7d !== undefined ? "7d Vol" : "24h Vol"}
                    </p>
                    <div className="flex items-center justify-center gap-1">
                      {(nft.volume7d || nft.volume24h || 0) > 0 ? (
                        <TrendingUp className="w-3 h-3 text-green-400 flex-shrink-0" />
                      ) : (
                        <TrendingDown className="w-3 h-3 text-red-400 flex-shrink-0" />
                      )}
                      <p className="font-semibold text-foreground text-sm font-mono truncate">
                        ${nft.volume7d !== undefined ? nft.volume7d : (nft.volume24h || 0)}
                      </p>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="flex items-center justify-between mb-2">
                  <div>
                    <p className="text-xs text-muted-foreground font-medium mb-0.5">Price</p>
                    <p className="font-semibold text-gemstones-amethyst text-sm font-mono truncate">{nft.price}</p>
                  </div>
                  {nft.rarityScore !== undefined && (
                    <div className="text-right">
                      <p className="text-xs text-muted-foreground font-medium mb-0.5">Rarity</p>
                      <div className="flex items-center gap-1 justify-end">
                        <p className="font-semibold text-platinum text-sm font-mono">{nft.rarityScore} / 1000</p>
                      </div>
                    </div>
                  )}
                </div>
              )}
              
              {/* Likes */}
              <div className="flex items-center gap-1 text-muted-foreground">
                <Heart className="w-4 h-4" />
                <span className="text-sm font-medium">{nft.likes}</span>
              </div>
            </div>
          </>
        ) : (
          <>
            {/* Grid View Layout */}
            {/* Art Image Container */}
            <div className="relative overflow-hidden aspect-square">
              {/* Blur-load placeholder */}
              <div className="absolute inset-0 bg-gradient-to-br from-purple-500/20 to-blue-500/20 animate-pulse"></div>
              
              <img
                src={nft.image}
                alt={nft.title}
                className="w-full h-full object-cover transition-all duration-700 group-hover:scale-110 filter group-hover:brightness-75"
                onLoad={(e) => {
                  e.currentTarget.previousElementSibling?.remove();
                }}
              />

              {/* Hover Overlay with Interaction */}
              <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-all duration-300 flex items-center justify-center">
                <div className="flex gap-4">
                  <button
                    onClick={(e) => {
                      e.preventDefault();
                      e.stopPropagation();
                      setIsLiked(!isLiked);
                    }}
                    className="w-12 h-12 bg-white/20 hover:bg-white/30 backdrop-blur-sm rounded-full border border-white/30 transition-all duration-300 hover:scale-110 flex items-center justify-center"
                  >
                    <Heart
                      className={`w-5 h-5 transition-colors duration-300 ${
                        isLiked ? "fill-gemstones-pink-spinel text-gemstones-pink-spinel" : "text-white"
                      }`}
                    />
                  </button>
                  <button className="w-12 h-12 bg-white/20 hover:bg-white/30 backdrop-blur-sm rounded-full border border-white/30 transition-all duration-300 hover:scale-110 flex items-center justify-center">
                    <CheckCircle className="w-5 h-5 text-white" />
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

            {/* Badge Row */}
            <div className="flex items-center justify-between px-3 py-2 min-h-[3rem]">
              <div className="flex items-center gap-2">
                {nft.featured && (
                  <div className="w-8 h-8 bg-purple-500/20 text-purple-500 border border-purple-500/30 rounded-full flex items-center justify-center">
                    <Star className="w-4 h-4" />
                  </div>
                )}
                {nft.verified && (
                  <div className="w-8 h-8 bg-green-500/20 text-green-500 border border-green-500/30 rounded-full flex items-center justify-center">
                    <CheckCircle className="w-4 h-4" />
                  </div>
                )}
                {nft.honeycomb && (
                  <div className="w-8 h-8 bg-yellow-500/20 text-yellow-500 border border-yellow-500/30 rounded-full flex items-center justify-center">
                    <Hexagon className="w-4 h-4" />
                  </div>
                )}
                {nft.opulStakable && (
                  <div className="w-8 h-8 bg-blue-500/20 text-blue-500 border border-blue-500/30 rounded-full flex items-center justify-center">
                    <Coins className="w-4 h-4" />
                  </div>
                )}
              </div>
              <div className="flex items-center gap-1 text-muted-foreground">
                <Heart className="w-4 h-4" />
                <span className="text-sm font-medium">{nft.likes}</span>
              </div>
            </div>

            {/* Card Content with Stylish Typography */}
            <div className="p-3 pt-0 flex-1">
              <div className="flex items-start justify-between mb-2">
                <div className="flex-1">
                  {/* Title with Serif Font */}
                  <h3 className="font-serif text-sm font-bold text-card-foreground group-hover:text-gemstones-amethyst transition-colors duration-300 truncate mb-1">
                    {nft.title}
                  </h3>
                  <div className="flex items-center gap-2">
                    <span className="text-muted-foreground text-sm">by {nft.artist}</span>
                    {nft.verified && (
                      <BadgeCheck className="w-4 h-4 text-emerald-500" />
                    )}
                  </div>
                </div>
              </div>

              {/* Statistics - Show collection stats if available, otherwise show price and likes */}
              {nft.floorPrice && nft.items !== undefined && (nft.volume24h !== undefined || nft.volume7d !== undefined) ? (
                <div className="grid grid-cols-3 gap-1.5 text-center">
                  <div>
                    <p className="text-xs text-muted-foreground font-medium mb-0.5">Floor</p>
                    <p className="font-semibold text-gemstones-amethyst text-sm font-mono truncate">
                      {nft.floorPrice}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground font-medium mb-0.5">Items</p>
                    <p className="font-semibold text-foreground text-sm font-mono truncate">
                      {nft.items}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground font-medium mb-0.5">
                      {nft.volume7d !== undefined ? "7d Vol" : "24h Vol"}
                    </p>
                    <div className="flex items-center justify-center gap-1">
                      {(nft.volume7d || nft.volume24h || 0) > 0 ? (
                        <TrendingUp className="w-3 h-3 text-green-400 flex-shrink-0" />
                      ) : (
                        <TrendingDown className="w-3 h-3 text-red-400 flex-shrink-0" />
                      )}
                      <p className="font-semibold text-foreground text-sm font-mono truncate">
                        ${nft.volume7d !== undefined ? nft.volume7d : (nft.volume24h || 0)}
                      </p>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-xs text-muted-foreground font-medium mb-0.5">Price</p>
                    <p className="font-semibold text-gemstones-amethyst text-sm font-mono truncate">{nft.price}</p>
                  </div>
                  {nft.rarityScore !== undefined && (
                    <div className="text-right">
                      <p className="text-xs text-muted-foreground font-medium mb-0.5">Rarity</p>
                      <div className="flex items-center gap-1 justify-end">
                        <p className="font-semibold text-platinum text-sm font-mono">{nft.rarityScore} / 1000</p>
                      </div>
                    </div>
                  )}
                </div>
              )}
            </div>
          </>
        )}
      </div>
    </Link>
  );
};

export default NFTCard;
