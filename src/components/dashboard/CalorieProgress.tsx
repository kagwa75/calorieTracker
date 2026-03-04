import { Progress } from "@/components/ui/progress";

interface CalorieProgressProps {
  consumed: number;
  goal: number;
}

export function CalorieProgress({ consumed, goal }: CalorieProgressProps) {
  const pct = Math.min((consumed / goal) * 100, 100);
  const remaining = Math.max(goal - consumed, 0);

  return (
    <div className="rounded-2xl bg-card p-5 shadow-sm">
      <div className="flex items-end justify-between mb-3">
        <div>
          <p className="text-sm text-muted-foreground font-medium">Calories consumed</p>
          <p className="text-3xl font-bold tracking-tight">{consumed.toLocaleString()}</p>
        </div>
        <div className="text-right">
          <p className="text-sm text-muted-foreground font-medium">Remaining</p>
          <p className="text-xl font-semibold text-secondary">{remaining.toLocaleString()}</p>
        </div>
      </div>
      <Progress value={pct} className="h-3 rounded-full" />
      <p className="mt-2 text-xs text-muted-foreground text-center">
        {consumed.toLocaleString()} / {goal.toLocaleString()} kcal
      </p>
    </div>
  );
}
