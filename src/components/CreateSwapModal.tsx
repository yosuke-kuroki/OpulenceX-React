import { useState } from 'react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { 
  Plus, 
  X, 
  Search, 
  Coins, 
  Users,
  ArrowRightLeft,
  Send,
  CheckCircle
} from 'lucide-react';
import { useSwapManager, NFTItem, TokenOffer, MockUser } from '@/hooks/useSwapManager';

interface CreateSwapModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const CreateSwapModal = ({ isOpen, onClose }: CreateSwapModalProps) => {
  const { currentUser, getAllUsers, createSwapOffer } = useSwapManager();
  const [selectedUser, setSelectedUser] = useState<MockUser | null>(null);
  const [mySelectedItems, setMySelectedItems] = useState<(NFTItem | TokenOffer)[]>([]);
  const [theirSelectedItems, setTheirSelectedItems] = useState<(NFTItem | TokenOffer)[]>([]);
  const [xrpAmount, setXrpAmount] = useState('');
  const [message, setMessage] = useState('');
  const [searchQuery, setSearchQuery] = useState('');

  const allUsers = getAllUsers();
  const filteredUsers = allUsers.filter(user => 
    user.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    user.username.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleCreateOffer = () => {
    if (!selectedUser || (mySelectedItems.length === 0 && !xrpAmount)) {
      return;
    }

    const offeredItems = [...mySelectedItems];
    if (xrpAmount && parseFloat(xrpAmount) > 0) {
      offeredItems.push({
        type: 'token',
        amount: parseFloat(xrpAmount),
        currency: 'XRP'
      });
    }

    createSwapOffer(selectedUser, offeredItems, theirSelectedItems, message);
    
    // Reset form
    setSelectedUser(null);
    setMySelectedItems([]);
    setTheirSelectedItems([]);
    setXrpAmount('');
    setMessage('');
    setSearchQuery('');
    
    onClose();
  };

  const toggleMyItem = (item: NFTItem) => {
    setMySelectedItems(prev => {
      const exists = prev.find(i => 'id' in i && i.id === item.id);
      if (exists) {
        return prev.filter(i => !('id' in i) || i.id !== item.id);
      }
      return [...prev, item];
    });
  };

  const toggleTheirItem = (item: NFTItem) => {
    setTheirSelectedItems(prev => {
      const exists = prev.find(i => 'id' in i && i.id === item.id);
      if (exists) {
        return prev.filter(i => !('id' in i) || i.id !== item.id);
      }
      return [...prev, item];
    });
  };

  const reset = () => {
    setSelectedUser(null);
    setMySelectedItems([]);
    setTheirSelectedItems([]);
    setXrpAmount('');
    setMessage('');
    setSearchQuery('');
  };

  return (
    <Dialog open={isOpen} onOpenChange={() => { onClose(); reset(); }}>
      <DialogContent className="max-w-6xl max-h-[90vh] overflow-y-auto bg-card/95 backdrop-blur-sm border border-gold/30">
        <DialogHeader>
          <DialogTitle className="text-2xl font-bold text-gold flex items-center gap-3">
            <Plus className="w-6 h-6" />
            Create Swap Offer
          </DialogTitle>
        </DialogHeader>

        <div className="space-y-6">
          {!selectedUser ? (
            /* User Selection */
            <div className="space-y-4">
              <h3 className="text-lg font-semibold text-foreground">Select a User to Trade With</h3>
              
              <div className="relative">
                <Search className="absolute left-3 top-3 w-4 h-4 text-muted-foreground" />
                <Input
                  placeholder="Search users..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10 border-gold/30 focus:border-gold"
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-h-96 overflow-y-auto">
                {filteredUsers.map(user => (
                  <div
                    key={user.id}
                    onClick={() => setSelectedUser(user)}
                    className="bg-card/50 border border-gold/20 rounded-xl p-4 cursor-pointer hover:bg-card/70 transition-all duration-300"
                  >
                    <div className="flex items-center gap-4">
                      <Avatar className="w-12 h-12 border-2 border-gold/30">
                        <AvatarImage src={user.avatar} alt={user.name} />
                        <AvatarFallback className="bg-gold/20 text-gold">
                          {user.name.split(' ').map(n => n[0]).join('')}
                        </AvatarFallback>
                      </Avatar>
                      
                      <div className="flex-1">
                        <div className="flex items-center gap-2">
                          <h4 className="font-semibold">{user.name}</h4>
                          {user.verified && (
                            <CheckCircle className="w-4 h-4 text-blue-400" />
                          )}
                          {user.isOnline && (
                            <div className="w-2 h-2 bg-green-400 rounded-full"></div>
                          )}
                        </div>
                        <p className="text-sm text-muted-foreground">{user.username}</p>
                        <p className="text-xs text-muted-foreground mt-1">
                          {user.nfts.length} NFTs available
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ) : (
            /* Swap Configuration */
            <div className="space-y-6">
              {/* Selected User Header */}
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <Avatar className="w-12 h-12 border-2 border-gold/30">
                    <AvatarImage src={selectedUser.avatar} alt={selectedUser.name} />
                    <AvatarFallback className="bg-gold/20 text-gold">
                      {selectedUser.name.split(' ').map(n => n[0]).join('')}
                    </AvatarFallback>
                  </Avatar>
                  <div>
                    <h3 className="font-semibold text-lg">Trading with {selectedUser.name}</h3>
                    <p className="text-sm text-muted-foreground">{selectedUser.username}</p>
                  </div>
                </div>
                <Button
                  variant="outline"
                  onClick={() => setSelectedUser(null)}
                  className="border-gold/30"
                >
                  Change User
                </Button>
              </div>

              {/* Items Selection */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Your Items */}
                <div className="space-y-4">
                  <h4 className="font-semibold text-gold">Your Offer</h4>
                  
                  <Tabs defaultValue="nfts" className="w-full">
                    <TabsList className="bg-card/50">
                      <TabsTrigger value="nfts">NFTs</TabsTrigger>
                      <TabsTrigger value="tokens">XRP</TabsTrigger>
                    </TabsList>
                    
                    <TabsContent value="nfts" className="space-y-3">
                      <div className="max-h-64 overflow-y-auto space-y-2">
                        {currentUser.nfts.filter(nft => nft.isAvailableForSwap).map(nft => (
                          <div
                            key={nft.id}
                            onClick={() => toggleMyItem(nft)}
                            className={`border rounded-xl p-3 cursor-pointer transition-all duration-300 ${
                              mySelectedItems.find(i => 'id' in i && i.id === nft.id)
                                ? 'border-gold bg-gold/10'
                                : 'border-gold/20 hover:border-gold/40'
                            }`}
                          >
                            <div className="flex items-center gap-3">
                              <img 
                                src={nft.image} 
                                alt={nft.name}
                                className="w-10 h-10 rounded-lg object-cover"
                              />
                              <div className="flex-1">
                                <p className="font-medium text-sm">{nft.name} #{nft.number}</p>
                                <p className="text-xs text-muted-foreground">{nft.value}</p>
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    </TabsContent>
                    
                    <TabsContent value="tokens">
                      <div className="space-y-3">
                        <div className="flex items-center gap-3">
                          <Coins className="w-8 h-8 text-gold" />
                          <Input
                            type="number"
                            placeholder="Amount in XRP"
                            value={xrpAmount}
                            onChange={(e) => setXrpAmount(e.target.value)}
                            className="border-gold/30 focus:border-gold"
                          />
                        </div>
                      </div>
                    </TabsContent>
                  </Tabs>

                  {/* Selected Items Summary */}
                  {(mySelectedItems.length > 0 || xrpAmount) && (
                    <div className="bg-gold/10 border border-gold/30 rounded-xl p-4">
                      <h5 className="font-medium text-gold mb-2">Selected Items</h5>
                      <div className="space-y-2">
                        {mySelectedItems.map((item, index) => (
                          <div key={index} className="flex items-center justify-between">
                            <span className="text-sm">
                              {'name' in item ? `${item.name} #${item.number}` : `${item.amount} ${item.currency}`}
                            </span>
                            <Button
                              size="sm"
                              variant="outline"
                              onClick={() => setMySelectedItems(prev => prev.filter((_, i) => i !== index))}
                            >
                              <X className="w-3 h-3" />
                            </Button>
                          </div>
                        ))}
                        {xrpAmount && (
                          <div className="flex items-center justify-between">
                            <span className="text-sm">{xrpAmount} XRP</span>
                            <Button
                              size="sm"
                              variant="outline"
                              onClick={() => setXrpAmount('')}
                            >
                              <X className="w-3 h-3" />
                            </Button>
                          </div>
                        )}
                      </div>
                    </div>
                  )}
                </div>

                {/* Their Items */}
                <div className="space-y-4">
                  <h4 className="font-semibold text-blue-400">Request from {selectedUser.name}</h4>
                  
                  <div className="max-h-80 overflow-y-auto space-y-2">
                    {selectedUser.nfts.filter(nft => nft.isAvailableForSwap).map(nft => (
                      <div
                        key={nft.id}
                        onClick={() => toggleTheirItem(nft)}
                        className={`border rounded-xl p-3 cursor-pointer transition-all duration-300 ${
                          theirSelectedItems.find(i => 'id' in i && i.id === nft.id)
                            ? 'border-blue-400 bg-blue-500/10'
                            : 'border-blue-500/20 hover:border-blue-500/40'
                        }`}
                      >
                        <div className="flex items-center gap-3">
                          <img 
                            src={nft.image} 
                            alt={nft.name}
                            className="w-10 h-10 rounded-lg object-cover"
                          />
                          <div className="flex-1">
                            <p className="font-medium text-sm">{nft.name} #{nft.number}</p>
                            <p className="text-xs text-muted-foreground">{nft.value}</p>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Requested Items Summary */}
                  {theirSelectedItems.length > 0 && (
                    <div className="bg-blue-500/10 border border-blue-500/30 rounded-xl p-4">
                      <h5 className="font-medium text-blue-400 mb-2">Requested Items</h5>
                      <div className="space-y-2">
                        {theirSelectedItems.map((item, index) => (
                          <div key={index} className="flex items-center justify-between">
                            <span className="text-sm">
                              {'name' in item ? `${item.name} #${item.number}` : `${item.amount} ${item.currency}`}
                            </span>
                            <Button
                              size="sm"
                              variant="outline"
                              onClick={() => setTheirSelectedItems(prev => prev.filter((_, i) => i !== index))}
                            >
                              <X className="w-3 h-3" />
                            </Button>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </div>

              {/* Message */}
              <div className="space-y-3">
                <h4 className="font-semibold">Add a Message (Optional)</h4>
                <Textarea
                  placeholder="Write a message to accompany your swap offer..."
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  className="border-gold/30 focus:border-gold"
                />
              </div>

              {/* Actions */}
              <div className="flex gap-4 pt-4 border-t border-gold/20">
                <Button
                  onClick={handleCreateOffer}
                  disabled={!selectedUser || (mySelectedItems.length === 0 && !xrpAmount)}
                  className="flex-1 bg-gradient-to-r from-gold to-gold-muted text-white hover:shadow-gold"
                >
                  <Send className="w-4 h-4 mr-2" />
                  Send Swap Offer
                </Button>
                <Button
                  variant="outline"
                  onClick={() => { onClose(); reset(); }}
                  className="border-gold/30"
                >
                  Cancel
                </Button>
              </div>
            </div>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default CreateSwapModal;