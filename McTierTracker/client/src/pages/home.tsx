import { useState, useEffect } from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { useToast } from "@/hooks/use-toast";
import { isUnauthorizedError } from "@/lib/authUtils";
import { queryClient } from "@/lib/queryClient";
import { Button } from "@/components/ui/button";
import { Gamepad2, Settings } from "lucide-react";
import LeaderboardCard from "@/components/LeaderboardCard";
import AdminPanel from "@/components/AdminPanel";
import GameModeNav from "@/components/GameModeNav";
import type { Player } from "@shared/schema";

export default function Home() {
  const { toast } = useToast();
  const [showAdminPanel, setShowAdminPanel] = useState(false);
  const [selectedGameMode, setSelectedGameMode] = useState("overall");

  const { data: players = [], isLoading } = useQuery<Player[]>({
    queryKey: ["/api/players"],
    retry: false,
  });

  // Redirect to login if not authenticated
  useEffect(() => {
    const handleUnauthorized = () => {
      toast({
        title: "Unauthorized",
        description: "You are logged out. Logging in again...",
        variant: "destructive",
      });
      setTimeout(() => {
        window.location.href = "/api/login";
      }, 500);
    };

    // Check if we need to handle unauthorized access
    if (!isLoading && players.length === 0) {
      // This might indicate an auth issue if we expect players
    }
  }, [isLoading, players, toast]);

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Header */}
      <header className="bg-card border-b border-border sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center space-x-4">
              <Gamepad2 className="w-8 h-8 text-primary" />
              <div>
                <h1 className="text-xl font-bold text-primary">StarTiers</h1>
              </div>
            </div>
            
            <div className="flex items-center space-x-4">
              <Button
                onClick={() => setShowAdminPanel(!showAdminPanel)}
                variant="outline"
                size="sm"
                data-testid="button-toggle-admin"
              >
                <Settings className="w-4 h-4 mr-2" />
                Admin
              </Button>
              <Button
                onClick={() => {
                  localStorage.removeItem("isAdminLoggedIn");
                  window.location.href = "/";
                }}
                variant="destructive"
                size="sm"
                data-testid="button-logout"
              >
                Logout
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Admin Panel */}
      {showAdminPanel && (
        <AdminPanel onClose={() => setShowAdminPanel(false)} />
      )}

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Game Mode Navigation */}
        <GameModeNav 
          selectedMode={selectedGameMode}
          onModeChange={setSelectedGameMode}
        />

        {/* Leaderboard Header */}
        <div className="text-center mb-8">
          <h2 className="text-3xl font-bold mb-2" data-testid="text-leaderboard-title">
            {selectedGameMode.charAt(0).toUpperCase() + selectedGameMode.slice(1)} Rankings
          </h2>
          <p className="text-muted-foreground">
            Top players across all game modes
          </p>
        </div>

        {/* Player Leaderboard */}
        <div className="space-y-4" data-testid="container-leaderboard">
          {isLoading ? (
            <div className="text-center py-8">
              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary mx-auto"></div>
              <p className="mt-2 text-muted-foreground">Loading players...</p>
            </div>
          ) : players.length === 0 ? (
            <div className="text-center py-16">
              <h3 className="text-xl font-semibold mb-2">No Players Found</h3>
              <p className="text-muted-foreground mb-4">
                Add some players to get started with the leaderboard
              </p>
              <Button
                onClick={() => setShowAdminPanel(true)}
                data-testid="button-add-first-player"
              >
                Add First Player
              </Button>
            </div>
          ) : (
            players.map((player, index) => (
              <LeaderboardCard
                key={player.id}
                player={player}
                rank={index + 1}
                isAdmin={true}
              />
            ))
          )}
        </div>
      </main>
    </div>
  );
}
