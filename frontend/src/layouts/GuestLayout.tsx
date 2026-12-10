import { Outlet } from "react-router-dom";
import { Logo } from "../components/ui/Logo";
import { Check } from "lucide-react";

const points = [
  "One role at a time, with the reason it matches your profile.",
  "Applying takes a complete profile, so recruiters see substance.",
  "Every conversation belongs to one job and one candidate.",
];

export const GuestLayout = () => {
  return (
    <div className="min-h-screen grid lg:grid-cols-2">
      <div className="hidden lg:flex relative bg-neutral-900 text-white flex-col justify-between p-12 overflow-hidden">
        <div className="absolute inset-0 z-0 pointer-events-none">
          <div className="absolute top-0 left-0 w-[600px] h-[600px] bg-brand-600/20 rounded-full blur-[100px] -translate-x-1/2 -translate-y-1/2" />
          <div className="absolute bottom-0 right-0 w-[600px] h-[600px] bg-brand-700/20 rounded-full blur-[100px] translate-x-1/2 translate-y-1/2" />
        </div>

        <div className="relative z-10">
          <Logo textClassName="text-white" />
        </div>

        <div className="relative z-10 max-w-md">
          <h2 className="text-3xl font-medium leading-snug text-white mb-8">
            Swipe through jobs. Talk to the person hiring.
          </h2>
          <ul className="space-y-4">
            {points.map((point) => (
              <li key={point} className="flex gap-3 text-neutral-300">
                <Check className="w-5 h-5 text-brand-400 shrink-0 mt-0.5" />
                <span className="leading-relaxed">{point}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="relative z-10 text-sm text-neutral-500">
          © {new Date().getFullYear()} NewWork
        </div>
      </div>

      <div className="flex flex-col justify-center items-center p-6 bg-white relative">
        <div className="w-full max-w-md space-y-8">
          <div className="lg:hidden flex justify-center mb-8">
            <Logo />
          </div>

          <Outlet />
        </div>
      </div>
    </div>
  );
};
