import { Link } from "react-router-dom";
import { ArrowLeft, BarChart3, BookOpen, Flame, Lock, Target } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Seo } from "@/components/Seo";
import { ThemeToggle } from "@/components/theme/ThemeToggle";
import { PublicFooter } from "@/components/layout/PublicFooter";

export default function About() {
  return (
    <div className="min-h-screen bg-background">
      <Seo
        title="About Calorie Tracker"
        description="Learn what Calorie Tracker does, who it is for, and how the public guides and private dashboard work together."
        path="/about.html"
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

      <main className="mx-auto max-w-4xl px-4 py-6 sm:py-10">
        <Button asChild variant="ghost" className="mb-6 px-2">
          <Link to="/">
            <ArrowLeft className="h-4 w-4" />
            Home
          </Link>
        </Button>

        <div className="space-y-4">
          <p className="text-sm font-medium uppercase tracking-wider text-primary">About</p>
          <h1 className="text-3xl font-bold leading-tight sm:text-5xl">A simple calorie tracker with public guides.</h1>
          <p className="max-w-3xl text-lg leading-8 text-muted-foreground">
            Calorie Tracker is built for people who want to understand their calorie needs, log meals
            without friction, and keep their personal nutrition data private.
          </p>
        </div>

        <div className="mt-8 grid gap-4 md:grid-cols-3">
          <Card className="shadow-sm">
            <CardContent className="p-5">
              <BookOpen className="h-5 w-5 text-primary" />
              <h2 className="mt-4 font-semibold">Public guides</h2>
              <p className="mt-2 text-sm leading-6 text-muted-foreground">
                Articles explain calorie deficits, protein, labels, and goal setting.
              </p>
            </CardContent>
          </Card>
          <Card className="shadow-sm">
            <CardContent className="p-5">
              <Target className="h-5 w-5 text-primary" />
              <h2 className="mt-4 font-semibold">Private tracking</h2>
              <p className="mt-2 text-sm leading-6 text-muted-foreground">
                Meal logging, profile data, and progress history stay behind sign in.
              </p>
            </CardContent>
          </Card>
          <Card className="shadow-sm">
            <CardContent className="p-5">
              <Lock className="h-5 w-5 text-primary" />
              <h2 className="mt-4 font-semibold">Privacy-aware design</h2>
              <p className="mt-2 text-sm leading-6 text-muted-foreground">
                The app uses a small amount of account and diagnostic data to run reliably.
              </p>
            </CardContent>
          </Card>
        </div>

        <section className="mt-8 rounded-md border bg-card p-6 shadow-sm">
          <div className="grid gap-6 md:grid-cols-[1fr_1fr] md:items-center">
            <div className="space-y-3">
              <h2 className="text-2xl font-semibold">Built for steady progress</h2>
              <p className="text-sm leading-6 text-muted-foreground">
                The goal is not perfect tracking. It is a clear feedback loop that helps people stay
                consistent enough to make progress and adjust when needed.
              </p>
            </div>
            <div className="grid gap-3 sm:grid-cols-3">
              <div className="rounded-md border bg-background p-4 text-center">
                <BarChart3 className="mx-auto h-5 w-5 text-primary" />
                <p className="mt-2 text-sm font-medium">Daily data</p>
              </div>
              <div className="rounded-md border bg-background p-4 text-center">
                <Target className="mx-auto h-5 w-5 text-primary" />
                <p className="mt-2 text-sm font-medium">Goal focus</p>
              </div>
              <div className="rounded-md border bg-background p-4 text-center">
                <Flame className="mx-auto h-5 w-5 text-primary" />
                <p className="mt-2 text-sm font-medium">Simple habits</p>
              </div>
            </div>
          </div>
        </section>
      </main>

      <PublicFooter />
    </div>
  );
}
