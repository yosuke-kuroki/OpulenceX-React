import { useState } from 'react';
import { 
  Clock, 
  CheckCircle, 
  XCircle, 
  ArrowRightLeft, 
  MessageCircle,
  User,
  Calendar,
  Coins,
  Eye,
  Check,
  X,
  RotateCcw
} from 'lucide-react';
import { SwapOffer } from '@/hooks/useSwapManager';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Card } from '@/components/ui/card';
import SwapDetailsModal from '@/components/SwapDetailsModal';
import { useSwapManager } from '@/hooks/useSwapManager';

interface SwapOfferCardProps {
  offer: SwapOffer;
  isReceived: boolean;
  isHistory?: boolean;
}

const SwapOfferCard = ({ offer, isReceived, isHistory = false }: SwapOfferCardProps) => {
  const [isDetailsOpen, setIsDetailsOpen] = useState(false);
  const { respondToOffer } = useSwapManager();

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

  const formatTimeAgo = (dateString: string) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffInHours = Math.floor((now.getTime() - date.getTime()) / (1000 * 60 * 60));
    
    if (diffInHours < 1) return 'Just now';
    if (diffInHours < 24) return `${diffInHours}h ago`;
    
    const diffInDays = Math.floor(diffInHours / 24);
    return `${diffInDays}d ago`;
  };

  const handleAccept = () => {
    respondToOffer(offer.id, 'accepted');
  };

  const handleReject = () => {
    respondToOffer(offer.id, 'rejected');
  };

  const otherUser = isReceived ? offer.fromUser : offer.toUser;

  return (
    <>
      <Card className="bg-card/50 backdrop-blur-sm border border-gold/20 rounded-2xl p-6 hover:bg-card/70 transition-all duration-300">
        <div className="flex flex-col lg:flex-row lg:items-center gap-6">
          {/* User Info */}
          <div className="flex items-center gap-4 min-w-0">
            <Avatar className="w-12 h-12 border-2 border-gold/30">
              <AvatarImage src={otherUser.avatar} alt={otherUser.name} />
              <AvatarFallback className="bg-gold/20 text-gold">
                {otherUser.name.split(' ').map(n => n[0]).join('')}
              </AvatarFallback>
            </Avatar>
            
            <div className="min-w-0 flex-1">
              <div className="flex items-center gap-2 mb-1">
                <h3 className="font-semibold text-foreground truncate">{otherUser.name}</h3>
                {otherUser.verified && (
                  <CheckCircle className="w-4 h-4 text-blue-400 flex-shrink-0" />
                )}
                {otherUser.isOnline && (
                  <div className="w-2 h-2 bg-green-400 rounded-full flex-shrink-0"></div>
                )}
              </div>
              <p className="text-sm text-muted-foreground truncate">{otherUser.username}</p>
            </div>
          </div>

          {/* Swap Direction */}
          <div className="flex items-center gap-4 text-sm text-muted-foreground">
            <span className="font-medium">
              {isReceived ? 'Wants to trade with you' : `Offer to ${otherUser.name}`}
            </span>
            <ArrowRightLeft className="w-4 h-4 text-gold" />
          </div>

          {/* Items Preview */}
          <div className="flex items-center gap-3 min-w-0 flex-1">
            {/* Offered Items */}
            <div className="flex items-center gap-2 min-w-0">
              <span className="text-xs text-muted-foreground whitespace-nowrap">
                {isReceived ? 'Offering' : 'You offer'}:
              </span>
              <div className="flex -space-x-2">
                {offer.offeredItems.slice(0, 3).map((item, index) => (
                  <div key={index}>
                    {'type' in item ? (
                      <div className="w-8 h-8 bg-gold/20 border-2 border-gold/50 rounded-full flex items-center justify-center">
                        <Coins className="w-4 h-4 text-gold" />
                      </div>
                    ) : (
                      <img 
                        src={item.image} 
                        alt={item.name}
                        className="w-8 h-8 rounded-full border-2 border-gold/50 object-cover"
                      />
                    )}
                  </div>
                ))}
                {offer.offeredItems.length > 3 && (
                  <div className="w-8 h-8 bg-muted border-2 border-gold/50 rounded-full flex items-center justify-center text-xs">
                    +{offer.offeredItems.length - 3}
                  </div>
                )}
              </div>
            </div>

            {/* Arrow */}
            <ArrowRightLeft className="w-3 h-3 text-muted-foreground flex-shrink-0" />

            {/* Requested Items */}
            <div className="flex items-center gap-2 min-w-0">
              <span className="text-xs text-muted-foreground whitespace-nowrap">
                {isReceived ? 'For your' : 'Wants'}:
              </span>
              <div className="flex -space-x-2">
                {offer.requestedItems.slice(0, 3).map((item, index) => (
                  <div key={index}>
                    {'type' in item ? (
                      <div className="w-8 h-8 bg-gold/20 border-2 border-gold/50 rounded-full flex items-center justify-center">
                        <Coins className="w-4 h-4 text-gold" />
                      </div>
                    ) : (
                      <img 
                        src={item.image} 
                        alt={item.name}
                        className="w-8 h-8 rounded-full border-2 border-gold/50 object-cover"
                      />
                    )}
                  </div>
                ))}
                {offer.requestedItems.length > 3 && (
                  <div className="w-8 h-8 bg-muted border-2 border-gold/50 rounded-full flex items-center justify-center text-xs">
                    +{offer.requestedItems.length - 3}
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Status and Actions */}
          <div className="flex items-center gap-4">
            <div className="text-right">
              <Badge className={`${getStatusColor(offer.status)} flex items-center gap-1 mb-2`}>
                {getStatusIcon(offer.status)}
                {offer.status.charAt(0).toUpperCase() + offer.status.slice(1)}
              </Badge>
              <div className="flex items-center gap-1 text-xs text-muted-foreground">
                <Calendar className="w-3 h-3" />
                {formatTimeAgo(offer.createdAt)}
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex items-center gap-2">
              <Button
                variant="outline"
                size="sm"
                onClick={() => setIsDetailsOpen(true)}
                className="border-gold/30 text-gold hover:bg-gold/10"
              >
                <Eye className="w-4 h-4" />
              </Button>

              {isReceived && (offer.status === 'pending' || offer.status === 'countered') && !isHistory && (
                <>
                  <Button
                    size="sm"
                    onClick={handleAccept}
                    className="bg-green-600 hover:bg-green-700 text-white"
                  >
                    <Check className="w-4 h-4" />
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={handleReject}
                    className="border-red-500/30 text-red-400 hover:bg-red-500/10"
                  >
                    <X className="w-4 h-4" />
                  </Button>
                </>
              )}
            </div>
          </div>
        </div>

        {/* Message Preview */}
        {offer.message && (
          <div className="mt-4 pt-4 border-t border-gold/20">
            <div className="flex items-start gap-2">
              <MessageCircle className="w-4 h-4 text-muted-foreground mt-0.5 flex-shrink-0" />
              <p className="text-sm text-muted-foreground italic line-clamp-2">
                "{offer.message}"
              </p>
            </div>
          </div>
        )}

        {/* Counter Offers Indicator */}
        {offer.counterOffers && offer.counterOffers.length > 0 && (
          <div className="mt-4 pt-4 border-t border-gold/20">
            <div className="flex items-center gap-2 text-sm text-blue-400">
              <RotateCcw className="w-4 h-4" />
              {offer.counterOffers.length} counter offer{offer.counterOffers.length > 1 ? 's' : ''}
            </div>
          </div>
        )}
      </Card>

      <SwapDetailsModal 
        offer={offer}
        isOpen={isDetailsOpen}
        onClose={() => setIsDetailsOpen(false)}
        isReceived={isReceived}
      />
    </>
  );
};

export default SwapOfferCard;