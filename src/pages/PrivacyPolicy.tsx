import { Link } from "react-router-dom";
import { ArrowLeft, Flame } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Seo } from "@/components/Seo";
import { ThemeToggle } from "@/components/theme/ThemeToggle";
import { PublicFooter } from "@/components/layout/PublicFooter";

export default function PrivacyPolicy() {
  return (
    <div className="min-h-screen bg-background">
      <Seo
        title="Privacy Policy | Calorie Tracker"
        description="Privacy policy for Calorie Tracker covering account data, meal data, error logs, and local storage."
        path="/privacy-policy.html"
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

      <main className="mx-auto max-w-3xl px-4 py-6 sm:py-10">
        <Button asChild variant="ghost" className="mb-6 px-2">
          <Link to="/">
            <ArrowLeft className="h-4 w-4" />
            Home
          </Link>
        </Button>

        <div className="space-y-4">
          <p className="text-sm font-medium uppercase tracking-wider text-primary">Privacy Policy</p>
          <h1 className="text-3xl font-bold leading-tight sm:text-5xl">How your data is handled</h1>
          <p className="max-w-3xl text-lg leading-8 text-muted-foreground">
            Calorie Tracker keeps your private meal logs behind sign in. This page explains the main
            types of data the site uses and why.
          </p>
        </div>

        <div className="mt-8 space-y-4">
          <Card className="shadow-sm">
            <CardHeader>
              <CardTitle className="text-xl">Data we store</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3 text-sm leading-6 text-muted-foreground">
              <p>Account data such as your email address and authentication session.</p>
              <p>Profile data such as display name and daily calorie goal.</p>
              <p>Meal data such as food items, calorie totals, macros, dates, and optional photos.</p>
            </CardContent>
          </Card>

          <Card className="shadow-sm">
            <CardHeader>
              <CardTitle className="text-xl">How the site uses data</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3 text-sm leading-6 text-muted-foreground">
              <p>To authenticate you and keep you signed in with Supabase.</p>
              <p>To save and display your meals, goals, and history.</p>
              <p>To diagnose client errors using lightweight error reporting when enabled.</p>
              <p>To keep public article pages and the calculator available without sign in.</p>
            </CardContent>
          </Card>

          <Card className="shadow-sm">
            <CardHeader>
              <CardTitle className="text-xl">Storage and services</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3 text-sm leading-6 text-muted-foreground">
              <p>Authentication sessions are stored in your browser localStorage.</p>
              <p>Meal and profile data are stored in Supabase.</p>
              <p>Error logs may be sent to a Supabase Function when client monitoring is enabled.</p>
              <p>If ads or analytics are added later, this policy should be updated to match them.</p>
            </CardContent>
          </Card>
        </div>
      </main>

      <PublicFooter />
    </div>
  );
}
