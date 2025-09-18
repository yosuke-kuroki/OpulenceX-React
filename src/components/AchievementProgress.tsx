import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import RankBadge from "@/components/RankBadge";
import { Achievement, AchievementStats } from "@/hooks/useAchievements";
import { Trophy, Target, TrendingUp } from "lucide-react";

interface AchievementProgressProps {
  stats: AchievementStats;
  nearCompletion: Achievement[];
}

export default function AchievementProgress({ stats, nearCompletion }: AchievementProgressProps) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
      {/* Overall Progress */}
      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="flex items-center gap-2 text-sm">
            <Trophy className="w-4 h-4 text-primary" />
            Overall Progress
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          <div className="space-y-2">
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">Achievements</span>
              <span className="font-medium">
                {stats.totalEarned}/{stats.totalAvailable}
              </span>
            </div>
            <Progress value={stats.completionPercentage} className="h-2" />
            <p className="text-xs text-muted-foreground">
              {stats.completionPercentage.toFixed(1)}% complete
            </p>
          </div>
          
          <div className="pt-2 border-t border-border/50">
            <div className="flex justify-between items-center mb-2">
              <span className="text-sm text-muted-foreground">Current Rank</span>
              <RankBadge rank={stats.rank} size="small" />
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm text-muted-foreground">Total Points</span>
              <Badge variant="gold" className="font-bold">
                {stats.totalPoints.toLocaleString()}
              </Badge>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Category Progress */}
      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="flex items-center gap-2 text-sm">
            <Target className="w-4 h-4 text-primary" />
            Categories
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          {Object.entries(stats.categoryProgress).map(([category, progress]) => {
            const percentage = (progress.earned / progress.total) * 100;
            return (
              <div key={category} className="space-y-1">
                <div className="flex justify-between text-xs">
                  <span className="capitalize text-muted-foreground">
                    {category}
                  </span>
                  <span className="font-medium">
                    {progress.earned}/{progress.total}
                  </span>
                </div>
                <Progress value={percentage} className="h-1.5" />
              </div>
            );
          })}
        </CardContent>
      </Card>

      {/* Near Completion */}
      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="flex items-center gap-2 text-sm">
            <TrendingUp className="w-4 h-4 text-primary" />
            Almost There
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          {nearCompletion.length === 0 ? (
            <p className="text-xs text-muted-foreground text-center py-4">
              No achievements near completion
            </p>
          ) : (
            nearCompletion.slice(0, 4).map((achievement) => {
              const percentage = (achievement.currentProgress / achievement.requirement) * 100;
              return (
                <div key={achievement.id} className="space-y-2">
                  <div className="flex justify-between text-xs">
                    <span className="font-medium truncate" title={achievement.title}>
                      {achievement.title}
                    </span>
                    <span className="text-muted-foreground whitespace-nowrap ml-2">
                      {achievement.currentProgress}/{achievement.requirement}
                    </span>
                  </div>
                  <Progress value={percentage} className="h-1.5" />
                </div>
              );
            })
          )}
        </CardContent>
      </Card>
    </div>
  );
}