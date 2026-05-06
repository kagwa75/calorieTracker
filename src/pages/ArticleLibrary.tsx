import { Link } from "react-router-dom";
import { ArrowRight, BookOpen, Flame } from "lucide-react";
import { Seo } from "@/components/Seo";
import { articles } from "@/content/articles";
import { Button } from "@/components/ui/button";
import { ThemeToggle } from "@/components/theme/ThemeToggle";
import { PublicFooter } from "@/components/layout/PublicFooter";

export default function ArticleLibrary() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Calorie Tracking Guides",
    itemListElement: articles.map((article, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: article.title,
      url: `${window.location.origin}/${article.slug}`,
    })),
  };

  return (
    <div className="min-h-screen bg-background">
      <Seo
        title="Calorie Tracking Guides | Calorie Tracker"
        description="Read practical calorie tracking guides about calorie deficits, daily calorie goals, protein, nutrition labels, and weight loss."
        path="/articles.html"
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
              <Link to="/login">Sign in</Link>
            </Button>
          </div>
        </div>
      </header>

      <main>
        <section className="border-b bg-card/50">
          <div className="mx-auto max-w-5xl px-4 py-12 text-center sm:py-16">
            <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-md bg-primary/15">
              <BookOpen className="h-6 w-6 text-primary" />
            </div>
            <p className="text-sm font-medium uppercase tracking-wider text-primary">
              Evidence-based nutrition guides
            </p>
            <h1 className="mx-auto mt-3 max-w-3xl text-4xl font-bold leading-tight sm:text-5xl">
              Everything you need to know about calorie tracking
            </h1>
            <p className="mx-auto mt-4 max-w-2xl text-lg leading-8 text-muted-foreground">
              Practical guides to help you understand nutrition, track your intake, and use calorie
              targets without making the process complicated.
            </p>
            <div className="mt-6 flex flex-col justify-center gap-3 sm:flex-row">
              <Button asChild>
                <Link to="/calorie-calculator.html">Open calculator</Link>
              </Button>
              <Button asChild variant="outline">
                <Link to="/signup">Start tracking</Link>
              </Button>
            </div>
          </div>
        </section>

        <section className="mx-auto grid max-w-5xl gap-4 px-4 py-10 sm:grid-cols-2 lg:grid-cols-3">
          {articles.map((article) => (
            <Link
              key={article.id}
              to={`/${article.slug}`}
              className="group rounded-md border bg-card p-5 shadow-sm transition hover:-translate-y-0.5 hover:border-primary/50 hover:shadow-md"
            >
              <div className="flex items-center justify-between gap-3">
                <span className="rounded-md bg-primary/15 px-2.5 py-1 text-xs font-medium text-primary">
                  {article.tag}
                </span>
                <span className="text-xs text-muted-foreground">{article.readTime}</span>
              </div>
              <h2 className="mt-4 text-xl font-semibold leading-snug">{article.title}</h2>
              <p className="mt-2 text-sm leading-6 text-muted-foreground">{article.description}</p>
              <div className="mt-5 inline-flex items-center gap-2 text-sm font-medium text-primary">
                Read guide
                <ArrowRight className="h-4 w-4 transition group-hover:translate-x-0.5" />
              </div>
            </Link>
          ))}
        </section>

        <section className="mx-auto max-w-5xl px-4 pb-12">
          <div className="rounded-md border bg-card p-5 shadow-sm">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div className="space-y-1">
                <h2 className="text-xl font-semibold">Need a quick estimate first?</h2>
                <p className="text-sm leading-6 text-muted-foreground">
                  Use the public calculator to find a starting calorie target before you sign in.
                </p>
              </div>
              <Button asChild variant="outline">
                <Link to="/calorie-calculator.html">Use calculator</Link>
              </Button>
            </div>
          </div>
        </section>
      </main>

      <PublicFooter />
    </div>
  );
}
