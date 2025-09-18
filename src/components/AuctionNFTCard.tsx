import { Heart, CheckCircle, Clock, Gavel, Star, Hexagon, Coins, BadgeCheck } from "lucide-react";
import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";

interface AuctionNFT {
  id: number;
  title: string;
  artist: string;
  startPrice: string;
  currentBid: string;
  image: string;
  likes: number;
  verified: boolean;
  featured?: boolean;
  honeycomb?: boolean;
  opulStakable?: boolean;
  auctionEnd: Date;
  rarityScore?: number;
}

interface AuctionNFTCardProps {
  nft: AuctionNFT;
}

const AuctionNFTCard = ({ nft }: AuctionNFTCardProps) => {
  const [isLiked, setIsLiked] = useState(false);
  const [timeLeft, setTimeLeft] = useState("");

  useEffect(() => {
    const updateTimeLeft = () => {
      const now = new Date().getTime();
      const distance = nft.auctionEnd.getTime() - now;

      if (distance < 0) {
        setTimeLeft("Ended");
        return;
      }

      const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
      const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
      const seconds = Math.floor((distance % (1000 * 60)) / 1000);

      setTimeLeft(`${hours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`);
    };

    updateTimeLeft();
    const interval = setInterval(updateTimeLeft, 1000);

    return () => clearInterval(interval);
  }, [nft.auctionEnd]);

  const handleBidClick = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    // Handle bid functionality
    console.log(`Bidding on ${nft.title}`);
  };

  return (
    <div className="group bg-card/80 backdrop-blur-xl border border-border rounded-2xl overflow-hidden transition-all duration-700 hover:scale-[1.02] hover:border-gold/40 hover:shadow-luxury hover:bg-glass-dark hover:backdrop-blur-2xl shadow-lg hover:shadow-2xl hover:shadow-gold/20 flex flex-col h-full">
      {/* Art Image Container */}
      <Link to={`/nft/${nft.id}`} className="block">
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

          {/* Rarity Tag - Top Left */}
          <div className="absolute top-4 left-4">
            <div className="bg-gradient-to-r from-purple-600/90 to-pink-600/90 text-white border-none text-xs font-bold shadow-lg backdrop-blur-sm px-2 py-1 rounded-full">
              Rare
            </div>
          </div>


          {/* Countdown Timer - Bottom Center */}
          <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 w-4/5">
            <div className="bg-gradient-to-r from-red-500/95 to-orange-500/95 text-white border-red-500/50 font-bold shadow-lg backdrop-blur-sm px-3 py-2 rounded-lg flex items-center justify-center gap-2 w-full">
              <Clock className="w-4 h-4" />
              <span className="text-sm font-mono">{timeLeft}</span>
            </div>
          </div>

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
      </Link>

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
        <div className="flex items-center gap-1 text-muted-foreground group-hover:text-purple-400 transition-colors duration-300">
          <Heart className="w-4 h-4" />
          <span className="text-sm">{nft.likes}</span>
        </div>
      </div>

      {/* Card Content with Auction Info */}
      <div className="p-3 pt-0 flex flex-col flex-1 min-h-[200px]">
        <Link to={`/nft/${nft.id}`} className="block flex-1">
          <div className="flex items-start justify-between mb-4">
            <div className="flex-1">
              {/* Title with Serif Font */}
              <h3 className="font-serif text-sm font-bold text-card-foreground group-hover:text-purple-400 transition-colors duration-300 truncate mb-1">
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

          <div className="flex items-center justify-between mb-3">
            <div className="flex gap-4">
              <div>
                <p className="text-muted-foreground text-sm mb-1">Start Price</p>
                <p className="text-foreground font-bold text-sm font-mono">{nft.startPrice}</p>
              </div>
              <div>
                <p className="text-muted-foreground text-sm mb-1">Current Bid</p>
                <p className="text-gemstones-gold font-bold text-sm font-mono">{nft.currentBid}</p>
              </div>
            </div>
            {nft.rarityScore !== undefined && (
              <div className="text-right">
                <p className="text-muted-foreground text-sm mb-1">Rarity</p>
                <div className="flex items-center gap-1 justify-end">
                  <p className="text-platinum font-bold text-sm font-mono">{nft.rarityScore} / 1000</p>
                </div>
              </div>
            )}
          </div>
        </Link>

        {/* Bid Button */}
        <Button 
          onClick={handleBidClick}
          className="w-full bg-gradient-to-r from-gemstones-amethyst to-gemstones-pink-spinel hover:from-gemstones-pink-spinel hover:to-gemstones-amethyst text-white border-none shadow-platinum hover:shadow-platinum transition-all duration-300 hover:scale-105 font-semibold mt-auto"
        >
          <Gavel className="w-4 h-4 mr-2" />
          Place Bid
        </Button>
      </div>
    </div>
  );
};

export default AuctionNFTCard;