import { useState } from "react";
import { format } from "date-fns";
import { AppLayout } from "@/components/layout/AppLayout";
import { Calendar } from "@/components/ui/calendar";
import { useMealsByDate } from "@/hooks/useMeals";
import { useDeleteMeal } from "@/hooks/useMeals";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Trash2 } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { Skeleton } from "@/components/ui/skeleton";

export default function History() {
  const [selectedDate, setSelectedDate] = useState<Date>(new Date());
  const dateStr = format(selectedDate, "yyyy-MM-dd");
  const { data: meals, isLoading } = useMealsByDate(dateStr);
  const deleteMeal = useDeleteMeal();
  const { toast } = useToast();

  const totalCalories = meals?.reduce((s, m) => s + (m.total_calories || 0), 0) ?? 0;
  const totalProtein = meals?.reduce((s, m) => s + (m.total_protein || 0), 0) ?? 0;
  const totalCarbs = meals?.reduce((s, m) => s + (m.total_carbs || 0), 0) ?? 0;
  const totalFat = meals?.reduce((s, m) => s + (m.total_fat || 0), 0) ?? 0;

  const handleDelete = async (id: string) => {
    try {
      await deleteMeal.mutateAsync(id);
      toast({ title: "Meal deleted" });
    } catch {
      toast({ title: "Error deleting meal", variant: "destructive" });
    }
  };

  return (
    <AppLayout>
      <div className="space-y-6">
        <h1 className="text-2xl font-bold">History</h1>

        <Card>
          <CardContent className="p-3 flex justify-center">
            <Calendar
              mode="single"
              selected={selectedDate}
              onSelect={(d) => d && setSelectedDate(d)}
              disabled={(d) => d > new Date()}
            />
          </CardContent>
        </Card>

        <div className="rounded-2xl bg-card p-4 shadow-sm">
          <h2 className="font-semibold mb-2">{format(selectedDate, "EEEE, MMM d")}</h2>
          <div className="grid grid-cols-4 gap-2 text-center text-sm">
            <div>
              <p className="font-bold text-lg">{totalCalories}</p>
              <p className="text-muted-foreground text-xs">kcal</p>
            </div>
            <div>
              <p className="font-bold text-lg">{Math.round(totalProtein)}g</p>
              <p className="text-muted-foreground text-xs">Protein</p>
            </div>
            <div>
              <p className="font-bold text-lg">{Math.round(totalCarbs)}g</p>
              <p className="text-muted-foreground text-xs">Carbs</p>
            </div>
            <div>
              <p className="font-bold text-lg">{Math.round(totalFat)}g</p>
              <p className="text-muted-foreground text-xs">Fat</p>
            </div>
          </div>
        </div>

        {isLoading ? (
          <div className="space-y-3">
            <Skeleton className="h-20 rounded-xl" />
            <Skeleton className="h-20 rounded-xl" />
          </div>
        ) : meals?.length ? (
          <div className="space-y-3">
            {meals.map((meal) => (
              <Card key={meal.id}>
                <CardContent className="p-4">
                  <div className="flex items-center justify-between mb-2">
                    <span className="font-semibold capitalize">{meal.meal_type}</span>
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-medium">{meal.total_calories} kcal</span>
                      <Button variant="ghost" size="icon" className="h-8 w-8" onClick={() => handleDelete(meal.id)}>
                        <Trash2 className="h-4 w-4 text-destructive" />
                      </Button>
                    </div>
                  </div>
                  {meal.meal_items?.map((item: any, i: number) => (
                    <div key={i} className="flex justify-between text-sm text-muted-foreground">
                      <span>{item.food_name}</span>
                      <span>{item.calories} kcal</span>
                    </div>
                  ))}
                </CardContent>
              </Card>
            ))}
          </div>
        ) : (
          <p className="text-center text-muted-foreground py-8">No meals logged for this day</p>
        )}
      </div>
    </AppLayout>
  );
}
