import {
  Compass,
  PenTool,
  PlaySquare,
  Sparkles,
  Landmark,
  Users,
} from "lucide-react";

export function ServiceIcon({
  name,
  className = "w-6 h-6",
}: {
  name: string;
  className?: string;
}) {
  switch (name) {
    case "Compass":
      return <Compass className={className} />;
    case "PenTool":
      return <PenTool className={className} />;
    case "PlaySquare":
      return <PlaySquare className={className} />;
    case "Sparkles":
      return <Sparkles className={className} />;
    case "Landmark":
      return <Landmark className={className} />;
    case "Users":
      return <Users className={className} />;
    default:
      return <Compass className={className} />;
  }
}
