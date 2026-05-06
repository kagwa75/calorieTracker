import { Link } from "react-router-dom";
import { ArrowLeft, Calculator, Flame } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Seo } from "@/components/Seo";
import { ThemeToggle } from "@/components/theme/ThemeToggle";
import { useAuth } from "@/contexts/AuthContext";
import { PublicFooter } from "@/components/layout/PublicFooter";

export default function HowManyCaloriesDoINeed() {
  const { user, loading } = useAuth();

  return (
    <div className="min-h-screen bg-background">
      <Seo
        title="How Many Calories Do I Need? | Calorie Tracker"
        description="Learn how to estimate your daily calorie needs, adjust your target for weight goals, and track calories consistently."
        path="/how-many-calories-do-i-need.html"
        type="article"
      />
      <main className="mx-auto max-w-3xl px-4 py-6 sm:py-10">
        <div className="mb-8 flex items-center justify-between gap-4">
          <Button asChild variant="ghost" className="px-2">
            <Link to="/articles.html">
              <ArrowLeft className="h-4 w-4" />
              All guides
            </Link>
          </Button>
          <ThemeToggle />
        </div>

        <article className="space-y-8">
          <header className="space-y-4">
            <div className="inline-flex items-center gap-2 rounded-md border bg-card px-3 py-1 text-sm text-muted-foreground">
              <Flame className="h-4 w-4 text-primary" />
              Calorie tracking guide
            </div>
            <div className="space-y-3">
              <h1 className="text-3xl font-bold leading-tight sm:text-5xl">
                How many calories do I need?
              </h1>
              <p className="text-lg leading-8 text-muted-foreground">
                Your daily calorie needs depend on your body size, age, sex, activity level, and goal.
                A good target is not a perfect number. It is a practical estimate you can track and adjust.
              </p>
            </div>
          </header>

          <section className="space-y-3">
            <h2 className="text-2xl font-semibold">Start with maintenance calories</h2>
            <p className="leading-7 text-muted-foreground">
              Maintenance calories are the calories you need to stay around the same weight. Many
              people estimate this by calculating their basal metabolic rate, then multiplying it by
              an activity factor. The result is your total daily energy expenditure, often called TDEE.
            </p>
            <p className="leading-7 text-muted-foreground">
              If you are lightly active, your maintenance target may be much lower than someone who
              trains often or works a physically demanding job. That is why two people of the same
              weight can need very different calorie targets.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-2xl font-semibold">Adjust the number for your goal</h2>
            <p className="leading-7 text-muted-foreground">
              Once you have a maintenance estimate, adjust it based on what you want to do. For
              weight loss, a moderate calorie deficit is usually easier to sustain than an aggressive
              one. For weight gain, a small surplus can help you add weight without overshooting.
            </p>
            <div className="grid gap-3 sm:grid-cols-3">
              <div className="rounded-md border bg-card p-4">
                <h3 className="font-semibold">Lose weight</h3>
                <p className="mt-2 text-sm leading-6 text-muted-foreground">
                  Try eating below maintenance and review progress after two to four weeks.
                </p>
              </div>
              <div className="rounded-md border bg-card p-4">
                <h3 className="font-semibold">Maintain weight</h3>
                <p className="mt-2 text-sm leading-6 text-muted-foreground">
                  Stay close to maintenance and focus on consistency across the week.
                </p>
              </div>
              <div className="rounded-md border bg-card p-4">
                <h3 className="font-semibold">Gain weight</h3>
                <p className="mt-2 text-sm leading-6 text-muted-foreground">
                  Eat above maintenance and track whether the rate of gain matches your goal.
                </p>
              </div>
            </div>
          </section>

          <section className="space-y-3">
            <h2 className="text-2xl font-semibold">Track your average, not one perfect day</h2>
            <p className="leading-7 text-muted-foreground">
              Calories naturally vary from day to day. A single high or low day does not matter as
              much as your weekly average. Logging meals helps you see that average clearly, compare
              it with your goal, and make smaller adjustments before progress stalls.
            </p>
            <p className="leading-7 text-muted-foreground">
              If your weight is not moving after a few weeks, adjust your calorie target gradually.
              A small change is easier to stick with and gives you cleaner feedback than changing
              everything at once.
            </p>
          </section>

          <section className="rounded-md border bg-card p-5">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div className="space-y-1">
                <h2 className="text-xl font-semibold">Use Calorie Tracker to stay consistent</h2>
                <p className="text-sm leading-6 text-muted-foreground">
                  Log meals, compare your intake with your goal, and review your progress over time.
                </p>
              </div>
              {loading ? (
                <Button disabled>
                  <Calculator className="h-4 w-4" />
                  Checking session...
                </Button>
              ) : (
                <div className="flex flex-col gap-3 sm:flex-row">
                  <Button asChild>
                    <Link to={user ? "/dashboard" : "/signup"}>
                      <Calculator className="h-4 w-4" />
                      {user ? "Open dashboard" : "Start tracking"}
                    </Link>
                  </Button>
                  <Button asChild variant="outline">
                    <Link to="/calorie-calculator.html">Use calculator</Link>
                  </Button>
                </div>
              )}
            </div>
          </section>
        </article>
      </main>

      <PublicFooter />
    </div>
  );
}
