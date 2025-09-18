
import { TrendingUp, Users, Flame } from "lucide-react";
import CollectionCard from "@/components/CollectionCard";
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

const TrendingCollections = () => {
  const sevenDaysTrending = [
    {
      id: 1,
      name: "Cosmic Voyagers Collection",
      description: "Journey through space with this stellar collection",
      image: "https://images.unsplash.com/photo-1635776062127-d379bfcba9f8?w=400&h=400&fit=crop",
      verified: true,
      floorPrice: "2.1 XRP",
      items: 1250,
      volume24h: 456.0
    },
    {
      id: 2,
      name: "Digital Dreams Collection",
      description: "Surreal digital artworks from visionary creators",
      image: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=400&h=400&fit=crop",
      verified: true,
      floorPrice: "1.8 XRP",
      items: 890,
      volume24h: 324.0
    },
    {
      id: 3,
      name: "Neon Genesis Collection",
      description: "Cyberpunk-inspired neon art collection",
      image: "https://images.unsplash.com/photo-1617791160505-6f00504e3519?w=400&h=400&fit=crop",
      verified: false,
      honeycomb: true,
      floorPrice: "3.4 XRP",
      items: 2150,
      volume24h: 789.0
    },
    {
      id: 4,
      name: "Abstract Minds Collection",
      description: "Thought-provoking abstract digital compositions",
      image: "https://images.unsplash.com/photo-1634193295627-1cdddf751ebf?w=400&h=400&fit=crop",
      verified: true,
      opulStakable: true,
      floorPrice: "0.9 XRP",
      items: 675,
      volume24h: 187.5
    },
    {
      id: 5,
      name: "Ethereal Waves Collection",
      description: "Flowing digital art inspired by ocean waves",
      image: "https://images.unsplash.com/photo-1618556450991-2f1af64e8191?w=400&h=400&fit=crop",
      verified: true,
      featured: true,
      floorPrice: "4.2 XRP",
      items: 1820,
      volume24h: 952.0
    }
  ];

  const twentyFourHoursTrending = [
    {
      id: 6,
      name: "Quantum Leap Collection",
      description: "Exploring quantum mechanics through digital art",
      image: "https://images.unsplash.com/photo-1618005198919-d3d4b5a92ead?w=400&h=400&fit=crop",
      verified: true,
      featured: true,
      floorPrice: "5.7 XRP",
      items: 890,
      volume24h: 1230.0
    },
    {
      id: 7,
      name: "Cyber Punk Collection",
      description: "Dark futuristic cyberpunk aesthetic",
      image: "https://images.unsplash.com/photo-1635776062127-d379bfcba9f8?w=400&h=400&fit=crop",
      verified: false,
      honeycomb: true,
      floorPrice: "3.1 XRP",
      items: 650,
      volume24h: 890.0
    },
    {
      id: 8,
      name: "Future Vision Collection",
      description: "Visionary art depicting possible futures",
      image: "https://images.unsplash.com/photo-1617791160505-6f00504e3519?w=400&h=400&fit=crop",
      verified: true,
      opulStakable: true,
      floorPrice: "2.9 XRP",
      items: 1200,
      volume24h: 1560.0
    },
    {
      id: 9,
      name: "Digital Essence Collection",
      description: "Capturing the essence of digital existence",
      image: "https://images.unsplash.com/photo-1634193295627-1cdddf751ebf?w=400&h=400&fit=crop",
      verified: true,
      floorPrice: "1.5 XRP",
      items: 480,
      volume24h: 450.0
    }
  ];

  const renderCarousel = (collections: Array<{
    id: number;
    name: string;
    description: string;
    image: string;
    verified: boolean;
    featured?: boolean;
    honeycomb?: boolean;
    opulStakable?: boolean;
    floorPrice: string;
    items: number;
    volume24h: number;
  }>) => (
    <Carousel
      opts={{
        align: "start",
        loop: true,
      }}
      className="w-full"
    >
      <CarouselContent className="-ml-2 md:-ml-4">
        {collections.map((collection, index) => (
          <CarouselItem key={collection.id} className="pl-2 md:pl-4 basis-4/5 sm:basis-2/5 lg:basis-1/4 xl:basis-1/5">
              <div
                className="animate-fade-in scale-95"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <CollectionCard collection={collection} index={index} />
              </div>
          </CarouselItem>
        ))}
      </CarouselContent>
      <CarouselPrevious className="hidden md:flex" />
      <CarouselNext className="hidden md:flex" />
    </Carousel>
  );

  return (
    <section className="py-20 relative bg-black/10 backdrop-blur-sm">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          {/* Horizontal Icon + Title Layout */}
          <div className="flex items-center justify-center gap-3 mb-6">
            <div className="p-3 bg-gradient-to-r from-gemstones-amethyst to-gemstones-pink-spinel rounded-xl border border-gemstones-amethyst/30 backdrop-blur-sm">
              <Flame className="w-6 h-6 text-white" />
            </div>
            <h2 className="text-4xl lg:text-5xl font-elegant font-bold">
              <span className="text-platinum">Trending</span>{' '}
              <span className="bg-gradient-to-r from-gemstones-amethyst to-gemstones-pink-spinel bg-clip-text text-transparent">Collections</span>
            </h2>
          </div>
          
          <p className="text-gray-300 text-lg max-w-2xl mx-auto mb-12">
            Discover the hottest collections that are making waves in the NFT space
          </p>
        </div>

        <Tabs defaultValue="7days" className="w-full">
          <TabsList className="grid w-full grid-cols-2 mb-8 bg-black/20 backdrop-blur-sm border border-orange-400/20">
            <TabsTrigger 
              value="7days" 
              className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-orange-500/20 data-[state=active]:to-red-500/20 data-[state=active]:text-orange-400 data-[state=active]:border data-[state=active]:border-orange-400/30 text-gray-300 hover:text-orange-300 transition-all duration-300"
            >
              7 Days
            </TabsTrigger>
            <TabsTrigger 
              value="24hours" 
              className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-orange-500/20 data-[state=active]:to-red-500/20 data-[state=active]:text-orange-400 data-[state=active]:border data-[state=active]:border-orange-400/30 text-gray-300 hover:text-orange-300 transition-all duration-300"
            >
              24 Hours
            </TabsTrigger>
          </TabsList>
          
          <TabsContent value="7days" className="mt-0">
            {renderCarousel(sevenDaysTrending)}
          </TabsContent>
          
          <TabsContent value="24hours" className="mt-0">
            {renderCarousel(twentyFourHoursTrending)}
          </TabsContent>
        </Tabs>
      </div>
    </section>
  );
};

export default TrendingCollections;
