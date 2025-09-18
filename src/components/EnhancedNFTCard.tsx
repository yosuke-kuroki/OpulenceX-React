import { Heart, CheckCircle, ArrowRightLeft, Diamond, Star, Hexagon, Coins } from "lucide-react";
import { useState } from "react";
import { Link } from "react-router-dom";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

interface NFT {
  id: number;
  name?: string;
  title?: string;
  artist?: string;
  price?: string;
  value?: string;
  image: string;
  likes?: number;
  verified?: boolean;
  stakingPrograms?: string[];
  isAvailableForSwap?: boolean;
  rarityScore?: number;
  featured?: boolean;
  honeycomb?: boolean;
  opulStakable?: boolean;
}

interface EnhancedNFTCardProps {
  nft: NFT;
  onSwapClick?: (nft: NFT) => void;
  showSwapActions?: boolean;
}

const EnhancedNFTCard = ({ nft, onSwapClick, showSwapActions = true }: EnhancedNFTCardProps) => {
  const [isLiked, setIsLiked] = useState(false);
  
  const title = nft.title || nft.name || "Untitled";
  const price = nft.price || nft.value || "0 XRP";
  const isAvailable = nft.isAvailableForSwap !== false; // Default to available

  const handleSwapClick = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (onSwapClick) {
      onSwapClick(nft);
    }
  };

  return (
    <Link to={`/nft/${nft.id}`} className="block">
      <div className="group bg-card/80 backdrop-blur-xl border border-border rounded-2xl overflow-hidden transition-all duration-700 hover:scale-[1.02] hover:border-gold/40 hover:shadow-luxury hover:bg-glass-dark hover:backdrop-blur-2xl shadow-lg hover:shadow-2xl hover:shadow-gold/20 cursor-pointer">
        {/* Art Image Container */}
        <div className="relative overflow-hidden aspect-square">
          {/* Blur-load placeholder */}
          <div className="absolute inset-0 bg-gradient-to-br from-purple-500/20 to-blue-500/20 animate-pulse"></div>
          
          <img
            src={nft.image}
            alt={title}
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
                    isLiked ? "fill-gold text-gold" : "text-white"
                  }`}
                />
              </button>
              
              {showSwapActions && isAvailable && (
                <button 
                  onClick={handleSwapClick}
                  className="w-12 h-12 bg-blue-500/30 hover:bg-blue-500/50 backdrop-blur-sm rounded-full border border-blue-400/50 transition-all duration-300 hover:scale-110 flex items-center justify-center"
                >
                  <ArrowRightLeft className="w-5 h-5 text-white" />
                </button>
              )}
              
              <button className="w-12 h-12 bg-white/20 hover:bg-white/30 backdrop-blur-sm rounded-full border border-white/30 transition-all duration-300 hover:scale-110 flex items-center justify-center">
                <CheckCircle className="w-5 h-5 text-white" />
              </button>
            </div>
            
            {/* View Details Text */}
            <div className="absolute bottom-6 left-1/2 transform -translate-x-1/2">
              <span className="text-white font-medium text-sm bg-black/50 px-4 py-2 rounded-full backdrop-blur-sm">
                {showSwapActions && isAvailable ? 'Swap or View' : 'View Details'}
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
          {nft.likes !== undefined && (
            <div className="flex items-center gap-1 text-muted-foreground">
              <Heart className="w-4 h-4" />
              <span className="text-sm font-medium">{nft.likes}</span>
            </div>
          )}
        </div>

        {/* Card Content with Stylish Typography */}
        <div className="p-6">
          {/* Swappable and Stakes Badges Row */}
          <div className="flex gap-2 mb-4">
            {isAvailable && (
              <button
                onClick={handleSwapClick}
                className="flex-1 bg-gradient-to-r from-gemstones-sapphire to-teal-500 hover:from-teal-500 hover:to-gemstones-sapphire text-white border-none transition-all duration-300 hover:scale-105 shadow-platinum hover:shadow-platinum font-semibold rounded-lg px-3 py-2 text-sm flex items-center justify-center gap-2"
              >
                <ArrowRightLeft className="w-4 h-4" />
                Swappable
              </button>
            )}
            {nft.stakingPrograms && nft.stakingPrograms.length > 0 && (
              <div className="flex-1 bg-gradient-to-r from-purple-600/20 to-pink-600/20 text-purple-400 border border-purple-500/30 rounded-lg px-3 py-2 text-sm font-bold flex items-center justify-center gap-2">
                <Coins className="w-4 h-4" />
                {nft.stakingPrograms.length} Stake{nft.stakingPrograms.length > 1 ? 's' : ''}
              </div>
            )}
          </div>

          <div className="flex items-start justify-between mb-4">
            <div className="flex-1">
              {/* Title with Serif Font */}
              <h3 className="font-serif text-lg font-bold text-card-foreground group-hover:text-purple-400 transition-colors duration-300 truncate mb-2">
                {title}
              </h3>
              <div className="flex items-center gap-2">
                {nft.artist && (
                  <>
                    <span className="text-muted-foreground text-sm">by {nft.artist}</span>
                    {nft.verified && (
                      <CheckCircle className="w-4 h-4 text-green-400 animate-pulse" />
                    )}
                  </>
                )}
              </div>
            </div>
          </div>

          <div className="flex items-center justify-between">
            <div>
              <p className="text-muted-foreground text-sm mb-1">Value</p>
              <p className="text-foreground font-bold text-lg font-mono">{price}</p>
            </div>
            {nft.rarityScore !== undefined && (
              <div>
                <p className="text-muted-foreground text-sm mb-1">Rarity</p>
                <div className="flex items-center gap-1">
                  <Diamond className="w-4 h-4 text-platinum" />
                  <p className="text-platinum font-bold text-lg font-mono">{nft.rarityScore} / 1000</p>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </Link>
  );
};

export default EnhancedNFTCard;