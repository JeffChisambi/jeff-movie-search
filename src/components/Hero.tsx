import { Play, Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import heroImage from "@/assets/hero-dragon.jpg";

export const Hero = () => {
  return (
    <div className="relative h-[500px] rounded-2xl overflow-hidden mb-8">
      {/* Background Image */}
      <div className="absolute inset-0">
        <img
          src={heroImage}
          alt="How to Train Your Dragon - Featured movie"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-background via-background/80 to-transparent" />
      </div>

      {/* Content */}
      <div className="relative h-full flex items-center px-12">
        <div className="max-w-xl space-y-4">
          {/* Tags */}
          <div className="flex items-center gap-2">
            <Badge variant="secondary" className="bg-muted text-muted-foreground">
              1h 56min
            </Badge>
            <Badge variant="secondary" className="bg-muted text-muted-foreground">
              Action
            </Badge>
            <Badge variant="secondary" className="bg-muted text-muted-foreground">
              Movie
            </Badge>
            <Badge variant="secondary" className="bg-muted text-muted-foreground">
              2025
            </Badge>
            <Badge variant="secondary" className="bg-muted text-muted-foreground">
              6+
            </Badge>
          </div>

          {/* Title */}
          <h1 className="text-5xl font-bold text-foreground leading-tight">
            How to Train Your Dragon
          </h1>

          {/* Description */}
          <p className="text-lg text-muted-foreground leading-relaxed">
            A young Viking befriends a dragon and discovers an unexpected bond that will
            change both of their worlds forever in this epic adventure.
          </p>

          {/* Actions */}
          <div className="flex items-center gap-4 pt-2">
            <Button size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground font-semibold">
              <Play className="w-5 h-5 mr-2 fill-current" />
              Play trailer
            </Button>
            <Button size="lg" variant="outline" className="border-border hover:bg-muted">
              <Plus className="w-5 h-5 mr-2" />
              Add to favorites
            </Button>
          </div>

          {/* Duration */}
          <p className="text-sm text-muted-foreground pt-2">2:30</p>
        </div>
      </div>
    </div>
  );
};
