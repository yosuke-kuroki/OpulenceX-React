import { useState } from 'react';
import { ArrowLeftRight, Plus, Clock, CheckCircle, XCircle, Zap, Users, History } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Badge } from '@/components/ui/badge';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { useSwapManager } from '@/hooks/useSwapManager';
import SwapOfferCard from '@/components/SwapOfferCard';
import CreateSwapModal from '@/components/CreateSwapModal';

const SwapPage = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('received');
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  
  const {
    currentUser,
    getMyOffers,
    getReceivedOffers,
    getPendingOffersCount,
    swapOffers
  } = useSwapManager();

  const myOffers = getMyOffers();
  const receivedOffers = getReceivedOffers();
  const pendingCount = getPendingOffersCount();
  
  const completedSwaps = swapOffers.filter(offer => 
    (offer.fromUser.id === currentUser.id || offer.toUser.id === currentUser.id) && 
    offer.status === 'completed'
  );

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'pending':
      case 'countered':
        return <Clock className="w-4 h-4" />;
      case 'accepted':
      case 'completed':
        return <CheckCircle className="w-4 h-4" />;
      case 'rejected':
        return <XCircle className="w-4 h-4" />;
      default:
        return <Clock className="w-4 h-4" />;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'pending':
        return 'bg-amber-500/20 text-amber-300 border-amber-500/30';
      case 'countered':
        return 'bg-blue-500/20 text-blue-300 border-blue-500/30';
      case 'accepted':
      case 'completed':
        return 'bg-green-500/20 text-green-300 border-green-500/30';
      case 'rejected':
        return 'bg-red-500/20 text-red-300 border-red-500/30';
      default:
        return 'bg-gray-500/20 text-gray-300 border-gray-500/30';
    }
  };

  return (
    <div className="min-h-screen bg-background pt-[88px] pb-20 lg:pb-0">
      <Header />
      
      {/* Animated Background */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-10 w-72 h-72 bg-gemstones-amethyst/5 rounded-full blur-3xl animate-float"></div>
        <div className="absolute bottom-40 right-20 w-96 h-96 bg-gemstones-pink-spinel/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '2s' }}></div>
        <div className="absolute top-1/2 left-1/3 w-64 h-64 bg-gemstones-sapphire/10 rounded-full blur-3xl animate-float" style={{ animationDelay: '1s' }}></div>
      </div>

      <div className="container mx-auto px-4 pt-24 pb-16 relative z-10">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="flex items-center justify-center gap-3 mb-8">
            <div className="w-12 h-12 bg-gradient-to-r from-gemstones-amethyst to-gemstones-pink-spinel rounded-xl flex items-center justify-center shadow-gemstones-amethyst animate-glow">
              <ArrowLeftRight className="w-6 h-6 text-white" />
            </div>
            <h1 className="text-4xl lg:text-6xl font-bold font-elegant">
              <span className="text-platinum">NFT </span>
              <span className="bg-gradient-to-r from-gemstones-amethyst via-gemstones-pink-spinel to-gemstones-sapphire bg-clip-text text-transparent">Swap</span>
              <span className="text-platinum"> Center</span>
            </h1>
          </div>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Trade your NFTs with other collectors in a secure, decentralized environment
          </p>
        </div>

        {/* Stats Overview */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div className="bg-card/50 backdrop-blur-sm border border-gemstones-amethyst/20 rounded-2xl p-6 hover:bg-card/70 transition-all duration-300">
            <div className="flex items-center gap-3 mb-2">
              <Zap className="w-5 h-5 text-gemstones-amethyst" />
              <span className="text-caption text-muted-foreground">Pending Offers</span>
            </div>
            <p className="text-2xl font-bold text-gemstones-amethyst">{pendingCount}</p>
          </div>
          
          <div className="bg-card/50 backdrop-blur-sm border border-gemstones-pink-spinel/20 rounded-2xl p-6 hover:bg-card/70 transition-all duration-300">
            <div className="flex items-center gap-3 mb-2">
              <Users className="w-5 h-5 text-gemstones-pink-spinel" />
              <span className="text-caption text-muted-foreground">My Offers</span>
            </div>
            <p className="text-2xl font-bold text-gemstones-pink-spinel">{myOffers.length}</p>
          </div>
          
          <div className="bg-card/50 backdrop-blur-sm border border-gemstones-sapphire/20 rounded-2xl p-6 hover:bg-card/70 transition-all duration-300">
            <div className="flex items-center gap-3 mb-2">
              <CheckCircle className="w-5 h-5 text-gemstones-sapphire" />
              <span className="text-caption text-muted-foreground">Completed</span>
            </div>
            <p className="text-2xl font-bold text-gemstones-sapphire">{completedSwaps.length}</p>
          </div>
          
          <div className="bg-card/50 backdrop-blur-sm border border-platinum/20 rounded-2xl p-6 hover:bg-card/70 transition-all duration-300">
            <div className="flex items-center gap-3 mb-2">
              <History className="w-5 h-5 text-platinum" />
              <span className="text-caption text-muted-foreground">Total Swaps</span>
            </div>
            <p className="text-2xl font-bold text-platinum">{swapOffers.length}</p>
          </div>
        </div>

        {/* Main Content */}
        <div className="bg-card/30 backdrop-blur-sm border border-gemstones-amethyst/20 rounded-3xl p-8">
          <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-8">
              <TabsList className="bg-card/50 border border-gemstones-amethyst/30 mb-4 md:mb-0">
                <TabsTrigger 
                  value="received" 
                  className="data-[state=active]:bg-gemstones-amethyst/20 data-[state=active]:text-gemstones-amethyst relative"
                >
                  Received Offers
                  {pendingCount > 0 && (
                    <Badge className="ml-2 bg-gemstones-amethyst text-background text-xs px-1.5 py-0.5">
                      {pendingCount}
                    </Badge>
                  )}
                </TabsTrigger>
                <TabsTrigger 
                  value="sent" 
                  className="data-[state=active]:bg-gemstones-amethyst/20 data-[state=active]:text-gemstones-amethyst"
                >
                  My Offers
                </TabsTrigger>
                <TabsTrigger 
                  value="history" 
                  className="data-[state=active]:bg-gemstones-amethyst/20 data-[state=active]:text-gemstones-amethyst"
                >
                  History
                </TabsTrigger>
              </TabsList>

              <Button 
                onClick={() => setIsCreateModalOpen(true)}
                className="bg-gradient-to-r from-gemstones-amethyst to-gemstones-pink-spinel text-white hover:shadow-gemstones-amethyst transition-all duration-300"
              >
                <Plus className="w-4 h-4 mr-2" />
                Create Swap Offer
              </Button>
            </div>

            <TabsContent value="received" className="space-y-6">
              {receivedOffers.length === 0 ? (
                <div className="text-center py-12">
                  <Users className="w-16 h-16 text-muted-foreground mx-auto mb-4 opacity-50" />
                  <h3 className="text-title text-muted-foreground mb-2">No offers received</h3>
                  <p className="text-body text-muted-foreground/70">
                    Your swap offers will appear here when other collectors reach out
                  </p>
                </div>
              ) : (
                receivedOffers.map((offer) => (
                  <SwapOfferCard 
                    key={offer.id} 
                    offer={offer} 
                    isReceived={true}
                  />
                ))
              )}
            </TabsContent>

            <TabsContent value="sent" className="space-y-6">
              {myOffers.length === 0 ? (
                <div className="text-center py-12">
                  <Zap className="w-16 h-16 text-muted-foreground mx-auto mb-4 opacity-50" />
                  <h3 className="text-title text-muted-foreground mb-2">No offers sent</h3>
                  <p className="text-body text-muted-foreground/70">
                    Create your first swap offer to start trading with other collectors
                  </p>
                  <Button 
                    onClick={() => setIsCreateModalOpen(true)}
                    className="mt-4 bg-gradient-to-r from-gemstones-amethyst to-gemstones-pink-spinel text-white hover:shadow-gemstones-amethyst transition-all duration-300"
                  >
                    <Plus className="w-4 h-4 mr-2" />
                    Create Swap Offer
                  </Button>
                </div>
              ) : (
                myOffers.map((offer) => (
                  <SwapOfferCard 
                    key={offer.id} 
                    offer={offer} 
                    isReceived={false}
                  />
                ))
              )}
            </TabsContent>

            <TabsContent value="history" className="space-y-6">
              {completedSwaps.length === 0 ? (
                <div className="text-center py-12">
                  <History className="w-16 h-16 text-muted-foreground mx-auto mb-4 opacity-50" />
                  <h3 className="text-title text-muted-foreground mb-2">No completed swaps</h3>
                  <p className="text-body text-muted-foreground/70">
                    Your swap history will appear here once you complete trades
                  </p>
                </div>
              ) : (
                completedSwaps.map((offer) => (
                  <SwapOfferCard 
                    key={offer.id} 
                    offer={offer} 
                    isReceived={offer.toUser.id === currentUser.id}
                    isHistory={true}
                  />
                ))
              )}
            </TabsContent>
          </Tabs>
        </div>
      </div>

      <CreateSwapModal 
        isOpen={isCreateModalOpen}
        onClose={() => setIsCreateModalOpen(false)}
      />

      <Footer />
    </div>
  );
};

export default SwapPage;