import { useEffect, useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Achievement } from "@/hooks/useAchievements";
import { Trophy, X, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";

interface AchievementNotificationProps {
  achievement: Achievement;
  onDismiss: () => void;
  autoHide?: boolean;
  duration?: number;
}

export default function AchievementNotification({ 
  achievement, 
  onDismiss, 
  autoHide = true,
  duration = 5000 
}: AchievementNotificationProps) {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    // Trigger animation
    const timer = setTimeout(() => setIsVisible(true), 100);
    
    // Auto-hide
    if (autoHide) {
      const hideTimer = setTimeout(() => {
        setIsVisible(false);
        setTimeout(onDismiss, 300); // Wait for exit animation
      }, duration);
      
      return () => {
        clearTimeout(timer);
        clearTimeout(hideTimer);
      };
    }
    
    return () => clearTimeout(timer);
  }, [autoHide, duration, onDismiss]);

  const getTierGradient = (tier?: string) => {
    switch (tier) {
      case 'bronze': return 'from-orange-600/20 to-orange-800/20';
      case 'silver': return 'from-slate-400/20 to-slate-600/20';
      case 'gold': return 'from-gold/20 to-gold-muted/20';
      case 'diamond': return 'from-blue-400/20 to-blue-600/20';
      default: return 'from-primary/20 to-primary/10';
    }
  };

  return (
    <div 
      className={`
        fixed top-4 right-4 z-50 transform transition-all duration-300 ease-out
        ${isVisible 
          ? 'translate-x-0 opacity-100 scale-100' 
          : 'translate-x-full opacity-0 scale-95'
        }
      `}
      style={{ maxWidth: '320px' }}
    >
      <Card className={`
        bg-card/95 backdrop-blur-sm border-2 border-primary/30 
        shadow-xl shadow-primary/20 overflow-hidden relative
      `}>
        {/* Animated background */}
        <div className={`
          absolute inset-0 bg-gradient-to-br ${getTierGradient(achievement.tier)}
          animate-pulse
        `} />
        
        {/* Sparkle effect */}
        <div className="absolute top-2 right-2 animate-spin">
          <Sparkles className="w-4 h-4 text-primary/60" />
        </div>
        
        <CardContent className="p-4 relative">
          <div className="flex items-start gap-3">
            {/* Trophy Icon */}
            <div className="flex-shrink-0 p-2 bg-primary/20 rounded-lg">
              <Trophy className="w-6 h-6 text-primary animate-bounce" />
            </div>
            
            {/* Content */}
            <div className="flex-1 min-w-0 space-y-2">
              <div className="flex items-center justify-between">
                <h3 className="font-bold text-primary text-sm">
                  🏆 Achievement Unlocked!
                </h3>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => {
                    setIsVisible(false);
                    setTimeout(onDismiss, 300);
                  }}
                  className="h-6 w-6 p-0 hover:bg-primary/10"
                >
                  <X className="w-3 h-3" />
                </Button>
              </div>
              
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <h4 className="font-semibold text-foreground text-sm truncate">
                    {achievement.title}
                  </h4>
                  {achievement.tier && (
                    <Badge 
                      variant={achievement.tier === 'gold' ? 'gold' : 'outline'}
                      className="text-xs py-0"
                    >
                      {achievement.tier.toUpperCase()}
                    </Badge>
                  )}
                </div>
                
                <p className="text-xs text-muted-foreground leading-relaxed">
                  {achievement.description}
                </p>
                
                <div className="flex items-center justify-between pt-1">
                  <Badge variant="outline" className="text-xs">
                    {achievement.category}
                  </Badge>
                  <span className="text-xs font-medium text-primary">
                    +{achievement.points} pts
                  </span>
                </div>
              </div>
            </div>
          </div>
        </CardContent>
        
        {/* Bottom glow effect */}
        <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-primary to-transparent opacity-50" />
      </Card>
    </div>
  );
}