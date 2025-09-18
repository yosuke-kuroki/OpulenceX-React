import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Textarea } from "@/components/ui/textarea";
import { Upload, ArrowLeft, Image as ImageIcon } from "lucide-react";
import { Link } from "react-router-dom";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const DynamicNFTForm = () => {
  const [formData, setFormData] = useState({
    taxon: "",
    nftName: "",
    royaltyPercentage: "",
    memo: "",
    collectionName: "",
    description: "",
    attributes: [{ name: "", value: "" }],
  });

  const [options, setOptions] = useState({
    mintOnDemand: false,
    bulkMinting: false,
    mutable: true,
  });

  const [displayFile, setDisplayFile] = useState<File | null>(null);
  const [attachmentFile, setAttachmentFile] = useState<File | null>(null);
  const [displayPreview, setDisplayPreview] = useState<string>("");
  const [attachmentPreview, setAttachmentPreview] = useState<string>("");

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleOptionChange = (option: keyof typeof options, value: boolean) => {
    setOptions(prev => ({
      ...prev,
      [option]: value
    }));
  };

  const handleDisplayFileUpload = (file: File) => {
    setDisplayFile(file);
    const url = URL.createObjectURL(file);
    setDisplayPreview(url);
  };

  const handleAttachmentFileUpload = (file: File) => {
    setAttachmentFile(file);
    const url = URL.createObjectURL(file);
    setAttachmentPreview(url);
  };

  const addAttribute = () => {
    setFormData(prev => ({
      ...prev,
      attributes: [...prev.attributes, { name: "", value: "" }]
    }));
  };

  const updateAttribute = (index: number, field: 'name' | 'value', value: string) => {
    setFormData(prev => ({
      ...prev,
      attributes: prev.attributes.map((attr, i) => 
        i === index ? { ...attr, [field]: value } : attr
      )
    }));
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
                <Upload className="w-6 h-6 text-white" />
              </div>
              <h1 className="text-4xl lg:text-6xl font-bold font-elegant">
                <span className="text-platinum">Create</span>
                <span className="bg-gradient-to-r from-gemstones-amethyst via-gemstones-pink-spinel to-gemstones-sapphire bg-clip-text text-transparent"> Dynamic NFT</span>
              </h1>
            </div>
            
            <p className="text-muted-foreground text-lg max-w-3xl mx-auto leading-relaxed">
              Create evolving digital art that changes over time. Build dynamic NFTs with programmable traits and interactive features.
            </p>
          </div>
        </div>
      </div>
      
      <main className="container mx-auto px-4 py-8">
        <div className="mb-4 text-center">
          <p className="text-muted-foreground">* required</p>
        </div>

        {/* Main Form */}
        <Card className="max-w-4xl mx-auto bg-background/50 backdrop-blur-xl border border-border rounded-2xl p-8">
          <form className="space-y-8">
            
            {/* Display Picture */}
            <div className="space-y-3">
              <Label className="text-foreground font-semibold">Display picture *</Label>
              <p className="text-xs text-muted-foreground">Max size 20MB - JPG, PNG, GIF, SVG, MP4, WEBM</p>
              <div className="border-2 border-dashed border-border rounded-xl p-8 text-center hover:border-gemstones-amethyst transition-colors duration-300 bg-background/50">
                {displayPreview ? (
                  <div className="space-y-4">
                    <img src={displayPreview} alt="Preview" className="w-32 h-32 object-cover mx-auto rounded-lg" />
                    <p className="text-sm text-gemstones-amethyst">Selected: {displayFile?.name}</p>
                  </div>
                ) : (
                  <>
                    <ImageIcon className="w-12 h-12 mx-auto mb-4 text-gemstones-amethyst" />
                    <p className="text-muted-foreground mb-4">Choose file</p>
                  </>
                )}
                <input 
                  type="file" 
                  accept=".jpg,.jpeg,.png,.gif,.svg,.mp4,.webm" 
                  className="hidden"
                  id="display-upload"
                  onChange={(e) => e.target.files?.[0] && handleDisplayFileUpload(e.target.files[0])}
                />
                <Button 
                  type="button" 
                  variant="outline" 
                  className="border-border hover:bg-muted"
                  onClick={() => document.getElementById('display-upload')?.click()}
                >
                  Choose file
                </Button>
              </div>
            </div>

            {/* Taxon */}
            <div className="space-y-2">
              <Label htmlFor="taxon" className="text-foreground font-semibold">Taxon *</Label>
              <Input
                id="taxon"
                name="taxon"
                value={formData.taxon}
                onChange={handleInputChange}
                placeholder="Enter Hexagon Taxon"
                className="bg-background/50 border-border focus:border-gemstones-amethyst"
                required
              />
            </div>

            {/* NFT Name */}
            <div className="space-y-2">
              <Label htmlFor="nftName" className="text-foreground font-semibold">Dynamic NFT Name *</Label>
              <Input
                id="nftName"
                name="nftName"
                value={formData.nftName}
                onChange={handleInputChange}
                placeholder="Dynamic NFT Name"
                className="bg-background/50 border-border focus:border-gemstones-amethyst"
                required
              />
            </div>

            {/* Royalty Percentage */}
            <div className="space-y-2">
              <Label htmlFor="royaltyPercentage" className="text-foreground font-semibold">Royalty percentage (%) *</Label>
              <p className="text-xs text-muted-foreground">Earn a percentage of royalty when your item(s) is traded.</p>
              <Input
                id="royaltyPercentage"
                name="royaltyPercentage"
                type="number"
                min="0"
                max="50"
                step="0.1"
                value={formData.royaltyPercentage}
                onChange={handleInputChange}
                placeholder="e.g. 10"
                className="bg-background/50 border-border focus:border-gemstones-amethyst"
                required
              />
            </div>

            {/* Memo */}
            <div className="space-y-2">
              <Label htmlFor="memo" className="text-foreground font-semibold">Memo</Label>
              <Input
                id="memo"
                name="memo"
                value={formData.memo}
                onChange={handleInputChange}
                placeholder="e.g OPX_Marketplace"
                className="bg-background/50 border-border focus:border-gemstones-amethyst"
              />
            </div>

            {/* Mint On Demand */}
            <div className="space-y-3">
              <Label className="text-foreground font-semibold">Mint On Demand</Label>
              <p className="text-xs text-muted-foreground">In this mode, NFTs are minted in real-time when there is a demand for them. (On Demand Fee: 2%)</p>
              <div className="p-4 bg-background/50 rounded-xl border border-border">
                <div className="flex items-center gap-3">
                  <Switch
                    checked={options.mintOnDemand}
                    onCheckedChange={(checked) => handleOptionChange('mintOnDemand', checked)}
                    className="data-[state=checked]:bg-gemstones-amethyst"
                  />
                  <span className="text-muted-foreground">{options.mintOnDemand ? 'Active' : 'Inactive'}</span>
                </div>
              </div>
            </div>

            {/* Bulk Minting */}
            <div className="space-y-3">
              <Label className="text-foreground font-semibold">Bulk Minting</Label>
              <div className="p-4 bg-background/50 rounded-xl border border-border">
                <div className="flex items-center gap-3">
                  <Switch
                    checked={options.bulkMinting}
                    onCheckedChange={(checked) => handleOptionChange('bulkMinting', checked)}
                    className="data-[state=checked]:bg-gemstones-amethyst"
                  />
                  <span className="text-muted-foreground">{options.bulkMinting ? 'Active' : 'Inactive'}</span>
                </div>
              </div>
            </div>

            {/* Make NFT Mutable */}
            <div className="space-y-3">
              <Label className="text-foreground font-semibold">Make NFT Mutable</Label>
              <p className="text-xs text-muted-foreground">Allow the NFT metadata and properties to be updated after minting. This enables dynamic features and evolving characteristics.</p>
              <div className="p-4 bg-background/50 rounded-xl border border-border">
                <div className="flex items-center gap-3">
                  <Switch
                    checked={options.mutable}
                    onCheckedChange={(checked) => handleOptionChange('mutable', checked)}
                    className="data-[state=checked]:bg-gemstones-amethyst"
                  />
                  <span className="text-muted-foreground">{options.mutable ? 'Active' : 'Inactive'}</span>
                </div>
              </div>
            </div>

            {/* Attachment */}
            <div className="space-y-3">
              <Label className="text-foreground font-semibold">Attachment (Optional)</Label>
              <p className="text-xs text-muted-foreground">JPG, PNG, GIF, SVG, MP4, WEBM</p>
              <div className="border-2 border-dashed border-border rounded-xl p-8 text-center hover:border-gemstones-amethyst transition-colors duration-300 bg-background/50">
                {attachmentPreview ? (
                  <div className="space-y-4">
                    <img src={attachmentPreview} alt="Attachment Preview" className="w-32 h-32 object-cover mx-auto rounded-lg" />
                    <p className="text-sm text-gemstones-amethyst">Selected: {attachmentFile?.name}</p>
                  </div>
                ) : (
                  <>
                    <ImageIcon className="w-12 h-12 mx-auto mb-4 text-gemstones-amethyst" />
                    <p className="text-muted-foreground mb-4">Choose file</p>
                  </>
                )}
                <input 
                  type="file" 
                  accept=".jpg,.jpeg,.png,.gif,.svg,.mp4,.webm" 
                  className="hidden"
                  id="attachment-upload"
                  onChange={(e) => e.target.files?.[0] && handleAttachmentFileUpload(e.target.files[0])}
                />
                <Button 
                  type="button" 
                  variant="outline" 
                  className="border-border hover:bg-muted"
                  onClick={() => document.getElementById('attachment-upload')?.click()}
                >
                  Choose file
                </Button>
              </div>
            </div>

            {/* Collection Name */}
            <div className="space-y-2">
              <Label htmlFor="collectionName" className="text-foreground font-semibold">Collection Name</Label>
              <Input
                id="collectionName"
                name="collectionName"
                value={formData.collectionName}
                onChange={handleInputChange}
                placeholder="Collection name"
                className="bg-background/50 border-border focus:border-gemstones-amethyst"
              />
            </div>

            {/* Description */}
            <div className="space-y-2">
              <Label htmlFor="description" className="text-foreground font-semibold">Description *</Label>
              <p className="text-xs text-muted-foreground">The description will be included in "About" tab below its image on the item detail page.</p>
              <div className="relative">
                <Textarea
                  id="description"
                  name="description"
                  value={formData.description}
                  onChange={handleInputChange}
                  placeholder="Tell us detailed description of your dynamic NFT and its evolving features"
                  className="bg-background/50 border-border focus:border-gemstones-amethyst min-h-[120px] pr-16"
                  maxLength={400}
                  required
                />
                <span className="absolute bottom-3 right-3 text-xs text-muted-foreground">
                  {formData.description.length}/400
                </span>
              </div>
            </div>

            {/* Attributes */}
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <Label className="text-foreground font-semibold">Attributes *</Label>
                <Button 
                  type="button"
                  variant="outline"
                  onClick={addAttribute}
                  className="border-border hover:bg-muted text-sm"
                >
                  Add attribute
                </Button>
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                <Label className="text-muted-foreground text-sm">Name</Label>
                <Label className="text-muted-foreground text-sm">Value</Label>
              </div>

              {formData.attributes.map((attr, index) => (
                <div key={index} className="grid grid-cols-2 gap-4">
                  <Input
                    placeholder="e.g. Size"
                    value={attr.name}
                    onChange={(e) => updateAttribute(index, 'name', e.target.value)}
                    className="bg-background/50 border-border focus:border-gemstones-amethyst"
                  />
                  <Input
                    placeholder="e.g. Medium"
                    value={attr.value}
                    onChange={(e) => updateAttribute(index, 'value', e.target.value)}
                    className="bg-background/50 border-border focus:border-gemstones-amethyst"
                  />
                </div>
              ))}
            </div>

            {/* Submit Button */}
            <div className="flex justify-center pt-8">
              <Button 
                type="submit"
                className="w-full bg-gradient-to-r from-gemstones-amethyst to-gemstones-pink-spinel hover:from-gemstones-pink-spinel hover:to-gemstones-amethyst hover:scale-105 shadow-platinum hover:shadow-platinum text-white font-semibold px-12 py-3 text-lg transition-all duration-300"
              >
                Mint Dynamic NFT
              </Button>
            </div>
          </form>
        </Card>
      </main>

      <Footer />
    </div>
  );
};

export default DynamicNFTForm;