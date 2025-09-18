
import React from 'react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { TrendingUp } from "lucide-react";

const Stats = () => {
  const stats24h = [
    { label: "Volume Traded", value: "$12.5M", icon: "💰", change: "+8.3%" },
    { label: "Active Traders", value: "15.2K", icon: "👥", change: "+12.7%" },
    { label: "NFTs Sold", value: "3,847", icon: "🎨", change: "+5.2%" },
    { label: "Avg Sale Price", value: "$3.2K", icon: "✨", change: "-2.1%" }
  ];

  const stats1w = [
    { label: "Volume Traded", value: "$89.3M", icon: "💰", change: "+15.6%" },
    { label: "Active Traders", value: "42.8K", icon: "👥", change: "+9.4%" },
    { label: "NFTs Sold", value: "28,156", icon: "🎨", change: "+18.9%" },
    { label: "Avg Sale Price", value: "$3.8K", icon: "✨", change: "+7.3%" }
  ];

  const allTimeStats = [
    { label: "Total Sales", value: "$180M+", icon: "💰" },
    { label: "Active Users", value: "400K+", icon: "👥" },
    { label: "NFTs Created", value: "2.5M+", icon: "🎨" },
    { label: "Artists Joined", value: "85K+", icon: "✨" }
  ];

  const StatCard = ({ stat, showChange = false }: { stat: any, showChange?: boolean }) => (
    <div className="text-center p-6 bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl hover:bg-white/10 hover:border-white/20 transition-all duration-300 hover:scale-105 hover:shadow-xl">
      <div className="text-4xl mb-4">{stat.icon}</div>
      <div className="text-3xl font-bold text-white mb-2">{stat.value}</div>
      <div className="text-gray-400 mb-2">{stat.label}</div>
      {showChange && stat.change && (
        <div className={`text-sm font-semibold ${stat.change.startsWith('+') ? 'text-green-400' : 'text-red-400'}`}>
          {stat.change}
        </div>
      )}
    </div>
  );

  return (
    <section className="py-20 bg-black/20 backdrop-blur-sm">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          {/* Horizontal Icon + Title Layout */}
          <div className="flex items-center justify-center gap-3 mb-6">
            <div className="p-3 bg-gradient-to-r from-gemstones-amethyst to-gemstones-pink-spinel rounded-xl border border-gemstones-amethyst/30 backdrop-blur-sm">
              <TrendingUp className="w-6 h-6 text-white" />
            </div>
            <h2 className="text-4xl lg:text-5xl font-elegant font-bold">
              <span className="text-platinum">Platform</span>{' '}
              <span className="bg-gradient-to-r from-gemstones-amethyst to-gemstones-pink-spinel bg-clip-text text-transparent">Statistics</span>
            </h2>
          </div>
          
          <p className="text-gray-300 text-lg">Track the pulse of our thriving NFT ecosystem with real-time data</p>
        </div>
        
        <Tabs defaultValue="24h" className="w-full max-w-6xl mx-auto">
          <TabsList className="grid w-full grid-cols-3 mb-12 bg-white/5 backdrop-blur-sm border border-white/10">
            <TabsTrigger value="24h" className="data-[state=active]:bg-gemstones-amethyst data-[state=active]:text-white">
              24 Hours
            </TabsTrigger>
            <TabsTrigger value="1w" className="data-[state=active]:bg-gemstones-amethyst data-[state=active]:text-white">
              1 Week
            </TabsTrigger>
            <TabsTrigger value="all" className="data-[state=active]:bg-gemstones-amethyst data-[state=active]:text-white">
              All Time
            </TabsTrigger>
          </TabsList>

          <TabsContent value="24h">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              {stats24h.map((stat, index) => (
                <div key={index} className="animate-fade-in" style={{ animationDelay: `${index * 0.1}s` }}>
                  <StatCard stat={stat} showChange={true} />
                </div>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="1w">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              {stats1w.map((stat, index) => (
                <div key={index} className="animate-fade-in" style={{ animationDelay: `${index * 0.1}s` }}>
                  <StatCard stat={stat} showChange={true} />
                </div>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="all">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              {allTimeStats.map((stat, index) => (
                <div key={index} className="animate-fade-in" style={{ animationDelay: `${index * 0.1}s` }}>
                  <StatCard stat={stat} />
                </div>
              ))}
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </section>
  );
};

export default Stats;
