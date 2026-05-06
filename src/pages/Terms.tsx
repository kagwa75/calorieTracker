import { Link } from "react-router-dom";
import { ArrowLeft, Flame } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Seo } from "@/components/Seo";
import { ThemeToggle } from "@/components/theme/ThemeToggle";
import { PublicFooter } from "@/components/layout/PublicFooter";

export default function Terms() {
  return (
    <div className="min-h-screen bg-background">
      <Seo
        title="Terms of Use | Calorie Tracker"
        description="Terms of use for Calorie Tracker covering account responsibility, acceptable use, and medical disclaimers."
        path="/terms.html"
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
          <p className="text-sm font-medium uppercase tracking-wider text-primary">Terms</p>
          <h1 className="text-3xl font-bold leading-tight sm:text-5xl">Terms of use</h1>
          <p className="max-w-3xl text-lg leading-8 text-muted-foreground">
            These terms cover how the site may be used and what users should expect from the app and
            public guides.
          </p>
        </div>

        <div className="mt-8 space-y-4">
          <Card className="shadow-sm">
            <CardHeader>
              <CardTitle className="text-xl">Use of the site</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3 text-sm leading-6 text-muted-foreground">
              <p>You are responsible for the information you add to your account.</p>
              <p>Do not use the site to upload harmful, unlawful, or abusive content.</p>
              <p>We may update or change features without notice.</p>
            </CardContent>
          </Card>

          <Card className="shadow-sm">
            <CardHeader>
              <CardTitle className="text-xl">Health disclaimer</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3 text-sm leading-6 text-muted-foreground">
              <p>The guides and calculator are for general informational purposes only.</p>
              <p>They are not medical advice and do not replace a clinician or registered dietitian.</p>
              <p>Use the calculator as a starting point, then adjust based on your own progress.</p>
            </CardContent>
          </Card>

          <Card className="shadow-sm">
            <CardHeader>
              <CardTitle className="text-xl">Account responsibility</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3 text-sm leading-6 text-muted-foreground">
              <p>Keep your password secure and sign out on shared devices.</p>
              <p>If you suspect unauthorized access, change your password immediately.</p>
              <p>We may suspend access if abuse or repeated misuse is detected.</p>
            </CardContent>
          </Card>
        </div>
      </main>

      <PublicFooter />
    </div>
  );
}
