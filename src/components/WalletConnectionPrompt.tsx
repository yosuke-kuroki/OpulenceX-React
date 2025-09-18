import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { WalletConnectModal } from "@/components/WalletConnectModal";
import { 
  Wallet, 
  Trophy, 
  TrendingUp, 
  Coins,
  ArrowRightLeft,
  Shield,
  Users,
  History
} from "lucide-react";

const WalletConnectionPrompt = () => {
  const [walletModalOpen, setWalletModalOpen] = useState(false);

  const features = [
    {
      icon: Wallet,
      title: "NFT Portfolio",
      description: "View and manage your complete NFT collection with detailed analytics"
    },
    {
      icon: Coins,
      title: "Staking Programs", 
      description: "Access OpulStake, SocietyStake, and other reward programs"
    },
    {
      icon: ArrowRightLeft,
      title: "Swap & Trade",
      description: "Create and manage swap offers with other collectors"
    },
    {
      icon: Trophy,
      title: "Achievements",
      description: "Track your progress and unlock exclusive rewards"
    },
    {
      icon: TrendingUp,
      title: "Portfolio Analytics",
      description: "Monitor your collection's value and performance"
    },
    {
      icon: History,
      title: "Transaction History",
      description: "Complete record of all your NFT activities"
    }
  ];

  return (
    <>
      <main className="container mx-auto px-4 py-8 max-w-4xl">
        <div className="text-center space-y-8">
          {/* Header */}
          <div className="space-y-4">
            <div className="w-24 h-24 mx-auto bg-gradient-to-r from-gemstones-amethyst to-gemstones-pink-spinel rounded-full flex items-center justify-center">
              <Wallet className="w-12 h-12 text-white" />
            </div>
            <h1 className="text-4xl font-bold bg-gradient-to-r from-gemstones-amethyst to-gemstones-pink-spinel bg-clip-text text-transparent">
              Connect Your XRPL Wallet
            </h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Access your personalized dashboard and unlock the full potential of your NFT journey
            </p>
          </div>

          {/* Connect Button */}
          <Button 
            size="lg"
            className="bg-gradient-to-r from-gemstones-amethyst to-gemstones-pink-spinel hover:from-gemstones-pink-spinel hover:to-gemstones-amethyst text-white border-none transition-all duration-300 hover:scale-105 shadow-platinum hover:shadow-platinum text-lg px-8 py-4 h-auto"
            onClick={() => setWalletModalOpen(true)}
          >
            <Wallet className="w-5 h-5 mr-2" />
            Connect XRPL Wallet
          </Button>

          {/* Features Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mt-16">
            {features.map((feature, index) => (
              <Card key={index} className="border-gemstones-amethyst/20 bg-card/50 backdrop-blur-sm hover:bg-card/80 transition-all duration-300">
                <CardContent className="p-6 text-center space-y-4">
                  <div className="w-12 h-12 mx-auto bg-gradient-to-r from-gemstones-amethyst/20 to-gemstones-pink-spinel/20 rounded-lg flex items-center justify-center">
                    <feature.icon className="w-6 h-6 text-gemstones-amethyst" />
                  </div>
                  <h3 className="font-semibold text-lg">{feature.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {feature.description}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Security Note */}
          <Card className="bg-gemstones-amethyst/5 border-gemstones-amethyst/20 max-w-2xl mx-auto mt-12">
            <CardContent className="p-6 flex items-start space-x-4">
              <Shield className="w-6 h-6 text-gemstones-amethyst mt-1 flex-shrink-0" />
              <div className="text-left space-y-2">
                <h4 className="font-semibold text-gemstones-amethyst">Secure & Safe</h4>
                <p className="text-sm text-muted-foreground">
                  Your wallet credentials are never stored on our servers. We use industry-standard 
                  security practices to ensure your assets remain under your complete control.
                </p>
              </div>
            </CardContent>
          </Card>
        </div>
      </main>

      <WalletConnectModal 
        open={walletModalOpen} 
        onOpenChange={setWalletModalOpen} 
      />
    </>
  );
};

export default WalletConnectionPrompt;