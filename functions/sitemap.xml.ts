const sitemapXml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">

  <url>
    <loc>https://calorietracker-cug.pages.dev/</loc>
  </url>

  <url>
    <loc>https://calorietracker-cug.pages.dev/articles.html</loc>
  </url>

  <url>
    <loc>https://calorietracker-cug.pages.dev/calorie-calculator.html</loc>
  </url>

  <url>
    <loc>https://calorietracker-cug.pages.dev/how-many-calories-do-i-need.html</loc>
  </url>

  <url>
    <loc>https://calorietracker-cug.pages.dev/about.html</loc>
  </url>

  <url>
    <loc>https://calorietracker-cug.pages.dev/contact.html</loc>
  </url>

  <url>
    <loc>https://calorietracker-cug.pages.dev/privacy-policy.html</loc>
  </url>

  <url>
    <loc>https://calorietracker-cug.pages.dev/terms.html</loc>
  </url>

  <url>
    <loc>https://calorietracker-cug.pages.dev/how-to-track-calories-for-weight-loss.html</loc>
  </url>

  <url>
    <loc>https://calorietracker-cug.pages.dev/what-is-a-calorie-deficit.html</loc>
  </url>

  <url>
    <loc>https://calorietracker-cug.pages.dev/how-to-set-a-daily-calorie-goal.html</loc>
  </url>

  <url>
    <loc>https://calorietracker-cug.pages.dev/calorie-tracking-for-beginners.html</loc>
  </url>

  <url>
    <loc>https://calorietracker-cug.pages.dev/how-many-calories-should-i-eat-to-lose-weight.html</loc>
  </url>

  <url>
    <loc>https://calorietracker-cug.pages.dev/why-am-i-not-losing-weight-in-a-calorie-deficit.html</loc>
  </url>

  <url>
    <loc>https://calorietracker-cug.pages.dev/how-to-track-protein.html</loc>
  </url>

  <url>
    <loc>https://calorietracker-cug.pages.dev/best-foods-for-staying-full-in-a-calorie-deficit.html</loc>
  </url>

  <url>
    <loc>https://calorietracker-cug.pages.dev/how-to-read-nutrition-labels-for-calorie-tracking.html</loc>
  </url>

  <url>
    <loc>https://calorietracker-cug.pages.dev/should-you-eat-back-exercise-calories.html</loc>
  </url>

</urlset>`;

export const onRequestGet: PagesFunction = async () => {
  return new Response(sitemapXml, {
    headers: {
      "Content-Type": "application/xml; charset=utf-8",
      "Cache-Control": "public, max-age=3600",
    },
  });
};
