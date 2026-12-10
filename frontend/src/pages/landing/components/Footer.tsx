import { Link } from "react-router-dom";
import { Logo } from "../../../components/ui/Logo";

const productLinks = [
  { label: "Features", href: "#features" },
  { label: "How it works", href: "#how-it-works" },
  { label: "Matching", href: "#matching" },
];

export const Footer = () => {
  return (
    <footer className="border-t border-line bg-paper py-14">
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="mb-12 grid gap-10 md:grid-cols-4">
          <div className="md:col-span-2">
            <Link to="/" className="block">
              <Logo />
            </Link>
            <p className="body-copy mt-4 max-w-xs">
              A two-sided job board: swipe to discover, apply with a real
              profile, talk to the person hiring.
            </p>
          </div>

          <div>
            <h4 className="meta-label">Product</h4>
            <ul className="mt-4 space-y-2 text-sm">
              {productLinks.map((link) => (
                <li key={link.label}>
                  <a href={link.href} className="text-ink-soft hover:text-brand-600">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="meta-label">Account</h4>
            <ul className="mt-4 space-y-2 text-sm">
              <li>
                <Link to="/login" className="text-ink-soft hover:text-brand-600">
                  Sign in
                </Link>
              </li>
              <li>
                <Link to="/register" className="text-ink-soft hover:text-brand-600">
                  Create account
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="flex flex-col items-center justify-between gap-4 border-t border-line pt-8 text-sm text-muted md:flex-row">
          <p>© {new Date().getFullYear()} NewWork</p>
          <a
            href="https://github.com/nasaou/NewWork"
            target="_blank"
            rel="noreferrer"
            className="hover:text-brand-600"
          >
            Source on GitHub
          </a>
        </div>
      </div>
    </footer>
  );
};
