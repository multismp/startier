import { Button } from "@/components/ui/button";
import { Trophy, Clock, Heart, Shield, FlaskConical, Flame, Mountain, Sword, Axe, Hammer } from "lucide-react";

interface GameModeNavProps {
  selectedMode: string;
  onModeChange: (mode: string) => void;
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

export default function GameModeNav({ selectedMode, onModeChange }: GameModeNavProps) {
  return (
    <nav className="mb-8" data-testid="nav-game-modes">
      <div className="flex flex-wrap gap-2 justify-center">
        {gameModes.map((mode) => {
          const IconComponent = mode.icon;
          const isActive = selectedMode === mode.id;
          
          return (
            <Button
              key={mode.id}
              variant={isActive ? "default" : "outline"}
              size="sm"
              onClick={() => onModeChange(mode.id)}
              className={`flex items-center space-x-2 ${
                isActive 
                  ? "bg-primary text-primary-foreground" 
                  : "bg-muted hover:bg-muted/80 text-muted-foreground"
              }`}
              data-testid={`button-gamemode-${mode.id}`}
            >
              <IconComponent className="w-4 h-4" />
              <span>{mode.name}</span>
            </Button>
          );
        })}
      </div>
    </nav>
  );
}
