import { Outlet } from "react-router-dom";
import { Logo } from "../components/ui/Logo";
import { ThemeToggle } from "../components/ui/ThemeToggle";
import { Check } from "lucide-react";

const points = [
  "One role at a time, with the reason it matches your profile.",
  "Applying takes a complete profile, so recruiters see substance.",
  "Every conversation belongs to one job and one candidate.",
];

export const GuestLayout = () => {
  return (
    <div className="grid min-h-screen bg-paper lg:grid-cols-2">
      <div className="relative hidden flex-col justify-between overflow-hidden bg-inverse p-12 lg:flex">
        <div className="relative z-10">
          <Logo textClassName="text-on-inverse" />
        </div>

        <div className="relative z-10 max-w-md">
          <h2 className="font-display text-3xl font-medium leading-snug text-on-inverse">
            Swipe through jobs. Talk to the person hiring.
          </h2>
          <ul className="mt-8 space-y-4">
            {points.map((point) => (
              <li key={point} className="flex gap-3 text-on-inverse/70">
                <Check className="mt-0.5 h-4 w-4 shrink-0 text-brand-400" />
                <span className="leading-relaxed">{point}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="relative z-10 text-sm text-on-inverse/50">
          © {new Date().getFullYear()} NewWork
        </div>
      </div>

      <div className="relative flex flex-col items-center justify-center p-6">
        <div className="absolute right-6 top-6">
          <ThemeToggle />
        </div>
        <div className="w-full max-w-md space-y-8">
          <div className="flex justify-center lg:hidden">
            <Logo />
          </div>
          <Outlet />
        </div>
      </div>
    </div>
  );
};
