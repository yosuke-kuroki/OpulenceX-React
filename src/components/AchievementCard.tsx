import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Achievement } from "@/hooks/useAchievements";
import { 
  Trophy, 
  Palette, 
  Package, 
  ShieldCheck, 
  ShoppingBag, 
  Heart, 
  Gavel, 
  Target, 
  Crown, 
  ArrowLeftRight, 
  ArrowRightLeft, 
  Users, 
  Lock, 
  Coins, 
  Timer, 
  Sparkles 
} from "lucide-react";

interface AchievementCardProps {
  achievement: Achievement;
  showProgress?: boolean;
  size?: 'small' | 'medium' | 'large';
}

const iconMap = {
  Trophy,
  Palette,
  Package,
  ShieldCheck,
  ShoppingBag,
  Heart,
  Gavel,
  Target,
  Crown,
  ArrowLeftRight,
  ArrowRightLeft,
  Users,
  Lock,
  Coins,
  Timer,
  Sparkles,
};

const getTierColor = (tier?: string) => {
  switch (tier) {
    case 'bronze': return 'text-orange-600 bg-orange-600/10 border-orange-600/20';
    case 'silver': return 'text-slate-400 bg-slate-400/10 border-slate-400/20';
    case 'gold': return 'text-gemstones-gold bg-gemstones-gold/10 border-gemstones-gold/20';
    case 'diamond': return 'text-blue-400 bg-blue-400/10 border-blue-400/20';
    default: return 'text-primary bg-primary/10 border-primary/20';
  }
};

const getCategoryColor = (category: string) => {
  switch (category) {
    case 'creator': return 'text-purple-400 bg-purple-400/10';
    case 'collector': return 'text-pink-400 bg-pink-400/10';
    case 'auction': return 'text-yellow-400 bg-yellow-400/10';
    case 'trading': return 'text-green-400 bg-green-400/10';
    case 'social': return 'text-blue-400 bg-blue-400/10';
    case 'staking': return 'text-orange-400 bg-orange-400/10';
    default: return 'text-muted-foreground bg-muted';
  }
};

export default function AchievementCard({ 
  achievement, 
  showProgress = true, 
  size = 'medium' 
}: AchievementCardProps) {
  const IconComponent = iconMap[achievement.icon as keyof typeof iconMap] || Trophy;
  const progressPercentage = (achievement.currentProgress / achievement.requirement) * 100;
  const isEarned = achievement.earned;
  
  const cardSizeClasses = {
    small: 'p-3',
    medium: 'p-4',
    large: 'p-6'
  };
  
  const iconSizeClasses = {
    small: 'w-6 h-6',
    medium: 'w-8 h-8',
    large: 'w-12 h-12'
  };

  return (
    <Card className={`
      relative overflow-hidden transition-all duration-300 hover:scale-105
      ${isEarned 
        ? 'bg-card border-primary/30 shadow-lg shadow-primary/20' 
        : 'bg-card/50 border-border hover:border-primary/20'
      }
      ${cardSizeClasses[size]}
    `}>
      {isEarned && (
        <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent pointer-events-none" />
      )}
      
      <CardContent className="p-0 space-y-3">
        {/* Header */}
        <div className="flex items-start justify-between">
          <div className={`
            rounded-lg p-2 transition-colors
            ${isEarned 
              ? getTierColor(achievement.tier) 
              : 'text-muted-foreground bg-muted/30'
            }
          `}>
            <IconComponent className={iconSizeClasses[size]} />
          </div>
          
          <div className="flex flex-col items-end gap-1">
            {achievement.tier && (
              <Badge 
                variant={achievement.tier === 'gold' ? 'gold' : 'outline'}
                className={`text-xs ${getTierColor(achievement.tier)}`}
              >
                {achievement.tier.toUpperCase()}
              </Badge>
            )}
            
            <Badge 
              variant="outline" 
              className={`text-xs ${getCategoryColor(achievement.category)}`}
            >
              {achievement.category}
            </Badge>
          </div>
        </div>

        {/* Content */}
        <div className="space-y-2">
          <div>
            <h3 className={`
              font-semibold leading-tight
              ${size === 'large' ? 'text-lg' : size === 'medium' ? 'text-base' : 'text-sm'}
              ${isEarned ? 'text-foreground' : 'text-muted-foreground'}
            `}>
              {achievement.title}
            </h3>
            <p className={`
              text-muted-foreground leading-relaxed
              ${size === 'large' ? 'text-sm' : 'text-xs'}
            `}>
              {achievement.description}
            </p>
          </div>

          {/* Progress */}
          {showProgress && !isEarned && achievement.currentProgress > 0 && (
            <div className="space-y-1">
              <div className="flex justify-between text-xs text-muted-foreground">
                <span>Progress</span>
                <span>{achievement.currentProgress}/{achievement.requirement}</span>
              </div>
              <Progress 
                value={progressPercentage} 
                className="h-2"
              />
            </div>
          )}

          {/* Earned Status */}
          {isEarned && (
            <div className="flex items-center justify-between text-xs">
              <div className="flex items-center gap-1 text-primary">
                <Trophy className="w-3 h-3" />
                <span className="font-medium">Earned</span>
              </div>
              {achievement.earnedDate && (
                <span className="text-muted-foreground">
                  {new Date(achievement.earnedDate).toLocaleDateString()}
                </span>
              )}
            </div>
          )}

          {/* Points */}
          <div className="flex items-center justify-between text-xs">
            <span className="text-muted-foreground">
              Rarity: {'★'.repeat(achievement.rarity)}
            </span>
            <span className={`
              font-medium
              ${isEarned ? 'text-primary' : 'text-muted-foreground'}
            `}>
              {achievement.points} pts
            </span>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}