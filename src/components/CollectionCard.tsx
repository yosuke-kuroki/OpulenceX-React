import { Link } from "react-router-dom";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { 
  Eye,
  TrendingUp, 
  TrendingDown,
  Star,
  CheckCircle,
  Hexagon,
  Coins
} from "lucide-react";

interface Collection {
  id: number;
  name: string;
  description: string;
  image: string;
  floorPrice: string;
  items: number;
  volume24h: number;
  featured?: boolean;
  verified?: boolean;
  honeycomb?: boolean;
  opulStakable?: boolean;
}

interface CollectionCardProps {
  collection: Collection;
  index?: number;
  viewMode?: "grid" | "list";
}

const CollectionCard = ({ collection, index = 0, viewMode = "grid" }: CollectionCardProps) => {
  const getStatusBadge = (collection: Collection) => {
    const badges = [];
    
    if (collection.featured) {
      badges.push(
        <div key="featured" className="w-8 h-8 bg-purple-500/20 text-purple-500 border border-purple-500/30 rounded-full flex items-center justify-center">
          <Star className="w-4 h-4" />
        </div>
      );
    }
    
    if (collection.verified) {
      badges.push(
        <div key="verified" className="w-8 h-8 bg-green-500/20 text-green-500 border border-green-500/30 rounded-full flex items-center justify-center">
          <CheckCircle className="w-4 h-4" />
        </div>
      );
    }
    
    if (collection.honeycomb) {
      badges.push(
        <div key="honeycomb" className="w-8 h-8 bg-yellow-500/20 text-yellow-500 border border-yellow-500/30 rounded-full flex items-center justify-center">
          <Hexagon className="w-4 h-4" />
        </div>
      );
    }
    
    if (collection.opulStakable) {
      badges.push(
        <div key="opul" className="w-8 h-8 bg-blue-500/20 text-blue-500 border border-blue-500/30 rounded-full flex items-center justify-center">
          <Coins className="w-4 h-4" />
        </div>
      );
    }
    
    return badges;
  };

  return (
    <Link 
      to={`/collection/${collection.id}`}
      className="block"
    >
      <Card 
        className="bg-card/50 backdrop-blur-xl border-border hover:border-gemstones-amethyst/30 transition-all duration-500 hover:scale-105 hover:shadow-luxury group overflow-hidden cursor-pointer"
        style={{ animationDelay: `${index * 0.1}s` }}
      >
        <div className={`${viewMode === "list" ? "flex gap-6" : ""}`}>
          {/* Collection Image */}
          <div className={`relative overflow-hidden ${viewMode === "list" ? "w-40 h-40 flex-shrink-0" : "aspect-square"}`}>
            <img 
              src={collection.image}
              alt={collection.name}
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>

            {/* Quick View Button */}
            <div className="absolute bottom-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
              <Button variant="ghost" size="sm" className="w-12 h-12 p-0 bg-white/20 hover:bg-white/30 backdrop-blur-sm rounded-full border border-white/30">
                <Eye className="w-5 h-5 text-white" />
              </Button>
            </div>
          </div>

          {/* Badge Row */}
          <div className="flex items-center justify-between px-3 py-2 min-h-[3rem]">
            <div className="flex items-center gap-2">
              {getStatusBadge(collection)}
            </div>
          </div>

          {/* Collection Info */}
          <CardContent className={`${viewMode === "list" ? "flex-1 py-3" : "p-3 pt-0"}`}>
            <div className="space-y-2">
              <div>
                <h3 className="font-serif text-sm font-bold text-card-foreground group-hover:text-gemstones-amethyst transition-colors duration-300 mb-1 line-clamp-1">
                  {collection.name}
                </h3>
                <p className="text-muted-foreground text-xs line-clamp-1">
                  {collection.description}
                </p>
              </div>

              <div className="grid grid-cols-3 gap-1.5 text-center">
                <div>
                  <p className="text-xs text-muted-foreground font-medium mb-0.5">Floor</p>
                  <p className="font-semibold text-gemstones-amethyst text-sm font-mono truncate">
                    {collection.floorPrice}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-muted-foreground font-medium mb-0.5">Items</p>
                  <p className="font-semibold text-foreground text-sm font-mono truncate">
                    {collection.items}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-muted-foreground font-medium mb-0.5">24h Vol</p>
                  <div className="flex items-center justify-center gap-1">
                    {collection.volume24h > 0 ? (
                      <TrendingUp className="w-3 h-3 text-green-400 flex-shrink-0" />
                    ) : (
                      <TrendingDown className="w-3 h-3 text-red-400 flex-shrink-0" />
                    )}
                    <p className="font-semibold text-foreground text-sm font-mono truncate">
                      {collection.volume24h > 0 ? `$${collection.volume24h}` : "$0"}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </div>
      </Card>
    </Link>
  );
};

export default CollectionCard;