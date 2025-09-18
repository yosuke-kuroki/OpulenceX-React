import { useState } from "react";
import { Link } from "react-router-dom";
import html2pdf from "html2pdf.js";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Separator } from "@/components/ui/separator";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { 
  Search, 
  ChevronDown, 
  ChevronRight, 
  Bot, 
  Zap, 
  Trophy, 
  Palette, 
  ShoppingBag, 
  Users, 
  Settings, 
  Code, 
  HelpCircle,
  ArrowRight,
  CheckCircle,
  AlertCircle,
  Info,
  Star,
  Heart,
  Coins,
  Award,
  Target,
  TrendingUp,
  Shield,
  Network,
  Database,
  Cpu,
  Lock,
  Download
} from "lucide-react";

const OpulAgent = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [activeSection, setActiveSection] = useState<string | null>(null);
  const [isExporting, setIsExporting] = useState(false);

  // FAQ Data organized by categories
  const faqData = {
    platform: {
      title: "Platform Overview",
      icon: Bot,
      color: "from-purple-500 to-pink-500",
      items: [
        {
          question: "What is OpulX and how does it work?",
          answer: "OpulX is a premium NFT marketplace built on the XRP Ledger (XRPL), designed for luxury digital assets and high-value collectibles. The platform features advanced trading mechanisms, social features, and a sophisticated achievement system. OpulX leverages XRPL's speed, low costs, and built-in features like decentralized exchange functionality."
        },
        {
          question: "What makes OpulX different from other NFT marketplaces?",
          answer: "OpulX focuses on luxury and premium digital assets with features like: Advanced auction mechanisms, Social trading and galleries, Achievement and ranking systems, XRPL integration for fast/cheap transactions, Sophisticated filtering and discovery tools, Creator verification programs, and Dynamic NFT support."
        },
        {
          question: "What are the main fees on OpulX?",
          answer: "OpulX charges a 2.5% marketplace fee on successful sales. XRPL transaction fees are minimal (typically less than $0.01). Creator royalties are set by the original creator (typically 0-10%). No listing fees or gas fees like Ethereum-based platforms."
        },
        {
          question: "Is OpulX safe to use?",
          answer: "Yes, OpulX implements multiple security measures: Smart contract audits, Secure wallet integration, XRPL's built-in security features, Regular security updates, User verification systems, and Fraud detection mechanisms."
        }
      ]
    },
    getting_started: {
      title: "Getting Started & Account Setup",
      icon: Settings,
      color: "from-blue-500 to-cyan-500",
      items: [
        {
          question: "How do I create an account on OpulX?",
          answer: "1. Visit OpulX.com and click 'Connect XRPL Wallet' 2. Choose your preferred XRPL wallet (XUMM, Crossmark, etc.) 3. Approve the connection in your wallet 4. Complete your profile setup 5. Verify your email address 6. Optionally, complete identity verification for higher limits"
        },
        {
          question: "What wallets are supported?",
          answer: "OpulX supports major XRPL wallets including: XUMM (recommended for mobile), Crossmark (browser extension), Sologenic wallet, GateHub wallet, and Other XRPL-compatible wallets. Always use official wallet downloads and never share your seed phrase."
        },
        {
          question: "How do I fund my wallet for OpulX?",
          answer: "1. Purchase XRP from a reputable exchange (Coinbase, Binance, Kraken) 2. Send XRP to your XRPL wallet address 3. Ensure you maintain the 10 XRP minimum reserve 4. Your XRP will be available for purchases on OpulX 5. Consider keeping extra XRP for transaction fees and future purchases"
        },
        {
          question: "What is the verification process?",
          answer: "OpulX offers tiered verification: Basic (email only) - standard trading limits, Enhanced (ID verification) - higher limits and priority support, Creator (portfolio review) - ability to mint and sell NFTs, Verified Badge - for established creators and collectors. Each tier unlocks additional platform features."
        }
      ]
    },
    creating_minting: {
      title: "Creating & Minting NFTs",
      icon: Palette,
      color: "from-green-500 to-emerald-500",
      items: [
        {
          question: "How do I mint my first NFT on OpulX?",
          answer: "1. Navigate to the 'Mint' section 2. Choose NFT type (Single, Multiple, or Dynamic) 3. Upload your digital asset (image, video, audio, 3D) 4. Fill in metadata (name, description, properties) 5. Set royalty percentage (0-10%) 6. Choose minting options 7. Pay the minting fee (minimal XRPL transaction cost) 8. Your NFT will be created and appear in your collection"
        },
        {
          question: "What file formats are supported for NFTs?",
          answer: "OpulX supports various formats: Images: JPG, PNG, GIF, SVG, WEBP (up to 100MB), Videos: MP4, WEBM, MOV (up to 500MB), Audio: MP3, WAV, FLAC (up to 200MB), 3D Models: GLB, GLTF (up to 100MB), Documents: PDF (up to 50MB). Higher quality files recommended for premium NFTs."
        },
        {
          question: "What are Dynamic NFTs and how do I create them?",
          answer: "Dynamic NFTs can change over time based on external data or conditions. To create: 1. Choose 'Dynamic NFT' option when minting 2. Define changeable properties 3. Set update conditions or oracles 4. Enable mutability options 5. Configure evolution rules 6. Set update permissions. Dynamic NFTs are perfect for gaming items, evolving art, or data-driven collectibles."
        },
        {
          question: "How do I create an NFT collection?",
          answer: "1. Go to 'Mint' > 'Create Collection' 2. Design collection banner and profile images 3. Write compelling collection description 4. Set collection properties and rarity traits 5. Configure royalty settings 6. Add social links and external URLs 7. Submit for review (verified creators get priority) 8. Once approved, start minting NFTs into your collection"
        },
        {
          question: "What are the best practices for NFT metadata?",
          answer: "Follow these guidelines: Use descriptive, SEO-friendly titles, Write detailed descriptions with keywords, Include relevant traits and properties, Add high-quality preview images, Set appropriate categories and tags, Include provenance information, Add external links (website, social media), Use consistent naming conventions, and Consider future discoverability."
        }
      ]
    },
    buying_trading: {
      title: "Buying & Trading",
      icon: ShoppingBag,
      color: "from-orange-500 to-red-500",
      items: [
        {
          question: "How do I buy an NFT on OpulX?",
          answer: "1. Browse or search for desired NFTs 2. Click on the NFT to view details 3. Check authenticity and creator verification 4. For fixed price: Click 'Buy Now' and confirm 5. For auctions: Place your bid 6. For offers: Submit your offer price 7. Complete transaction in your XRPL wallet 8. NFT will transfer to your wallet automatically"
        },
        {
          question: "What are the different ways to buy NFTs?",
          answer: "OpulX offers multiple purchase methods: Buy Now (fixed price purchases), Auctions (bidding on time-limited sales), Make Offer (propose your own price), Swap Trading (exchange NFTs directly), Bundle Deals (multiple NFTs together), and Reserve Auctions (minimum bid requirements)."
        },
        {
          question: "How do auctions work on OpulX?",
          answer: "OpulX auctions include: Standard Auctions (highest bid wins), Reserve Auctions (minimum price must be met), Dutch Auctions (price decreases over time), and English Auctions (ascending bid format). All auctions have clear end times, automatic bid extensions if bids are placed near closing, and immediate settlement on XRPL."
        },
        {
          question: "What is the Swap Trading feature?",
          answer: "Swap Trading allows direct NFT-to-NFT exchanges: 1. Find an NFT you want to trade for 2. Click 'Create Swap Offer' 3. Select NFTs from your collection to offer 4. Add XRP if needed to balance the trade 5. Send offer to the owner 6. They can accept, counter, or decline 7. Successful swaps execute automatically on XRPL"
        },
        {
          question: "How do I evaluate NFT authenticity and value?",
          answer: "Check these factors: Creator verification status, Transaction history and provenance, Rarity traits and collection stats, Community engagement and social proof, Technical metadata and file quality, Current market trends and floor prices, Achievement badges and rankings, and External validation (featured collections, partnerships)."
        }
      ]
    },
    social_community: {
      title: "Community Features",
      icon: Users,
      color: "from-pink-500 to-purple-500",
      items: [
        {
          question: "How do I set up my collector profile?",
          answer: "1. Go to your Profile page 2. Upload profile picture and banner 3. Write a compelling bio 4. Add social media links 5. Showcase your favorite NFTs in galleries 6. Set display preferences 7. Configure privacy settings 8. Enable notifications for followers and activity"
        },
        {
          question: "What are Collector Galleries?",
          answer: "Galleries let you curate and display your NFT collection: Create themed galleries (by artist, genre, value), Add descriptions and stories, Set viewing permissions (public/private), Share galleries on social media, Collaborate with other collectors, and Participate in gallery contests and features."
        },
        {
          question: "How does the following system work?",
          answer: "OpulX's social features include: Follow collectors and creators you admire, Get notifications for new drops and activities, See followed users' recent purchases, Discover trending collections in your network, Participate in community discussions, and Join exclusive events for active community members."
        },
        {
          question: "How can I get featured on OpulX?",
          answer: "Increase your chances by: Creating high-quality, original content, Building an engaged community, Participating in platform events, Maintaining consistent activity, Achieving high completion rates in achievements, Getting verification badges, Collaborating with other verified creators, and Following platform guidelines and best practices."
        }
      ]
    },
    achievements: {
      title: "Achievements System",
      icon: Trophy,
      color: "from-yellow-500 to-orange-500",
      items: [
        {
          question: "How does the Achievement System work?",
          answer: "OpulX's achievement system gamifies the platform experience: Earn points through various activities (buying, selling, creating, social engagement), Unlock badges and ranks as you progress, Access exclusive features and rewards, Compete on leaderboards, Gain social recognition in the community, and Unlock special marketplace privileges."
        },
        {
          question: "What are the different Achievement Categories?",
          answer: "Achievements are organized into: Creator (first mint, collection milestones, sales achievements), Collector (first purchase, collection diversity, value milestones), Auction (bidding activity, auction wins, auction hosting), Trading (transaction volume, swap completions, market participation), Social (followers, engagement, community features), and Staking (if applicable, future feature)."
        },
        {
          question: "How do I track my Achievement Progress?",
          answer: "Monitor your progress: Visit the Achievements page to see all available achievements, Filter by category, status, or rarity, View detailed progress bars and requirements, Check your current rank and points, See recently earned achievements, and Compare your progress with community leaderboards."
        },
        {
          question: "What are Achievement Ranks and how do I advance?",
          answer: "Ranks represent your overall platform status: Bronze (0-999 points) - New user, Silver (1,000-4,999 points) - Active participant, Gold (5,000-14,999 points) - Dedicated user, Platinum (15,000-49,999 points) - Power user, Diamond (50,000+ points) - Elite member. Each rank unlocks special features and recognition."
        },
        {
          question: "What rewards do I get for achievements?",
          answer: "Achievement rewards include: XRP bonuses for major milestones, Exclusive badge collections, Priority customer support, Early access to new features, Invitations to special events, Reduced marketplace fees for high-tier users, Featured placement opportunities, and Access to exclusive creator tools."
        },
        {
          question: "How can I maximize my achievement progress?",
          answer: "Optimize your strategy: Complete daily activities (browsing, engaging), Diversify your collection across multiple categories, Participate in auctions regularly, Engage with the community (following, sharing), List and sell NFTs consistently, Complete profile setup entirely, Participate in platform events, and Focus on rare achievements for bonus points."
        }
      ]
    },
    technical_xrpl: {
      title: "Technical XRPL Details",
      icon: Code,
      color: "from-indigo-500 to-blue-500",
      items: [
        {
          question: "How does XRPL NFT implementation work?",
          answer: "OpulX uses XRPL's native NFToken functionality: NFTokenMint creates unique tokens on-ledger, Metadata stored on IPFS with on-chain hashes, Automatic royalty enforcement through XRPL, Built-in transfer and trading mechanisms, Low-cost transactions (typically <$0.01), and Fast settlement (3-5 seconds)."
        },
        {
          question: "What are the XRPL transaction types used?",
          answer: "OpulX utilizes various XRPL transactions: NFTokenMint (creating NFTs), NFTokenCreateOffer (listing for sale), NFTokenAcceptOffer (purchasing), NFTokenCancelOffer (removing listings), Payment (XRP transfers), TrustSet (for token support), and OfferCreate (DEX integration)."
        },
        {
          question: "How does metadata storage work?",
          answer: "Metadata is stored using a hybrid approach: Core metadata on IPFS for decentralization, IPFS hashes stored on XRPL for integrity, High-resolution media on distributed storage, Thumbnail generation for fast loading, Backup systems for redundancy, and Metadata validation before minting."
        },
        {
          question: "What are XRPL Hooks and how might they be used?",
          answer: "Hooks are smart contract functionality for XRPL: Automated royalty distribution, Dynamic pricing mechanisms, Complex auction logic, Multi-signature requirements, Conditional transfers, Time-locked releases, and Governance mechanisms. OpulX is prepared to integrate Hooks when they're live on mainnet."
        },
        {
          question: "How does OpulX integrate with XRPL DEX?",
          answer: "Integration with XRPL's built-in DEX: NFTs can be listed on the decentralized exchange, Automatic order book management, Cross-currency trading support, Partial fill capabilities, No additional smart contract risk, and Built-in arbitrage opportunities."
        },
        {
          question: "What are the technical requirements for Dynamic NFTs?",
          answer: "Dynamic NFTs require: Mutable NFToken flags set during creation, Oracle integration for external data, Metadata update mechanisms, Version control for changes, Event logging for transparency, and Permission management for updates."
        },
        {
          question: "How does OpulX handle network congestion?",
          answer: "XRPL's design minimizes congestion issues: Consistent 3-5 second transaction times, Predictable fee structure, No gas price auctions, Built-in rate limiting, and Load balancing across validators. OpulX adds transaction queuing and retry mechanisms for optimal user experience."
        },
        {
          question: "What security measures protect XRPL NFTs?",
          answer: "Multiple security layers: XRPL's consensus mechanism, Cryptographic signatures for all transactions, Immutable transaction history, Multi-signature wallet support, Hardware wallet integration, and Regular security audits of OpulX systems."
        }
      ]
    },
    troubleshooting: {
      title: "Troubleshooting",
      icon: HelpCircle,
      color: "from-red-500 to-pink-500",
      items: [
        {
          question: "Why is my wallet not connecting?",
          answer: "Common wallet connection issues: Ensure you're using a supported XRPL wallet, Check your wallet extension is updated, Try refreshing the page and reconnecting, Verify you're on the correct network (mainnet), Clear browser cache and cookies, Disable conflicting browser extensions, and Try a different browser or incognito mode."
        },
        {
          question: "My NFT isn't showing up after minting",
          answer: "If your NFT isn't visible: Wait 10-15 minutes for XRPL confirmation, Check the transaction hash in an XRPL explorer, Refresh your profile page, Clear browser cache, Verify the mint transaction was successful, Check if the NFT is in your wallet directly, and Contact support if the issue persists after 1 hour."
        },
        {
          question: "Transaction failed or is stuck",
          answer: "For transaction issues: Check XRPL network status, Verify you have sufficient XRP balance (including reserves), Ensure your wallet is unlocked and connected, Try increasing the transaction fee slightly, Wait for network congestion to clear, Cancel and retry the transaction, and Use an XRPL explorer to check transaction status."
        },
        {
          question: "I can't see an NFT I purchased",
          answer: "If purchased NFTs aren't showing: Verify the transaction completed successfully, Check if the NFT is in your wallet, Refresh the OpulX interface, Clear browser cache and data, Check if you're viewing the correct wallet address, Verify the seller actually owned the NFT, and Allow up to 30 minutes for display updates."
        },
        {
          question: "Upload errors when minting NFTs",
          answer: "For upload problems: Check file size limits (varies by type), Verify file format is supported, Ensure stable internet connection, Try compressing large files, Use a different browser, Disable ad blockers temporarily, Try uploading during off-peak hours, and Check for special characters in filenames."
        },
        {
          question: "Achievement progress not updating",
          answer: "If achievements aren't tracking: Allow up to 1 hour for updates, Ensure you're logged in consistently, Complete the full required action, Check if you meet all prerequisites, Clear browser cache, Try logging out and back in, Verify network connectivity, and Contact support with specific achievement details."
        },
        {
          question: "Bid or offer was rejected",
          answer: "When bids/offers fail: Verify you have sufficient XRP balance, Check the NFT is still available, Ensure your offer meets minimum requirements, Verify the seller hasn't cancelled the listing, Check for any auction end time conflicts, Try adjusting your offer amount, and Confirm your wallet is properly connected."
        },
        {
          question: "Performance issues and slow loading",
          answer: "To improve performance: Clear browser cache and cookies, Disable unnecessary browser extensions, Use a modern, updated browser, Check your internet connection speed, Try switching to a different network, Close other resource-heavy applications, Use desktop instead of mobile for complex operations, and Enable hardware acceleration in browser settings."
        }
      ]
    }
  };

  // Filter FAQ items based on search
  const filteredFaq = Object.entries(faqData).reduce((acc, [key, section]) => {
    const filteredItems = section.items.filter(
      item =>
        item.question.toLowerCase().includes(searchTerm.toLowerCase()) ||
        item.answer.toLowerCase().includes(searchTerm.toLowerCase())
    );
    
    if (filteredItems.length > 0) {
      acc[key] = { ...section, items: filteredItems };
    }
    
    return acc;
  }, {} as typeof faqData);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const exportToPDF = async () => {
    setIsExporting(true);
    
    try {
      // Create a formatted HTML structure for the PDF
      const pdfContent = document.createElement('div');
      pdfContent.style.fontFamily = 'Arial, sans-serif';
      pdfContent.style.padding = '40px';
      pdfContent.style.fontSize = '12px';
      pdfContent.style.lineHeight = '1.6';
      pdfContent.style.color = '#333';
      
      // Title page
      pdfContent.innerHTML = `
        <div style="text-align: center; margin-bottom: 60px; page-break-after: always;">
          <h1 style="font-size: 36px; color: #8B5CF6; margin-bottom: 20px;">OpulX Agent FAQ</h1>
          <h2 style="font-size: 18px; color: #666; margin-bottom: 30px;">Comprehensive Knowledge Base</h2>
          <p style="font-size: 14px; color: #888;">Generated on ${new Date().toLocaleDateString()}</p>
          <p style="font-size: 12px; color: #888; margin-top: 40px;">This document contains frequently asked questions and detailed answers about the OpulX NFT marketplace platform, designed for training AI assistants and providing comprehensive user support.</p>
        </div>
        
        <div style="page-break-after: always;">
          <h2 style="font-size: 24px; color: #8B5CF6; margin-bottom: 30px;">Table of Contents</h2>
          ${Object.entries(faqData).map(([key, section], index) => 
            `<p style="margin: 10px 0;"><strong>${index + 1}. ${section.title}</strong> (${section.items.length} topics)</p>`
          ).join('')}
        </div>
      `;
      
      // Add all FAQ sections
      Object.entries(faqData).forEach(([key, section], sectionIndex) => {
        const sectionDiv = document.createElement('div');
        sectionDiv.style.pageBreakBefore = 'always';
        sectionDiv.innerHTML = `
          <h2 style="font-size: 20px; color: #8B5CF6; margin-bottom: 20px; border-bottom: 2px solid #8B5CF6; padding-bottom: 10px;">
            ${sectionIndex + 1}. ${section.title}
          </h2>
        `;
        
        section.items.forEach((item, itemIndex) => {
          const itemDiv = document.createElement('div');
          itemDiv.style.marginBottom = '25px';
          itemDiv.innerHTML = `
            <h3 style="font-size: 14px; color: #333; margin-bottom: 8px; font-weight: bold;">
              ${sectionIndex + 1}.${itemIndex + 1} ${item.question}
            </h3>
            <p style="font-size: 12px; color: #555; margin-left: 10px; line-height: 1.5;">
              ${item.answer}
            </p>
          `;
          sectionDiv.appendChild(itemDiv);
        });
        
        pdfContent.appendChild(sectionDiv);
      });
      
      const options = {
        margin: [20, 20, 20, 20],
        filename: `OpulX-FAQ-${new Date().toISOString().split('T')[0]}.pdf`,
        image: { type: 'jpeg', quality: 0.98 },
        html2canvas: { 
          scale: 2,
          useCORS: true,
          allowTaint: true
        },
        jsPDF: { 
          unit: 'mm', 
          format: 'a4', 
          orientation: 'portrait',
          putOnlyUsedFonts: true
        }
      };
      
      await html2pdf().set(options).from(pdfContent).save();
      
    } catch (error) {
      console.error('PDF export failed:', error);
      alert('Failed to export PDF. Please try again.');
    } finally {
      setIsExporting(false);
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      {/* Hero Section */}
      <section className="pt-32 pb-16 px-4">
        <div className="container mx-auto text-center">
          <div className="flex items-center justify-center gap-3 mb-6">
            <div className="w-16 h-16 bg-gradient-to-r from-purple-500 to-pink-500 rounded-2xl flex items-center justify-center shadow-lg">
              <Bot className="w-8 h-8 text-white" />
            </div>
            <h1 className="text-5xl font-bold bg-gradient-to-r from-foreground via-purple-500 to-pink-500 bg-clip-text text-transparent">
              OpulAgent
            </h1>
          </div>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto mb-8">
            Your comprehensive AI assistant for navigating OpulX. Get instant answers about NFTs, trading, achievements, and XRPL integration.
          </p>
          
          {/* Search Bar */}
          <div className="relative max-w-2xl mx-auto mb-12">
            <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-muted-foreground w-5 h-5" />
            <Input
              placeholder="Search for help topics, features, or common questions..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-12 py-4 text-lg border-2 border-purple-500/20 focus:border-purple-500 bg-background/50 backdrop-blur-sm"
            />
          </div>

          {/* Quick Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl mx-auto">
            <div className="p-4 bg-gradient-to-br from-purple-500/10 to-pink-500/10 rounded-xl border border-purple-500/20">
              <HelpCircle className="w-6 h-6 text-purple-500 mx-auto mb-2" />
              <p className="text-sm text-muted-foreground">FAQ Topics</p>
              <p className="text-2xl font-bold text-foreground">
                {Object.values(faqData).reduce((acc, section) => acc + section.items.length, 0)}
              </p>
            </div>
            <div className="p-4 bg-gradient-to-br from-blue-500/10 to-cyan-500/10 rounded-xl border border-blue-500/20">
              <Code className="w-6 h-6 text-blue-500 mx-auto mb-2" />
              <p className="text-sm text-muted-foreground">Technical Guides</p>
              <p className="text-2xl font-bold text-foreground">15+</p>
            </div>
            <div className="p-4 bg-gradient-to-br from-green-500/10 to-emerald-500/10 rounded-xl border border-green-500/20">
              <Trophy className="w-6 h-6 text-green-500 mx-auto mb-2" />
              <p className="text-sm text-muted-foreground">Achievement Tips</p>
              <p className="text-2xl font-bold text-foreground">25+</p>
            </div>
            <div className="p-4 bg-gradient-to-br from-orange-500/10 to-red-500/10 rounded-xl border border-orange-500/20">
              <Zap className="w-6 h-6 text-orange-500 mx-auto mb-2" />
              <p className="text-sm text-muted-foreground">Quick Solutions</p>
              <p className="text-2xl font-bold text-foreground">30+</p>
            </div>
          </div>
        </div>
      </section>

      {/* Table of Contents */}
      <section className="py-8 px-4 bg-secondary/30">
        <div className="container mx-auto max-w-6xl">
          <h2 className="text-2xl font-bold mb-6 text-center">Quick Navigation</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            {Object.entries(faqData).map(([key, section]) => {
              const IconComponent = section.icon;
              return (
                <button
                  key={key}
                  onClick={() => scrollToSection(key)}
                  className="flex items-center gap-3 p-3 bg-background rounded-lg border border-border hover:border-purple-500/50 transition-all duration-300 group"
                >
                  <div className={`w-8 h-8 rounded-lg bg-gradient-to-r ${section.color} flex items-center justify-center group-hover:scale-110 transition-transform`}>
                    <IconComponent className="w-4 h-4 text-white" />
                  </div>
                  <span className="text-sm font-medium text-foreground group-hover:text-purple-500 transition-colors">
                    {section.title}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* FAQ Sections */}
      <section className="py-16 px-4">
        <div className="container mx-auto max-w-6xl">
          {Object.entries(filteredFaq).map(([key, section]) => {
            const IconComponent = section.icon;
            return (
              <div key={key} id={key} className="mb-16">
                <div className="flex items-center gap-4 mb-8">
                  <div className={`w-12 h-12 rounded-xl bg-gradient-to-r ${section.color} flex items-center justify-center shadow-lg`}>
                    <IconComponent className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h2 className="text-3xl font-bold text-foreground">{section.title}</h2>
                    <p className="text-muted-foreground">{section.items.length} topics covered</p>
                  </div>
                </div>

                <div className="space-y-4">
                  {section.items.map((item, index) => (
                    <Collapsible key={index}>
                      <CollapsibleTrigger className="w-full">
                        <Card className="transition-all duration-300 hover:shadow-lg hover:border-purple-500/30">
                          <CardHeader className="pb-4">
                            <div className="flex items-center justify-between">
                              <CardTitle className="text-left text-lg font-semibold text-foreground">
                                {item.question}
                              </CardTitle>
                              <ChevronDown className="w-5 h-5 text-muted-foreground transition-transform ui-open:rotate-180" />
                            </div>
                          </CardHeader>
                        </Card>
                      </CollapsibleTrigger>
                      <CollapsibleContent>
                        <Card className="mt-2 border-t-0 border-purple-500/20">
                          <CardContent className="pt-4">
                            <p className="text-muted-foreground leading-relaxed whitespace-pre-line">
                              {item.answer}
                            </p>
                          </CardContent>
                        </Card>
                      </CollapsibleContent>
                    </Collapsible>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Contact Support */}
      <section className="py-16 px-4 bg-gradient-to-r from-purple-500/10 to-pink-500/10">
        <div className="container mx-auto max-w-4xl text-center">
          <h2 className="text-3xl font-bold mb-6">Still Need Help?</h2>
          <p className="text-xl text-muted-foreground mb-8">
            Can't find what you're looking for? Our support team is here to help.
          </p>
          <div className="grid md:grid-cols-3 gap-6">
            <Card className="p-6 hover:shadow-lg transition-shadow">
              <div className="w-12 h-12 bg-purple-500 rounded-lg flex items-center justify-center mx-auto mb-4">
                <Users className="w-6 h-6 text-white" />
              </div>
              <h3 className="font-semibold mb-2">Community Support</h3>
              <p className="text-sm text-muted-foreground mb-4">
                Join our Discord community for peer-to-peer help and discussions.
              </p>
              <Button variant="outline" size="sm">Join Discord</Button>
            </Card>
            
            <Card className="p-6 hover:shadow-lg transition-shadow">
              <div className="w-12 h-12 bg-blue-500 rounded-lg flex items-center justify-center mx-auto mb-4">
                <HelpCircle className="w-6 h-6 text-white" />
              </div>
              <h3 className="font-semibold mb-2">Help Center</h3>
              <p className="text-sm text-muted-foreground mb-4">
                Browse our comprehensive help documentation and tutorials.
              </p>
              <Button variant="outline" size="sm">Visit Help Center</Button>
            </Card>
            
            <Card className="p-6 hover:shadow-lg transition-shadow">
              <div className="w-12 h-12 bg-green-500 rounded-lg flex items-center justify-center mx-auto mb-4">
                <Bot className="w-6 h-6 text-white" />
              </div>
              <h3 className="font-semibold mb-2">Live Chat</h3>
              <p className="text-sm text-muted-foreground mb-4">
                Get instant help from our AI assistant or human support agents.
              </p>
              <Button variant="outline" size="sm">Start Chat</Button>
            </Card>
          </div>
        </div>
      </section>

      {/* PDF Export Section */}
      <section className="py-12 px-4 bg-gradient-to-r from-indigo-500/10 to-purple-500/10 border-t">
        <div className="container mx-auto max-w-4xl text-center">
          <div className="bg-card rounded-lg p-8 shadow-lg border">
            <div className="w-16 h-16 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full flex items-center justify-center mx-auto mb-6">
              <Download className="w-8 h-8 text-white" />
            </div>
            <h2 className="text-2xl font-bold mb-4">Export FAQ to PDF</h2>
            <p className="text-muted-foreground mb-6 max-w-2xl mx-auto">
              Download a comprehensive PDF containing all FAQ content, perfectly formatted for documentation, training, or offline reference.
            </p>
            <Button 
              onClick={exportToPDF}
              disabled={isExporting}
              size="lg"
              className="bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white font-semibold px-8 py-3"
            >
              {isExporting ? (
                <>
                  <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                  Generating PDF...
                </>
              ) : (
                <>
                  <Download className="w-5 h-5 mr-2" />
                  Export Complete FAQ to PDF
                </>
              )}
            </Button>
            <p className="text-xs text-muted-foreground mt-4">
              PDF includes table of contents, section headers, and all Q&A content
            </p>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default OpulAgent;