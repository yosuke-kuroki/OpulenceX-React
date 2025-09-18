import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Upload, ArrowLeft, Image as ImageIcon } from "lucide-react";
import { Link } from "react-router-dom";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const MultipleNFTForm = () => {
  const [formData, setFormData] = useState({
    taxon: "",
    royaltyPercentage: "",
    memo: "",
  });

  const [mintOnDemand, setMintOnDemand] = useState(false);
  const [makeNftMutable, setMakeNftMutable] = useState(false);

  const [displayFile, setDisplayFile] = useState<File | null>(null);
  const [metadataFile, setMetadataFile] = useState<File | null>(null);
  const [attachmentFile, setAttachmentFile] = useState<File | null>(null);
  const [displayPreview, setDisplayPreview] = useState<string>("");

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleDisplayFileUpload = (file: File) => {
    setDisplayFile(file);
    const url = URL.createObjectURL(file);
    setDisplayPreview(url);
  };

  const handleMetadataFileUpload = (file: File) => {
    setMetadataFile(file);
  };

  const handleAttachmentFileUpload = (file: File) => {
    setAttachmentFile(file);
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
                <span className="text-platinum">Create Multiple</span>
                <span className="bg-gradient-to-r from-gemstones-amethyst via-gemstones-pink-spinel to-gemstones-sapphire bg-clip-text text-transparent"> NFTs</span>
              </h1>
            </div>
            
            <p className="text-muted-foreground text-lg max-w-3xl mx-auto leading-relaxed">
              Mint multiple NFTs efficiently. Upload your metadata and let the system handle batch creation for your collection.
            </p>
          </div>
        </div>
      </div>
      
      <main className="container mx-auto px-4 py-8">
        <div className="mb-4 text-center">
          <p className="text-muted-foreground">* required</p>
        </div>

        {/* Form Card */}
        <Card className="max-w-4xl mx-auto bg-background/50 backdrop-blur-xl border border-border rounded-2xl p-8">
          <form className="space-y-8">
            
            {/* Display Picture */}
            <div className="space-y-3">
              <Label className="text-foreground font-semibold">Display picture *</Label>
              <div className="space-y-1">
                <p className="text-xs text-muted-foreground">JPG, PNG, GIF, SVG, MP4, WEBM.</p>
                <p className="text-xs text-muted-foreground">Max size: 20MB</p>
              </div>
              <div className="border-2 border-dashed border-border rounded-xl p-8 text-center hover:border-gemstones-amethyst transition-colors duration-300 bg-background/50">
                {displayPreview ? (
                  <div className="space-y-4">
                    <img src={displayPreview} alt="Preview" className="w-32 h-32 object-cover mx-auto rounded-lg" />
                    <p className="text-sm text-gemstones-amethyst">Selected: {displayFile?.name}</p>
                  </div>
                ) : (
                  <>
                    <ImageIcon className="w-12 h-12 mx-auto mb-4 text-gemstones-amethyst" />
                    <p className="text-muted-foreground mb-4">0 Files are selected.</p>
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

            {/* Metadata */}
            <div className="space-y-3">
              <Label className="text-foreground font-semibold">Metadata *</Label>
              <div className="space-y-1">
                <p className="text-xs text-muted-foreground">JSON, TXT.</p>
                <p className="text-xs text-muted-foreground">Single or Multiple Files</p>
              </div>
              <div className="border-2 border-dashed border-border rounded-xl p-8 text-center hover:border-gemstones-amethyst transition-colors duration-300 bg-background/50">
                <ImageIcon className="w-12 h-12 mx-auto mb-4 text-gemstones-amethyst" />
                <p className="text-muted-foreground mb-4">0 Files are selected.</p>
                <input 
                  type="file" 
                  accept=".json,.txt" 
                  className="hidden"
                  id="metadata-upload"
                  multiple
                  onChange={(e) => e.target.files?.[0] && handleMetadataFileUpload(e.target.files[0])}
                />
                <Button 
                  type="button" 
                  variant="outline" 
                  className="border-border hover:bg-muted"
                  onClick={() => document.getElementById('metadata-upload')?.click()}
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
                placeholder="Enter NFtoken Taxon"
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
                placeholder="e.g.10"
                className="bg-background/50 border-border focus:border-gemstones-amethyst"
                required
              />
            </div>

            {/* Mint On Demand */}
            <div className="flex items-center justify-between p-4 bg-background/50 rounded-xl border border-border">
              <div className="space-y-1">
                <Label className="text-foreground font-semibold">Mint On Demand</Label>
                <p className="text-sm text-muted-foreground">In this model, NFTs are minted in real-time when there is a demand for them. (On Demand Fee : 2%)</p>
              </div>
              <Switch
                checked={mintOnDemand}
                onCheckedChange={setMintOnDemand}
                className="data-[state=checked]:bg-gemstones-amethyst"
              />
            </div>

            {/* Make NFT Mutable */}
            <div className="flex items-center justify-between p-4 bg-background/50 rounded-xl border border-border">
              <div className="space-y-1">
                <Label className="text-foreground font-semibold">Make NFT Mutable</Label>
                <p className="text-sm text-muted-foreground">Allow the NFT metadata to be modified after minting. This enables future updates to properties and attributes.</p>
              </div>
              <Switch
                checked={makeNftMutable}
                onCheckedChange={setMakeNftMutable}
                className="data-[state=checked]:bg-gemstones-amethyst"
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

            {/* Attachment */}
            <div className="space-y-3">
              <Label className="text-foreground font-semibold">Attachment</Label>
              <div className="space-y-1">
                <p className="text-xs text-muted-foreground">JPG, PNG, GIF, SVG, MP4, WEBM.</p>
                <p className="text-xs text-muted-foreground">Max size: 300MB</p>
              </div>
              <div className="border-2 border-dashed border-border rounded-xl p-8 text-center hover:border-gemstones-amethyst transition-colors duration-300 bg-background/50">
                <ImageIcon className="w-12 h-12 mx-auto mb-4 text-gemstones-amethyst" />
                <p className="text-muted-foreground mb-4">0 Files are selected.</p>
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

            {/* Submit Button */}
            <div className="flex justify-center pt-8">
              <Button 
                type="submit"
                className="bg-gradient-to-r from-gemstones-amethyst to-gemstones-pink-spinel hover:from-gemstones-pink-spinel hover:to-gemstones-amethyst text-white font-semibold px-12 py-3 text-lg transition-all duration-300 w-full hover:scale-105 shadow-platinum hover:shadow-platinum"
              >
                Mint NFT
              </Button>
            </div>
          </form>
        </Card>
      </main>

      <Footer />
    </div>
  );
};

export default MultipleNFTForm;