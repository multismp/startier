import { useMutation } from "@tanstack/react-query";
import { useToast } from "@/hooks/use-toast";
import { apiRequest } from "@/lib/queryClient";
import { queryClient } from "@/lib/queryClient";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Trash2, Crown, Medal, Star } from "lucide-react";
import type { Player } from "@shared/schema";

interface LeaderboardCardProps {
  player: Player;
  rank: number;
  isAdmin?: boolean;
}

const getTierBadgeClass = (tier: string) => {
  // Handle new tier system
  if (tier.includes("Bronze")) return "bg-gradient-to-r from-orange-700 to-orange-800 text-white";
  if (tier.includes("Silver")) return "bg-gradient-to-r from-gray-400 to-gray-600 text-white";
  if (tier.includes("Gold")) return "bg-gradient-to-r from-yellow-500 to-yellow-600 text-white";
  if (tier.includes("Platinum")) return "bg-gradient-to-r from-cyan-400 to-cyan-600 text-white";
  if (tier.includes("Diamond")) return "bg-gradient-to-r from-blue-500 to-blue-700 text-white";
  
  switch (tier) {
    case "Master": return "bg-gradient-to-r from-purple-500 to-purple-700 text-white";
    case "Grandmaster": return "bg-gradient-to-r from-red-500 to-red-700 text-white";
    case "Champion": return "bg-gradient-to-r from-pink-500 to-pink-700 text-white shadow-lg";
    case "Unranked": return "bg-muted text-muted-foreground";
    // Legacy tiers (still support old ones)
    case "HT1": return "bg-gradient-to-r from-emerald-500 to-emerald-600 text-white";
    case "HT2": return "bg-gradient-to-r from-blue-500 to-blue-600 text-white";
    case "HT3": return "bg-gradient-to-r from-violet-500 to-violet-600 text-white";
    case "HT4": return "bg-gradient-to-r from-amber-500 to-amber-600 text-white";
    case "LT1": return "bg-gradient-to-r from-gray-500 to-gray-600 text-white";
    case "LT2": return "bg-gradient-to-r from-red-500 to-red-600 text-white";
    case "LT3": return "bg-gradient-to-r from-orange-500 to-orange-600 text-white";
    case "LT4": return "bg-gradient-to-r from-lime-500 to-lime-600 text-white";
    default: return "bg-muted text-muted-foreground";
  }
};

const getTitleIcon = (title: string) => {
  switch (title) {
    case "Combat Grandmaster": return <Crown className="w-4 h-4 text-yellow-400" />;
    case "Combat Master": return <Medal className="w-4 h-4 text-gray-400" />;
    case "Combat Ace": return <Star className="w-4 h-4 text-blue-400" />;
    default: return <Star className="w-4 h-4 text-muted-foreground" />;
  }
};

const getShimmerClass = (rank: number) => {
  switch (rank) {
    case 1: return "shimmer-gold";
    case 2: return "shimmer-silver"; 
    case 3: return "shimmer-bronze";
    default: return "";
  }
};

export default function LeaderboardCard({ player, rank, isAdmin = false }: LeaderboardCardProps) {
  const { toast } = useToast();

  const deleteMutation = useMutation({
    mutationFn: async () => {
      return await apiRequest("DELETE", `/api/players/${player.id}`);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/players"] });
      toast({
        title: "Success",
        description: "Player removed successfully",
      });
    },
    onError: (error: any) => {
      toast({
        title: "Error",
        description: "Failed to remove player",
        variant: "destructive",
      });
    },
  });

  const handleRemove = () => {
    if (confirm(`Are you sure you want to remove ${player.username}?`)) {
      deleteMutation.mutate();
    }
  };

  const shimmerClass = getShimmerClass(rank);
  const tiers = player.tiers as Record<string, string> || {};

  return (
    <div 
      className={`player-card bg-card border border-border rounded-lg p-6 hover:bg-card/80 transition-colors relative overflow-hidden ${rank <= 3 ? 'shadow-lg' : ''}`}
      data-testid={`card-player-${player.id}`}
    >
      {shimmerClass && (
        <div className={`absolute inset-0 ${shimmerClass} opacity-10`}></div>
      )}
      
      <div className="relative flex items-center space-x-6">
        {/* Rank */}
        <div className="flex-shrink-0">
          <div className={`w-16 h-16 text-4xl font-bold flex items-center justify-center ${
            rank === 1 ? 'text-yellow-400' : 
            rank === 2 ? 'text-gray-400' : 
            rank === 3 ? 'text-orange-600' : 
            'text-muted-foreground text-2xl'
          }`}>
            {rank}
          </div>
        </div>

        {/* Avatar */}
        <img 
          src={`https://mc-heads.net/avatar/${player.username}/64`}
          alt={`${player.username}'s Avatar`}
          className="w-16 h-16 rounded-lg bg-card border border-border"
          onError={(e) => {
            const target = e.target as HTMLImageElement;
            // Try alternative Minecraft skin services
            if (target.src.includes('mc-heads.net')) {
              target.src = `https://crafatar.com/avatars/${player.username}?size=64&overlay`;
            } else if (target.src.includes('crafatar.com')) {
              target.src = `https://minotar.net/avatar/${player.username}/64`;
            } else {
              // Final fallback to default Minecraft skin
              target.src = 'https://mc-heads.net/avatar/steve/64';
            }
          }}
          data-testid={`img-avatar-${player.username}`}
        />

        {/* Player Info */}
        <div className="flex-1 min-w-0">
          <div className="flex items-center space-x-3 mb-2">
            <h3 className="text-xl font-bold text-foreground" data-testid={`text-username-${player.username}`}>
              {player.username}
            </h3>
            <Badge 
              variant={player.region === "NA" ? "default" : "secondary"}
              data-testid={`badge-region-${player.region}`}
            >
              {player.region}
            </Badge>
          </div>
          
          <div className="flex items-center space-x-2 mb-3">
            {getTitleIcon(player.title)}
            <span className={`font-medium ${
              player.title === "Combat Grandmaster" ? 'text-yellow-400' :
              player.title === "Combat Master" ? 'text-gray-400' :
              'text-blue-400'
            }`} data-testid={`text-title-${player.title.replace(' ', '-').toLowerCase()}`}>
              {player.title}
            </span>
            <span className="text-muted-foreground" data-testid={`text-points-${player.points}`}>
              ({player.points} points)
            </span>
          </div>

          {/* Tiers */}
          <div className="flex flex-wrap gap-1">
            {Object.entries(tiers).map(([gameMode, tier]) => (
              <Badge 
                key={gameMode}
                className={`text-xs ${getTierBadgeClass(tier)}`}
                data-testid={`badge-tier-${gameMode}-${tier}`}
              >
                {gameMode}: {tier}
              </Badge>
            ))}
          </div>
        </div>

        {/* Admin Controls */}
        {isAdmin && (
          <Button
            variant="destructive"
            size="sm"
            onClick={handleRemove}
            disabled={deleteMutation.isPending}
            data-testid={`button-remove-${player.username}`}
          >
            <Trash2 className="w-4 h-4" />
          </Button>
        )}
      </div>
    </div>
  );
}
