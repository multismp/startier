import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Trophy, Users, Gamepad2, Shield } from "lucide-react";

export default function Landing() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Header */}
      <header className="bg-card border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center space-x-4">
              <Gamepad2 className="w-8 h-8 text-primary" />
              <div>
                <h1 className="text-xl font-bold text-primary">StarTiers</h1>
              </div>
            </div>
            <Button 
              onClick={() => window.location.href = '/admin/login'}
              className="bg-primary hover:bg-primary/90"
              data-testid="button-admin-login"
            >
              Admin Login
            </Button>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-bold mb-6 bg-gradient-to-r from-primary to-blue-400 bg-clip-text text-transparent">
            Minecraft PvP Leaderboards
          </h2>
          <p className="text-xl text-muted-foreground mb-8">
            Track the best PvP players across multiple game modes and regions
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12">
            <Card className="bg-card/50 border-border">
              <CardHeader>
                <Trophy className="w-8 h-8 text-yellow-400 mx-auto" />
                <CardTitle className="text-center">Rankings</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground text-center">
                  Comprehensive player rankings across all PvP game modes
                </p>
              </CardContent>
            </Card>
            
            <Card className="bg-card/50 border-border">
              <CardHeader>
                <Users className="w-8 h-8 text-blue-400 mx-auto" />
                <CardTitle className="text-center">Regional</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground text-center">
                  NA and EU regional leaderboards for fair competition
                </p>
              </CardContent>
            </Card>
            
            <Card className="bg-card/50 border-border">
              <CardHeader>
                <Shield className="w-8 h-8 text-green-400 mx-auto" />
                <CardTitle className="text-center">Tiers</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground text-center">
                  Advanced tier system for accurate skill assessment
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Game Modes */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-card/30">
        <div className="max-w-6xl mx-auto">
          <h3 className="text-2xl font-bold text-center mb-8">Game Modes</h3>
          <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
            {[
              { name: "Overall", icon: "🏆" },
              { name: "UHC", icon: "🛡️" },
              { name: "Vanilla", icon: "❤️" },
              { name: "Pot", icon: "🧪" },
              { name: "Sword", icon: "⚔️" },
            ].map((mode) => (
              <div key={mode.name} className="text-center p-4 rounded-lg bg-card border border-border">
                <div className="text-2xl mb-2">{mode.icon}</div>
                <div className="font-medium">{mode.name}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 px-4 sm:px-6 lg:px-8 border-t border-border">
        <div className="max-w-7xl mx-auto text-center text-muted-foreground">
          <p>&copy; 2024 StarTiers. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
