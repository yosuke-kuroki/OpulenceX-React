import { Skeleton } from "@/components/ui/skeleton";
import { Card, CardContent } from "@/components/ui/card";

interface LoadingGridProps {
  itemsPerRow?: number;
  rows?: number;
  viewMode?: "grid" | "list";
  activeTab?: "collections" | "artists" | "nfts";
}

const LoadingGrid = ({ 
  itemsPerRow = 4, 
  rows = 2, 
  viewMode = "grid",
  activeTab = "collections" 
}: LoadingGridProps) => {
  const totalItems = itemsPerRow * rows;

  const renderCollectionSkeleton = () => (
    <Card className="bg-card/50 backdrop-blur-xl border-border overflow-hidden">
      <div className={`${viewMode === "list" ? "flex gap-6" : ""}`}>
        <div className={`relative overflow-hidden ${viewMode === "list" ? "w-40 h-40 flex-shrink-0" : "aspect-square"}`}>
          <Skeleton className="w-full h-full" />
        </div>
        <CardContent className={`${viewMode === "list" ? "flex-1 py-3" : "p-4"}`}>
          <div className="space-y-3">
            <div>
              <Skeleton className="h-4 w-3/4 mb-2" />
              <Skeleton className="h-3 w-full" />
            </div>
            <div className="flex justify-between items-center">
              <div>
                <Skeleton className="h-3 w-16 mb-1" />
                <Skeleton className="h-4 w-20" />
              </div>
              <div className="text-right">
                <Skeleton className="h-3 w-12 mb-1" />
                <Skeleton className="h-4 w-16" />
              </div>
            </div>
          </div>
        </CardContent>
      </div>
    </Card>
  );

  const renderArtistSkeleton = () => (
    <Card className="bg-card/50 backdrop-blur-xl border-border overflow-hidden">
      <div className={`${viewMode === "list" ? "flex gap-6" : ""}`}>
        <div className={`relative overflow-hidden ${viewMode === "list" ? "w-40 h-40 flex-shrink-0" : "aspect-square"}`}>
          <Skeleton className="w-full h-full" />
          <div className="absolute bottom-4 left-4">
            <Skeleton className="w-16 h-16 rounded-full" />
          </div>
        </div>
        <CardContent className={`${viewMode === "list" ? "flex-1 py-3" : "p-4"}`}>
          <div className="space-y-3">
            <div>
              <Skeleton className="h-4 w-3/4 mb-1" />
              <Skeleton className="h-3 w-1/2 mb-1" />
              <Skeleton className="h-3 w-2/3" />
            </div>
            <div className="grid grid-cols-3 gap-3">
              <div className="text-center">
                <Skeleton className="h-3 w-full mb-1" />
                <Skeleton className="h-4 w-full" />
              </div>
              <div className="text-center">
                <Skeleton className="h-3 w-full mb-1" />
                <Skeleton className="h-4 w-full" />
              </div>
              <div className="text-center">
                <Skeleton className="h-3 w-full mb-1" />
                <Skeleton className="h-4 w-full" />
              </div>
            </div>
          </div>
        </CardContent>
      </div>
    </Card>
  );

  const renderNFTSkeleton = () => (
    <Card className="bg-card/50 backdrop-blur-xl border-border overflow-hidden">
      <div className={`${viewMode === "list" ? "flex gap-6" : ""}`}>
        <div className={`relative overflow-hidden ${viewMode === "list" ? "w-40 h-40 flex-shrink-0" : "aspect-square"}`}>
          <Skeleton className="w-full h-full" />
        </div>
        <CardContent className={`${viewMode === "list" ? "flex-1 py-3" : "p-4"}`}>
          <div className="space-y-3">
            <div>
              <Skeleton className="h-4 w-3/4 mb-1" />
              <Skeleton className="h-3 w-1/2" />
            </div>
            <div className="flex justify-between items-center">
              <Skeleton className="h-4 w-20" />
              <div className="flex items-center gap-1">
                <Skeleton className="w-4 h-4" />
                <Skeleton className="h-3 w-8" />
              </div>
            </div>
          </div>
        </CardContent>
      </div>
    </Card>
  );

  const getSkeleton = () => {
    switch (activeTab) {
      case "artists":
        return renderArtistSkeleton();
      case "nfts":
        return renderNFTSkeleton();
      default:
        return renderCollectionSkeleton();
    }
  };

  return (
    <div className={`grid gap-4 ${
      viewMode === "grid" 
        ? "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4" 
        : "grid-cols-1"
    }`}>
      {Array.from({ length: totalItems }).map((_, index) => (
        <div
          key={index}
          className="animate-pulse"
          style={{ animationDelay: `${index * 0.1}s` }}
        >
          {getSkeleton()}
        </div>
      ))}
    </div>
  );
};

export default LoadingGrid;