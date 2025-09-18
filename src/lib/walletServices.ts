import { Client, AccountInfoRequest } from 'xrpl';

export interface WalletProfile {
  address: string;
  displayName?: string;
  bio?: string;
  profileImage?: string;
  coverImage?: string;
  twitter?: string;
  discord?: string;
  website?: string;
}

export interface NFTMetadata {
  tokenId: string;
  name: string;
  description: string;
  image: string;
  creator: string;
  collection?: string;
  attributes?: Array<{ trait_type: string; value: string }>;
}

export class WalletService {
  private client: Client;

  constructor() {
    this.client = new Client('wss://xrplcluster.com');
  }

  async connect() {
    if (!this.client.isConnected()) {
      await this.client.connect();
    }
  }

  async disconnect() {
    if (this.client.isConnected()) {
      await this.client.disconnect();
    }
  }

  async getAccountInfo(address: string) {
    await this.connect();
    try {
      const accountInfo = await this.client.request({
        command: 'account_info',
        account: address,
      } as AccountInfoRequest);
      return accountInfo.result;
    } catch (error) {
      console.error('Error fetching account info:', error);
      throw error;
    }
  }

  async getBalance(address: string): Promise<string> {
    try {
      await this.connect();
      const balance = await this.client.getXrpBalance(address);
      return balance.toString();
    } catch (error) {
      console.error('Error fetching balance:', error);
      return '0';
    }
  }

  async getNFTs(address: string): Promise<NFTMetadata[]> {
    // Mock NFT data - in real implementation, query XRPL for NFTs
    const mockNFTs: NFTMetadata[] = [
      {
        tokenId: 'nft_1',
        name: 'Digital Sunset #1',
        description: 'A beautiful digital sunset landscape',
        image: '/placeholder.svg',
        creator: address,
        collection: 'Digital Landscapes',
        attributes: [
          { trait_type: 'Type', value: 'Landscape' },
          { trait_type: 'Rarity', value: 'Rare' }
        ]
      },
      {
        tokenId: 'nft_2',
        name: 'Crypto Gem #42',
        description: 'A rare crystalline formation',
        image: '/placeholder.svg',
        creator: address,
        collection: 'Crypto Gems',
        attributes: [
          { trait_type: 'Type', value: 'Crystal' },
          { trait_type: 'Rarity', value: 'Epic' }
        ]
      }
    ];
    return mockNFTs;
  }

  async getProfile(address: string): Promise<WalletProfile> {
    // In real implementation, this would fetch from IPFS or on-chain metadata
    const mockProfile: WalletProfile = {
      address,
      displayName: `User ${address.slice(-6)}`,
      bio: 'NFT collector and creator on the XRP Ledger',
      profileImage: '/female-avatar.jpg',
      twitter: `@user${address.slice(-4)}`,
    };
    return mockProfile;
  }

  async updateProfile(address: string, profile: Partial<WalletProfile>): Promise<void> {
    // In real implementation, this would:
    // 1. Sign a message with the wallet to verify ownership
    // 2. Upload profile data to IPFS
    // 3. Create/update on-chain metadata reference
    console.log('Updating profile for', address, profile);
    
    // Mock delay to simulate network operation
    await new Promise(resolve => setTimeout(resolve, 1000));
  }

  async signMessage(message: string): Promise<string> {
    // Mock message signing - in real implementation, this would use the connected wallet
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve('mock_signature_' + Date.now());
      }, 500);
    });
  }
}

export const walletService = new WalletService();