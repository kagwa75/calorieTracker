import { Link } from "react-router-dom";
import { ArrowRight, BarChart3, BookOpen, Calculator, Camera, Flame, Lock, Target } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Seo } from "@/components/Seo";
import { ThemeToggle } from "@/components/theme/ThemeToggle";
import { useAuth } from "@/contexts/AuthContext";
import { articles } from "@/content/articles";
import { PublicFooter } from "@/components/layout/PublicFooter";

export default function Landing() {
  const { user, loading } = useAuth();
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "Calorie Tracker",
    url: `${window.location.origin}/`,
  };

  return (
    <div className="min-h-screen bg-background">
      <Seo
        title="Calorie Tracker | Simple Meal and Calorie Tracking"
        description="Track meals, calories, macros, and daily progress with a simple calorie tracker built for consistent nutrition habits."
        path="/"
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
            {loading ? null : (
              <Button asChild variant="ghost" size="sm">
                <Link to={user ? "/dashboard" : "/login"}>{user ? "Dashboard" : "Sign in"}</Link>
              </Button>
            )}
          </div>
        </div>
      </header>

      <main>
        <section className="mx-auto grid max-w-5xl gap-8 px-4 py-12 md:grid-cols-[1.1fr_0.9fr] md:items-center md:py-16">
          <div className="space-y-6">
            <div className="inline-flex items-center gap-2 rounded-md border bg-card px-3 py-1 text-sm text-muted-foreground">
              <Target className="h-4 w-4 text-primary" />
              Daily calorie goals made easier
            </div>
            <div className="space-y-4">
              <h1 className="text-4xl font-bold leading-tight sm:text-5xl">
                Track calories, meals, and progress without overcomplicating it.
              </h1>
              <p className="max-w-2xl text-lg leading-8 text-muted-foreground">
                Calorie Tracker helps you log meals, follow a daily calorie goal, and review your
                nutrition habits over time. Keep the app private for your personal data while using
                public guides to learn the basics of calorie tracking.
              </p>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row">
              {loading ? (
                <Button size="lg" disabled>
                  Checking session...
                </Button>
              ) : (
                <Button asChild size="lg">
                  <Link to={user ? "/dashboard" : "/signup"}>
                    {user ? "Open dashboard" : "Start tracking"}
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </Button>
              )}
              <Button asChild variant="outline" size="lg">
                <Link to="/articles.html">Read calorie guides</Link>
              </Button>
            </div>
          </div>

          <div className="rounded-md border bg-card p-5 shadow-sm">
            <div className="space-y-5">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Today's progress</p>
                  <p className="text-3xl font-bold">1,420 / 2,000</p>
                </div>
                <div className="flex h-11 w-11 items-center justify-center rounded-md bg-primary/15">
                  <BarChart3 className="h-5 w-5 text-primary" />
                </div>
              </div>
              <div className="h-3 overflow-hidden rounded-full bg-muted">
                <div className="h-full w-[71%] rounded-full bg-primary" />
              </div>
              <div className="grid grid-cols-3 gap-3 text-center">
                <div className="rounded-md border p-3">
                  <p className="text-xl font-bold">92g</p>
                  <p className="text-xs text-muted-foreground">Protein</p>
                </div>
                <div className="rounded-md border p-3">
                  <p className="text-xl font-bold">158g</p>
                  <p className="text-xs text-muted-foreground">Carbs</p>
                </div>
                <div className="rounded-md border p-3">
                  <p className="text-xl font-bold">48g</p>
                  <p className="text-xs text-muted-foreground">Fat</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="border-y bg-card/50">
          <div className="mx-auto grid max-w-5xl gap-4 px-4 py-10 sm:grid-cols-3">
            <div className="rounded-md border bg-background p-5">
              <Camera className="h-5 w-5 text-primary" />
              <h2 className="mt-4 font-semibold">Log meals quickly</h2>
              <p className="mt-2 text-sm leading-6 text-muted-foreground">
                Add meals manually or use food photos to keep daily tracking practical.
              </p>
            </div>
            <div className="rounded-md border bg-background p-5">
              <Target className="h-5 w-5 text-primary" />
              <h2 className="mt-4 font-semibold">Follow a daily goal</h2>
              <p className="mt-2 text-sm leading-6 text-muted-foreground">
                Compare calories and macros against a target that fits your routine.
              </p>
            </div>
            <div className="rounded-md border bg-background p-5">
              <Lock className="h-5 w-5 text-primary" />
              <h2 className="mt-4 font-semibold">Keep your data private</h2>
              <p className="mt-2 text-sm leading-6 text-muted-foreground">
                Your meal history, profile, and progress dashboard stay behind sign in.
              </p>
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-5xl px-4 py-10">
          <div className="rounded-md border bg-card p-5 shadow-sm">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <Calculator className="h-5 w-5 text-primary" />
                  <h2 className="text-xl font-semibold">Try the calorie calculator</h2>
                </div>
                <p className="text-sm leading-6 text-muted-foreground">
                  Estimate your daily target before you start logging meals.
                </p>
              </div>
              <Button asChild variant="outline">
                <Link to="/calorie-calculator.html">
                  Open calculator
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-5xl px-4 py-10">
          <div className="rounded-md border bg-card p-5">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <BookOpen className="h-5 w-5 text-primary" />
                  <h2 className="text-xl font-semibold">Learn more about calorie tracking</h2>
                </div>
                <p className="text-sm leading-6 text-muted-foreground">
                  Start with the basics: how to estimate daily calorie needs and adjust your target.
                </p>
              </div>
              <Button asChild variant="outline">
                <Link to="/articles.html">
                  View all guides
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-5xl px-4 pb-12">
          <div className="grid gap-4 sm:grid-cols-3">
            {articles.slice(0, 3).map((article) => (
              <Link
                key={article.id}
                to={`/${article.slug}`}
                className="group rounded-md border bg-card p-5 shadow-sm transition hover:border-primary/50 hover:shadow-md"
              >
                <span className="rounded-md bg-primary/15 px-2.5 py-1 text-xs font-medium text-primary">
                  {article.tag}
                </span>
                <h3 className="mt-4 font-semibold leading-snug">{article.title}</h3>
                <p className="mt-2 text-sm leading-6 text-muted-foreground">{article.description}</p>
                <span className="mt-4 inline-flex items-center gap-2 text-sm font-medium text-primary">
                  Read guide
                  <ArrowRight className="h-4 w-4 transition group-hover:translate-x-0.5" />
                </span>
              </Link>
            ))}
          </div>
        </section>
      </main>

      <PublicFooter />
    </div>
  );
}
