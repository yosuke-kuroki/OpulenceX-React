import { Clock, Gavel, Eye } from "lucide-react";
import AuctionNFTCard from "@/components/AuctionNFTCard";
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

const OngoingAuctions = () => {
  const expiring24Hours = [
    {
      id: 1,
      title: "Ethereal Landscapes #42",
      artist: "PixelMaster",
      startPrice: "3.0 XRP",
      currentBid: "5.2 XRP",
      image: "https://images.unsplash.com/photo-1618556450991-2f1af64e8191?w=400&h=400&fit=crop",
      likes: 1247,
      verified: true,
      auctionEnd: new Date(Date.now() + 18 * 60 * 60 * 1000) // 18 hours from now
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
      auctionEnd: new Date(Date.now() + 8 * 60 * 60 * 1000) // 8 hours from now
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
      auctionEnd: new Date(Date.now() + 12 * 60 * 60 * 1000) // 12 hours from now
    }
  ];

  const expiring7Days = [
    {
      id: 4,
      title: "Digital Renaissance",
      artist: "ArtVisioneer",
      startPrice: "3.0 XRP",
      currentBid: "4.5 XRP",
      image: "https://images.unsplash.com/photo-1617791160588-241658c0f566?w=400&h=400&fit=crop",
      likes: 1685,
      verified: true,
      auctionEnd: new Date(Date.now() + 4 * 24 * 60 * 60 * 1000) // 4 days from now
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
      auctionEnd: new Date(Date.now() + 6 * 24 * 60 * 60 * 1000) // 6 days from now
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
      auctionEnd: new Date(Date.now() + 5 * 24 * 60 * 60 * 1000) // 5 days from now
    }
  ];

  const renderCarousel = (items: typeof expiring24Hours) => (
    <Carousel
      opts={{
        align: "start",
        loop: true,
      }}
      className="w-full"
    >
      <CarouselContent className="-ml-2 md:-ml-4">
        {items.map((nft, index) => (
           <CarouselItem key={nft.id} className="pl-2 md:pl-4 basis-4/5 sm:basis-2/5 lg:basis-1/4 xl:basis-1/5">
             <div
               className="animate-fade-in h-full scale-90"
               style={{ animationDelay: `${index * 0.1}s` }}
             >
               <AuctionNFTCard nft={nft} />
             </div>
           </CarouselItem>
        ))}
      </CarouselContent>
      <CarouselPrevious className="hidden md:flex" />
      <CarouselNext className="hidden md:flex" />
    </Carousel>
  );

  return (
    <section className="py-10 relative">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          {/* Futuristic Header Design */}
          <div className="relative mb-8">
            {/* Top decorative line */}
            <div className="flex items-center justify-center mb-6">
              <div className="flex-1 h-px bg-gradient-to-r from-transparent via-yellow-400/50 to-transparent"></div>
              <div className="mx-4 p-3 bg-gradient-to-r from-yellow-500/20 to-orange-500/20 rounded-xl border border-yellow-400/30 backdrop-blur-sm">
                <Gavel className="w-6 h-6 text-yellow-400" />
              </div>
              <div className="flex-1 h-px bg-gradient-to-r from-transparent via-orange-400/50 to-transparent"></div>
            </div>
            
            {/* Main title */}
            <h2 className="text-4xl lg:text-5xl font-bold text-white mb-4">
              Ongoing <span className="bg-gradient-to-r from-yellow-400 to-orange-400 bg-clip-text text-transparent">Auctions</span>
            </h2>
            
            {/* Geometric separator */}
            <div className="flex items-center justify-center mb-4">
              <div className="w-2 h-2 bg-yellow-400 rounded-full animate-pulse"></div>
              <div className="w-16 h-px bg-gradient-to-r from-yellow-400 to-orange-400 mx-3"></div>
              <div className="w-1 h-1 bg-orange-400 rounded-full"></div>
              <div className="w-16 h-px bg-gradient-to-r from-orange-400 to-yellow-400 mx-3"></div>
              <div className="w-2 h-2 bg-yellow-400 rounded-full animate-pulse"></div>
            </div>
          </div>
          
          <p className="text-gray-300 text-lg max-w-2xl mx-auto">
            Place your bids on exclusive NFTs with live countdown timers
          </p>
        </div>

        <Tabs defaultValue="24hours" className="w-full">
          <TabsList className="grid w-full grid-cols-2 mb-8 bg-card/50 backdrop-blur-sm border border-yellow-400/20">
            <TabsTrigger 
              value="24hours" 
              className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-yellow-500/20 data-[state=active]:to-orange-500/20 data-[state=active]:text-yellow-400 data-[state=active]:border data-[state=active]:border-yellow-400/30 text-gray-300 hover:text-yellow-400 transition-all duration-300 flex items-center gap-2"
            >
              <Clock className="w-4 h-4" />
              Expires within 24 Hours
            </TabsTrigger>
            <TabsTrigger 
              value="7days" 
              className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-yellow-500/20 data-[state=active]:to-orange-500/20 data-[state=active]:text-yellow-400 data-[state=active]:border data-[state=active]:border-yellow-400/30 text-gray-300 hover:text-yellow-400 transition-all duration-300 flex items-center gap-2"
            >
              <Eye className="w-4 h-4" />
              Expires within 7 Days
            </TabsTrigger>
          </TabsList>
          
          <TabsContent value="24hours" className="mt-0">
            {renderCarousel(expiring24Hours)}
          </TabsContent>
          
          <TabsContent value="7days" className="mt-0">
            {renderCarousel(expiring7Days)}
          </TabsContent>
        </Tabs>
      </div>
    </section>
  );
};

export default OngoingAuctions;