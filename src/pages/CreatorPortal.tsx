import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { 
  Shield, 
  Star, 
  Award, 
  Users, 
  TrendingUp, 
  Palette,
  Crown,
  Sparkles,
  ArrowRight,
  ArrowLeft
} from "lucide-react";
import { useNavigate } from "react-router-dom";

const CreatorPortal = () => {
  const navigate = useNavigate();


  const portalFeatures = [
    {
      icon: Shield,
      title: "Verified Status",
      description: "Exclusive verification process for authentic artists"
    },
    {
      icon: Palette,
      title: "Premium Tools",
      description: "Advanced minting and creation tools"
    },
    {
      icon: TrendingUp,
      title: "Analytics Dashboard",
      description: "Detailed insights and performance metrics"
    },
    {
      icon: Users,
      title: "Community Access",
      description: "Connect with collectors and fellow artists"
    }
  ];


  return (
    <div className="min-h-screen bg-background pt-[88px]">
      <Header />
      <section className="py-20 relative" id="creators">
      {/* Exclusive Background Effects */}
      <div className="absolute inset-0 bg-gradient-to-r from-gold/5 via-transparent to-opalescent/5"></div>
      <div className="absolute top-20 left-1/4 w-32 h-32 bg-gold/10 rounded-full blur-3xl animate-pulse"></div>
      <div className="absolute bottom-20 right-1/4 w-40 h-40 bg-opalescent/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }}></div>

      <div className="container mx-auto px-4 relative z-10">

        {/* Header - Clean Explore Style with Gold Theme */}
        <div className="bg-gradient-to-r from-background via-card/50 to-background">
          <div className="container mx-auto px-4 py-16">
            <div className="text-center">
              <div className="flex items-center justify-center gap-3 mb-8">
                <div className="w-12 h-12 bg-gradient-to-r from-gemstones-amethyst to-gemstones-pink-spinel rounded-xl flex items-center justify-center shadow-gemstones-amethyst animate-glow">
                  <Crown className="w-6 h-6 text-white" />
                </div>
                <h1 className="text-4xl lg:text-6xl font-bold font-elegant">
                  <span className="text-platinum">Creator</span>
                  <span className="bg-gradient-to-r from-gemstones-amethyst via-gemstones-pink-spinel to-gemstones-sapphire bg-clip-text text-transparent"> Portal</span>
                </h1>
              </div>
              
              <p className="text-muted-foreground text-lg max-w-3xl mx-auto leading-relaxed">
                An exclusive sanctuary for verified artists. Join our elite community of creators shaping the future of digital art.
              </p>
            </div>
          </div>
        </div>


        {/* Portal Features */}
        <div className="mb-16">
          <div className="text-center mb-12">
            <div className="flex items-center justify-center gap-3 mb-8">
              <div className="w-10 h-10 bg-gradient-to-r from-gemstones-amethyst to-gemstones-pink-spinel rounded-xl flex items-center justify-center shadow-gemstones-amethyst animate-glow">
                <Shield className="w-5 h-5 text-white" />
              </div>
              <h3 className="text-2xl font-bold font-elegant">
                <span className="text-platinum">Creator</span>
                <span className="bg-gradient-to-r from-gemstones-amethyst via-gemstones-pink-spinel to-gemstones-sapphire bg-clip-text text-transparent"> Benefits</span>
              </h3>
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {portalFeatures.map((feature, index) => (
              <Card 
                key={feature.title}
                className="bg-card/30 backdrop-blur-xl border-border hover:border-gold/30 transition-all duration-300 hover:bg-card/50 text-center p-6 group"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="flex justify-center mb-4">
                  <div className="p-3 bg-gradient-to-r from-gold/20 to-opalescent/20 rounded-xl group-hover:from-gold/30 group-hover:to-opalescent/30 transition-all duration-300">
                    <feature.icon className="w-6 h-6 text-gold" />
                  </div>
                </div>
                <h4 className="font-semibold text-card-foreground mb-2 font-elegant">{feature.title}</h4>
                <p className="text-muted-foreground text-sm">{feature.description}</p>
              </Card>
            ))}
          </div>
        </div>

        {/* CTA Section */}
        <div className="text-center">
          <Card className="bg-gradient-to-r from-card/50 to-card/30 backdrop-blur-xl border-gold/20 p-8 max-w-2xl mx-auto">
            <div className="flex justify-center mb-4">
              <div className="p-3 bg-gradient-to-r from-gold/20 to-opalescent/20 rounded-xl">
                <Crown className="w-8 h-8 text-gold" />
              </div>
            </div>
            <h3 className="text-2xl font-bold text-foreground mb-4 font-elegant">Join the Opulent Art Society</h3>
            <p className="text-muted-foreground mb-6 leading-relaxed">
              Apply for verification and unlock exclusive creator tools, premium analytics, and direct access to high-value collectors.
            </p>
            <div className="flex justify-center">
              <Button 
                variant="outline"
                className="border-gemstones-emerald text-gemstones-emerald hover:bg-gemstones-emerald/10 hover:border-gemstones-emerald hover:text-gemstones-emerald font-semibold"
                onClick={() => navigate('/join-opulent-society')}
              >
                <Shield className="w-4 h-4 mr-2" />
                Apply for Verification
              </Button>
            </div>
          </Card>
        </div>
      </div>
    </section>
    <Footer />
    </div>
  );
};

export default CreatorPortal;