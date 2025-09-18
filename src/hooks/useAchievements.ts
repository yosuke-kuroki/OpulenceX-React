import { useState, useEffect, useCallback } from 'react';
import { toast } from '@/hooks/use-toast';

export interface Achievement {
  id: string;
  title: string;
  description: string;
  category: 'creator' | 'collector' | 'auction' | 'trading' | 'social' | 'staking';
  tier?: 'bronze' | 'silver' | 'gold' | 'diamond';
  type: 'tiered' | 'special';
  icon: string;
  requirement: number;
  currentProgress: number;
  earned: boolean;
  earnedDate?: string;
  rarity: number; // 1-5, 5 being rarest
  points: number;
}

export interface RankInfo {
  name: string;
  tier: number;
  minPoints: number;
  maxPoints: number;
  color: string;
  icon: string;
  description: string;
}

export interface AchievementStats {
  totalEarned: number;
  totalAvailable: number;
  totalPoints: number;
  completionPercentage: number;
  recentAchievements: Achievement[];
  categoryProgress: Record<string, { earned: number; total: number }>;
  rank: RankInfo;
  progressToNextRank: number;
  pointsToNextRank: number;
}

const RANK_TIERS: RankInfo[] = [
  {
    name: "Novice",
    tier: 1,
    minPoints: 0,
    maxPoints: 99,
    color: "bg-gray-500/40 text-gray-300 border-gray-500/50",
    icon: "Shield",
    description: "Just getting started"
  },
  {
    name: "Explorer",
    tier: 2,
    minPoints: 100,
    maxPoints: 299,
    color: "bg-green-500/40 text-green-300 border-green-500/50",
    icon: "Map",
    description: "Learning the marketplace"
  },
  {
    name: "Apprentice",
    tier: 3,
    minPoints: 300,
    maxPoints: 599,
    color: "bg-blue-500/40 text-blue-300 border-blue-500/50",
    icon: "BookOpen",
    description: "Building experience"
  },
  {
    name: "Collector",
    tier: 4,
    minPoints: 600,
    maxPoints: 999,
    color: "bg-purple-500/40 text-purple-300 border-purple-500/50",
    icon: "Heart",
    description: "Active participant"
  },
  {
    name: "Trader",
    tier: 5,
    minPoints: 1000,
    maxPoints: 1999,
    color: "bg-orange-500/40 text-orange-300 border-orange-500/50",
    icon: "TrendingUp",
    description: "Experienced user"
  },
  {
    name: "Master",
    tier: 6,
    minPoints: 2000,
    maxPoints: 3999,
    color: "bg-red-500/40 text-red-300 border-red-500/50",
    icon: "Star",
    description: "Advanced achiever"
  },
  {
    name: "Legend",
    tier: 7,
    minPoints: 4000,
    maxPoints: 7999,
    color: "bg-gold/40 text-gold border-gold/50",
    icon: "Trophy",
    description: "Elite performer"
  },
  {
    name: "Grandmaster",
    tier: 8,
    minPoints: 8000,
    maxPoints: Infinity,
    color: "bg-blue-400/40 text-blue-300 border-blue-400/50",
    icon: "Crown",
    description: "Ultimate achievement"
  }
];

