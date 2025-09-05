import { Card, CardContent } from "@/components/ui/card";
import { Calendar, CalendarDays, Package, Heart, ChevronRight, Keyboard } from "lucide-react";
import { useLocation } from "wouter";

const donationTypes = [
  {
    id: "recurring-donation",
    title: "Recurring Donation",
    description: "Monthly seva commitment",
    icon: Calendar,
    color: "primary",
    shortcut: "1",
  },
  {
    id: "seva-booking",
    title: "Seva Booking",
    description: "Book special pujas & services",
    icon: CalendarDays,
    color: "secondary",
    shortcut: "2",
  },
  {
    id: "material-donation",
    title: "Material Donation",
    description: "Donate items & supplies",
    icon: Package,
    color: "accent",
    shortcut: "3",
  },
  {
    id: "custom-donation",
    title: "Custom Donation",
    description: "Custom amount donation",
    icon: Heart,
    color: "primary",
    shortcut: "4",
  },
];

export default function Home() {
  const [, navigate] = useLocation();

  return (
    <div className="space-y-6">
      <div className="text-center space-y-2 mb-8">
        <h2 className="text-2xl font-bold text-foreground" data-testid="text-title">
          Donation Management
        </h2>
        <p className="text-muted-foreground" data-testid="text-subtitle">
          Select donation type to proceed
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4">
        {donationTypes.map((type) => {
          const Icon = type.icon;
          return (
            <Card
              key={type.id}
              className="donation-card border-border shadow-sm"
              tabIndex={0}
              onClick={() => navigate(`/${type.id}`)}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  navigate(`/${type.id}`);
                }
              }}
              data-testid={`card-${type.id}`}
            >
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-4">
                    <div className={`w-12 h-12 rounded-lg bg-${type.color}/10 flex items-center justify-center`}>
                      <Icon className={`w-6 h-6 text-${type.color === "accent" ? "foreground" : type.color}`} />
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold" data-testid={`text-${type.id}-title`}>
                        {type.title}
                      </h3>
                      <p className="text-sm text-muted-foreground" data-testid={`text-${type.id}-description`}>
                        {type.description}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-2">
                    <span className="kbd" data-testid={`kbd-${type.shortcut}`}>
                      {type.shortcut}
                    </span>
                    <ChevronRight className="w-5 h-5 text-muted-foreground" />
                  </div>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      <Card className="bg-muted/30">
        <CardContent className="p-4">
          <div className="flex items-center space-x-2">
            <Keyboard className="w-4 h-4 text-muted-foreground" />
            <span className="text-sm text-muted-foreground" data-testid="text-keyboard-hint">
              Use keyboard shortcuts 1-4 to navigate quickly
            </span>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
