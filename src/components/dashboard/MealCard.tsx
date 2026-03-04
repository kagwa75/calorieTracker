import { Coffee, Sun, Moon, Cookie, ChevronRight } from "lucide-react";
import { Link } from "react-router-dom";
import { cn } from "@/lib/utils";

const mealConfig = {
  breakfast: { icon: Coffee, label: "Breakfast", gradient: "from-amber-400/20 to-orange-400/20" },
  lunch: { icon: Sun, label: "Lunch", gradient: "from-emerald-400/20 to-teal-400/20" },
  dinner: { icon: Moon, label: "Dinner", gradient: "from-indigo-400/20 to-purple-400/20" },
  snack: { icon: Cookie, label: "Snacks", gradient: "from-pink-400/20 to-rose-400/20" },
};

interface MealCardProps {
  mealType: keyof typeof mealConfig;
  meals: Array<{
    id: string;
    total_calories: number | null;
    meal_items: Array<{ food_name: string; calories: number | null }>;
  }>;
}

export function MealCard({ mealType, meals }: MealCardProps) {
  const config = mealConfig[mealType];
  const Icon = config.icon;
  const totalCals = meals.reduce((s, m) => s + (m.total_calories || 0), 0);
  const allItems = meals.flatMap((m) => m.meal_items);

  return (
    <div className={cn("rounded-2xl bg-gradient-to-br p-4 shadow-sm", config.gradient)}>
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-card shadow-sm">
            <Icon className="h-5 w-5 text-foreground" />
          </div>
          <div>
            <p className="font-semibold">{config.label}</p>
            <p className="text-sm text-muted-foreground">
              {allItems.length ? `${allItems.length} item${allItems.length > 1 ? "s" : ""}` : "No items yet"}
            </p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-lg font-bold">{totalCals}</span>
          <span className="text-xs text-muted-foreground">kcal</span>
          <Link to={`/add-meal?type=${mealType}`}>
            <ChevronRight className="h-5 w-5 text-muted-foreground" />
          </Link>
        </div>
      </div>

      {allItems.length > 0 && (
        <div className="mt-3 space-y-1 pl-13">
          {allItems.slice(0, 3).map((item, i) => (
            <div key={i} className="flex justify-between text-sm">
              <span className="text-muted-foreground truncate max-w-[60%]">{item.food_name}</span>
              <span className="font-medium">{item.calories} kcal</span>
            </div>
          ))}
          {allItems.length > 3 && (
            <p className="text-xs text-muted-foreground">+{allItems.length - 3} more</p>
          )}
        </div>
      )}
    </div>
  );
}
