import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/contexts/AuthContext";
import { format, startOfDay, subDays } from "date-fns";

export type MealType = "breakfast" | "lunch" | "dinner" | "snack";

export interface MealItem {
  food_name: string;
  quantity: number;
  serving_size: string;
  calories: number;
  protein: number;
  carbs: number;
  fat: number;
}

export function useMealsByDate(date: string) {
  const { user } = useAuth();

  return useQuery({
    queryKey: ["meals", user?.id, date],
    queryFn: async () => {
      if (!user) return [];
      const { data, error } = await supabase
        .from("meals")
        .select("*, meal_items(*)")
        .eq("user_id", user.id)
        .eq("date", date)
        .order("created_at", { ascending: true });
      if (error) throw error;
      return data;
    },
    enabled: !!user,
  });
}

export function useMealsByRange(startDate: string, endDate: string) {
  const { user } = useAuth();

  return useQuery({
    queryKey: ["meals-range", user?.id, startDate, endDate],
    queryFn: async () => {
      if (!user) return [];
      const { data, error } = await supabase
        .from("meals")
        .select("id, date, total_calories")
        .eq("user_id", user.id)
        .gte("date", startDate)
        .lte("date", endDate)
        .order("date", { ascending: true });
      if (error) throw error;
      return data;
    },
    enabled: !!user,
  });
}

export function useMealStreak() {
  const { user } = useAuth();
  const today = startOfDay(new Date());
  const todayStr = format(today, "yyyy-MM-dd");

  return useQuery({
    queryKey: ["meal-streak", user?.id, todayStr],
    queryFn: async () => {
      if (!user) return 0;

      const earliestDate = format(subDays(today, 120), "yyyy-MM-dd");
      const { data, error } = await supabase
        .from("meals")
        .select("date")
        .eq("user_id", user.id)
        .gte("date", earliestDate)
        .order("date", { ascending: false });
      if (error) throw error;

      const loggedDays = new Set((data ?? []).map((meal) => meal.date));
      let streak = 0;
      let cursor = today;

      while (loggedDays.has(format(cursor, "yyyy-MM-dd"))) {
        streak += 1;
        cursor = subDays(cursor, 1);
      }

      return streak;
    },
    enabled: !!user,
  });
}

export function useCreateMeal() {
  const { user } = useAuth();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({
      mealType,
      items,
      photoUrl,
      date,
    }: {
      mealType: MealType;
      items: MealItem[];
      photoUrl?: string;
      date: string;
    }) => {
      if (!user) throw new Error("Not authenticated");

      const totalCalories = items.reduce((s, i) => s + i.calories, 0);
      const totalProtein = items.reduce((s, i) => s + i.protein, 0);
      const totalCarbs = items.reduce((s, i) => s + i.carbs, 0);
      const totalFat = items.reduce((s, i) => s + i.fat, 0);

      const { data: meal, error: mealError } = await supabase
        .from("meals")
        .insert({
          user_id: user.id,
          meal_type: mealType,
          photo_url: photoUrl,
          total_calories: totalCalories,
          total_protein: totalProtein,
          total_carbs: totalCarbs,
          total_fat: totalFat,
          date,
        })
        .select()
        .single();

      if (mealError) throw mealError;

      const mealItems = items.map((item) => ({
        meal_id: meal.id,
        food_name: item.food_name,
        quantity: item.quantity,
        serving_size: item.serving_size,
        calories: item.calories,
        protein: item.protein,
        carbs: item.carbs,
        fat: item.fat,
      }));

      const { error: itemsError } = await supabase.from("meal_items").insert(mealItems);
      if (itemsError) throw itemsError;

      return meal;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["meals"] });
    },
  });
}

export function useDeleteMeal() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (mealId: string) => {
      const { error } = await supabase.from("meals").delete().eq("id", mealId);
      if (error) throw error;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["meals"] });
    },
  });
}
