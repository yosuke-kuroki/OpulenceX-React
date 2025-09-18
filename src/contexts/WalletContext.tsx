import React, { createContext, useContext, useState, useEffect } from 'react';

interface WalletContextType {
  isConnected: boolean;
  walletAddress: string | null;
  walletType: 'xaman' | 'walletconnect' | null;
  balance: string | null;
  isLoading: boolean;
  connectWallet: (type: 'xaman' | 'walletconnect') => Promise<void>;
  disconnectWallet: () => void;
  signTransaction: (tx: any) => Promise<string>;
  copyAddress: () => void;
}

const WalletContext = createContext<WalletContextType | undefined>(undefined);

export const useWalletContext = () => {
  const context = useContext(WalletContext);
  if (!context) {
    throw new Error('useWalletContext must be used within a WalletProvider');
  }
  return context;
};

interface WalletProviderProps {
  children: React.ReactNode;
}

export const WalletProvider: React.FC<WalletProviderProps> = ({ children }) => {
  const [isConnected, setIsConnected] = useState(false);
  const [walletAddress, setWalletAddress] = useState<string | null>(null);
  const [walletType, setWalletType] = useState<'xaman' | 'walletconnect' | null>(null);
  const [balance, setBalance] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  // Check for existing wallet connection on mount
  useEffect(() => {
    try {
      const savedWalletAddress = localStorage.getItem('wallet_address');
      const savedWalletType = localStorage.getItem('wallet_type') as 'xaman' | 'walletconnect' | null;
      
      if (savedWalletAddress && savedWalletType) {
        setWalletAddress(savedWalletAddress);
        setWalletType(savedWalletType);
        setIsConnected(true);
        // Fetch balance in background without blocking
        fetchBalance(savedWalletAddress).catch(console.error);
      }
    } catch (error) {
      console.error('Error restoring wallet connection:', error);
    }
  }, []);

  const fetchBalance = async (address: string): Promise<void> => {
    try {
      // Mock balance for now to avoid XRPL connection issues
      const mockBalance = Math.random() * 1000;
      setBalance(mockBalance.toFixed(2));
    } catch (error) {
      console.error('Error fetching balance:', error);
      setBalance('0.00');
    }
  };

  const connectWallet = async (type: 'xaman' | 'walletconnect'): Promise<void> => {
    setIsLoading(true);
    try {
      let address: string;

      if (type === 'xaman') {
        // Xaman connection via QR code or deep link
        address = await connectXaman();
      } else {
        // WalletConnect integration
        address = await connectWalletConnect();
      }

      setWalletAddress(address);
      setWalletType(type);
      setIsConnected(true);
      
      // Save to localStorage for persistence
      localStorage.setItem('wallet_address', address);
      localStorage.setItem('wallet_type', type);
      
      // Fetch balance in background
      fetchBalance(address).catch(console.error);
    } catch (error) {
      console.error('Wallet connection failed:', error);
      throw error;
    } finally {
      setIsLoading(false);
    }
  };

  const connectXaman = async (): Promise<string> => {
    // Mock Xaman connection - in real implementation, this would use Xaman SDK
    return new Promise((resolve) => {
      setTimeout(() => {
        const mockAddress = 'rN7n7otQDd6FczFgLdSqtcsAUxDkw6fzRH'; // Mock XRPL address
        resolve(mockAddress);
      }, 2000);
    });
  };

  const connectWalletConnect = async (): Promise<string> => {
    // Mock WalletConnect - in real implementation, this would use WalletConnect
    return new Promise((resolve) => {
      setTimeout(() => {
        const mockAddress = 'rHb9CJAWyB4rj91VRWn96DkukG4bwdtyTh'; // Mock XRPL address
        resolve(mockAddress);
      }, 2000);
    });
  };

  const disconnectWallet = (): void => {
    setIsConnected(false);
    setWalletAddress(null);
    setWalletType(null);
    setBalance(null);
    
    // Clear localStorage
    localStorage.removeItem('wallet_address');
    localStorage.removeItem('wallet_type');
  };

  const signTransaction = async (tx: any): Promise<string> => {
    if (!isConnected || !walletAddress) {
      throw new Error('Wallet not connected');
    }
    
    // Mock transaction signing
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve('mock_transaction_hash');
      }, 1000);
    });
  };

  const copyAddress = (): void => {
    if (walletAddress) {
      navigator.clipboard.writeText(walletAddress);
    }
  };

  const value: WalletContextType = {
    isConnected,
    walletAddress,
    walletType,
    balance,
    isLoading,
    connectWallet,
    disconnectWallet,
    signTransaction,
    copyAddress,
  };

  return (
    <WalletContext.Provider value={value}>
      {children}
    </WalletContext.Provider>
  );
};