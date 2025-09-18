import { useState, useEffect, useCallback } from 'react';

export interface NFTItem {
  id: number;
  name: string;
  number?: number;
  image: string;
  issuer: string;
  taxon: number;
  stakingEligible?: boolean;
  stakingProgram?: string;
  value?: string;
  isAvailableForSwap?: boolean;
  owner?: string;
}

export interface SwapOffer {
  id: string;
  fromUser: MockUser;
  toUser: MockUser;
  offeredItems: (NFTItem | TokenOffer)[];
  requestedItems: (NFTItem | TokenOffer)[];
  status: 'pending' | 'accepted' | 'rejected' | 'countered' | 'completed' | 'expired';
  message?: string;
  createdAt: string;
  expiresAt: string;
  counterOffers?: CounterOffer[];
}

export interface TokenOffer {
  type: 'token';
  amount: number;
  currency: 'XRP';
}

export interface CounterOffer {
  id: string;
  fromUser: MockUser;
  offeredItems: (NFTItem | TokenOffer)[];
  requestedItems: (NFTItem | TokenOffer)[];
  message?: string;
  createdAt: string;
  status: 'pending' | 'accepted' | 'rejected';
}

export interface MockUser {
  id: string;
  name: string;
  username: string;
  avatar: string;
  walletAddress: string;
  nfts: NFTItem[];
  isOnline?: boolean;
  verified?: boolean;
}

// Mock users data
const mockUsers: MockUser[] = [
  {
    id: 'user1',
    name: 'Alexandra Chen',
    username: '@alexchen_art',
    avatar: '/female-avatar.jpg',
    walletAddress: 'rPggP6j56hLemAcgwBWKu3n9iXBF8DHkUq',
    verified: true,
    isOnline: true,
    nfts: [
      {
        id: 1,
        name: 'Baby Moo',
        number: 39,
        image: 'https://images.unsplash.com/photo-1634193295627-1cdddf751ebf?w=300&h=300&fit=crop',
        issuer: 'rN7JhS...RZxb',
        taxon: 0,
        stakingEligible: true,
        stakingProgram: 'honeycomb',
        value: '125.5 XRP',
        isAvailableForSwap: true,
        owner: 'user1'
      },
      {
        id: 2,
        name: 'Steampunk Collection',
        number: 142,
        image: 'https://images.unsplash.com/photo-1518709268805-4e9042af2176?w=300&h=300&fit=crop',
        issuer: 'rM8K2p...YHxz',
        taxon: 1,
        stakingEligible: true,
        stakingProgram: 'opuldrip',
        value: '89.2 XRP',
        isAvailableForSwap: true,
        owner: 'user1'
      }
    ]
  },
  {
    id: 'user2',
    name: 'Michael Rodriguez',
    username: '@mrodriguez_nft',
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face',
    walletAddress: 'rL9Kx3mB4nP8sVzQ2wY7jH6fGt5eR1aX',
    verified: true,
    isOnline: true,
    nfts: [
      {
        id: 101,
        name: 'OpulPunk',
        number: 234,
        image: 'https://images.unsplash.com/photo-1620121692029-d088224ddc74?w=300&h=300&fit=crop',
        issuer: 'rX9K2p...YHxz',
        taxon: 2,
        stakingEligible: false,
        value: '45.8 XRP',
        isAvailableForSwap: true,
        owner: 'user2'
      },
      {
        id: 102,
        name: 'Cosmic Dreams',
        number: 78,
        image: 'https://images.unsplash.com/photo-1614732414444-096040ec8c5a?w=300&h=300&fit=crop',
        issuer: 'rY8L3q...ZJwv',
        taxon: 3,
        stakingEligible: true,
        stakingProgram: 'honeycomb',
        value: '156.3 XRP',
        isAvailableForSwap: true,
        owner: 'user2'
      }
    ]
  },
  {
    id: 'user3',
    name: 'Sarah Kim',
    username: '@sarahkim_crypto',
    avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face',
    walletAddress: 'rQ7Nt8vM3kL6pB9sW4xH2yE5rT1qA8zD',
    verified: false,
    isOnline: false,
    nfts: [
      {
        id: 201,
        name: 'Digital Landscapes',
        number: 91,
        image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=300&h=300&fit=crop',
        issuer: 'rZ6M4n...KLpq',
        taxon: 4,
        stakingEligible: true,
        stakingProgram: 'opuldrip',
        value: '72.1 XRP',
        isAvailableForSwap: true,
        owner: 'user3'
      }
    ]
  }
];

