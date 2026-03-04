import { format } from "date-fns";
import { useMealsByDate } from "@/hooks/useMeals";
import { useProfile } from "@/hooks/useProfile";
import { AppLayout } from "@/components/layout/AppLayout";
import { CalorieProgress } from "@/components/dashboard/CalorieProgress";
import { MacroSummary } from "@/components/dashboard/MacroSummary";
import { MealCard } from "@/components/dashboard/MealCard";
import { Skeleton } from "@/components/ui/skeleton";
import { Flame } from "lucide-react";

const MEAL_TYPES = ["breakfast", "lunch", "dinner", "snack"] as const;

export default function Index() {
  const today = format(new Date(), "yyyy-MM-dd");
  const { data: meals, isLoading: mealsLoading } = useMealsByDate(today);
  const { data: profile, isLoading: profileLoading } = useProfile();

  const totalCalories = meals?.reduce((s, m) => s + (m.total_calories || 0), 0) ?? 0;
  const totalProtein = meals?.reduce((s, m) => s + (m.total_protein || 0), 0) ?? 0;
  const totalCarbs = meals?.reduce((s, m) => s + (m.total_carbs || 0), 0) ?? 0;
  const totalFat = meals?.reduce((s, m) => s + (m.total_fat || 0), 0) ?? 0;
  const goal = profile?.daily_calorie_goal ?? 2000;

  const isLoading = mealsLoading || profileLoading;

  return (
    <AppLayout>
      <div className="space-y-6">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary">
            <Flame className="h-5 w-5 text-primary-foreground" />
          </div>
          <div>
            <h1 className="text-xl font-bold leading-tight">
              Hi, {profile?.display_name?.split(" ")[0] || "there"} 👋
            </h1>
            <p className="text-sm text-muted-foreground">{format(new Date(), "EEEE, MMM d")}</p>
          </div>
        </div>

        {isLoading ? (
          <div className="space-y-4">
            <Skeleton className="h-40 rounded-2xl" />
            <Skeleton className="h-24 rounded-2xl" />
            <Skeleton className="h-32 rounded-2xl" />
          </div>
        ) : (
          <>
            <CalorieProgress consumed={totalCalories} goal={goal} />
            <MacroSummary protein={totalProtein} carbs={totalCarbs} fat={totalFat} />

            <div className="space-y-3">
              <h2 className="text-lg font-semibold">Today's Meals</h2>
              {MEAL_TYPES.map((type) => {
                const typeMeals = meals?.filter((m) => m.meal_type === type) ?? [];
                return <MealCard key={type} mealType={type} meals={typeMeals} />;
              })}
            </div>
          </>
        )}
      </div>
    </AppLayout>
  );
}
