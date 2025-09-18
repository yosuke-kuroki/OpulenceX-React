
import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import SearchOverlay from "@/components/SearchOverlay";
import { WalletConnectModal } from "@/components/WalletConnectModal";
import { Menu, X, Wallet, Search, Plus, User, Trophy, HelpCircle, Shield, Compass, ArrowRightLeft, Gavel, Paintbrush, LogOut, ChevronDown, Layers } from "lucide-react";
import { useSwapManager } from "@/hooks/useSwapManager";
import { useWallet } from "@/hooks/useWallet";

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [walletModalOpen, setWalletModalOpen] = useState(false);
  const { getPendingOffersCount } = useSwapManager();
  const pendingSwapsCount = getPendingOffersCount();
  const { isConnected, walletAddress, disconnectWallet, truncateAddress, copyAddress } = useWallet();

  // Keyboard shortcut for search
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        setSearchOpen(true);
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, []);

  const navItems = [
    { name: "Mint", href: "/mint", icon: Plus },
    { name: "Dashboard", href: "/dashboard", icon: User },
    { name: "Creator Portal", href: "/creator-portal", icon: Paintbrush },
  ];

  const exploreDropdownItems = [
    { name: "NFT Collections", href: "/explore", icon: Layers },
    { name: "Auctions", href: "/auctions", icon: Gavel },
    { name: "Swaps", href: "/swap", icon: ArrowRightLeft, badge: pendingSwapsCount > 0 ? pendingSwapsCount : undefined },
  ];

  return (
    <header className="fixed top-0 left-0 right-0 z-50 w-full backdrop-blur-xl bg-glass-dark border-b border-glass-border shadow-luxury">
      <div className="container mx-auto px-3 lg:px-4 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-2 lg:space-x-3 hover:opacity-80 transition-opacity duration-300">
            <div className="w-8 h-8 lg:w-10 lg:h-10 bg-gradient-to-r from-platinum to-platinum-dark rounded-xl flex items-center justify-center shadow-platinum animate-glow">
              <span className="text-background font-bold text-base lg:text-lg font-modern">O</span>
            </div>
            <span className="text-foreground font-bold text-xl lg:text-2xl font-modern tracking-wide">OpulX</span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center space-x-0 lg:space-x-0.5">
            {/* Mint */}
            <Link
              to={navItems[0].href}
              className="flex items-center gap-1.5 lg:gap-2 px-2.5 lg:px-3 py-2 rounded-lg text-sm lg:text-base text-muted-foreground hover:text-foreground hover:bg-secondary/50 transition-all duration-300 relative group"
            >
              <Plus className="w-4 h-4" />
              <span className="font-medium">{navItems[0].name}</span>
              <span className="absolute inset-0 rounded-lg bg-gradient-to-r from-platinum/20 to-gemstones-sapphire/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 -z-10"></span>
            </Link>
            
            {/* Explore Dropdown */}
            <DropdownMenu>
              <DropdownMenuTrigger className="flex items-center gap-1.5 lg:gap-2 px-2.5 lg:px-3 py-2 rounded-lg text-sm lg:text-base text-muted-foreground hover:text-foreground hover:bg-secondary/50 transition-all duration-300 relative group">
                <Compass className="w-4 h-4" />
                <span className="font-medium">Explore</span>
                <ChevronDown className="w-3 h-3" />
                <span className="absolute inset-0 rounded-lg bg-gradient-to-r from-platinum/20 to-gemstones-sapphire/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 -z-10"></span>
              </DropdownMenuTrigger>
              <DropdownMenuContent className="w-48 bg-glass-dark backdrop-blur-xl border border-glass-border shadow-luxury">
                {exploreDropdownItems.map((item) => (
                  <DropdownMenuItem key={item.name} asChild>
                    <Link
                      to={item.href}
                      className="flex items-center gap-3 px-3 py-2 text-muted-foreground hover:text-foreground hover:bg-secondary/30 transition-all duration-300"
                    >
                      <item.icon className="w-4 h-4" />
                      <span className="font-medium">{item.name}</span>
                      {item.badge && (
                        <Badge variant="gold" className="ml-auto text-xs min-w-[20px] h-5 flex items-center justify-center">
                          {item.badge}
                        </Badge>
                      )}
                    </Link>
                  </DropdownMenuItem>
                ))}
              </DropdownMenuContent>
            </DropdownMenu>
            
            {/* Remaining Nav Items */}
            {navItems.slice(1).map((item) => (
              <Link
                key={item.name}
                to={item.href}
                className="flex items-center gap-1.5 lg:gap-2 px-2.5 lg:px-3 py-2 rounded-lg text-sm lg:text-base text-muted-foreground hover:text-foreground hover:bg-secondary/50 transition-all duration-300 relative group"
              >
                <item.icon className="w-4 h-4" />
                <span className="font-medium">{item.name}</span>
                <span className="absolute inset-0 rounded-lg bg-gradient-to-r from-platinum/20 to-gemstones-sapphire/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 -z-10"></span>
              </Link>
            ))}
            
            {/* Search Button */}
            <button
              onClick={() => setSearchOpen(true)}
              className="flex items-center gap-1.5 lg:gap-2 px-2.5 lg:px-3 py-2 rounded-lg text-muted-foreground hover:text-foreground hover:bg-secondary/50 transition-all duration-300 relative group"
            >
              <Search className="w-4 h-4 lg:w-5 lg:h-5" strokeWidth={2.5} />
              <span className="absolute inset-0 rounded-lg bg-gradient-to-r from-platinum/20 to-gemstones-sapphire/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 -z-10"></span>
            </button>
          </nav>

          {/* Wallet & Features */}
          <div className="hidden lg:flex items-center space-x-2 lg:space-x-3">
            <Button 
              variant="outline" 
              size="sm"
              className="border-gemstones-emerald/30 text-gemstones-emerald hover:bg-gemstones-emerald/10 hover:border-gemstones-emerald hover:text-gemstones-emerald px-2 lg:px-3"
              title="Get Verified"
              onClick={() => window.location.href = '/join-opulent-society'}
            >
              <Shield className="w-4 h-4" />
              <span className="hidden lg:inline ml-1">Get Verified</span>
            </Button>
            
            {/* OpulAgent Icon */}
            <Link
              to="/opul-agent"
              className="flex items-center gap-1.5 lg:gap-2 px-2.5 lg:px-3 py-2 rounded-lg text-muted-foreground hover:text-foreground hover:bg-secondary/50 transition-all duration-300 relative group"
              title="OpulAgent"
            >
              <HelpCircle className="w-4 h-4 lg:w-5 lg:h-5" strokeWidth={2.5} />
              <span className="absolute inset-0 rounded-lg bg-gradient-to-r from-platinum/20 to-gemstones-sapphire/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 -z-10"></span>
            </Link>
            
            {/* Disconnect Button - Only visible when connected */}
            {isConnected && (
              <Button
                variant="ghost"
                size="sm"
                className="text-muted-foreground hover:text-foreground hover:bg-secondary/50 transition-all duration-300 px-2 lg:px-3"
                title="Disconnect Wallet"
                onClick={disconnectWallet}
              >
                <LogOut className="w-4 h-4" />
              </Button>
            )}
            
            {/* Wallet Connect/Address Button */}
            {isConnected ? (
            <Button 
              className="bg-gradient-to-r from-gemstones-amethyst to-gemstones-pink-spinel hover:from-gemstones-pink-spinel hover:to-gemstones-amethyst text-white border-none transition-all duration-300 hover:scale-105 shadow-platinum hover:shadow-platinum font-semibold px-3 lg:px-4"
              onClick={copyAddress}
              title="Click to copy wallet address"
              >
                <Wallet className="w-4 h-4" />
                <span className="ml-1 lg:ml-2">
                  {truncateAddress(walletAddress)}
                </span>
              </Button>
            ) : (
              <Button 
                className="bg-gradient-to-r from-gemstones-amethyst to-gemstones-pink-spinel hover:from-gemstones-pink-spinel hover:to-gemstones-amethyst text-white border-none transition-all duration-300 hover:scale-105 shadow-platinum hover:shadow-platinum font-semibold px-3 lg:px-4"
                onClick={() => setWalletModalOpen(true)}
              >
                <Wallet className="w-4 h-4" />
                <span className="ml-1 lg:ml-2">
                  <span className="hidden lg:inline">Connect XRPL</span>
                  <span className="lg:hidden">Connect</span>
                </span>
              </Button>
            )}
            
            {/* Achievements Icon */}
            <Link
              to="/achievements"
              className="flex items-center gap-1.5 lg:gap-2 px-2.5 lg:px-3 py-2 rounded-lg text-muted-foreground hover:text-foreground hover:bg-secondary/50 transition-all duration-300 relative group"
            >
              <Trophy className="w-4 h-4 lg:w-5 lg:h-5" strokeWidth={2.5} />
              <span className="absolute inset-0 rounded-lg bg-gradient-to-r from-platinum/20 to-gemstones-sapphire/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 -z-10"></span>
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="lg:hidden text-foreground p-2 hover:bg-secondary/50 rounded-lg transition-colors duration-300"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="lg:hidden mt-4 p-4 bg-glass-dark backdrop-blur-xl rounded-xl border border-glass-border animate-fade-in shadow-luxury">
            <nav className="flex flex-col space-y-3">
              {navItems.map((item) => (
                <Link
                  key={item.name}
                  to={item.href}
                  className="flex items-center gap-3 p-3 text-muted-foreground hover:text-foreground hover:bg-secondary/30 rounded-lg transition-all duration-300"
                  onClick={() => setIsMenuOpen(false)}
                >
                  <item.icon className="w-4 h-4" />
                  <span className="font-medium">{item.name}</span>
                </Link>
              ))}
              
              {/* Mobile Explore Dropdown Items */}
              {exploreDropdownItems.map((item) => (
                <Link
                  key={item.name}
                  to={item.href}
                  className="flex items-center gap-3 p-3 text-muted-foreground hover:text-foreground hover:bg-secondary/30 rounded-lg transition-all duration-300"
                  onClick={() => setIsMenuOpen(false)}
                >
                  <item.icon className="w-4 h-4" />
                  <span className="font-medium">{item.name}</span>
                  {item.badge && (
                    <Badge variant="gold" className="ml-auto text-xs min-w-[20px] h-5 flex items-center justify-center">
                      {item.badge}
                    </Badge>
                  )}
                </Link>
              ))}
              
              {/* Mobile OpulAgent Link */}
              <Link
                to="/opul-agent"
                className="flex items-center gap-3 p-3 text-muted-foreground hover:text-foreground hover:bg-secondary/30 rounded-lg transition-all duration-300"
                onClick={() => setIsMenuOpen(false)}
              >
                <HelpCircle className="w-4 h-4" />
                <span className="font-medium">OpulAgent</span>
              </Link>
              
              {/* Mobile Achievements Link */}
              <Link
                to="/achievements"
                className="flex items-center gap-3 p-3 text-muted-foreground hover:text-foreground hover:bg-secondary/30 rounded-lg transition-all duration-300"
                onClick={() => setIsMenuOpen(false)}
              >
                <Trophy className="w-4 h-4" />
                <span className="font-medium">Achievements</span>
              </Link>
              
              {/* Mobile Search Button */}
              <button
                onClick={() => {
                  setSearchOpen(true);
                  setIsMenuOpen(false);
                }}
                className="flex items-center gap-3 p-3 text-muted-foreground hover:text-foreground hover:bg-secondary/30 rounded-lg transition-all duration-300"
              >
                <Search className="w-4 h-4" />
                <span className="font-medium">Search</span>
              </button>
            </nav>
          </div>
        )}
        
        {/* Search Overlay */}
        <SearchOverlay open={searchOpen} setOpen={setSearchOpen} />
        
        {/* Wallet Connect Modal */}
        <WalletConnectModal open={walletModalOpen} onOpenChange={setWalletModalOpen} />
      </div>
    </header>
  );
};

export default Header;
