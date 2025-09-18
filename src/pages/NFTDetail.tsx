import { useState } from "react";
import { useParams, Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { 
  ArrowLeft, 
  Heart, 
  Share2, 
  ExternalLink, 
  Clock, 
  Eye,
  Zap,
  ShoppingCart,
  User,
  Calendar,
  DollarSign,
  TrendingUp,
  Shield,
  RotateCcw,
  Flame,
  ArrowLeftRight,
  Gavel,
  UserCheck
} from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import CreateSwapModal from "@/components/CreateSwapModal";
import { NFTItem } from "@/hooks/useSwapManager";

const NFTDetail = () => {
  const { id } = useParams();
  const [isLiked, setIsLiked] = useState(false);
  const [selectedImage, setSelectedImage] = useState(0);
  const [isSwapModalOpen, setIsSwapModalOpen] = useState(false);

  // Mock NFT data - in a real app, this would be fetched based on the ID
  const nftData = {
    id: id || "1",
    title: "Cosmic Dreams #1",
    description: "A breathtaking digital artwork that captures the essence of cosmic exploration. This piece represents the infinite possibilities of space and the dreams that drive us to reach for the stars. Created using advanced digital techniques and inspired by real astronomical phenomena.",
    image: "https://images.unsplash.com/photo-1634193295627-1cdddf751ebf?w=800&h=800&fit=crop",
    images: [
      "https://images.unsplash.com/photo-1634193295627-1cdddf751ebf?w=800&h=800&fit=crop",
      "https://images.unsplash.com/photo-1635776062127-d379bfcba9f8?w=800&h=800&fit=crop",
      "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=800&h=800&fit=crop",
    ],
    artist: "ArtistX",
    artistImage: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=100&h=100&fit=crop",
    currentPrice: "2.5 XRP",
    usdPrice: "$4,850",
    collection: "Cosmic Collection",
    tokenId: "#1234",
    blockchain: "XRPL",
    contractAddress: "0x...1234",
    royalties: "5%",
    likes: 127,
    views: 1456,
    created: "2024-01-15",
    lastSale: "2.1 XRP",
    verified: true,
    traits: [
      { name: "Background", value: "Cosmic", rarity: "25%" },
      { name: "Color Scheme", value: "Purple-Blue", rarity: "15%" },
      { name: "Style", value: "Abstract", rarity: "30%" },
      { name: "Energy", value: "High", rarity: "10%" },
    ],
    priceHistory: [
      { date: "2024-01-20", price: "2.1 XRP" },
      { date: "2024-02-15", price: "2.3 XRP" },
      { date: "2024-03-10", price: "2.5 XRP" },
    ],
    activity: [
      { type: "List", price: "2.5 XRP", from: "ArtistX", date: "2024-03-10" },
      { type: "Sale", price: "2.1 XRP", from: "User123", to: "ArtistX", date: "2024-02-15" },
      { type: "Mint", price: "0 XRP", to: "ArtistX", date: "2024-01-15" },
    ]
  };

  return (
    <div className="min-h-screen bg-background text-foreground pt-[88px]">
      {/* Background overlays */}
      <div className="fixed inset-0 bg-gradient-to-br from-gemstones-amethyst/20 via-background to-gemstones-pink-spinel/10 -z-10" />
      
      <Header />
      
      <main className="container mx-auto px-4 py-8">

        {/* Main Content */}
        <div className="grid lg:grid-cols-2 gap-12 max-w-7xl mx-auto">
          {/* Left Column - Image Gallery */}
          <div className="space-y-6">
            {/* Main Image */}
            <div className="aspect-square bg-card/50 backdrop-blur-sm rounded-2xl overflow-hidden border border-gemstones-amethyst/30">
              <img 
                src={nftData.images[selectedImage]} 
                alt={nftData.title}
                className="w-full h-full object-cover"
              />
            </div>
            
            {/* Thumbnail Gallery */}
            {nftData.images.length > 1 && (
              <div className="flex gap-3">
                {nftData.images.map((image, index) => (
                  <button
                    key={index}
                    onClick={() => setSelectedImage(index)}
                    className={`w-20 h-20 rounded-lg overflow-hidden border-2 transition-all duration-300 ${
                      selectedImage === index 
                        ? 'border-gemstones-amethyst' 
                        : 'border-border hover:border-gemstones-amethyst/50'
                    }`}
                  >
                    <img 
                      src={image} 
                      alt={`${nftData.title} view ${index + 1}`}
                      className="w-full h-full object-cover"
                    />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Right Column - NFT Details */}
          <div className="space-y-8">
            {/* Header Info */}
            <div className="space-y-4">
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <Link 
                  to={`/collection/${nftData.id}`} 
                  className="text-muted-foreground hover:text-gemstones-amethyst transition-colors duration-300 font-medium"
                >
                  {nftData.collection}
                </Link>
                <span>•</span>
                <span>{nftData.tokenId}</span>
              </div>
              
              <div className="flex items-center justify-between">
                <h1 className="text-4xl font-bold text-platinum">{nftData.title}</h1>
                <div className="flex items-center gap-2">
                  <button className="p-2 rounded-full hover:bg-muted/50 transition-colors group">
                    <RotateCcw className="w-5 h-5 text-muted-foreground group-hover:text-gemstones-amethyst" />
                  </button>
                  <button className="p-2 rounded-full hover:bg-muted/50 transition-colors group">
                    <Flame className="w-5 h-5 text-muted-foreground group-hover:text-gemstones-ruby" />
                  </button>
                </div>
              </div>
              
              {/* Artist Info */}
              <div className="flex items-center gap-3">
                <img 
                  src={nftData.artistImage} 
                  alt={nftData.artist}
                  className="w-12 h-12 rounded-full border-2 border-gemstones-amethyst/30"
                />
                <div>
                  <p className="text-muted-foreground text-sm">Created by</p>
                  <div className="flex items-center gap-2">
                    <span className="text-foreground font-semibold">{nftData.artist}</span>
                    {nftData.verified && <Shield className="w-4 h-4 text-gemstones-gold" />}
                  </div>
                </div>
              </div>

              {/* Stats */}
              <div className="flex items-center gap-6 text-sm text-muted-foreground">
                <div className="flex items-center gap-1">
                  <Eye className="w-4 h-4" />
                  <span>{nftData.views} views</span>
                </div>
                <div className="flex items-center gap-1">
                  <Heart className="w-4 h-4" />
                  <span>{nftData.likes} likes</span>
                </div>
              </div>
            </div>

            {/* Price Section */}
            <Card className="bg-card/50 backdrop-blur-sm border-gemstones-amethyst/30 p-6">
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-muted-foreground">Current Price</span>
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => setIsLiked(!isLiked)}
                      className="p-2 rounded-full hover:bg-muted/50 transition-colors"
                    >
                      <Heart className={`w-5 h-5 ${isLiked ? 'fill-red-500 text-red-500' : 'text-muted-foreground'}`} />
                    </button>
                    <button className="p-2 rounded-full hover:bg-muted/50 transition-colors">
                      <Share2 className="w-5 h-5 text-muted-foreground" />
                    </button>
                  </div>
                </div>
                
                <div className="space-y-1">
                  <div className="text-3xl font-bold text-foreground">{nftData.currentPrice}</div>
                  <div className="text-muted-foreground">{nftData.usdPrice}</div>
                </div>

                <div className="space-y-3">
                  <Button className="w-full bg-gradient-to-r from-gemstones-amethyst to-gemstones-pink-spinel hover:from-gemstones-pink-spinel hover:to-gemstones-amethyst text-white font-semibold transition-all duration-300 hover:scale-105 shadow-platinum hover:shadow-luxury">
                    <ShoppingCart className="w-4 h-4 mr-2" />
                    Buy Now
                  </Button>
                  <div className="grid grid-cols-2 gap-3">
                    <Button variant="outline" className="border-border text-foreground hover:bg-muted/50 hover:text-gemstones-platinum">
                      <Zap className="w-4 h-4 mr-2" />
                      Make Offer
                    </Button>
                    <Button variant="outline" className="border-border text-foreground hover:bg-muted/50 hover:text-gemstones-platinum">
                      <Gavel className="w-4 h-4 mr-2" />
                      Open Auction
                    </Button>
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <Button variant="outline" className="border-border text-foreground hover:bg-muted/50 hover:text-gemstones-platinum">
                      <User className="w-4 h-4 mr-2" />
                      Contact Owner
                    </Button>
                    <Button variant="outline" className="border-border text-foreground hover:bg-muted/50 hover:text-gemstones-platinum">
                      <RotateCcw className="w-4 h-4 mr-2" />
                      Transfer
                    </Button>
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <Button variant="outline" className="border-border text-foreground hover:bg-muted/50 hover:text-gemstones-platinum">
                      <UserCheck className="w-4 h-4 mr-2" />
                      Whitelist
                    </Button>
                    <Button 
                      onClick={() => setIsSwapModalOpen(true)}
                      className="bg-gradient-to-r from-gemstones-sapphire to-teal-500 hover:from-teal-500 hover:to-gemstones-sapphire text-white border-none transition-all duration-300 hover:scale-105 shadow-platinum hover:shadow-platinum font-semibold"
                    >
                      <ArrowLeftRight className="w-4 h-4 mr-2" />
                      Offer Swap
                    </Button>
                  </div>
                </div>
              </div>
            </Card>

            {/* Quick Info */}
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-muted/30 backdrop-blur-sm rounded-lg p-4">
                <div className="text-muted-foreground text-sm mb-1">Last Sale</div>
                <div className="text-foreground font-semibold">{nftData.lastSale}</div>
              </div>
              <div className="bg-muted/30 backdrop-blur-sm rounded-lg p-4">
                <div className="text-muted-foreground text-sm mb-1">Royalties</div>
                <div className="text-foreground font-semibold">{nftData.royalties}</div>
              </div>
            </div>
          </div>
        </div>

        {/* Tabs Section */}
        <div className="mt-16 max-w-7xl mx-auto">
          <Tabs defaultValue="details" className="w-full">
            <TabsList className="grid w-full grid-cols-4 bg-card/50 backdrop-blur-sm border border-gemstones-amethyst/30">
              <TabsTrigger value="details" className="data-[state=active]:bg-gemstones-amethyst data-[state=active]:text-white">Details</TabsTrigger>
              <TabsTrigger value="traits" className="data-[state=active]:bg-gemstones-amethyst data-[state=active]:text-white">Traits</TabsTrigger>
              <TabsTrigger value="activity" className="data-[state=active]:bg-gemstones-amethyst data-[state=active]:text-white">Activity</TabsTrigger>
              <TabsTrigger value="history" className="data-[state=active]:bg-gemstones-amethyst data-[state=active]:text-white">Price History</TabsTrigger>
            </TabsList>
            
            <TabsContent value="details" className="mt-6">
              <Card className="bg-card/30 backdrop-blur-sm border-gemstones-amethyst/30 p-6">
                <h3 className="text-xl font-semibold text-foreground mb-4">Description</h3>
                <p className="text-muted-foreground leading-relaxed mb-6">{nftData.description}</p>
                
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-3">
                    <h4 className="font-semibold text-foreground">Details</h4>
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Contract Address</span>
                        <span className="text-foreground font-mono">{nftData.contractAddress}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Token ID</span>
                        <span className="text-foreground">{nftData.tokenId}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Blockchain</span>
                        <span className="text-foreground">{nftData.blockchain}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Created</span>
                        <span className="text-foreground">{nftData.created}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </Card>
            </TabsContent>
            
            <TabsContent value="traits" className="mt-6">
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                {nftData.traits.map((trait, index) => (
                  <Card key={index} className="bg-card/30 backdrop-blur-sm border-gemstones-amethyst/30 p-4 text-center">
                    <div className="text-muted-foreground text-sm mb-1">{trait.name}</div>
                    <div className="text-foreground font-semibold mb-2">{trait.value}</div>
                    <Badge variant="secondary" className="bg-muted text-muted-foreground">
                      {trait.rarity} rare
                    </Badge>
                  </Card>
                ))}
              </div>
            </TabsContent>
            
            <TabsContent value="activity" className="mt-6">
              <Card className="bg-card/30 backdrop-blur-sm border-gemstones-amethyst/30">
                <div className="p-6">
                  <h3 className="text-xl font-semibold text-foreground mb-4">Activity</h3>
                  <div className="space-y-4">
                    {nftData.activity.map((item, index) => (
                      <div key={index} className="flex items-center justify-between p-4 bg-muted/30 backdrop-blur-sm rounded-lg">
                        <div className="flex items-center gap-3">
                          <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                            item.type === 'Sale' ? 'bg-gemstones-emerald/20 text-gemstones-emerald' :
                            item.type === 'List' ? 'bg-gemstones-sapphire/20 text-gemstones-sapphire' :
                            'bg-gemstones-gold/20 text-gemstones-gold'
                          }`}>
                            {item.type === 'Sale' ? <TrendingUp className="w-4 h-4" /> :
                             item.type === 'List' ? <DollarSign className="w-4 h-4" /> :
                             <Zap className="w-4 h-4" />}
                          </div>
                          <div>
                            <div className="text-foreground font-medium">{item.type}</div>
                            <div className="text-muted-foreground text-sm">{item.date}</div>
                          </div>
                        </div>
                        <div className="text-right">
                          <div className="text-foreground font-semibold">{item.price}</div>
                          <div className="text-muted-foreground text-sm">
                            {item.from && item.to ? `${item.from} → ${item.to}` : 
                             item.to || item.from}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </Card>
            </TabsContent>
            
            <TabsContent value="history" className="mt-6">
              <Card className="bg-card/30 backdrop-blur-sm border-gemstones-amethyst/30 p-6">
                <h3 className="text-xl font-semibold text-foreground mb-4">Price History</h3>
                <div className="space-y-3">
                  {nftData.priceHistory.map((item, index) => (
                    <div key={index} className="flex items-center justify-between p-3 bg-muted/30 backdrop-blur-sm rounded-lg">
                      <span className="text-muted-foreground">{item.date}</span>
                      <span className="text-foreground font-semibold">{item.price}</span>
                    </div>
                  ))}
                </div>
              </Card>
            </TabsContent>
          </Tabs>
        </div>
      </main>

      <Footer />
      
      <CreateSwapModal 
        isOpen={isSwapModalOpen} 
        onClose={() => setIsSwapModalOpen(false)} 
      />
    </div>
  );
};

export default NFTDetail;