import { useState } from "react";
import { Search, Filter, X, SlidersHorizontal } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

const SearchFilters = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [selectedFilters, setSelectedFilters] = useState({
    category: "all",
    priceRange: "all",
    artist: "all",
    status: "all"
  });

  const categories = ["All", "Art", "Photography", "Music", "Gaming", "Sports"];
  const priceRanges = ["All", "0-1 XRP", "1-5 XRP", "5-10 XRP", "10+ XRP"];
  const artists = ["All", "Verified Only", "Featured Artists"];
  const statuses = ["All", "Live Auction", "Buy Now", "Coming Soon", "Honeycomb", "Opul Stakable"];

  const handleFilterChange = (filterType: string, value: string) => {
    setSelectedFilters(prev => ({
      ...prev,
      [filterType]: value.toLowerCase().replace(/\s+/g, '-')
    }));
  };

  const clearFilters = () => {
    setSelectedFilters({
      category: "all",
      priceRange: "all", 
      artist: "all",
      status: "all"
    });
  };

  return (
    <div className="bg-card backdrop-blur-xl border border-border rounded-2xl p-6 shadow-luxury">
      {/* Search Bar */}
      <div className="relative mb-6">
        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-5 h-5" />
        <Input
          type="text"
          placeholder="Search NFTs, collections, or artists..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="pl-12 pr-4 py-3 bg-secondary/30 border-border focus:border-gold text-foreground placeholder:text-muted-foreground rounded-xl text-lg"
        />
        {searchTerm && (
          <button
            onClick={() => setSearchTerm("")}
            className="absolute right-3 top-1/2 transform -translate-y-1/2 text-muted-foreground hover:text-foreground"
          >
            <X className="w-5 h-5" />
          </button>
        )}
      </div>

      {/* Filter Toggle */}
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-foreground font-semibold text-lg font-elegant">Advanced Filters</h3>
        <Button
          variant="outline"
          size="sm"
          onClick={() => setIsFilterOpen(!isFilterOpen)}
          className="border-border hover:border-gold hover:bg-secondary/30"
        >
          <SlidersHorizontal className="w-4 h-4 mr-2" />
          {isFilterOpen ? "Hide" : "Show"} Filters
        </Button>
      </div>

      {/* Filter Options */}
      {isFilterOpen && (
        <div className="space-y-6 animate-fade-in">
          {/* Category Filter */}
          <div>
            <label className="block text-muted-foreground text-sm font-medium mb-3">Category</label>
            <div className="grid grid-cols-3 gap-2">
              {categories.map((category) => (
                <button
                  key={category}
                  onClick={() => handleFilterChange("category", category)}
                  className={`px-3 py-2 rounded-lg text-sm font-medium transition-all duration-300 ${
                    selectedFilters.category === category.toLowerCase().replace(/\s+/g, '-')
                      ? "bg-gold text-background shadow-gold"
                      : "bg-secondary/30 text-muted-foreground hover:bg-secondary/50 hover:text-foreground"
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>
          </div>

          {/* Price Range Filter */}
          <div>
            <label className="block text-muted-foreground text-sm font-medium mb-3">Price Range</label>
            <div className="grid grid-cols-2 gap-2">
              {priceRanges.map((range) => (
                <button
                  key={range}
                  onClick={() => handleFilterChange("priceRange", range)}
                  className={`px-3 py-2 rounded-lg text-sm font-medium transition-all duration-300 ${
                    selectedFilters.priceRange === range.toLowerCase().replace(/\s+/g, '-')
                      ? "bg-gold text-background shadow-gold"
                      : "bg-secondary/30 text-muted-foreground hover:bg-secondary/50 hover:text-foreground"
                  }`}
                >
                  {range}
                </button>
              ))}
            </div>
          </div>

          {/* Artist Filter */}
          <div>
            <label className="block text-muted-foreground text-sm font-medium mb-3">Artist Type</label>
            <div className="grid grid-cols-1 gap-2">
              {artists.map((artist) => (
                <button
                  key={artist}
                  onClick={() => handleFilterChange("artist", artist)}
                  className={`px-3 py-2 rounded-lg text-sm font-medium transition-all duration-300 ${
                    selectedFilters.artist === artist.toLowerCase().replace(/\s+/g, '-')
                      ? "bg-gold text-background shadow-gold"
                      : "bg-secondary/30 text-muted-foreground hover:bg-secondary/50 hover:text-foreground"
                  }`}
                >
                  {artist}
                </button>
              ))}
            </div>
          </div>

          {/* Status Filter */}
          <div>
            <label className="block text-muted-foreground text-sm font-medium mb-3">Availability</label>
            <div className="grid grid-cols-2 gap-2">
              {statuses.map((status) => (
                <button
                  key={status}
                  onClick={() => handleFilterChange("status", status)}
                  className={`px-3 py-2 rounded-lg text-sm font-medium transition-all duration-300 ${
                    selectedFilters.status === status.toLowerCase().replace(/\s+/g, '-')
                      ? "bg-gold text-background shadow-gold"
                      : "bg-secondary/30 text-muted-foreground hover:bg-secondary/50 hover:text-foreground"
                  }`}
                >
                  {status}
                </button>
              ))}
            </div>
          </div>

          {/* Clear Filters */}
          <div className="flex justify-end pt-4 border-t border-border">
            <Button
              variant="outline"
              onClick={clearFilters}
              className="border-border hover:border-gold hover:bg-secondary/30"
            >
              Clear All Filters
            </Button>
          </div>
        </div>
      )}
    </div>
  );
};

export default SearchFilters;