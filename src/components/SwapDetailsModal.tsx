import { useState } from 'react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Textarea } from '@/components/ui/textarea';
import { 
  ArrowRightLeft, 
  Check, 
  X, 
  MessageCircle, 
  Calendar,
  Coins,
  CheckCircle,
  RotateCcw,
  Send
} from 'lucide-react';
import { SwapOffer } from '@/hooks/useSwapManager';
import { useSwapManager } from '@/hooks/useSwapManager';

interface SwapDetailsModalProps {
  offer: SwapOffer;
  isOpen: boolean;
  onClose: () => void;
  isReceived: boolean;
}

const SwapDetailsModal = ({ offer, isOpen, onClose, isReceived }: SwapDetailsModalProps) => {
  const [showCounterForm, setShowCounterForm] = useState(false);
  const [counterMessage, setCounterMessage] = useState('');
  const { respondToOffer, createCounterOffer } = useSwapManager();

  const handleAccept = () => {
    respondToOffer(offer.id, 'accepted');
    onClose();
  };

  const handleReject = () => {
    respondToOffer(offer.id, 'rejected');
    onClose();
  };

  const handleCounterOffer = () => {
    // For demo purposes, we'll create a simplified counter offer
    // In a real app, this would open a more complex item selection interface
    createCounterOffer(
      offer.id,
      offer.requestedItems, // Simplified: counter with what they requested
      offer.offeredItems,   // For what they offered
      counterMessage
    );
    setShowCounterForm(false);
    setCounterMessage('');
    onClose();
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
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

  const otherUser = isReceived ? offer.fromUser : offer.toUser;

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto bg-card/95 backdrop-blur-sm border border-gold/30">
        <DialogHeader>
          <DialogTitle className="text-2xl font-bold text-gold flex items-center gap-3">
            <ArrowRightLeft className="w-6 h-6" />
            Swap Offer Details
          </DialogTitle>
        </DialogHeader>

        <div className="space-y-6">
          {/* Header Info */}
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <Avatar className="w-12 h-12 border-2 border-gold/30">
                <AvatarImage src={otherUser.avatar} alt={otherUser.name} />
                <AvatarFallback className="bg-gold/20 text-gold">
                  {otherUser.name.split(' ').map(n => n[0]).join('')}
                </AvatarFallback>
              </Avatar>
              
              <div>
                <div className="flex items-center gap-2">
                  <h3 className="font-semibold text-foreground">{otherUser.name}</h3>
                  {otherUser.verified && (
                    <CheckCircle className="w-4 h-4 text-blue-400" />
                  )}
                </div>
                <p className="text-sm text-muted-foreground">{otherUser.username}</p>
              </div>
            </div>

            <div className="text-right">
              <Badge className={getStatusColor(offer.status)}>
                {offer.status.charAt(0).toUpperCase() + offer.status.slice(1)}
              </Badge>
              <div className="flex items-center gap-1 text-xs text-muted-foreground mt-2">
                <Calendar className="w-3 h-3" />
                {formatDate(offer.createdAt)}
              </div>
            </div>
          </div>

          {/* Swap Items */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Offered Items */}
            <div className="space-y-4">
              <h4 className="font-semibold text-lg text-gold">
                {isReceived ? 'They Offer' : 'You Offer'}
              </h4>
              <div className="space-y-3">
                {offer.offeredItems.map((item, index) => (
                  <div key={index} className="bg-card/50 border border-gold/20 rounded-xl p-4">
                    {'type' in item ? (
                      <div className="flex items-center gap-3">
                        <div className="w-12 h-12 bg-gold/20 border border-gold/30 rounded-full flex items-center justify-center">
                          <Coins className="w-6 h-6 text-gold" />
                        </div>
                        <div>
                          <p className="font-semibold">{item.amount} {item.currency}</p>
                          <p className="text-sm text-muted-foreground">Cryptocurrency</p>
                        </div>
                      </div>
                    ) : (
                      <div className="flex items-center gap-3">
                        <img 
                          src={item.image} 
                          alt={item.name}
                          className="w-12 h-12 rounded-lg object-cover border border-gold/30"
                        />
                        <div className="flex-1">
                          <p className="font-semibold">{item.name} {item.number && `#${item.number}`}</p>
                          <p className="text-sm text-muted-foreground">
                            {item.stakingEligible && (
                              <span className="text-green-400">Staking Eligible • </span>
                            )}
                            {item.value}
                          </p>
                        </div>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* Requested Items */}
            <div className="space-y-4">
              <h4 className="font-semibold text-lg text-blue-400">
                {isReceived ? 'For Your Items' : 'They Want'}
              </h4>
              <div className="space-y-3">
                {offer.requestedItems.map((item, index) => (
                  <div key={index} className="bg-card/50 border border-blue-500/20 rounded-xl p-4">
                    {'type' in item ? (
                      <div className="flex items-center gap-3">
                        <div className="w-12 h-12 bg-blue-500/20 border border-blue-500/30 rounded-full flex items-center justify-center">
                          <Coins className="w-6 h-6 text-blue-400" />
                        </div>
                        <div>
                          <p className="font-semibold">{item.amount} {item.currency}</p>
                          <p className="text-sm text-muted-foreground">Cryptocurrency</p>
                        </div>
                      </div>
                    ) : (
                      <div className="flex items-center gap-3">
                        <img 
                          src={item.image} 
                          alt={item.name}
                          className="w-12 h-12 rounded-lg object-cover border border-blue-500/30"
                        />
                        <div className="flex-1">
                          <p className="font-semibold">{item.name} {item.number && `#${item.number}`}</p>
                          <p className="text-sm text-muted-foreground">
                            {item.stakingEligible && (
                              <span className="text-green-400">Staking Eligible • </span>
                            )}
                            {item.value}
                          </p>
                        </div>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Message */}
          {offer.message && (
            <div className="bg-card/30 border border-gold/20 rounded-xl p-4">
              <div className="flex items-start gap-2">
                <MessageCircle className="w-5 h-5 text-gold mt-0.5" />
                <div>
                  <h5 className="font-medium text-gold mb-2">Message</h5>
                  <p className="text-muted-foreground italic">"{offer.message}"</p>
                </div>
              </div>
            </div>
          )}

          {/* Counter Offers */}
          {offer.counterOffers && offer.counterOffers.length > 0 && (
            <div className="space-y-4">
              <h4 className="font-semibold text-lg text-blue-400 flex items-center gap-2">
                <RotateCcw className="w-5 h-5" />
                Counter Offers ({offer.counterOffers.length})
              </h4>
              {offer.counterOffers.map((counterOffer, index) => (
                <div key={counterOffer.id} className="bg-blue-500/10 border border-blue-500/20 rounded-xl p-4">
                  <div className="flex items-center justify-between mb-3">
                    <span className="font-medium">{counterOffer.fromUser.name}</span>
                    <Badge className="bg-blue-500/20 text-blue-300">
                      {counterOffer.status}
                    </Badge>
                  </div>
                  {counterOffer.message && (
                    <p className="text-sm text-muted-foreground italic mb-2">
                      "{counterOffer.message}"
                    </p>
                  )}
                  <div className="text-xs text-muted-foreground">
                    {formatDate(counterOffer.createdAt)}
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Counter Offer Form */}
          {showCounterForm && (
            <div className="bg-card/30 border border-gold/20 rounded-xl p-4 space-y-4">
              <h5 className="font-medium text-gold">Create Counter Offer</h5>
              <Textarea
                placeholder="Add a message for your counter offer..."
                value={counterMessage}
                onChange={(e) => setCounterMessage(e.target.value)}
                className="border-gold/30 focus:border-gold"
              />
              <div className="flex gap-2">
                <Button onClick={handleCounterOffer} className="bg-blue-600 hover:bg-blue-700">
                  <Send className="w-4 h-4 mr-2" />
                  Send Counter Offer
                </Button>
                <Button variant="outline" onClick={() => setShowCounterForm(false)}>
                  Cancel
                </Button>
              </div>
            </div>
          )}

          {/* Action Buttons */}
          {isReceived && (offer.status === 'pending' || offer.status === 'countered') && (
            <div className="flex gap-4 pt-4 border-t border-gold/20">
              <Button
                onClick={handleAccept}
                className="flex-1 bg-green-600 hover:bg-green-700 text-white"
              >
                <Check className="w-4 h-4 mr-2" />
                Accept Offer
              </Button>
              
              <Button
                variant="outline"
                onClick={() => setShowCounterForm(!showCounterForm)}
                className="flex-1 border-blue-500/30 text-blue-400 hover:bg-blue-500/10"
              >
                <RotateCcw className="w-4 h-4 mr-2" />
                Counter Offer
              </Button>
              
              <Button
                variant="outline"
                onClick={handleReject}
                className="flex-1 border-red-500/30 text-red-400 hover:bg-red-500/10"
              >
                <X className="w-4 h-4 mr-2" />
                Reject
              </Button>
            </div>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default SwapDetailsModal;