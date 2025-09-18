import { useState, useMemo } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import AchievementCard from "@/components/AchievementCard";
import AchievementProgress from "@/components/AchievementProgress";
import RankBadge from "@/components/RankBadge";
import { useAchievements } from "@/hooks/useAchievements";
import { 
  Trophy, 
  Search, 
  Filter, 
  Crown, 
  Target, 
  TrendingUp,
  Palette,
  Heart,
  Gavel,
  ArrowRightLeft,
  Users,
  Coins,
  Star,
  Award
} from "lucide-react";

const categoryIcons = {
  creator: Palette,
  collector: Heart,
  auction: Gavel,
  trading: ArrowRightLeft,
  social: Users,
  staking: Coins,
};

export default function Achievements() {
  const { 
    achievements,
    getAchievementStats,
    getAchievementsByCategory,
    getEarnedAchievements,
    getNearCompletionAchievements
  } = useAchievements();

  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [statusFilter, setStatusFilter] = useState("all");
  const [sortBy, setSortBy] = useState("rarity");

  const stats = getAchievementStats();
  const nearCompletion = getNearCompletionAchievements();

  const filteredAndSortedAchievements = useMemo(() => {
    let filtered = getAchievementsByCategory(selectedCategory);

    // Apply search filter
    if (searchTerm) {
      filtered = filtered.filter(
        achievement =>
          achievement.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
          achievement.description.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    // Apply status filter
    if (statusFilter === "earned") {
      filtered = filtered.filter(a => a.earned);
    } else if (statusFilter === "in-progress") {
      filtered = filtered.filter(a => !a.earned && a.currentProgress > 0);
    } else if (statusFilter === "locked") {
      filtered = filtered.filter(a => !a.earned && a.currentProgress === 0);
    }

    // Apply sorting
    return filtered.sort((a, b) => {
      switch (sortBy) {
        case "rarity":
          return b.rarity - a.rarity;
        case "progress":
          return (b.currentProgress / b.requirement) - (a.currentProgress / a.requirement);
        case "points":
          return b.points - a.points;
        case "alphabetical":
          return a.title.localeCompare(b.title);
        case "date-earned":
          if (!a.earnedDate && !b.earnedDate) return 0;
          if (!a.earnedDate) return 1;
          if (!b.earnedDate) return -1;
          return new Date(b.earnedDate).getTime() - new Date(a.earnedDate).getTime();
        default:
          return 0;
      }
    });
  }, [getAchievementsByCategory, selectedCategory, searchTerm, statusFilter, sortBy]);

  const categories = [
    { value: "all", label: "All Categories", count: achievements.length },
    { value: "creator", label: "Creator", count: achievements.filter(a => a.category === "creator").length },
    { value: "collector", label: "Collector", count: achievements.filter(a => a.category === "collector").length },
    { value: "auction", label: "Auction", count: achievements.filter(a => a.category === "auction").length },
    { value: "trading", label: "Trading", count: achievements.filter(a => a.category === "trading").length },
    { value: "social", label: "Social", count: achievements.filter(a => a.category === "social").length },
    { value: "staking", label: "Staking", count: achievements.filter(a => a.category === "staking").length },
  ];

  return (
    <div className="min-h-screen bg-background text-foreground pt-[88px] pb-20 lg:pb-0">
      <Header />
      
      <main className="container mx-auto px-4 py-8 space-y-8">
        {/* Hero Section */}
        <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-card via-card/80 to-primary/5 border border-border/50 p-8">
          <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmQ3MDAiIGZpbGwtb3BhY2l0eT0iMC4wMyI+PGNpcmNsZSBjeD0iMTAiIGN5PSIxMCIgcj0iMiIvPjwvZz48L2c+PC9zdmc+')] opacity-20" />
          
          <div className="relative flex flex-col lg:flex-row items-center justify-between gap-8">
            <div className="space-y-4 text-center lg:text-left">
              <div className="flex items-center justify-center lg:justify-start gap-3">
                <div className="p-3 bg-primary/20 rounded-full">
                  <Trophy className="w-8 h-8 text-primary animate-pulse" />
                </div>
                <h1 className="text-display text-foreground">
                  Achievements
                </h1>
              </div>
              
              <p className="text-subtitle text-muted-foreground max-w-2xl">
                Track your progress, unlock rewards, and showcase your accomplishments in the XRPL NFT marketplace.
                Every action brings you closer to greatness.
              </p>
              
              <div className="flex flex-wrap items-center justify-center lg:justify-start gap-4 pt-2">
                <Badge variant="gold" className="text-sm font-bold px-4 py-2">
                  <Award className="w-4 h-4 mr-2" />
                  {stats.totalPoints.toLocaleString()} Points
                </Badge>
                <Badge variant="outline" className="text-sm px-4 py-2">
                  <Target className="w-4 h-4 mr-2" />
                  {stats.totalEarned}/{stats.totalAvailable} Unlocked
                </Badge>
                <Badge variant="outline" className="text-sm px-4 py-2">
                  <TrendingUp className="w-4 h-4 mr-2" />
                  {stats.completionPercentage.toFixed(1)}% Complete
                </Badge>
              </div>
            </div>
            
            {/* Achievement Showcase */}
            <div className="flex flex-col items-center space-y-4">
              <div className="relative">
                <div className="w-24 h-24 rounded-full bg-gradient-to-br from-primary/20 to-primary/5 border-2 border-primary/30 flex items-center justify-center animate-float">
                  <Crown className="w-12 h-12 text-primary" />
                </div>
                <div className="absolute -top-2 -right-2 w-6 h-6 bg-primary rounded-full flex items-center justify-center">
                  <Star className="w-3 h-3 text-primary-foreground" />
                </div>
              </div>
              <div className="text-center space-y-2">
                <p className="text-sm font-medium text-foreground">Current Rank</p>
                <RankBadge 
                  rank={stats.rank} 
                  showProgress={true}
                  progressToNext={stats.progressToNextRank}
                  pointsToNext={stats.pointsToNextRank}
                  size="large"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Progress Overview */}
        <AchievementProgress stats={stats} nearCompletion={nearCompletion} />

        {/* Main Content */}
        <Tabs defaultValue="all" className="space-y-6">
          <div className="flex flex-col lg:flex-row gap-4 lg:items-center lg:justify-between">
            <TabsList className="grid grid-cols-2 lg:grid-cols-4 gap-1 bg-muted/50 p-1 rounded-lg">
              <TabsTrigger value="all" className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground">
                All
              </TabsTrigger>
              <TabsTrigger value="earned" className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground">
                Earned
              </TabsTrigger>
              <TabsTrigger value="in-progress" className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground">
                In Progress
              </TabsTrigger>
              <TabsTrigger value="locked" className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground">
                Locked
              </TabsTrigger>
            </TabsList>

            {/* Filters */}
            <div className="flex flex-col sm:flex-row gap-3">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
                <Input
                  placeholder="Search achievements..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10 w-full sm:w-64"
                />
              </div>
              
              <Select value={selectedCategory} onValueChange={setSelectedCategory}>
                <SelectTrigger className="w-full sm:w-40">
                  <Filter className="w-4 h-4 mr-2" />
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {categories.map((category) => (
                    <SelectItem key={category.value} value={category.value}>
                      <div className="flex items-center justify-between w-full">
                        <span>{category.label}</span>
                        <span className="text-muted-foreground ml-2">({category.count})</span>
                      </div>
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              
              <Select value={sortBy} onValueChange={setSortBy}>
                <SelectTrigger className="w-full sm:w-40">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="rarity">By Rarity</SelectItem>
                  <SelectItem value="progress">By Progress</SelectItem>
                  <SelectItem value="points">By Points</SelectItem>
                  <SelectItem value="alphabetical">Alphabetical</SelectItem>
                  <SelectItem value="date-earned">Date Earned</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <TabsContent value="all" className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
              {filteredAndSortedAchievements.map((achievement) => (
                <AchievementCard
                  key={achievement.id}
                  achievement={achievement}
                  showProgress={true}
                  size="medium"
                />
              ))}
            </div>
            
            {filteredAndSortedAchievements.length === 0 && (
              <Card className="p-8 text-center">
                <CardContent className="space-y-4">
                  <Trophy className="w-12 h-12 text-muted-foreground mx-auto" />
                  <div>
                    <h3 className="font-semibold text-foreground">No achievements found</h3>
                    <p className="text-sm text-muted-foreground">
                      Try adjusting your search or filters to find achievements.
                    </p>
                  </div>
                </CardContent>
              </Card>
            )}
          </TabsContent>

          <TabsContent value="earned" className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
              {getEarnedAchievements().map((achievement) => (
                <AchievementCard
                  key={achievement.id}
                  achievement={achievement}
                  showProgress={false}
                  size="medium"
                />
              ))}
            </div>
          </TabsContent>

          <TabsContent value="in-progress" className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
              {achievements
                .filter(a => !a.earned && a.currentProgress > 0)
                .map((achievement) => (
                  <AchievementCard
                    key={achievement.id}
                    achievement={achievement}
                    showProgress={true}
                    size="medium"
                  />
                ))}
            </div>
          </TabsContent>

          <TabsContent value="locked" className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
              {achievements
                .filter(a => !a.earned && a.currentProgress === 0)
                .map((achievement) => (
                  <AchievementCard
                    key={achievement.id}
                    achievement={achievement}
                    showProgress={false}
                    size="medium"
                  />
                ))}
            </div>
          </TabsContent>
        </Tabs>
      </main>
      
      <Footer />
    </div>
  );
}