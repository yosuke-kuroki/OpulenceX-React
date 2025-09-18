import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import RankBadge from "@/components/RankBadge";
import CollectionCard from "@/components/CollectionCard";
import { useAchievements } from "@/hooks/useAchievements";
import { useFavorites } from "@/hooks/useFavorites";
import { useWallet } from "@/hooks/useWallet";
import { toast } from "@/hooks/use-toast";
import { 
  Shield, 
  Star, 
  Award, 
  Users, 
  TrendingUp, 
  Palette,
  Crown,
  Heart,
  Share2,
  Edit,
  Calendar,
  MapPin,
  Link as LinkIcon,
  Instagram,
  Twitter,
  Globe,
  Copy,
  ExternalLink,
  UserPlus
} from "lucide-react";
import { useNavigate, useParams } from "react-router-dom";

const Profile = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  const { getAchievementStats } = useAchievements();
  const { favoriteCount } = useFavorites();
  const { rank: currentRank } = getAchievementStats();
  const { isConnected, walletAddress, balance, formatBalance, isOwner } = useWallet();
  
  // Check if this is the connected user's profile
  const isOwnProfile = !id || (isConnected && isOwner(id));

  // Copy to clipboard function
  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    toast({
      title: "Copied to clipboard",
      description: "Wallet address copied successfully",
    });
  };

  // Mock user data - in a real app, this would be fetched based on the user ID or use connected wallet data
  const user = {
    id: id || "1",
    name: isOwnProfile && isConnected ? `User ${walletAddress?.slice(-6)}` : "Alexandra Chen",
    username: isOwnProfile && isConnected ? `@${walletAddress?.slice(-8)}` : "@alexchen_art",
    avatar: "https://images.unsplash.com/photo-1494790108755-2616b612b47c?w=200&h=200&fit=crop&crop=face",
    coverImage: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=1200&h=400&fit=crop",
    bio: isOwnProfile && isConnected 
      ? `XRPL collector and creator. Connected wallet: ${walletAddress}` 
      : "Digital artist exploring the intersection of surrealism and technology. Creating immersive experiences that challenge perception.",
    verified: isOwnProfile && isConnected ? true : true,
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
    walletAddress: isOwnProfile && isConnected ? walletAddress! : "rAlexandra...ChenArt45",
    issued: 12,
    owned: isOwnProfile && isConnected ? 234 : 234,
    followers: "45.2K",
    following: "892",
    artworks: "156",
    collected: "2847",
    totalValue: isOwnProfile && isConnected ? `${formatBalance(balance)} XRP` : "1,247 XRP",
    stakeRewards: "89.12 XRP"
  };

  const createdCollections = [
    {
      id: 1,
      name: "Digital Dreams Collection",
      description: "A surreal journey through digital landscapes and abstract visions",
      image: "https://images.unsplash.com/photo-1634193295627-1cdddf751ebf?w=400&h=400&fit=crop",
      verified: true,
      featured: true,
      floorPrice: "8.5 XRP",
      items: 50,
      volume24h: 234.67
    },
    {
      id: 2,
      name: "Neon Reflections Series",
      description: "Vibrant neon-inspired artworks exploring modern urban aesthetics",
      image: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=400&h=400&fit=crop",
      verified: true,
      honeycomb: true,
      floorPrice: "12.3 XRP",
      items: 35,
      volume24h: 189.45
    },
    {
      id: 3,
      name: "Abstract Thoughts",
      description: "Experimental collection pushing the boundaries of digital art",
      image: "https://images.unsplash.com/photo-1635776062127-d379bfcba9f8?w=400&h=400&fit=crop",
      verified: true,
      opulStakable: true,
      floorPrice: "15.7 XRP",
      items: 28,
      volume24h: 312.89
    },
    {
      id: 4,
      name: "Ethereal Visions",
      description: "Mystical artworks inspired by dreams and imagination",
      image: "https://images.unsplash.com/photo-1617791160505-6f00504e3519?w=400&h=400&fit=crop",
      verified: true,
      featured: true,
      honeycomb: true,
      floorPrice: "18.9 XRP",
      items: 42,
      volume24h: 445.23
    }
  ];


  return (
    <div className="min-h-screen bg-background pt-[88px]">
      <Header />
      {/* Background Effects */}
      <div className="absolute inset-0 bg-gradient-to-r from-gold/5 via-transparent to-opalescent/5"></div>
      <div className="absolute top-20 left-1/4 w-32 h-32 bg-gold/10 rounded-full blur-3xl animate-pulse"></div>
      <div className="absolute bottom-20 right-1/4 w-40 h-40 bg-opalescent/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }}></div>

      <div className="container mx-auto px-4 py-8 relative z-10">

        {/* Enhanced Profile Header */}
        <div className="relative mb-12">
          {/* Profile Info Card */}
          <Card className="relative bg-gradient-to-br from-card/80 via-card/60 to-card/40 backdrop-blur-xl border-2 border-gold/20 shadow-2xl overflow-hidden">
            {/* Cover Image Background */}
            <div 
              className="absolute inset-0 bg-cover bg-center bg-no-repeat"
              style={{ backgroundImage: `url(${user.coverImage})` }}
            />
            {/* Gradient Overlay */}
            <div className="absolute inset-0 bg-gradient-to-b from-transparent from-20% via-background/60 to-background/95" />
            <CardHeader className="pb-8 relative z-10">
              <div className="flex flex-col lg:flex-row lg:items-end gap-8">
                {/* Avatar and Basic Info */}
                <div className="relative flex flex-col sm:flex-row items-center sm:items-end gap-4 sm:gap-6 text-center sm:text-left">
                  <div className="relative flex-shrink-0">
                    <img 
                      src={user.avatar} 
                      alt={user.name}
                      className="w-20 h-20 sm:w-32 sm:h-32 rounded-2xl object-cover border-4 border-background shadow-2xl"
                    />
                    {user.verified && (
                      <div className="absolute -bottom-1 -right-1 sm:-bottom-2 sm:-right-2 p-1.5 sm:p-2 bg-green-500 rounded-full border-2 sm:border-4 border-background">
                        <Shield className="w-3 h-3 sm:w-4 sm:h-4 text-white" />
                      </div>
                    )}
                  </div>
                  
                  <div className="pb-0 sm:pb-4 flex-1">
                    <div className="flex flex-col sm:flex-row items-center sm:items-center gap-2 sm:gap-3 mb-3">
                      <h1 className="text-2xl sm:text-3xl font-bold text-foreground font-elegant drop-shadow-sm">{user.name}</h1>
                      <RankBadge rank={currentRank} size="large" className="shadow-lg backdrop-blur-sm" />
                    </div>
                    <div className="bg-background/80 backdrop-blur-sm rounded-lg px-3 py-2 mb-4">
                      <p className="text-foreground/90 text-base sm:text-lg font-medium mb-2">{user.username}</p>
                      <p className="text-foreground/80 max-w-2xl leading-relaxed text-sm sm:text-base">{user.bio}</p>
                    </div>
                    
                    <div className="flex flex-wrap justify-center sm:justify-start items-center gap-4 sm:gap-6 text-xs sm:text-sm bg-background/60 backdrop-blur-sm rounded-lg px-3 py-2 mb-4">
                      <div className="flex items-center gap-1 text-foreground/80">
                        <MapPin className="w-3 h-3 sm:w-4 sm:h-4" />
                        <span className="font-medium">{user.location}</span>
                      </div>
                      <div className="flex items-center gap-1 text-foreground/80">
                        <Calendar className="w-3 h-3 sm:w-4 sm:h-4" />
                        <span className="font-medium">Joined {user.joinDate}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <LinkIcon className="w-3 h-3 sm:w-4 sm:h-4 text-gold" />
                        <a href={user.website} className="text-gold hover:text-gold-muted transition-colors font-medium">
                          {user.website.replace('https://', '')}
                        </a>
                      </div>
                    </div>

                    <div className="flex justify-center sm:justify-start items-center gap-3 sm:gap-4">
                      <a href={`https://twitter.com/${user.social.twitter.replace('@', '')}`} className="text-foreground/70 hover:text-blue-400 transition-colors p-2 bg-background/50 rounded-lg hover:bg-background/70">
                        <Twitter className="w-4 h-4 sm:w-5 sm:h-5" />
                      </a>
                      <a href={`https://instagram.com/${user.social.instagram.replace('@', '')}`} className="text-foreground/70 hover:text-pink-400 transition-colors p-2 bg-background/50 rounded-lg hover:bg-background/70">
                        <Instagram className="w-4 h-4 sm:w-5 sm:h-5" />
                      </a>
                      <a href={user.website} className="text-foreground/70 hover:text-gold transition-colors p-2 bg-background/50 rounded-lg hover:bg-background/70">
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
                    {isOwnProfile && isConnected ? (
                      <Button 
                        className="bg-gradient-to-r from-blue-500 to-purple-500 hover:from-purple-500 hover:to-blue-500 text-white text-sm sm:text-base"
                        onClick={() => navigate('/profile/edit')}
                      >
                        <Edit className="w-4 h-4 mr-2" />
                        Edit Profile
                      </Button>
                    ) : (
                      <Button 
                        className="bg-gradient-to-r from-blue-500 to-purple-500 hover:from-purple-500 hover:to-blue-500 text-white text-sm sm:text-base"
                      >
                        <UserPlus className="w-4 h-4 mr-2" />
                        Follow
                      </Button>
                    )}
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
                          <span className="text-xs font-bold text-white">{userStats.artworks}</span>
                        </div>
                        <p className="text-xs text-foreground/80 font-medium">Artworks</p>
                      </div>

                      <div className="text-center group">
                        <div className="w-10 h-10 sm:w-12 sm:h-12 mx-auto mb-1 sm:mb-2 bg-gradient-to-br from-rose-400 to-pink-500 rounded-xl flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300">
                          <span className="text-xs font-bold text-white">{userStats.collected}</span>
                        </div>
                        <p className="text-xs text-foreground/80 font-medium">Collected</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </CardHeader>
          </Card>
        </div>

        {/* Tabs */}
        <Tabs defaultValue="created" className="w-full">
          <TabsList className="grid w-full grid-cols-4 bg-card/50 backdrop-blur-xl">
            <TabsTrigger value="created">Created</TabsTrigger>
            <TabsTrigger value="collected">Collected</TabsTrigger>
            <TabsTrigger value="favorited">Favorited</TabsTrigger>
            <TabsTrigger value="activity">Activity</TabsTrigger>
          </TabsList>

          <TabsContent value="created" className="mt-8">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {createdCollections.map((collection, index) => (
                <div
                  key={collection.id}
                  className="animate-fade-in"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <CollectionCard collection={collection} index={index} />
                </div>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="collected" className="mt-8">
            <div className="text-center py-20">
              <Palette className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
              <p className="text-muted-foreground">No collected items to display</p>
            </div>
          </TabsContent>

          <TabsContent value="favorited" className="mt-8">
            <div className="text-center py-20">
              <Heart className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
              <p className="text-muted-foreground">No favorited items to display</p>
            </div>
          </TabsContent>

          <TabsContent value="activity" className="mt-8">
            <div className="text-center py-20">
              <TrendingUp className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
              <p className="text-muted-foreground">No recent activity to display</p>
            </div>
          </TabsContent>
        </Tabs>
      </div>
      <Footer />
    </div>
  );
};

export default Profile;