import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Textarea } from "@/components/ui/textarea";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Upload, Image, ArrowLeft, Package, Globe, Twitter, MessageCircle, User, Copy, Calendar, DollarSign, Users, Shield, Zap, Lock, Eye, EyeOff } from "lucide-react";
import { Link } from "react-router-dom";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const CreateCollection = () => {
  const [formData, setFormData] = useState({
    name: "",
    description: "",
    category: "",
    website: "",
    twitter: "",
    discord: "",
    royalty: "",
  });

  const [useProfileLinks, setUseProfileLinks] = useState(false);

  // Mock user profile social links - in real app this would come from user context/API
  const userProfileLinks = {
    website: "https://alexchen.art",
    twitter: "@alexchen_art",
    discord: "https://discord.gg/alexchen"
  };

  const [mintOptions, setMintOptions] = useState({
    mintOnDemand: false,
    randomMinting: false,
    lockCollection: false,
    announceLaunch: false,
  });

  const [visibilityOptions, setVisibilityOptions] = useState({
    hideCollection: false,
    hideNFTsUntilLaunch: false,
    hideNFTsUntilMinted: false,
  });

  // Mock launch status - in real app this would come from API/state
  const isPreLaunch = true; // This would be determined by launch date comparison

  const [launchData, setLaunchData] = useState({
    launchDate: "",
    launchTime: "",
    launchPrice: "",
    totalSupply: "",
    maxPerWallet: "",
    enableWhitelist: false,
    liveDropListing: false,
    launchDescription: "",
  });

  const [logoFile, setLogoFile] = useState<File | null>(null);
  const [bannerFile, setBannerFile] = useState<File | null>(null);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleMintOptionChange = (option: keyof typeof mintOptions, value: boolean) => {
    setMintOptions(prev => ({
      ...prev,
      [option]: value
    }));
  };

  const handleLaunchDataChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setLaunchData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleLaunchOptionChange = (option: keyof typeof launchData, value: boolean) => {
    setLaunchData(prev => ({
      ...prev,
      [option]: value
    }));
  };

  const handleVisibilityOptionChange = (option: keyof typeof visibilityOptions, value: boolean) => {
    setVisibilityOptions(prev => ({
      ...prev,
      [option]: value
    }));
  };

  const handleFileUpload = (file: File, type: 'logo' | 'banner') => {
    if (type === 'logo') {
      setLogoFile(file);
    } else {
      setBannerFile(file);
    }
  };

  const handleUseProfileLinks = (checked: boolean) => {
    setUseProfileLinks(checked);
    if (checked) {
      setFormData(prev => ({
        ...prev,
        website: userProfileLinks.website,
        twitter: userProfileLinks.twitter,
        discord: userProfileLinks.discord
      }));
    } else {
      setFormData(prev => ({
        ...prev,
        website: "",
        twitter: "",
        discord: ""
      }));
    }
  };

  return (
    <div className="min-h-screen bg-background pt-[88px]">
      <Header />
      
      {/* Header */}
      <div className="bg-gradient-to-r from-background via-card/50 to-background">
        <div className="container mx-auto px-4 py-16">
          <div className="text-center">
            <div className="flex items-center justify-center gap-3 mb-8">
              <div className="w-12 h-12 bg-gradient-to-r from-gemstones-amethyst to-gemstones-pink-spinel rounded-xl flex items-center justify-center shadow-gemstones-amethyst animate-glow">
                <Package className="w-6 h-6 text-white" />
              </div>
              <h1 className="text-4xl lg:text-6xl font-bold font-elegant">
                <span className="text-platinum">Create Your</span>
                <span className="bg-gradient-to-r from-gemstones-amethyst via-gemstones-pink-spinel to-gemstones-sapphire bg-clip-text text-transparent"> Collection</span>
              </h1>
            </div>
            
            <p className="text-muted-foreground text-lg max-w-3xl mx-auto leading-relaxed">
              Launch your art collection and tell your story. Fill out the details below to create a beautiful showcase for your NFTs.
            </p>
          </div>
        </div>
      </div>
      
      <main className="container mx-auto px-4 py-8">
        {/* Form Card */}
        <Card className="max-w-4xl mx-auto bg-background/50 backdrop-blur-xl border border-border rounded-2xl p-8">
          <form className="space-y-8">
            {/* Collection Images */}
            <div className="grid md:grid-cols-2 gap-8">
              {/* Logo Upload */}
              <div className="space-y-4">
                <Label className="text-foreground font-semibold">Collection Image *</Label>
                <div className="border-2 border-dashed border-border rounded-xl p-8 text-center hover:border-gemstones-amethyst transition-colors duration-300 bg-background/50">
                  <Upload className="w-12 h-12 mx-auto mb-4 text-gemstones-amethyst" />
                  <p className="text-muted-foreground mb-2">Upload your collection logo</p>
                  <p className="text-sm text-muted-foreground">Recommended: 400x400px, JPG or PNG</p>
                  <Button 
                    type="button" 
                    variant="outline" 
                    className="mt-4 border-border hover:bg-muted"
                    onClick={() => document.getElementById('logo-upload')?.click()}
                  >
                    Choose File
                  </Button>
                  <input 
                    id="logo-upload" 
                    type="file" 
                    accept="image/*" 
                    className="hidden"
                    onChange={(e) => e.target.files?.[0] && handleFileUpload(e.target.files[0], 'logo')}
                  />
                  {logoFile && (
                    <p className="text-sm text-gemstones-amethyst mt-2">Selected: {logoFile.name}</p>
                  )}
                </div>
              </div>

              {/* Banner Upload */}
              <div className="space-y-4">
                <Label className="text-foreground font-semibold">Profile Banner</Label>
                <div className="border-2 border-dashed border-border rounded-xl p-8 text-center hover:border-gemstones-amethyst transition-colors duration-300 bg-background/50">
                  <Image className="w-12 h-12 mx-auto mb-4 text-gemstones-amethyst" />
                  <p className="text-muted-foreground mb-2">Upload your collection image</p>
                  <p className="text-sm text-muted-foreground">Recommended: 1400x400px, JPG or PNG</p>
                  <Button 
                    type="button" 
                    variant="outline" 
                    className="mt-4 border-border hover:bg-muted"
                    onClick={() => document.getElementById('banner-upload')?.click()}
                  >
                    Choose File
                  </Button>
                  <input 
                    id="banner-upload" 
                    type="file" 
                    accept="image/*" 
                    className="hidden"
                    onChange={(e) => e.target.files?.[0] && handleFileUpload(e.target.files[0], 'banner')}
                  />
                  {bannerFile && (
                    <p className="text-sm text-gemstones-amethyst mt-2">Selected: {bannerFile.name}</p>
                  )}
                </div>
              </div>
            </div>

            {/* Collection Details */}
            <div className="grid md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <Label htmlFor="name" className="text-foreground font-semibold">Collection Name *</Label>
                <Input
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  placeholder="Enter your collection name"
                  className="bg-background/50 border-border focus:border-gemstones-amethyst"
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="category" className="text-foreground font-semibold">Category</Label>
                <Input
                  id="category"
                  name="category"
                  value={formData.category}
                  onChange={handleInputChange}
                  placeholder="e.g., Art, Photography, Music"
                  className="bg-background/50 border-border focus:border-gemstones-amethyst"
                />
              </div>
            </div>

            {/* Description */}
            <div className="space-y-2">
              <Label htmlFor="description" className="text-foreground font-semibold">Description *</Label>
              <Textarea
                id="description"
                name="description"
                value={formData.description}
                onChange={handleInputChange}
                placeholder="Tell collectors about your collection story, inspiration, and what makes it special..."
                className="bg-background/50 border-border focus:border-gemstones-amethyst min-h-[120px]"
                required
              />
            </div>

            {/* Social Links */}
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-semibold text-foreground">Social Links (Optional)</h3>
                <div className="flex items-center gap-3">
                  <Label htmlFor="use-profile-links" className="text-sm text-muted-foreground cursor-pointer">
                    Use my profile links
                  </Label>
                  <Switch
                    id="use-profile-links"
                    checked={useProfileLinks}
                    onCheckedChange={handleUseProfileLinks}
                    className="data-[state=checked]:bg-gemstones-amethyst"
                  />
                </div>
              </div>
              
              {useProfileLinks && (
                <div className="bg-gemstones-amethyst/10 border border-gemstones-amethyst/30 rounded-xl p-4 mb-4">
                  <div className="flex items-center gap-2 mb-2">
                    <User className="w-4 h-4 text-gemstones-amethyst" />
                    <span className="text-sm font-medium text-gemstones-amethyst">Using links from your profile</span>
                  </div>
                  <div className="text-sm text-muted-foreground space-y-1">
                    {userProfileLinks.website && (
                      <div className="flex items-center gap-2">
                        <Globe className="w-3 h-3" />
                        <span>{userProfileLinks.website}</span>
                      </div>
                    )}
                    {userProfileLinks.twitter && (
                      <div className="flex items-center gap-2">
                        <Twitter className="w-3 h-3" />
                        <span>{userProfileLinks.twitter}</span>
                      </div>
                    )}
                    {userProfileLinks.discord && (
                      <div className="flex items-center gap-2">
                        <MessageCircle className="w-3 h-3" />
                        <span>Discord Server</span>
                      </div>
                    )}
                  </div>
                </div>
              )}
              <div className="grid md:grid-cols-3 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="website" className="text-foreground flex items-center gap-2">
                    <Globe className="w-4 h-4" />
                    Website
                  </Label>
                  <Input
                    id="website"
                    name="website"
                    type="url"
                    value={formData.website}
                    onChange={handleInputChange}
                    placeholder="https://yourwebsite.com"
                    className="bg-background/50 border-border focus:border-gemstones-amethyst"
                    disabled={useProfileLinks}
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="twitter" className="text-foreground flex items-center gap-2">
                    <Twitter className="w-4 h-4" />
                    Twitter
                  </Label>
                  <Input
                    id="twitter"
                    name="twitter"
                    value={formData.twitter}
                    onChange={handleInputChange}
                    placeholder="@yourusername"
                    className="bg-background/50 border-border focus:border-gemstones-amethyst"
                    disabled={useProfileLinks}
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="discord" className="text-foreground flex items-center gap-2">
                    <MessageCircle className="w-4 h-4" />
                    Discord
                  </Label>
                  <Input
                    id="discord"
                    name="discord"
                    value={formData.discord}
                    onChange={handleInputChange}
                    placeholder="Discord invite link"
                    className="bg-background/50 border-border focus:border-gemstones-amethyst"
                    disabled={useProfileLinks}
                  />
                </div>
              </div>
            </div>

            {/* Royalty Settings */}
            <div className="space-y-2">
              <Label htmlFor="royalty" className="text-foreground font-semibold">Creator Royalty (%)</Label>
              <Input
                id="royalty"
                name="royalty"
                type="number"
                min="0"
                max="10"
                step="0.1"
                value={formData.royalty}
                onChange={handleInputChange}
                placeholder="e.g., 5"
                className="bg-background/50 border-border focus:border-gemstones-amethyst max-w-32"
              />
              <p className="text-sm text-muted-foreground">
                Earn royalties from future sales (0-10%). Recommended: 2.5-5%
              </p>
            </div>

            {/* Mint Options */}
            <div className="space-y-6">
              <h3 className="text-lg font-semibold text-foreground">Minting Options</h3>
              
              {/* Mint on Demand */}
              <div className="flex items-center justify-between p-4 bg-background/50 rounded-xl border border-border">
                <div className="space-y-1">
                  <Label className="text-foreground font-medium">Mint on Demand</Label>
                  <p className="text-sm text-muted-foreground">
                    Allow collectors to mint NFTs from your collection when they purchase
                  </p>
                </div>
                <Switch
                  checked={mintOptions.mintOnDemand}
                  onCheckedChange={(checked) => handleMintOptionChange('mintOnDemand', checked)}
                  className="data-[state=checked]:bg-gemstones-amethyst"
                />
              </div>

              {/* Random Minting */}
              <div className="flex items-center justify-between p-4 bg-background/50 rounded-xl border border-border">
                <div className="space-y-1">
                  <Label className="text-foreground font-medium">Random Minting</Label>
                  <p className="text-sm text-muted-foreground">
                    Enable random selection of NFTs during minting process
                  </p>
                </div>
                <Switch
                  checked={mintOptions.randomMinting}
                  onCheckedChange={(checked) => handleMintOptionChange('randomMinting', checked)}
                  className="data-[state=checked]:bg-gemstones-amethyst"
                />
              </div>

              {/* Lock Collection */}
              <div className="flex items-center justify-between p-4 bg-background/50 rounded-xl border border-border">
                <div className="space-y-1">
                  <Label className="text-foreground font-medium flex items-center gap-2">
                    <Lock className="w-4 h-4" />
                    Lock Collection
                  </Label>
                  <p className="text-sm text-muted-foreground">
                    Prevent all sales and transfers for this collection
                  </p>
                </div>
                <Switch
                  checked={mintOptions.lockCollection}
                  onCheckedChange={(checked) => handleMintOptionChange('lockCollection', checked)}
                  className="data-[state=checked]:bg-gemstones-amethyst"
                />
              </div>

              {/* Announce Launch */}
              <div className="flex items-center justify-between p-4 bg-background/50 rounded-xl border border-border">
                <div className="space-y-1">
                  <Label className="text-foreground font-medium">Announce Launch</Label>
                  <p className="text-sm text-muted-foreground">
                    Configure and announce your collection launch details
                  </p>
                </div>
                <Switch
                  checked={mintOptions.announceLaunch}
                  onCheckedChange={(checked) => handleMintOptionChange('announceLaunch', checked)}
                  className="data-[state=checked]:bg-gemstones-amethyst"
                />
              </div>

              {/* Collection Launch Information */}
              {mintOptions.announceLaunch && (
                <div className="space-y-6 bg-background/30 rounded-xl p-6 border border-border">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-8 h-8 bg-gradient-to-r from-gemstones-amethyst to-gemstones-pink-spinel rounded-lg flex items-center justify-center">
                      <Calendar className="w-4 h-4 text-white" />
                    </div>
                    <h4 className="text-lg font-semibold text-foreground">Collection Launch Details</h4>
                  </div>

                  {/* Launch Date & Time */}
                  <div className="grid md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="launchDate" className="text-foreground font-medium flex items-center gap-2">
                        <Calendar className="w-4 h-4" />
                        Launch Date *
                      </Label>
                      <Input
                        id="launchDate"
                        name="launchDate"
                        type="date"
                        value={launchData.launchDate}
                        onChange={handleLaunchDataChange}
                        className="bg-background/50 border-border focus:border-gemstones-amethyst"
                        required
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="launchTime" className="text-foreground font-medium">Launch Time (UTC) *</Label>
                      <Input
                        id="launchTime"
                        name="launchTime"
                        type="time"
                        value={launchData.launchTime}
                        onChange={handleLaunchDataChange}
                        className="bg-background/50 border-border focus:border-gemstones-amethyst"
                        required
                      />
                    </div>
                  </div>

                  {/* Launch Price & Supply */}
                  <div className="grid md:grid-cols-3 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="launchPrice" className="text-foreground font-medium flex items-center gap-2">
                        <DollarSign className="w-4 h-4" />
                        Launch Price (XRP) *
                      </Label>
                      <Input
                        id="launchPrice"
                        name="launchPrice"
                        type="number"
                        min="0"
                        step="0.01"
                        value={launchData.launchPrice}
                        onChange={handleLaunchDataChange}
                        placeholder="0.00"
                        className="bg-background/50 border-border focus:border-gemstones-amethyst"
                        required
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="totalSupply" className="text-foreground font-medium flex items-center gap-2">
                        <Package className="w-4 h-4" />
                        Total Supply *
                      </Label>
                      <Input
                        id="totalSupply"
                        name="totalSupply"
                        type="number"
                        min="1"
                        value={launchData.totalSupply}
                        onChange={handleLaunchDataChange}
                        placeholder="1000"
                        className="bg-background/50 border-border focus:border-gemstones-amethyst"
                        required
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="maxPerWallet" className="text-foreground font-medium flex items-center gap-2">
                        <Users className="w-4 h-4" />
                        Max per Wallet
                      </Label>
                      <Input
                        id="maxPerWallet"
                        name="maxPerWallet"
                        type="number"
                        min="1"
                        value={launchData.maxPerWallet}
                        onChange={handleLaunchDataChange}
                        placeholder="10"
                        className="bg-background/50 border-border focus:border-gemstones-amethyst"
                      />
                    </div>
                  </div>


                  {/* Whitelist Toggle */}
                  <div className="flex items-center justify-between p-4 bg-background/50 rounded-xl border border-border">
                    <div className="space-y-1">
                      <Label className="text-foreground font-medium flex items-center gap-2">
                        <Shield className="w-4 h-4" />
                        Enable Whitelist/Allowlist
                      </Label>
                      <p className="text-sm text-muted-foreground">
                        Restrict minting to approved addresses during launch
                      </p>
                    </div>
                    <Switch
                      checked={launchData.enableWhitelist}
                      onCheckedChange={(checked) => handleLaunchOptionChange('enableWhitelist', checked)}
                      className="data-[state=checked]:bg-gemstones-amethyst"
                    />
                  </div>

                  {/* Live Drop Listing Toggle */}
                  <div className="flex items-center justify-between p-4 bg-background/50 rounded-xl border border-border">
                    <div className="space-y-1">
                      <Label className="text-foreground font-medium flex items-center gap-2">
                        <Zap className="w-4 h-4" />
                        Live Drop Listing
                      </Label>
                      <p className="text-sm text-muted-foreground">
                        Feature your launch on the marketplace front page Live Drops section
                      </p>
                    </div>
                    <Switch
                      checked={launchData.liveDropListing}
                      onCheckedChange={(checked) => handleLaunchOptionChange('liveDropListing', checked)}
                      className="data-[state=checked]:bg-gemstones-amethyst"
                    />
                  </div>

                  {/* Launch Description */}
                  <div className="space-y-2">
                    <Label htmlFor="launchDescription" className="text-foreground font-medium">Launch Announcement</Label>
                    <Textarea
                      id="launchDescription"
                      name="launchDescription"
                      value={launchData.launchDescription}
                      onChange={handleLaunchDataChange}
                      placeholder="Write your launch announcement here. Share the excitement, special features, or important details collectors should know..."
                      className="bg-background/50 border-border focus:border-gemstones-amethyst min-h-[100px]"
                    />
                    <p className="text-sm text-muted-foreground">
                      This message will be displayed to collectors when your launch is announced.
                    </p>
                  </div>
                </div>
              )}
            </div>

            {/* Collection Visibility */}
            <div className="space-y-6">
              <h3 className="text-lg font-semibold text-foreground">Collection Visibility</h3>
              
              {/* Hide Collection */}
              <div className={`flex items-center justify-between p-4 bg-background/50 rounded-xl border border-border ${!isPreLaunch ? 'opacity-50' : ''}`}>
                <div className="space-y-1">
                  <Label className="text-foreground font-medium flex items-center gap-2">
                    <EyeOff className="w-4 h-4" />
                    Hide Collection
                  </Label>
                  <p className="text-sm text-muted-foreground">
                    Hide this collection from public marketplace listings (pre-launch only)
                  </p>
                </div>
                <Switch
                  checked={visibilityOptions.hideCollection}
                  onCheckedChange={(checked) => handleVisibilityOptionChange('hideCollection', checked)}
                  disabled={!isPreLaunch}
                  className="data-[state=checked]:bg-gemstones-amethyst"
                />
              </div>

              {/* Hide NFTs until Launch */}
              <div className={`flex items-center justify-between p-4 bg-background/50 rounded-xl border border-border ${!isPreLaunch ? 'opacity-50' : ''}`}>
                <div className="space-y-1">
                  <Label className="text-foreground font-medium flex items-center gap-2">
                    <Eye className="w-4 h-4" />
                    Hide NFTs until Launch
                  </Label>
                  <p className="text-sm text-muted-foreground">
                    Keep NFTs hidden until the collection launch date (pre-launch only)
                  </p>
                </div>
                <Switch
                  checked={visibilityOptions.hideNFTsUntilLaunch}
                  onCheckedChange={(checked) => handleVisibilityOptionChange('hideNFTsUntilLaunch', checked)}
                  disabled={!isPreLaunch}
                  className="data-[state=checked]:bg-gemstones-amethyst"
                />
              </div>

              {/* Hide NFTs until Minted */}
              <div className={`flex items-center justify-between p-4 bg-background/50 rounded-xl border border-border ${!mintOptions.randomMinting ? 'opacity-50' : ''}`}>
                <div className="space-y-1">
                  <Label className="text-foreground font-medium flex items-center gap-2">
                    <EyeOff className="w-4 h-4" />
                    Hide NFTs until Minted
                  </Label>
                  <p className="text-sm text-muted-foreground">
                    Only show NFTs after they have been minted (requires Random Minting)
                  </p>
                </div>
                <Switch
                  checked={visibilityOptions.hideNFTsUntilMinted}
                  onCheckedChange={(checked) => handleVisibilityOptionChange('hideNFTsUntilMinted', checked)}
                  disabled={!mintOptions.randomMinting}
                  className="data-[state=checked]:bg-gemstones-amethyst"
                />
              </div>
            </div>

            {/* Submit Button */}
            <div className="flex justify-center pt-6">
              <Button 
                type="submit"
                className="bg-gradient-to-r from-gemstones-amethyst to-gemstones-pink-spinel hover:from-gemstones-pink-spinel hover:to-gemstones-amethyst text-white px-12 py-3 text-lg font-semibold transition-all duration-300"
              >
                Create Collection
              </Button>
            </div>
          </form>
        </Card>

        {/* Info Section */}
        <div className="mt-12 text-center">
          <div className="bg-background/50 backdrop-blur-xl border border-border rounded-2xl p-6 max-w-2xl mx-auto">
            <h3 className="text-lg font-semibold text-foreground mb-3">
              What happens next?
            </h3>
            <div className="text-sm text-muted-foreground space-y-2">
              <p>• Your Profile collection will appear on the marketplace</p>
              <p>• You can start minting your NFT</p>
              <p>• List your NFT for sale</p>
              <p>• Collector can discover and follow your work and profile</p>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default CreateCollection;