import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, ArrowRight, Calculator, Flame, Scale, Target } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { ThemeToggle } from "@/components/theme/ThemeToggle";
import { useAuth } from "@/contexts/AuthContext";
import { PublicFooter } from "@/components/layout/PublicFooter";
import { Seo } from "@/components/Seo";

type Sex = "female" | "male";
type Activity = "1.2" | "1.375" | "1.55" | "1.725" | "1.9";
type Goal = "maintain" | "lose" | "gain";
type Pace = "gentle" | "moderate" | "aggressive";

const activityLabels: Record<Activity, string> = {
  "1.2": "Sedentary",
  "1.375": "Lightly active",
  "1.55": "Moderately active",
  "1.725": "Very active",
  "1.9": "Extremely active",
};

const goalAdjustments: Record<Goal, Record<Pace, number>> = {
  maintain: { gentle: 0, moderate: 0, aggressive: 0 },
  lose: { gentle: -250, moderate: -400, aggressive: -550 },
  gain: { gentle: 150, moderate: 250, aggressive: 400 },
};

function calculateBmr(weightKg: number, heightCm: number, age: number, sex: Sex) {
  return 10 * weightKg + 6.25 * heightCm - 5 * age + (sex === "male" ? 5 : -161);
}

function formatCalories(value: number) {
  return `${Math.round(value).toLocaleString()} kcal`;
}

function formatChange(calorieDelta: number) {
  if (calorieDelta === 0) return "maintain weight";

  const weeklyDelta = (calorieDelta * 7) / 7700;
  const magnitude = Math.abs(weeklyDelta);
  const direction = weeklyDelta < 0 ? "loss" : "gain";

  return `about ${magnitude.toFixed(1)} kg/week ${direction}`;
}