const ACHIEVEMENTS_DATA: Achievement[] = [
  // Creator Achievements
  {
    id: 'first-nft',
    title: 'First Steps',
    description: 'Mint your first NFT',
    category: 'creator',
    type: 'special',
    icon: 'Sparkles',
    requirement: 1,
    currentProgress: 0,
    earned: false,
    rarity: 1,
    points: 50,
  },
  {
    id: 'nfts-minted-bronze',
    title: 'Emerging Creator',
    description: 'Mint 10 NFTs',
    category: 'creator',
    tier: 'bronze',
    type: 'tiered',
    icon: 'Palette',
    requirement: 10,
    currentProgress: 0,
    earned: false,
    rarity: 2,
    points: 100,
  },
  {
    id: 'nfts-minted-silver',
    title: 'Prolific Artist',
    description: 'Mint 50 NFTs',
    category: 'creator',
    tier: 'silver',
    type: 'tiered',
    icon: 'Palette',
    requirement: 50,
    currentProgress: 0,
    earned: false,
    rarity: 3,
    points: 250,
  },
  {
    id: 'nfts-minted-gold',
    title: 'Master Creator',
    description: 'Mint 200 NFTs',
    category: 'creator',
    tier: 'gold',
    type: 'tiered',
    icon: 'Palette',
    requirement: 200,
    currentProgress: 0,
    earned: false,
    rarity: 4,
    points: 500,
  },
  {
    id: 'nfts-minted-diamond',
    title: 'Legendary Creator',
    description: 'Mint 1000 NFTs',
    category: 'creator',
    tier: 'diamond',
    type: 'tiered',
    icon: 'Palette',
    requirement: 1000,
    currentProgress: 0,
    earned: false,
    rarity: 5,
    points: 1000,
  },
  {
    id: 'collections-bronze',
    title: 'Collection Starter',
    description: 'Create 1 collection',
    category: 'creator',
    tier: 'bronze',
    type: 'tiered',
    icon: 'Package',
    requirement: 1,
    currentProgress: 0,
    earned: false,
    rarity: 1,
    points: 75,
  },
  {
    id: 'collections-silver',
    title: 'Collection Curator',
    description: 'Create 5 collections',
    category: 'creator',
    tier: 'silver',
    type: 'tiered',
    icon: 'Package',
    requirement: 5,
    currentProgress: 0,
    earned: false,
    rarity: 3,
    points: 200,
  },
  {
    id: 'collections-gold',
    title: 'Collection Master',
    description: 'Create 15 collections',
    category: 'creator',
    tier: 'gold',
    type: 'tiered',
    icon: 'Package',
    requirement: 15,
    currentProgress: 0,
    earned: false,
    rarity: 4,
    points: 400,
  },
  {
    id: 'verified-creator',
    title: 'Verified Artist',
    description: 'Get verified as an artist',
    category: 'creator',
    type: 'special',
    icon: 'ShieldCheck',
    requirement: 1,
    currentProgress: 0,
    earned: false,
    rarity: 4,
    points: 500,
  },

  // Collector Achievements
  {
    id: 'first-purchase',
    title: 'First Collection',
    description: 'Purchase your first NFT',
    category: 'collector',
    type: 'special',
    icon: 'ShoppingBag',
    requirement: 1,
    currentProgress: 0,
    earned: false,
    rarity: 1,
    points: 50,
  },
  {
    id: 'nfts-owned-bronze',
    title: 'Growing Collection',
    description: 'Own 10 NFTs',
    category: 'collector',
    tier: 'bronze',
    type: 'tiered',
    icon: 'Heart',
    requirement: 10,
    currentProgress: 0,
    earned: false,
    rarity: 2,
    points: 100,
  },
  {
    id: 'nfts-owned-silver',
    title: 'Serious Collector',
    description: 'Own 50 NFTs',
    category: 'collector',
    tier: 'silver',
    type: 'tiered',
    icon: 'Heart',
    requirement: 50,
    currentProgress: 0,
    earned: false,
    rarity: 3,
    points: 250,
  },
  {
    id: 'nfts-owned-gold',
    title: 'Elite Collector',
    description: 'Own 200 NFTs',
    category: 'collector',
    tier: 'gold',
    type: 'tiered',
    icon: 'Heart',
    requirement: 200,
    currentProgress: 0,
    earned: false,
    rarity: 4,
    points: 500,
  },
  {
    id: 'nfts-owned-diamond',
    title: 'Whale Collector',
    description: 'Own 1000 NFTs',
    category: 'collector',
    tier: 'diamond',
    type: 'tiered',
    icon: 'Heart',
    requirement: 1000,
    currentProgress: 0,
    earned: false,
    rarity: 5,
    points: 1000,
  },

  // Auction Achievements
  {
    id: 'first-auction-win',
    title: 'First Victory',
    description: 'Win your first auction',
    category: 'auction',
    type: 'special',
    icon: 'Trophy',
    requirement: 1,
    currentProgress: 0,
    earned: false,
    rarity: 2,
    points: 100,
  },
  {
    id: 'auctions-won-bronze',
    title: 'Auction Novice',
    description: 'Win 1 auction',
    category: 'auction',
    tier: 'bronze',
    type: 'tiered',
    icon: 'Gavel',
    requirement: 1,
    currentProgress: 0,
    earned: false,
    rarity: 2,
    points: 100,
  },
  {
    id: 'auctions-won-silver',
    title: 'Auction Veteran',
    description: 'Win 10 auctions',
    category: 'auction',
    tier: 'silver',
    type: 'tiered',
    icon: 'Gavel',
    requirement: 10,
    currentProgress: 0,
    earned: false,
    rarity: 3,
    points: 300,
  },
  {
    id: 'auctions-won-gold',
    title: 'Auction Master',
    description: 'Win 50 auctions',
    category: 'auction',
    tier: 'gold',
    type: 'tiered',
    icon: 'Gavel',
    requirement: 50,
    currentProgress: 0,
    earned: false,
    rarity: 4,
    points: 600,
  },
  {
    id: 'last-second-win',
    title: 'Sniper',
    description: 'Win an auction in the last 30 seconds',
    category: 'auction',
    type: 'special',
    icon: 'Target',
    requirement: 1,
    currentProgress: 0,
    earned: false,
    rarity: 3,
    points: 200,
  },
  {
    id: 'high-roller',
    title: 'High Roller',
    description: 'Win an auction for over 1000 XRP',
    category: 'auction',
    type: 'special',
    icon: 'Crown',
    requirement: 1,
    currentProgress: 0,
    earned: false,
    rarity: 4,
    points: 400,
  },

  // Trading Achievements
  {
    id: 'first-swap',
    title: 'First Trade',
    description: 'Complete your first swap',
    category: 'trading',
    type: 'special',
    icon: 'ArrowLeftRight',
    requirement: 1,
    currentProgress: 0,
    earned: false,
    rarity: 1,
    points: 50,
  },
  {
    id: 'swaps-bronze',
    title: 'Trader',
    description: 'Complete 1 swap',
    category: 'trading',
    tier: 'bronze',
    type: 'tiered',
    icon: 'ArrowRightLeft',
    requirement: 1,
    currentProgress: 0,
    earned: false,
    rarity: 2,
    points: 75,
  },
  {
    id: 'swaps-silver',
    title: 'Active Trader',
    description: 'Complete 10 swaps',
    category: 'trading',
    tier: 'silver',
    type: 'tiered',
    icon: 'ArrowRightLeft',
    requirement: 10,
    currentProgress: 0,
    earned: false,
    rarity: 3,
    points: 250,
  },
  {
    id: 'swaps-gold',
    title: 'Trading Expert',
    description: 'Complete 50 swaps',
    category: 'trading',
    tier: 'gold',
    type: 'tiered',
    icon: 'ArrowRightLeft',
    requirement: 50,
    currentProgress: 0,
    earned: false,
    rarity: 4,
    points: 500,
  },

  // Social Achievements
  {
    id: 'social-butterfly',
    title: 'Social Butterfly',
    description: 'Get 100 followers',
    category: 'social',
    tier: 'bronze',
    type: 'tiered',
    icon: 'Users',
    requirement: 100,
    currentProgress: 0,
    earned: false,
    rarity: 2,
    points: 150,
  },
  {
    id: 'influencer',
    title: 'Influencer',
    description: 'Get 1000 followers',
    category: 'social',
    tier: 'silver',
    type: 'tiered',
    icon: 'Users',
    requirement: 1000,
    currentProgress: 0,
    earned: false,
    rarity: 3,
    points: 400,
  },
  {
    id: 'community-star',
    title: 'Community Star',
    description: 'Get 10000 followers',
    category: 'social',
    tier: 'gold',
    type: 'tiered',
    icon: 'Users',
    requirement: 10000,
    currentProgress: 0,
    earned: false,
    rarity: 4,
    points: 750,
  },

  // Staking Achievements
  {
    id: 'first-stake',
    title: 'Staking Starter',
    description: 'Join your first staking program',
    category: 'staking',
    type: 'special',
    icon: 'Lock',
    requirement: 1,
    currentProgress: 0,
    earned: false,
    rarity: 2,
    points: 100,
  },
  {
    id: 'staking-bronze',
    title: 'Staking Participant',
    description: 'Join 1 staking program',
    category: 'staking',
    tier: 'bronze',
    type: 'tiered',
    icon: 'Coins',
    requirement: 1,
    currentProgress: 0,
    earned: false,
    rarity: 2,
    points: 100,
  },
  {
    id: 'staking-silver',
    title: 'Multi-Staker',
    description: 'Join 3 staking programs',
    category: 'staking',
    tier: 'silver',
    type: 'tiered',
    icon: 'Coins',
    requirement: 3,
    currentProgress: 0,
    earned: false,
    rarity: 3,
    points: 300,
  },
  {
    id: 'long-term-staker',
    title: 'Diamond Hands',
    description: 'Stake for over 1 year',
    category: 'staking',
    type: 'special',
    icon: 'Timer',
    requirement: 365,
    currentProgress: 0,
    earned: false,
    rarity: 4,
    points: 500,
  },
];

