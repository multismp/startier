import { useState } from "react";
import { useMutation } from "@tanstack/react-query";
import { useToast } from "@/hooks/use-toast";
import { apiRequest } from "@/lib/queryClient";
import { queryClient } from "@/lib/queryClient";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { X, Trophy, Clock, Heart, Shield, FlaskConical, Flame, Mountain, Sword, Axe, Hammer } from "lucide-react";

interface AdminPanelProps {
  onClose: () => void;
}

const gameModes = [
  { id: "overall", name: "Overall", icon: Trophy },
  { id: "ltm", name: "LTMs", icon: Clock },
  { id: "vanilla", name: "Vanilla", icon: Heart },
  { id: "uhc", name: "UHC", icon: Shield },
  { id: "pot", name: "Pot", icon: FlaskConical },
  { id: "nethop", name: "NethOP", icon: Flame },
  { id: "smp", name: "SMP", icon: Mountain },
  { id: "sword", name: "Sword", icon: Sword },
  { id: "axe", name: "Axe", icon: Axe },
  { id: "mace", name: "Mace", icon: Hammer },
];

const tierOptions = [
  "Unranked",
  "Bronze I",
  "Bronze II", 
  "Bronze III",
  "Silver I",
  "Silver II",
  "Silver III", 
  "Gold I",
  "Gold II",
  "Gold III",
  "Platinum I",
  "Platinum II",
  "Platinum III",
  "Diamond I",
  "Diamond II",
  "Diamond III",
  "Master",
  "Grandmaster",
  "Champion"
];

export default function AdminPanel({ onClose }: AdminPanelProps) {
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    username: "",
    points: "",
    region: "NA",
    title: "Combat Ace",
  });
  
  const [tiers, setTiers] = useState<Record<string, string>>(() => {
    const initialTiers: Record<string, string> = {};
    gameModes.forEach(mode => {
      initialTiers[mode.id] = "Unranked";
    });
    return initialTiers;
  });

  const createMutation = useMutation({
    mutationFn: async (playerData: any) => {
      return await apiRequest("POST", "/api/players", playerData);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/players"] });
      setFormData({ username: "", points: "", region: "NA", title: "Combat Ace" });
      // Reset tiers to default
      const resetTiers: Record<string, string> = {};
      gameModes.forEach(mode => {
        resetTiers[mode.id] = "Unranked";
      });
      setTiers(resetTiers);
      toast({
        title: "Success",
        description: "Player added successfully",
      });
    },
    onError: (error: any) => {
      toast({
        title: "Error",
        description: error.message || "Failed to add player",
        variant: "destructive",
      });
    },
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.username || !formData.points) {
      toast({
        title: "Error",
        description: "Please fill in all required fields",
        variant: "destructive",
      });
      return;
    }

    createMutation.mutate({
      username: formData.username,
      points: parseInt(formData.points),
      region: formData.region,
      title: formData.title,
      tiers: tiers, // Game mode specific tiers
    });
  };

  return (
    <div className="bg-secondary border-b border-border" data-testid="container-admin-panel">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold">Player Management</h3>
          <Button 
            variant="ghost" 
            size="sm" 
            onClick={onClose}
            data-testid="button-close-admin"
          >
            <X className="w-4 h-4" />
          </Button>
        </div>
        
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Add Player Form */}
          <Card className="bg-card border-border">
            <CardHeader>
              <CardTitle>Add New Player</CardTitle>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-4" data-testid="form-add-player">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="username">Username</Label>
                    <Input
                      id="username"
                      type="text"
                      value={formData.username}
                      onChange={(e) => setFormData({ ...formData, username: e.target.value })}
                      placeholder="PlayerName"
                      required
                      data-testid="input-username"
                    />
                  </div>
                  <div>
                    <Label htmlFor="points">Points</Label>
                    <Input
                      id="points"
                      type="number"
                      value={formData.points}
                      onChange={(e) => setFormData({ ...formData, points: e.target.value })}
                      placeholder="100"
                      required
                      data-testid="input-points"
                    />
                  </div>
                </div>
                
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="region">Region</Label>
                    <Select 
                      value={formData.region} 
                      onValueChange={(value) => setFormData({ ...formData, region: value })}
                    >
                      <SelectTrigger data-testid="select-region">
                        <SelectValue placeholder="Select region" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="NA">NA</SelectItem>
                        <SelectItem value="EU">EU</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <Label htmlFor="title">Title</Label>
                    <Select 
                      value={formData.title} 
                      onValueChange={(value) => setFormData({ ...formData, title: value })}
                    >
                      <SelectTrigger data-testid="select-title">
                        <SelectValue placeholder="Select title" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Combat Grandmaster">Combat Grandmaster</SelectItem>
                        <SelectItem value="Combat Master">Combat Master</SelectItem>
                        <SelectItem value="Combat Ace">Combat Ace</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
                
                <Button 
                  type="submit" 
                  className="w-full" 
                  disabled={createMutation.isPending}
                  data-testid="button-submit-player"
                >
                  {createMutation.isPending ? "Adding..." : "Add Player"}
                </Button>
              </form>
            </CardContent>
          </Card>
          
          {/* Game Mode Tiers */}
          <Card className="bg-card border-border">
            <CardHeader>
              <CardTitle>Game Mode Tiers</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 gap-3 max-h-80 overflow-y-auto">
                {gameModes.map((mode) => {
                  const IconComponent = mode.icon;
                  return (
                    <div key={mode.id} className="flex items-center justify-between p-2 rounded border">
                      <div className="flex items-center space-x-2">
                        <IconComponent className="w-4 h-4 text-primary" />
                        <span className="text-sm font-medium">{mode.name}</span>
                      </div>
                      <Select 
                        value={tiers[mode.id]} 
                        onValueChange={(value) => setTiers(prev => ({ ...prev, [mode.id]: value }))}
                      >
                        <SelectTrigger className="w-32" data-testid={`select-tier-${mode.id}`}>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          {tierOptions.map((tier) => (
                            <SelectItem key={tier} value={tier}>{tier}</SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                  );
                })}
              </div>
              
              <div className="pt-2 border-t">
                <div className="flex gap-2">
                  <Button 
                    variant="outline" 
                    size="sm"
                    onClick={() => {
                      const allUnranked: Record<string, string> = {};
                      gameModes.forEach(mode => {
                        allUnranked[mode.id] = "Unranked";
                      });
                      setTiers(allUnranked);
                    }}
                    data-testid="button-reset-tiers"
                  >
                    Reset All
                  </Button>
                  <Button 
                    variant="outline" 
                    size="sm"
                    onClick={() => {
                      const allMaster: Record<string, string> = {};
                      gameModes.forEach(mode => {
                        allMaster[mode.id] = "Master";
                      });
                      setTiers(allMaster);
                    }}
                    data-testid="button-set-master"
                  >
                    Set All Master
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
          
          {/* Quick Actions */}
          <Card className="bg-card border-border">
            <CardHeader>
              <CardTitle>Quick Actions</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <Button 
                variant="outline" 
                className="w-full"
                disabled
                data-testid="button-import-csv"
              >
                Import Players from CSV
              </Button>
              <Button 
                variant="outline" 
                className="w-full"
                disabled
                data-testid="button-export-rankings"
              >
                Export Current Rankings
              </Button>
              <Button 
                variant="destructive" 
                className="w-full"
                disabled
                data-testid="button-reset-rankings"
              >
                Reset All Rankings
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
