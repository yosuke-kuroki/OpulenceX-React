import { useWalletContext } from '@/contexts/WalletContext';

export const useWallet = () => {
  const context = useWalletContext();
  
  const truncateAddress = (address: string | null): string => {
    if (!address) return '';
    return `${address.slice(0, 4)}...${address.slice(-6)}`;
  };
  
  const formatBalance = (balance: string | null): string => {
    if (!balance) return '0.00';
    const num = parseFloat(balance);
    return num.toFixed(2);
  };

  const isOwner = (targetAddress: string | null): boolean => {
    if (!context.isConnected || !context.walletAddress || !targetAddress) {
      return false;
    }
    return context.walletAddress.toLowerCase() === targetAddress.toLowerCase();
  };

  return {
    ...context,
    truncateAddress,
    formatBalance,
    isOwner,
  };
};