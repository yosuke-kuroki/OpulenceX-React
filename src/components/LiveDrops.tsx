import { useState, useEffect } from "react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { 
  Clock, 
  Zap, 
  Star, 
  Users, 
  Calendar,
  Bell,
  Play,
  ArrowRight,
  CheckCircle
} from "lucide-react";

interface CountdownProps {
  targetDate: Date;
  onComplete?: () => void;
}

const CountdownTimer = ({ targetDate, onComplete }: CountdownProps) => {
  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0
  });

  useEffect(() => {
    const timer = setInterval(() => {
      const now = new Date().getTime();
      const target = targetDate.getTime();
      const difference = target - now;

      if (difference > 0) {
        setTimeLeft({
          days: Math.floor(difference / (1000 * 60 * 60 * 24)),
          hours: Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
          minutes: Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60)),
          seconds: Math.floor((difference % (1000 * 60)) / 1000)
        });
      } else {
        setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0 });
        onComplete?.();
      }
    }, 1000);

    return () => clearInterval(timer);
  }, [targetDate, onComplete]);

  // Calculate total hours remaining for dynamic border colors
  const totalHours = (timeLeft.days * 24) + timeLeft.hours;
  
  // Determine border color based on time remaining
  const getBorderClass = () => {
    if (totalHours < 1) return "border-gemstones-ruby";
    if (totalHours < 24) return "border-gemstones-gold";
    return "border-gold/20";
  };

  return (
    <div className="grid grid-cols-4 gap-2 text-center">
      {[
        { label: "Days", value: timeLeft.days },
        { label: "Hours", value: timeLeft.hours },
        { label: "Minutes", value: timeLeft.minutes },
        { label: "Seconds", value: timeLeft.seconds }
      ].map((unit) => (
        <div key={unit.label} className={`bg-background/50 backdrop-blur-sm rounded-lg p-2 border ${getBorderClass()}`}>
          <div className="text-lg font-bold text-gold font-mono">
            {unit.value.toString().padStart(2, '0')}
          </div>
          <div className="text-xs text-muted-foreground">{unit.label}</div>
        </div>
      ))}
    </div>
  );
};

