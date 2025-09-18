import React from 'react';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Wallet, Smartphone, Globe, Loader2 } from 'lucide-react';
import { useWalletContext } from '@/contexts/WalletContext';
import { useToast } from '@/hooks/use-toast';

interface WalletConnectModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export const WalletConnectModal: React.FC<WalletConnectModalProps> = ({
  open,
  onOpenChange,
}) => {
  const { connectWallet, isLoading } = useWalletContext();
  const { toast } = useToast();

  const handleConnect = async (type: 'xaman' | 'walletconnect') => {
    try {
      await connectWallet(type);
      onOpenChange(false);
      toast({
        title: 'Wallet Connected',
        description: 'Your XRPL wallet has been successfully connected.',
      });
    } catch (error) {
      toast({
        title: 'Connection Failed',
        description: 'Failed to connect wallet. Please try again.',
        variant: 'destructive',
      });
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Wallet className="h-5 w-5" />
            Connect XRPL Wallet
          </DialogTitle>
          <DialogDescription>
            Choose your preferred wallet provider to connect to the XRP Ledger.
          </DialogDescription>
        </DialogHeader>
        
        <div className="space-y-3">
          <Card className="p-4">
            <Button
              variant="outline"
              className="w-full justify-start gap-3 h-auto p-4 border-border hover:bg-muted/50"
              onClick={() => handleConnect('xaman')}
              disabled={isLoading}
            >
              <div className="flex items-center justify-center w-8 h-8 rounded-lg bg-primary/10">
                <Smartphone className="w-4 h-4 text-primary" />
              </div>
              <div className="text-left flex-1">
                <div className="font-medium">Xaman Wallet</div>
                <div className="text-sm text-muted-foreground">
                  Connect using Xaman mobile app
                </div>
              </div>
              {isLoading && (
                <Loader2 className="w-4 h-4 animate-spin" />
              )}
            </Button>
          </Card>

          <Card className="p-4">
            <Button
              variant="outline"
              className="w-full justify-start gap-3 h-auto p-4 border-border hover:bg-muted/50"
              onClick={() => handleConnect('walletconnect')}
              disabled={isLoading}
            >
              <div className="flex items-center justify-center w-8 h-8 rounded-lg bg-primary/10">
                <Globe className="w-4 h-4 text-primary" />
              </div>
              <div className="text-left flex-1">
                <div className="font-medium">WalletConnect</div>
                <div className="text-sm text-muted-foreground">
                  Connect using WalletConnect protocol
                </div>
              </div>
              {isLoading && (
                <Loader2 className="w-4 h-4 animate-spin" />
              )}
            </Button>
          </Card>
        </div>

        <div className="text-xs text-muted-foreground text-center mt-4">
          By connecting a wallet, you agree to our Terms of Service and Privacy Policy.
        </div>
      </DialogContent>
    </Dialog>
  );
};