export default function CalorieCalculator() {
  const { user, loading } = useAuth();
  const [age, setAge] = useState("30");
  const [sex, setSex] = useState<Sex>("female");
  const [weightKg, setWeightKg] = useState("70");
  const [heightCm, setHeightCm] = useState("170");
  const [activity, setActivity] = useState<Activity>("1.55");
  const [goal, setGoal] = useState<Goal>("lose");
  const [pace, setPace] = useState<Pace>("moderate");

  const ageValue = Number(age);
  const weightValue = Number(weightKg);
  const heightValue = Number(heightCm);
  const isValid = [ageValue, weightValue, heightValue].every((value) => Number.isFinite(value) && value > 0);

  const bmr = isValid ? calculateBmr(weightValue, heightValue, ageValue, sex) : 0;
  const tdee = bmr * Number(activity);
  const adjustment = goalAdjustments[goal][pace];
  const targetCalories = tdee + adjustment;
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: "Calorie Calculator",
    applicationCategory: "HealthApplication",
    operatingSystem: "Web",
    description:
      "Estimate your maintenance calories, daily calorie target, and weekly weight change with a simple calorie calculator.",
    url: `${window.location.origin}/calorie-calculator.html`,
  };

  return (
    <div className="min-h-screen bg-background">
      <Seo
        title="Calorie Calculator | Calorie Tracker"
        description="Estimate your maintenance calories, daily calorie target, and weekly weight change with a simple calorie calculator."
        path="/calorie-calculator.html"
        type="website"
        jsonLd={jsonLd}
      />
      <header className="border-b bg-card/70 backdrop-blur">
        <div className="mx-auto flex max-w-5xl items-center justify-between gap-4 px-4 py-4">
          <Link to="/" className="flex items-center gap-2 font-semibold">
            <span className="flex h-9 w-9 items-center justify-center rounded-md bg-primary">
              <Flame className="h-5 w-5 text-primary-foreground" />
            </span>
            Calorie Tracker
          </Link>
          <div className="flex items-center gap-2">
            <ThemeToggle />
            <Button asChild variant="ghost" size="sm">
              <Link to="/articles.html">Guides</Link>
            </Button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-5xl px-4 py-6 sm:py-10">
        <div className="mb-8 flex items-center justify-between gap-4">
          <Button asChild variant="ghost" className="px-2">
            <Link to="/articles.html">
              <ArrowLeft className="h-4 w-4" />
              All guides
            </Link>
          </Button>
          <div className="hidden rounded-md border bg-card px-3 py-1 text-sm text-muted-foreground sm:flex">
            Public calculator
          </div>
        </div>

        <div className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
          <section className="space-y-6">
            <div className="space-y-3">
              <div className="inline-flex items-center gap-2 rounded-md border bg-card px-3 py-1 text-sm text-muted-foreground">
                <Calculator className="h-4 w-4 text-primary" />
                Daily calorie target estimator
              </div>
              <h1 className="text-3xl font-bold leading-tight sm:text-5xl">
                Calorie calculator for maintenance, loss, and gain.
              </h1>
              <p className="max-w-2xl text-lg leading-8 text-muted-foreground">
                Estimate your maintenance calories with a standard formula, then adjust for your goal.
                Use it as a starting point and refine the number with real tracking data.
              </p>
            </div>

            <Card className="border shadow-sm">
              <CardHeader>
                <CardTitle className="text-xl">Your inputs</CardTitle>
                <CardDescription>Metric inputs only. These estimates are a starting point.</CardDescription>
              </CardHeader>
              <CardContent className="grid gap-4 sm:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="age">Age</Label>
                  <Input id="age" type="number" min="10" step="1" value={age} onChange={(e) => setAge(e.target.value)} />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="sex">Sex</Label>
                  <Select value={sex} onValueChange={(value) => setSex(value as Sex)}>
                    <SelectTrigger id="sex">
                      <SelectValue placeholder="Select sex" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="female">Female</SelectItem>
                      <SelectItem value="male">Male</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="weight">Weight (kg)</Label>
                  <Input id="weight" type="number" min="20" step="0.1" value={weightKg} onChange={(e) => setWeightKg(e.target.value)} />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="height">Height (cm)</Label>
                  <Input id="height" type="number" min="100" step="0.1" value={heightCm} onChange={(e) => setHeightCm(e.target.value)} />
                </div>
                <div className="space-y-2 sm:col-span-2">
                  <Label htmlFor="activity">Activity level</Label>
                  <Select value={activity} onValueChange={(value) => setActivity(value as Activity)}>
                    <SelectTrigger id="activity">
                      <SelectValue placeholder="Select activity" />
                    </SelectTrigger>
                    <SelectContent>
                      {Object.entries(activityLabels).map(([value, label]) => (
                        <SelectItem key={value} value={value}>
                          {label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="goal">Goal</Label>
                  <Select value={goal} onValueChange={(value) => setGoal(value as Goal)}>
                    <SelectTrigger id="goal">
                      <SelectValue placeholder="Select goal" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="lose">Lose weight</SelectItem>
                      <SelectItem value="maintain">Maintain weight</SelectItem>
                      <SelectItem value="gain">Gain weight</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="pace">Pace</Label>
                  <Select value={pace} onValueChange={(value) => setPace(value as Pace)}>
                    <SelectTrigger id="pace">
                      <SelectValue placeholder="Select pace" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="gentle">Gentle</SelectItem>
                      <SelectItem value="moderate">Moderate</SelectItem>
                      <SelectItem value="aggressive">Aggressive</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </CardContent>
            </Card>

            <Card className="border shadow-sm">
              <CardHeader>
                <CardTitle className="text-xl">How the number is built</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4 text-sm leading-6 text-muted-foreground">
                <div className="flex items-start gap-3 rounded-md border bg-card p-4">
                  <Scale className="mt-0.5 h-5 w-5 text-primary" />
                  <div>
                    <p className="font-medium text-foreground">BMR</p>
                    <p>Baseline calorie burn at rest, using the Mifflin-St Jeor formula.</p>
                  </div>
                </div>
                <div className="flex items-start gap-3 rounded-md border bg-card p-4">
                  <Target className="mt-0.5 h-5 w-5 text-primary" />
                  <div>
                    <p className="font-medium text-foreground">TDEE</p>
                    <p>Multiply BMR by activity to estimate your maintenance calories.</p>
                  </div>
                </div>
                <div className="flex items-start gap-3 rounded-md border bg-card p-4">
                  <Calculator className="mt-0.5 h-5 w-5 text-primary" />
                  <div>
                    <p className="font-medium text-foreground">Target</p>
                    <p>Adjust maintenance calories up or down for your goal and pace.</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </section>

          <aside className="space-y-6">
            <Card className="border shadow-sm">
              <CardHeader>
                <CardTitle className="text-xl">Results</CardTitle>
                <CardDescription>Based on your current inputs.</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="rounded-md border bg-background p-4">
                  <p className="text-sm text-muted-foreground">Basal metabolic rate</p>
                  <p className="mt-1 text-3xl font-bold text-primary">
                    {isValid ? formatCalories(bmr) : "--"}
                  </p>
                </div>
                <div className="rounded-md border bg-background p-4">
                  <p className="text-sm text-muted-foreground">Maintenance calories</p>
                  <p className="mt-1 text-3xl font-bold">
                    {isValid ? formatCalories(tdee) : "--"}
                  </p>
                  <p className="mt-1 text-sm text-muted-foreground">
                    {activityLabels[activity]} activity
                  </p>
                </div>
                <div className="rounded-md border bg-primary/10 p-4">
                  <p className="text-sm text-muted-foreground">Suggested daily target</p>
                  <p className="mt-1 text-3xl font-bold text-primary">
                    {isValid ? formatCalories(targetCalories) : "--"}
                  </p>
                  <p className="mt-1 text-sm text-muted-foreground">
                    {goal === "maintain" ? "Stay near maintenance" : formatChange(adjustment)}
                  </p>
                </div>
                <div className="rounded-md border bg-card p-4 text-sm leading-6 text-muted-foreground">
                  <p className="font-medium text-foreground">Use this as a starting point</p>
                  <p className="mt-1">
                    Track your intake for 2 to 4 weeks, then adjust by 100 to 150 calories based on
                    your trend.
                  </p>
                </div>
              </CardContent>
            </Card>

            <Card className="border shadow-sm">
              <CardContent className="space-y-4 p-6">
                <div>
                  <h2 className="text-xl font-semibold">Move from estimate to tracking</h2>
                  <p className="mt-1 text-sm leading-6 text-muted-foreground">
                    Save your target, log meals, and review progress over time.
                  </p>
                </div>
                {loading ? (
                  <Button disabled className="w-full">
                    Checking session...
                  </Button>
                ) : (
                  <Button asChild className="w-full">
                    <Link to={user ? "/dashboard" : "/signup"}>
                      {user ? "Open dashboard" : "Start tracking"}
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                  </Button>
                )}
                <Button asChild variant="outline" className="w-full">
                  <Link to="/how-many-calories-do-i-need.html">Read the guide</Link>
                </Button>
              </CardContent>
            </Card>
          </aside>
        </div>
      </main>

      <PublicFooter />
    </div>
  );
}
