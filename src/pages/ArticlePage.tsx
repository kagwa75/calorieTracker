import { Link, Navigate, useParams } from "react-router-dom";
import { ArrowLeft, ArrowRight, Calculator, Flame } from "lucide-react";
import { Seo } from "@/components/Seo";
import { articleById, articleBySlug } from "@/content/articles";
import { Button } from "@/components/ui/button";
import { ThemeToggle } from "@/components/theme/ThemeToggle";
import { useAuth } from "@/contexts/AuthContext";
import { PublicFooter } from "@/components/layout/PublicFooter";

export default function ArticlePage() {
  const { slug = "" } = useParams();
  const article = articleBySlug.get(slug);
  const { user, loading } = useAuth();

  if (!article) return <Navigate to="/articles.html" replace />;

  const related = article.relatedIds
    .map((id) => articleById.get(id))
    .filter((item): item is NonNullable<typeof item> => Boolean(item));
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: article.title,
    description: article.description,
    mainEntityOfPage: `${window.location.origin}/${article.slug}`,
    image: `${window.location.origin}/calorieTracker.png`,
    author: {
      "@type": "Organization",
      name: "Calorie Tracker",
    },
    publisher: {
      "@type": "Organization",
      name: "Calorie Tracker",
    },
  };

  return (
    <div className="min-h-screen bg-background">
      <Seo
        title={`${article.title} | Calorie Tracker`}
        description={article.description}
        path={`/${article.slug}`}
        type="article"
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

      <main>
        <article>
          <header className="border-b bg-card/50">
            <div className="mx-auto max-w-3xl px-4 py-10">
              <Button asChild variant="ghost" className="mb-6 px-2">
                <Link to="/articles.html">
                  <ArrowLeft className="h-4 w-4" />
                  All guides
                </Link>
              </Button>
              <p className="text-sm font-medium uppercase tracking-wider text-primary">{article.meta}</p>
              <h1 className="mt-3 text-3xl font-bold leading-tight sm:text-5xl">{article.h1}</h1>
              <p className="mt-4 text-lg leading-8 text-muted-foreground">{article.lede}</p>
            </div>
          </header>

          <div className="article-content mx-auto max-w-3xl px-4 py-10">
            <div dangerouslySetInnerHTML={{ __html: article.contentHtml }} />
          </div>
        </article>

        <section className="border-y bg-card/50">
          <div className="mx-auto max-w-3xl px-4 py-8">
            <div className="flex flex-col gap-4 rounded-md border bg-background p-5 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <h2 className="text-xl font-semibold">Ready to track your own meals?</h2>
                <p className="mt-1 text-sm leading-6 text-muted-foreground">
                  Turn what you learned into a daily calorie goal and meal log.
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
          </div>
        </section>

        {related.length > 0 && (
          <section className="mx-auto max-w-5xl px-4 py-10">
            <h2 className="text-2xl font-semibold">Continue reading</h2>
            <div className="mt-4 grid gap-4 sm:grid-cols-3">
              {related.map((item) => (
                <Link
                  key={item.id}
                  to={`/${item.slug}`}
                  className="group rounded-md border bg-card p-5 shadow-sm transition hover:border-primary/50 hover:shadow-md"
                >
                  <p className="font-semibold leading-snug">{item.title}</p>
                  <span className="mt-4 inline-flex items-center gap-2 text-sm font-medium text-primary">
                    Read article
                    <ArrowRight className="h-4 w-4 transition group-hover:translate-x-0.5" />
                  </span>
                </Link>
              ))}
            </div>
          </section>
        )}
      </main>

      <PublicFooter />
    </div>
  );
}