// Mock swap offers
const mockSwapOffers: SwapOffer[] = [
  {
    id: 'swap1',
    fromUser: mockUsers[1], // Michael
    toUser: mockUsers[0], // Alexandra
    offeredItems: [
      mockUsers[1].nfts[0], // OpulPunk
      { type: 'token', amount: 50, currency: 'XRP' }
    ],
    requestedItems: [mockUsers[0].nfts[0]], // Baby Moo
    status: 'pending',
    message: 'Hey! Love your Baby Moo collection. Would you consider this trade?',
    createdAt: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(), // 2 hours ago
    expiresAt: new Date(Date.now() + 5 * 24 * 60 * 60 * 1000).toISOString(), // 5 days from now
  },
  {
    id: 'swap2',
    fromUser: mockUsers[0], // Alexandra
    toUser: mockUsers[2], // Sarah
    offeredItems: [mockUsers[0].nfts[1]], // Steampunk Collection
    requestedItems: [
      mockUsers[2].nfts[0], // Digital Landscapes
      { type: 'token', amount: 25, currency: 'XRP' }
    ],
    status: 'countered',
    message: 'Interested in trading for your landscape piece!',
    createdAt: new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString(), // 1 day ago
    expiresAt: new Date(Date.now() + 4 * 24 * 60 * 60 * 1000).toISOString(), // 4 days from now
    counterOffers: [
      {
        id: 'counter1',
        fromUser: mockUsers[2],
        offeredItems: [mockUsers[2].nfts[0]],
        requestedItems: [
          mockUsers[0].nfts[1],
          { type: 'token', amount: 10, currency: 'XRP' }
        ],
        message: 'I can do this but need less XRP on your side',
        createdAt: new Date(Date.now() - 12 * 60 * 60 * 1000).toISOString(),
        status: 'pending'
      }
    ]
  }
];

export const useSwapManager = () => {
  const [swapOffers, setSwapOffers] = useState<SwapOffer[]>([]);
  const [currentUser] = useState<MockUser>(mockUsers[0]); // Alexandra as current user
  const [loading, setLoading] = useState(false);

  // Load swap offers from localStorage on mount
  useEffect(() => {
    const savedOffers = localStorage.getItem('swapOffers');
    if (savedOffers) {
      setSwapOffers(JSON.parse(savedOffers));
    } else {
      setSwapOffers(mockSwapOffers);
    }
  }, []);

  // Save to localStorage whenever swapOffers changes
  useEffect(() => {
    localStorage.setItem('swapOffers', JSON.stringify(swapOffers));
  }, [swapOffers]);

  const createSwapOffer = useCallback((
    toUser: MockUser,
    offeredItems: (NFTItem | TokenOffer)[],
    requestedItems: (NFTItem | TokenOffer)[],
    message?: string
  ) => {
    const newOffer: SwapOffer = {
      id: `swap_${Date.now()}`,
      fromUser: currentUser,
      toUser,
      offeredItems,
      requestedItems,
      status: 'pending',
      message,
      createdAt: new Date().toISOString(),
      expiresAt: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString(), // 7 days
    };

    setSwapOffers(prev => [...prev, newOffer]);
    return newOffer;
  }, [currentUser]);

  const respondToOffer = useCallback((offerId: string, response: 'accepted' | 'rejected') => {
    setSwapOffers(prev => prev.map(offer => 
      offer.id === offerId ? { ...offer, status: response } : offer
    ));
  }, []);

  const createCounterOffer = useCallback((
    originalOfferId: string,
    offeredItems: (NFTItem | TokenOffer)[],
    requestedItems: (NFTItem | TokenOffer)[],
    message?: string
  ) => {
    const counterOffer: CounterOffer = {
      id: `counter_${Date.now()}`,
      fromUser: currentUser,
      offeredItems,
      requestedItems,
      message,
      createdAt: new Date().toISOString(),
      status: 'pending'
    };

    setSwapOffers(prev => prev.map(offer => {
      if (offer.id === originalOfferId) {
        return {
          ...offer,
          status: 'countered',
          counterOffers: [...(offer.counterOffers || []), counterOffer]
        };
      }
      return offer;
    }));
  }, [currentUser]);

  const getMyOffers = useCallback(() => {
    return swapOffers.filter(offer => offer.fromUser.id === currentUser.id);
  }, [swapOffers, currentUser.id]);

  const getReceivedOffers = useCallback(() => {
    return swapOffers.filter(offer => offer.toUser.id === currentUser.id);
  }, [swapOffers, currentUser.id]);

  const getPendingOffersCount = useCallback(() => {
    return getReceivedOffers().filter(offer => offer.status === 'pending' || offer.status === 'countered').length;
  }, [getReceivedOffers]);

  const getAllUsers = useCallback(() => {
    return mockUsers.filter(user => user.id !== currentUser.id);
  }, [currentUser.id]);

  const getUserById = useCallback((userId: string) => {
    return mockUsers.find(user => user.id === userId);
  }, []);

  return {
    swapOffers,
    currentUser,
    loading,
    createSwapOffer,
    respondToOffer,
    createCounterOffer,
    getMyOffers,
    getReceivedOffers,
    getPendingOffersCount,
    getAllUsers,
    getUserById,
    mockUsers
  };
};