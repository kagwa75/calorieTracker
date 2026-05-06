import { Link } from "react-router-dom";

const footerLinks = [
  { to: "/articles.html", label: "Guides" },
  { to: "/calorie-calculator.html", label: "Calculator" },
  { to: "/about.html", label: "About" },
  { to: "/contact.html", label: "Contact" },
  { to: "/privacy-policy.html", label: "Privacy" },
  { to: "/terms.html", label: "Terms" },
];

export function PublicFooter() {
  return (
    <footer className="border-t bg-card/70">
      <div className="mx-auto flex max-w-5xl flex-col gap-4 px-4 py-6 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-sm text-muted-foreground">
          Calorie Tracker combines public guides with a private meal log.
        </p>
        <div className="flex flex-wrap gap-x-4 gap-y-2 text-sm">
          {footerLinks.map((link) => (
            <Link key={link.to} to={link.to} className="text-muted-foreground hover:text-foreground">
              {link.label}
            </Link>
          ))}
        </div>
      </div>
    </footer>
  );
}
