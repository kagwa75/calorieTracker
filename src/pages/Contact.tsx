import { Link } from "react-router-dom";
import { ArrowLeft, Flame, MessageSquare } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Seo } from "@/components/Seo";
import { ThemeToggle } from "@/components/theme/ThemeToggle";
import { PublicFooter } from "@/components/layout/PublicFooter";

export default function Contact() {
  return (
    <div className="min-h-screen bg-background">
      <Seo
        title="Contact Calorie Tracker"
        description="Reach the Calorie Tracker project through X or use the public guides and calculator."
        path="/contact.html"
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
          <p className="text-sm font-medium uppercase tracking-wider text-primary">Contact</p>
          <h1 className="text-3xl font-bold leading-tight sm:text-5xl">Get in touch</h1>
          <p className="max-w-2xl text-lg leading-8 text-muted-foreground">
            Feedback, bug reports, and site questions can be sent through the project social account.
          </p>
        </div>

        <Card className="mt-8 shadow-sm">
          <CardContent className="space-y-4 p-6">
            <div className="flex items-start gap-3">
              <MessageSquare className="mt-1 h-5 w-5 text-primary" />
              <div>
                <h2 className="font-semibold">Project account</h2>
                <p className="mt-1 text-sm leading-6 text-muted-foreground">
                  Message <a className="text-primary underline-offset-4 hover:underline" href="https://x.com/obn_james" target="_blank" rel="noreferrer">@obn_james</a> on X for feedback or support.
                </p>
              </div>
            </div>
            <p className="text-sm leading-6 text-muted-foreground">
              If you are reporting a bug, include the page URL, what you expected to happen, and what
              actually happened.
            </p>
          </CardContent>
        </Card>
      </main>

      <PublicFooter />
    </div>
  );
}
