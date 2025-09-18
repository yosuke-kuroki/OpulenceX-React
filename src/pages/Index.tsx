
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import FeaturedSection from "@/components/FeaturedSection";
import TrendingCollections from "@/components/TrendingCollections";
import LiveDrops from "@/components/LiveDrops";
import Stats from "@/components/Stats";
import Footer from "@/components/Footer";
import BottomNavigation from "@/components/BottomNavigation";

const Index = () => {
  return (
    <div className="min-h-screen bg-background text-foreground pt-[88px] pb-20 lg:pb-0">
      <div className="fixed inset-0 bg-[var(--luxury-gradient)] opacity-95 -z-10" />
      <div className="fixed inset-0 bg-[radial-gradient(circle_at_30%_20%,hsl(46_100%_68%/0.1)_0%,transparent_50%),radial-gradient(circle_at_70%_80%,hsl(280_100%_85%/0.15)_0%,transparent_50%)] -z-10" />
      <Header />
      <Hero />
      <FeaturedSection />
      <TrendingCollections />
      <LiveDrops />
      <Stats />
      <Footer />
      <BottomNavigation />
    </div>
  );
};

export default Index;