const LiveDrops = () => {
  const upcomingDrops = [
    {
      id: 1,
      title: "Genesis Collection",
      artist: "Alexandra Chen",
      artistAvatar: "https://images.unsplash.com/photo-1494790108755-2616b612b47c?w=50&h=50&fit=crop&crop=face",
      preview: "https://images.unsplash.com/photo-1634193295627-1cdddf751ebf?w=400&h=400&fit=crop",
      dropDate: new Date(Date.now() + 2 * 24 * 60 * 60 * 1000), // 2 days from now
      totalPieces: 100,
      startingPrice: "0.5 XRP",
      category: "Digital Art",
      status: "upcoming",
      verified: true,
      exclusive: true
    },
    {
      id: 2,
      title: "Cyber Dreams",
      artist: "Marcus Rivera",
      artistAvatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=50&h=50&fit=crop&crop=face",
      preview: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=400&h=400&fit=crop",
      dropDate: new Date(Date.now() + 5 * 24 * 60 * 60 * 1000), // 5 days from now
      totalPieces: 250,
      startingPrice: "0.3 XRP",
      category: "Abstract",
      status: "upcoming",
      verified: true,
      exclusive: false
    },
    {
      id: 3,
      title: "Neon Futures",
      artist: "Luna Martinez",
      artistAvatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=50&h=50&fit=crop&crop=face",
      preview: "https://images.unsplash.com/photo-1635776062127-d379bfcba9f8?w=400&h=400&fit=crop",
      dropDate: new Date(Date.now() + 60 * 60 * 1000), // 1 hour from now
      totalPieces: 50,
      startingPrice: "1.2 XRP",
      category: "Cyberpunk",
      status: "live-soon",
      verified: true,
      exclusive: true
    }
  ];

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "live-soon":
        return (
          <Badge className="bg-red-500/80 text-red-100 border-red-500/70 backdrop-blur-lg animate-pulse">
            <Zap className="w-3 h-3 mr-1" />
            Live Soon
          </Badge>
        );
      case "upcoming":
        return (
          <Badge className="bg-blue-500/80 text-blue-100 border-blue-500/70 backdrop-blur-lg">
            <Clock className="w-3 h-3 mr-1" />
            Upcoming
          </Badge>
        );
      default:
        return null;
    }
  };

  return (
    <section className="pt-8 pb-20 relative" id="drops">
      {/* Background Effects */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-gemstones-sapphire/5 to-transparent"></div>
      <div className="absolute top-10 right-1/4 w-40 h-40 bg-gemstones-amethyst/10 rounded-full blur-3xl animate-pulse"></div>
      <div className="absolute bottom-10 left-1/4 w-32 h-32 bg-gemstones-pink-spinel/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }}></div>

      <div className="container mx-auto px-4 relative z-10">
        {/* Header */}
        <div className="text-center mb-8">
          {/* Horizontal Icon + Title Layout */}
          <div className="flex items-center justify-center gap-3 mb-6">
            <div className="p-3 bg-gradient-to-r from-gemstones-amethyst to-gemstones-pink-spinel rounded-xl border border-gemstones-amethyst/30 backdrop-blur-sm animate-pulse">
              <Zap className="w-6 h-6 text-white" />
            </div>
            <h2 className="text-4xl lg:text-5xl font-elegant font-bold">
              <span className="text-platinum">Exclusive</span>{' '}
              <span className="bg-gradient-to-r from-gemstones-amethyst to-gemstones-pink-spinel bg-clip-text text-transparent">Live Mints</span>
            </h2>
          </div>
          
          <p className="text-muted-foreground text-lg max-w-3xl mx-auto leading-relaxed">
            Don't miss out on limited edition releases from verified artists. Set your reminders and be ready for the drop.
          </p>
        </div>

        {/* Upcoming Drops Carousel */}
        <div className="relative">
          <Carousel
            opts={{
              align: "start",
              loop: true,
            }}
            className="w-full"
          >
            <CarouselContent className="-ml-2 md:-ml-4">
              {upcomingDrops.map((drop, index) => (
                <CarouselItem key={drop.id} className="pl-2 md:pl-4 md:basis-1/2 lg:basis-1/3">
                  <div className="scale-[0.88]">
                    <Card 
                      className="bg-card/50 backdrop-blur-xl border-border hover:border-gold/30 transition-all duration-500 hover:scale-105 hover:shadow-luxury group overflow-hidden"
                      style={{ animationDelay: `${index * 0.1}s` }}
                    >
                      <CardHeader className="relative p-0">
                        {/* Preview Image */}
                        <div className="relative overflow-hidden h-48">
                          <img 
                            src={drop.preview}
                            alt={drop.title}
                            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                          />
                          {/* Overlay */}
                          <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                          
                          {/* Status Badge */}
                          <div className="absolute top-4 left-4">
                            {getStatusBadge(drop.status)}
                          </div>

                          {/* Exclusive Badge */}
                          {drop.exclusive && (
                            <div className="absolute top-4 right-4">
                              <Badge className="bg-yellow-500/80 text-yellow-100 border-yellow-500/70 backdrop-blur-lg">
                                <Star className="w-3 h-3 mr-1" />
                                Exclusive
                              </Badge>
                            </div>
                          )}
                        </div>

                        {/* Content */}
                        <div className="p-6">
                          {/* Collection Info */}
                          <div className="mb-4">
                            <h3 className="font-serif text-lg font-bold group-hover:text-gold transition-colors duration-300 truncate">
                              {drop.title}
                            </h3>
                            <div className="flex items-center gap-2 mt-1 min-w-0">
                              <img 
                                src={drop.artistAvatar}
                                alt={drop.artist}
                                className="w-5 h-5 rounded-full object-cover border border-gold/30"
                              />
                              <p className="text-sm text-muted-foreground truncate">by {drop.artist}</p>
                              {drop.verified && (
                                <CheckCircle className="w-4 h-4 text-emerald-400 animate-pulse" />
                              )}
                            </div>
                          </div>

                          {/* Countdown Timer */}
                          <div className="mb-4">
                            <div className="flex items-center gap-2 mb-3">
                              <Clock className="w-4 h-4 text-gold" />
                              <span className="text-sm font-medium text-foreground">Time Remaining Until Event</span>
                            </div>
                            <CountdownTimer targetDate={drop.dropDate} />
                          </div>

                          {/* Drop Details */}
                          <div className="space-y-2 mb-4 text-sm">
                            <div className="flex justify-between">
                              <span className="text-muted-foreground">Pieces:</span>
                              <span className="text-foreground font-medium">{drop.totalPieces}</span>
                            </div>
                            <div className="flex justify-between">
                              <span className="text-muted-foreground">Starting Price:</span>
                              <span className="text-gold font-medium">{drop.startingPrice}</span>
                            </div>
                            <div className="flex justify-between">
                              <span className="text-muted-foreground">Category:</span>
                              <span className="text-foreground font-medium">{drop.category}</span>
                            </div>
                          </div>

                          {/* Action Buttons */}
                          <div className="flex gap-2">
                            <Button 
                              className="flex-1 bg-gradient-to-r from-gemstones-amethyst to-gemstones-pink-spinel hover:from-gemstones-pink-spinel hover:to-gemstones-amethyst text-white border-none transition-all duration-300 hover:scale-105 shadow-platinum hover:shadow-platinum font-semibold"
                              size="sm"
                            >
                              <Bell className="w-4 h-4 mr-1" />
                              Notify Me
                            </Button>
                            <Button 
                              variant="outline" 
                              size="sm"
                              className="border-gold/30 text-gold hover:bg-gold/10 hover:border-gold hover:text-white"
                            >
                              <Calendar className="w-4 h-4" />
                            </Button>
                          </div>
                        </div>
                      </CardHeader>
                    </Card>
                  </div>
                </CarouselItem>
              ))}
            </CarouselContent>
            <CarouselPrevious className="left-0 border-gold/30 text-gold hover:bg-gold/10" />
            <CarouselNext className="right-0 border-gold/30 text-gold hover:bg-gold/10" />
          </Carousel>
        </div>

        {/* View All Drops */}
        <div className="text-center mt-16">
          <Button 
            variant="outline" 
            className="border-gold/30 text-gold hover:bg-gold/10 hover:border-gold px-8 py-3"
          >
            <Users className="w-4 h-4 mr-2" />
            View All Upcoming Drops
            <ArrowRight className="w-4 h-4 ml-2" />
          </Button>
        </div>
      </div>
    </section>
  );
};

export default LiveDrops;