export const useAchievements = () => {
  const [achievements, setAchievements] = useState<Achievement[]>(ACHIEVEMENTS_DATA);
  const [recentlyEarned, setRecentlyEarned] = useState<Achievement[]>([]);

  // Load achievements from localStorage on mount
  useEffect(() => {
    const savedAchievements = localStorage.getItem('userAchievements');
    if (savedAchievements) {
      try {
        const parsed = JSON.parse(savedAchievements);
        setAchievements(parsed);
      } catch (error) {
        console.error('Failed to parse saved achievements:', error);
      }
    }
  }, []);

  // Save achievements to localStorage whenever they change
  useEffect(() => {
    localStorage.setItem('userAchievements', JSON.stringify(achievements));
  }, [achievements]);

  const updateProgress = useCallback((achievementId: string, newProgress: number) => {
    setAchievements(prev => prev.map(achievement => {
      if (achievement.id === achievementId) {
        const updatedAchievement = { ...achievement, currentProgress: newProgress };
        
        // Check if achievement is now earned
        if (!achievement.earned && newProgress >= achievement.requirement) {
          updatedAchievement.earned = true;
          updatedAchievement.earnedDate = new Date().toISOString();
          
          // Add to recently earned
          setRecentlyEarned(prev => [updatedAchievement, ...prev.slice(0, 4)]);
          
          // Show toast notification
          toast({
            title: "🏆 Achievement Unlocked!",
            description: `${updatedAchievement.title} - ${updatedAchievement.description}`,
            duration: 5000,
          });
        }
        
        return updatedAchievement;
      }
      return achievement;
    }));
  }, []);

  const trackActivity = useCallback((activity: string, value: number = 1) => {
    switch (activity) {
      case 'nft_minted':
        updateProgress('first-nft', value);
        updateProgress('nfts-minted-bronze', value);
        updateProgress('nfts-minted-silver', value);
        updateProgress('nfts-minted-gold', value);
        updateProgress('nfts-minted-diamond', value);
        break;
      case 'collection_created':
        updateProgress('collections-bronze', value);
        updateProgress('collections-silver', value);
        updateProgress('collections-gold', value);
        break;
      case 'nft_purchased':
        updateProgress('first-purchase', value);
        updateProgress('nfts-owned-bronze', value);
        updateProgress('nfts-owned-silver', value);
        updateProgress('nfts-owned-gold', value);
        updateProgress('nfts-owned-diamond', value);
        break;
      case 'auction_won':
        updateProgress('first-auction-win', value);
        updateProgress('auctions-won-bronze', value);
        updateProgress('auctions-won-silver', value);
        updateProgress('auctions-won-gold', value);
        break;
      case 'swap_completed':
        updateProgress('first-swap', value);
        updateProgress('swaps-bronze', value);
        updateProgress('swaps-silver', value);
        updateProgress('swaps-gold', value);
        break;
      case 'followers_gained':
        updateProgress('social-butterfly', value);
        updateProgress('influencer', value);
        updateProgress('community-star', value);
        break;
      case 'staking_joined':
        updateProgress('first-stake', value);
        updateProgress('staking-bronze', value);
        updateProgress('staking-silver', value);
        break;
      case 'verified':
        updateProgress('verified-creator', 1);
        break;
      case 'high_value_auction':
        updateProgress('high-roller', 1);
        break;
      case 'last_second_win':
        updateProgress('last-second-win', 1);
        break;
      case 'long_term_staking':
        updateProgress('long-term-staker', value);
        break;
    }
  }, [updateProgress]);

  const getRankInfo = useCallback((points: number): RankInfo => {
    for (let i = RANK_TIERS.length - 1; i >= 0; i--) {
      if (points >= RANK_TIERS[i].minPoints) {
        return RANK_TIERS[i];
      }
    }
    return RANK_TIERS[0]; // Default to Novice
  }, []);

  const getProgressToNextRank = useCallback((points: number, currentRank: RankInfo): number => {
    if (currentRank.tier === RANK_TIERS.length) return 100; // Max rank reached
    
    const nextRank = RANK_TIERS[currentRank.tier]; // Next tier (tier is 1-indexed)
    const pointsInCurrentTier = points - currentRank.minPoints;
    const pointsNeededForTier = nextRank.minPoints - currentRank.minPoints;
    
    return Math.min(100, (pointsInCurrentTier / pointsNeededForTier) * 100);
  }, []);

  const getAchievementStats = useCallback((): AchievementStats => {
    const totalEarned = achievements.filter(a => a.earned).length;
    const totalAvailable = achievements.length;
    const totalPoints = achievements.filter(a => a.earned).reduce((sum, a) => sum + a.points, 0);
    const completionPercentage = (totalEarned / totalAvailable) * 100;
    
    const categoryProgress = achievements.reduce((acc, achievement) => {
      if (!acc[achievement.category]) {
        acc[achievement.category] = { earned: 0, total: 0 };
      }
      acc[achievement.category].total++;
      if (achievement.earned) {
        acc[achievement.category].earned++;
      }
      return acc;
    }, {} as Record<string, { earned: number; total: number }>);

    const rank = getRankInfo(totalPoints);
    const progressToNextRank = getProgressToNextRank(totalPoints, rank);
    const pointsToNextRank = rank.tier === RANK_TIERS.length 
      ? 0 
      : RANK_TIERS[rank.tier].minPoints - totalPoints;

    return {
      totalEarned,
      totalAvailable,
      totalPoints,
      completionPercentage,
      recentAchievements: recentlyEarned,
      categoryProgress,
      rank,
      progressToNextRank,
      pointsToNextRank,
    };
  }, [achievements, recentlyEarned, getRankInfo, getProgressToNextRank]);

  const getAchievementsByCategory = useCallback((category: string) => {
    return achievements.filter(a => category === 'all' || a.category === category);
  }, [achievements]);

  const getEarnedAchievements = useCallback(() => {
    return achievements.filter(a => a.earned);
  }, [achievements]);

  const getNearCompletionAchievements = useCallback(() => {
    return achievements
      .filter(a => !a.earned && a.currentProgress > 0)
      .filter(a => (a.currentProgress / a.requirement) >= 0.7)
      .sort((a, b) => (b.currentProgress / b.requirement) - (a.currentProgress / a.requirement));
  }, [achievements]);

  return {
    achievements,
    trackActivity,
    updateProgress,
    getAchievementStats,
    getAchievementsByCategory,
    getEarnedAchievements,
    getNearCompletionAchievements,
    recentlyEarned,
    getRankInfo,
    rankTiers: RANK_TIERS,
  };
};