import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { WalletProvider } from "@/contexts/WalletContext";
import BottomNavigation from "@/components/BottomNavigation";
import Index from "./pages/Index";
import Explore from "./pages/Explore";
import Auctions from "./pages/Auctions";
import Dashboard from "./pages/Dashboard";
import SwapPage from "./pages/SwapPage";
import CreatorPortal from "./pages/CreatorPortal";
import Mint from "./pages/Mint";
import Achievements from "./pages/Achievements";
import OpulAgent from "./pages/OpulAgent";
import CreateNFT from "./pages/CreateNFT";
import SingleNFTForm from "./pages/SingleNFTForm";
import MultipleNFTForm from "./pages/MultipleNFTForm";
import DynamicNFTForm from "./pages/DynamicNFTForm";
import NFTDetail from "./pages/NFTDetail";
import CollectionDetail from "./pages/CollectionDetail";
import CreateCollection from "./pages/CreateCollection";
import Profile from "./pages/Profile";
import EditProfile from "./pages/EditProfile";
import JoinOpulentSociety from "./pages/JoinOpulentSociety";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <WalletProvider>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/explore" element={<Explore />} />
          <Route path="/auctions" element={<Auctions />} />
          <Route path="/swap" element={<SwapPage />} />
          <Route path="/mint" element={<Mint />} />
          <Route path="/mint/nft" element={<SingleNFTForm />} />
          <Route path="/mint/multiple" element={<MultipleNFTForm />} />
          <Route path="/mint/dynamic" element={<DynamicNFTForm />} />
          <Route path="/mint/collection" element={<CreateCollection />} />
          <Route path="/nft/:id" element={<NFTDetail />} />
          <Route path="/collection/:id" element={<CollectionDetail />} />
          <Route path="/profile/:id" element={<Profile />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/profile/edit" element={<EditProfile />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/creator-portal" element={<CreatorPortal />} />
          <Route path="/join-opulent-society" element={<JoinOpulentSociety />} />
          <Route path="/achievements" element={<Achievements />} />
          <Route path="/opul-agent" element={<OpulAgent />} />
          {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
          <Route path="*" element={<NotFound />} />
        </Routes>
        <BottomNavigation />
        </BrowserRouter>
      </TooltipProvider>
    </WalletProvider>
  </QueryClientProvider>
);

export default App;
