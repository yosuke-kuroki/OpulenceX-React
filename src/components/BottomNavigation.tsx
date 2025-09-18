import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Wallet, User, Trophy, LogOut, HelpCircle } from "lucide-react";
import { useWallet } from "@/hooks/useWallet";
import { WalletConnectModal } from "@/components/WalletConnectModal";
import { useState } from "react";

const BottomNavigation = () => {
  const [walletModalOpen, setWalletModalOpen] = useState(false);
  const { isConnected, walletAddress, disconnectWallet, truncateAddress, copyAddress } = useWallet();
  return (
    <div className="lg:hidden fixed bottom-0 left-0 right-0 z-40 bg-glass-dark backdrop-blur-xl border-t border-glass-border pb-safe">
      <div className="flex items-center justify-between px-4 py-3">
        {/* Left - OpulAgent */}
        <Link to="/opul-agent">
          <Button
            variant="ghost"
            size="sm"
            className="h-10 w-10 p-0 text-muted-foreground hover:text-foreground hover:bg-secondary/50 transition-all duration-300"
          >
            <HelpCircle size={18} />
          </Button>
        </Link>

        {/* Center - Disconnect & Connect Buttons */}
        <div className="flex items-center space-x-2">
          {/* Disconnect Button - Only visible when connected */}
          {isConnected && (
            <Button
              variant="ghost"
              size="sm"
              className="flex-shrink-0 h-10 w-10 p-0 text-muted-foreground hover:text-foreground hover:bg-secondary/50 transition-all duration-300"
              title="Disconnect Wallet"
              onClick={disconnectWallet}
            >
              <LogOut size={18} />
            </Button>
          )}
          
          {/* Wallet Connect/Address Button */}
          {isConnected ? (
            <Button 
              className="bg-gradient-to-r from-gemstones-amethyst to-gemstones-pink-spinel hover:from-gemstones-pink-spinel hover:to-gemstones-amethyst text-white border-none transition-all duration-300 hover:scale-105 shadow-platinum hover:shadow-platinum font-semibold px-3"
              onClick={copyAddress}
              title="Click to copy wallet address"
            >
              <Wallet size={16} />
              {truncateAddress(walletAddress)}
            </Button>
          ) : (
            <Button 
              className="bg-gradient-to-r from-gemstones-amethyst to-gemstones-pink-spinel hover:from-gemstones-pink-spinel hover:to-gemstones-amethyst text-white border-none transition-all duration-300 hover:scale-105 shadow-platinum hover:shadow-platinum font-semibold px-3"
              onClick={() => setWalletModalOpen(true)}
            >
              <Wallet size={16} />
              Connect XRPL
            </Button>
          )}
        </div>

        {/* Right - Dashboard & Achievements */}
        <div className="flex items-center space-x-2">
          <Link to="/dashboard">
            <Button
              variant="ghost"
              size="sm"
              className="h-10 w-10 p-0 text-muted-foreground hover:text-foreground hover:bg-secondary/50 transition-all duration-300"
            >
              <User size={18} />
            </Button>
          </Link>
          
          <Link to="/achievements">
            <Button
              variant="ghost"
              size="sm"
              className="h-10 w-10 p-0 text-muted-foreground hover:text-foreground hover:bg-secondary/50 transition-all duration-300"
            >
              <Trophy size={18} />
            </Button>
          </Link>
        </div>
      </div>
      
      {/* Wallet Connect Modal */}
      <WalletConnectModal open={walletModalOpen} onOpenChange={setWalletModalOpen} />
    </div>
  );
};

export default BottomNavigation;