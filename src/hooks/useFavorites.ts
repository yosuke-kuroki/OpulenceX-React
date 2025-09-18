import { useState, useEffect } from 'react';
import { toast } from '@/hooks/use-toast';

const FAVORITES_STORAGE_KEY = 'nft-favorites';

export interface FavoriteNFT {
  id: number;
  name: string;
  image: string;
}

export const useFavorites = () => {
  const [favorites, setFavorites] = useState<Set<number>>(new Set());

  // Load favorites from localStorage on mount
  useEffect(() => {
    const saved = localStorage.getItem(FAVORITES_STORAGE_KEY);
    if (saved) {
      try {
        const favoriteIds = JSON.parse(saved);
        setFavorites(new Set(favoriteIds));
      } catch (error) {
        console.error('Failed to load favorites:', error);
      }
    }
  }, []);

  // Save favorites to localStorage whenever it changes
  useEffect(() => {
    localStorage.setItem(FAVORITES_STORAGE_KEY, JSON.stringify(Array.from(favorites)));
  }, [favorites]);

  const addFavorite = (nftId: number, nftName?: string) => {
    setFavorites(prev => new Set([...prev, nftId]));
    toast({
      title: "Added to Favorites",
      description: nftName ? `${nftName} has been added to your favorites` : "NFT added to favorites",
    });
  };

  const removeFavorite = (nftId: number, nftName?: string) => {
    setFavorites(prev => {
      const updated = new Set(prev);
      updated.delete(nftId);
      return updated;
    });
    toast({
      title: "Removed from Favorites",
      description: nftName ? `${nftName} has been removed from your favorites` : "NFT removed from favorites",
    });
  };

  const toggleFavorite = (nftId: number, nftName?: string) => {
    if (favorites.has(nftId)) {
      removeFavorite(nftId, nftName);
    } else {
      addFavorite(nftId, nftName);
    }
  };

  const isFavorite = (nftId: number) => favorites.has(nftId);

  const clearAllFavorites = () => {
    setFavorites(new Set());
    toast({
      title: "Favorites Cleared",
      description: "All favorites have been removed",
    });
  };

  const favoriteCount = favorites.size;

  return {
    favorites,
    addFavorite,
    removeFavorite,
    toggleFavorite,
    isFavorite,
    clearAllFavorites,
    favoriteCount,
  };
};