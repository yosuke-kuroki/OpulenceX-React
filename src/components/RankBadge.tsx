import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { RankInfo } from "@/hooks/useAchievements";
import { 
  Shield, 
  Map, 
  BookOpen, 
  Heart, 
  TrendingUp, 
  Star, 
  Trophy, 
  Crown 
} from "lucide-react";

interface RankBadgeProps {
  rank: RankInfo;
  showProgress?: boolean;
  progressToNext?: number;
  pointsToNext?: number;
  size?: "small" | "medium" | "large";
  className?: string;
}

const iconMap = {
  Shield,
  Map,
  BookOpen,
  Heart,
  TrendingUp,
  Star,
  Trophy,
  Crown,
};

export default function RankBadge({ 
  rank, 
  showProgress = false, 
  progressToNext = 0, 
  pointsToNext = 0, 
  size = "medium",
  className = ""
}: RankBadgeProps) {
  const IconComponent = iconMap[rank.icon as keyof typeof iconMap] || Shield;
  
  const sizeClasses = {
    small: "text-xs px-2 py-1",
    medium: "text-sm px-3 py-1.5",
    large: "text-base px-4 py-2"
  };

  const iconSizes = {
    small: "w-3 h-3",
    medium: "w-4 h-4", 
    large: "w-5 h-5"
  };

  if (showProgress && size === "large") {
    return (
      <div className={`space-y-3 ${className}`}>
        <div className="flex items-center justify-between">
          <Badge className={`${rank.color} border ${sizeClasses[size]} font-semibold shadow-md`}>
            <IconComponent className={`${iconSizes[size]} mr-2`} />
            {rank.name}
          </Badge>
          {pointsToNext > 0 && (
            <span className="text-xs text-muted-foreground">
              {pointsToNext} points to next rank
            </span>
          )}
        </div>
        
        {pointsToNext > 0 && (
          <div className="space-y-2">
            <div className="flex justify-between text-xs text-muted-foreground">
              <span>{rank.description}</span>
              <span>{progressToNext.toFixed(1)}%</span>
            </div>
            <Progress value={progressToNext} className="h-2" />
          </div>
        )}
      </div>
    );
  }

  return (
    <Badge className={`${rank.color} border ${sizeClasses[size]} font-semibold shadow-md ${className}`}>
      <IconComponent className={`${iconSizes[size]} mr-1`} />
      {rank.name}
    </Badge>
  );
}