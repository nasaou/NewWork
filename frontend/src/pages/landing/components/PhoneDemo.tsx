import { useMemo, useState } from "react";
import { motion, useMotionValue, useTransform, animate } from "framer-motion";
import {
  Check,
  Layers,
  SlidersHorizontal,
  Users,
  X,
  MapPin,
  Banknote,
  CheckCircle2,
} from "lucide-react";
import { cn } from "../../../lib/utils";

/*
 * A phone-sized preview of the product.
 *
 * Three screens, switched from the tab bar: the swipe deck, the match
 * breakdown and the recruiter's applicant list. Everything is interactive and
 * the score is computed here with the same weights as
 * backend/app/Services/MatchingService.php (skills 50, title 30, location 10,
 * education 10), so the number on screen is the number the API would return
 * for this sample profile. Jobs and people are sample data.
 */

interface SampleJob {
  id: number;
  title: string;
  company: string;
  location: string;
  type: string;
  salary: string;
  blurb: string;
  skills: string[];
}

const JOBS: SampleJob[] = [
  {
    id: 1,
    title: "Senior React Developer",
    company: "Atlas Studio",
    location: "Remote",
    type: "Full time",
    salary: "65-80k EUR",
    blurb:
      "Design system work across four product teams. React and TypeScript, with tests on everything that ships.",
    skills: ["React", "TypeScript", "GraphQL"],
  },
  {
    id: 2,
    title: "Product Designer",
    company: "Nordwind",
    location: "Berlin",
    type: "Hybrid",
    salary: "55-70k EUR",
    blurb:
      "Own the flow from research to handoff for a B2B dashboard used by logistics teams.",
    skills: ["Figma", "Design systems", "Prototyping"],
  },
  {
    id: 3,
    title: "Backend Engineer",
    company: "Kelp Data",
    location: "Marrakesh",
    type: "On-site",
    salary: "25-32k MAD",
    blurb:
      "Small team, real traffic. You would own the queue and the reporting jobs end to end.",
    skills: ["Laravel", "PostgreSQL", "Redis"],
  },
];

const PROFILE = {
  summary:
    "Frontend engineer, five years on React and TypeScript design systems.",
  skills: ["React", "TypeScript", "Tailwind", "Figma"],
  hasEducation: true,
};

interface Breakdown {
  score: number;
  skills: { score: number; matched: string[]; missing: string[] };
  title: { score: number; matched: string[] };
  location: { score: number };
  education: { score: number };
}

/** Mirrors MatchingService::calculateMatchDetails(). */
function scoreMatch(job: SampleJob): Breakdown {
  const jobSkills = job.skills.map((s) => s.toLowerCase());
  const profileSkills = PROFILE.skills.map((s) => s.toLowerCase());
  const matched = job.skills.filter((s) => profileSkills.includes(s.toLowerCase()));
  const missing = job.skills.filter((s) => !profileSkills.includes(s.toLowerCase()));

  const skillsScore = jobSkills.length
    ? (matched.length / jobSkills.length) * 50
    : 0;

  const haystack = `${PROFILE.summary} ${PROFILE.skills.join(" ")}`.toLowerCase();
  const titleWords = job.title
    .toLowerCase()
    .split(" ")
    .filter((w) => w.length > 3);
  const titleMatched = titleWords.filter((w) => haystack.includes(w));
  const titleScore = haystack.includes(job.title.toLowerCase())
    ? 30
    : titleWords.length
      ? (titleMatched.length / titleWords.length) * 30
      : 0;

  const locationScore =
    job.location.toLowerCase() === "remote" ||
    haystack.includes(job.location.toLowerCase())
      ? 10
      : 0;

  const educationScore = PROFILE.hasEducation ? 10 : 0;

  return {
    score: Math.round(skillsScore + titleScore + locationScore + educationScore),
    skills: { score: Math.round(skillsScore), matched, missing },
    title: { score: Math.round(titleScore), matched: titleMatched },
    location: { score: locationScore },
    education: { score: educationScore },
  };
}

export type PhoneScreen = "deck" | "match" | "applicants";

const TABS: { id: PhoneScreen; label: string; icon: typeof Layers }[] = [
  { id: "deck", label: "Deck", icon: Layers },
  { id: "match", label: "Match", icon: SlidersHorizontal },
  { id: "applicants", label: "Applicants", icon: Users },
];

const APPLICANTS = [
  { name: "Sara B.", score: 88, status: "shortlisted" },
  { name: "Youssef A.", score: 74, status: "applied" },
  { name: "Lina M.", score: 61, status: "applied" },
  { name: "Tom R.", score: 39, status: "rejected" },
];

const SHORTLIST_STYLE =
  "border-success-200 bg-success-100 text-success-700";

interface PhoneDemoProps {
  /** Controlled screen, so a section beside the phone can drive it. */
  screen?: PhoneScreen;
  onScreenChange?: (screen: PhoneScreen) => void;
}

export const PhoneDemo = ({ screen: controlled, onScreenChange }: PhoneDemoProps) => {
  const [ownScreen, setOwnScreen] = useState<PhoneScreen>("deck");
  const screen = controlled ?? ownScreen;
  const setScreen = (next: PhoneScreen) => {
    setOwnScreen(next);
    onScreenChange?.(next);
  };
  const [index, setIndex] = useState(0);
  const [liked, setLiked] = useState<number[]>([]);
  const [shortlisted, setShortlisted] = useState<string[]>(["Sara B."]);

  const job = JOBS[index % JOBS.length];
  const breakdown = useMemo(() => scoreMatch(job), [job]);

  const x = useMotionValue(0);
  const rotate = useTransform(x, [-200, 200], [-12, 12]);
  const likeOpacity = useTransform(x, [8, 58], [0, 1]);
  const passOpacity = useTransform(x, [-58, -8], [1, 0]);

  const advance = (direction: "like" | "pass") => {
    if (direction === "like") setLiked((prev) => [...prev, job.id]);
    animate(x, direction === "like" ? 420 : -420, {
      duration: 0.25,
      ease: "easeOut",
    }).then(() => {
      setIndex((prev) => prev + 1);
      x.set(0);
    });
  };

  return (
    <div className="relative mx-auto w-full max-w-[320px]">
      <div className="relative overflow-hidden rounded-[2.25rem] border-[7px] border-ink bg-surface shadow-lift">
        <div className="flex items-center justify-between bg-surface px-4 pt-3 pb-2">
          <span className="text-[10px] font-semibold text-muted">9:41</span>
          <div className="h-1.5 w-16 rounded-full bg-ink/80" />
          <span className="text-[10px] font-semibold text-muted">NewWork</span>
        </div>

        <div className="flex items-center justify-between border-b border-line px-4 py-3">
          <div className="flex items-center gap-2">
            <span className="flex h-6 w-6 items-center justify-center rounded-md bg-brand-500 font-display text-xs font-semibold text-on-brand">
              N
            </span>
            <span className="text-xs font-semibold text-ink">
              {screen === "deck" && "Swipe deck"}
              {screen === "match" && "Why this matches"}
              {screen === "applicants" && "Applicants"}
            </span>
          </div>
          <span className="text-[10px] text-muted">
            {screen === "applicants"
              ? `${APPLICANTS.length} people`
              : `${(index % JOBS.length) + 1} of ${JOBS.length}`}
          </span>
        </div>

        <div className="h-[386px] bg-paper px-3 py-3">
          {screen === "deck" && (
            <div className="relative h-full">
              {JOBS.map((item, i) => {
                if (i < index % JOBS.length) return null;
                const isTop = i === index % JOBS.length;
                return (
                  <motion.div
                    key={item.id}
                    style={{
                      zIndex: JOBS.length - i,
                      ...(isTop
                        ? { x, rotate }
                        : {
                            scale: 1 - (i - (index % JOBS.length)) * 0.035,
                            y: (i - (index % JOBS.length)) * 10,
                          }),
                    }}
                    drag={isTop ? "x" : false}
                    dragConstraints={{ left: 0, right: 0 }}
                    dragElastic={0.5}
                    onDragEnd={(_, info) => {
                      if (info.offset.x > 90) advance("like");
                      else if (info.offset.x < -90) advance("pass");
                      else
                        animate(x, 0, { type: "spring", stiffness: 320, damping: 26 });
                    }}
                    className={cn(
                      "absolute inset-x-0 top-0 min-h-[330px] rounded-2xl border border-line bg-surface p-4 shadow-card",
                      isTop ? "cursor-grab active:cursor-grabbing" : "pointer-events-none"
                    )}
                  >
                    {isTop && (
                      <>
                        <motion.div
                          style={{ opacity: likeOpacity }}
                          className="pointer-events-none absolute left-1/2 top-1/2 z-10 -translate-x-1/2 -translate-y-1/2 -rotate-6 rounded-lg border-2 border-success-500 bg-surface/80 px-3 py-1 text-xs font-bold uppercase tracking-[0.2em] text-success-600"
                        >
                          Applied
                        </motion.div>
                        <motion.div
                          style={{ opacity: passOpacity }}
                          className="pointer-events-none absolute left-1/2 top-1/2 z-10 -translate-x-1/2 -translate-y-1/2 rotate-6 rounded-lg border-2 border-danger-500 bg-surface/80 px-3 py-1 text-xs font-bold uppercase tracking-[0.2em] text-danger-500"
                        >
                          Pass
                        </motion.div>
                      </>
                    )}

                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <p className="text-sm font-semibold leading-tight text-ink">
                          {item.title}
                        </p>
                        <p className="mt-0.5 text-xs text-muted">{item.company}</p>
                      </div>
                      <span className="numeral rounded-md bg-surface-2 px-2 py-0.5 text-[11px] font-semibold text-ink-soft">
                        {scoreMatch(item).score}%
                      </span>
                    </div>

                    <p className="mt-2 text-[11px] leading-snug text-ink-soft">
                      {item.blurb}
                    </p>

                    <div className="mt-3 flex flex-wrap gap-1.5 text-[10px] text-ink-soft">
                      <span className="inline-flex items-center gap-1 rounded bg-surface-2 px-1.5 py-0.5">
                        <MapPin className="h-2.5 w-2.5" /> {item.location}
                      </span>
                      <span className="inline-flex items-center gap-1 rounded bg-surface-2 px-1.5 py-0.5">
                        <Banknote className="h-2.5 w-2.5" /> {item.salary}
                      </span>
                      <span className="rounded bg-surface-2 px-1.5 py-0.5">{item.type}</span>
                    </div>

                    <div className="mt-3 space-y-1.5">
                      {item.skills.map((skill) => (
                        <div
                          key={skill}
                          className="flex items-center gap-1.5 text-[11px] text-ink-soft"
                        >
                          <CheckCircle2
                            className={cn(
                              "h-3 w-3",
                              PROFILE.skills.includes(skill)
                                ? "text-success-500"
                                : "text-muted/40"
                            )}
                          />
                          {skill}
                        </div>
                      ))}
                    </div>

                    {isTop && (
                      <div className="mt-4 border-t border-line pt-3">
                        <p className="text-[10px] uppercase tracking-wide text-muted">
                          A like sends your profile
                        </p>
                        <div className="mt-1.5 flex flex-wrap gap-1">
                          {PROFILE.skills.map((skill) => (
                            <span
                              key={skill}
                              className="rounded bg-surface-2 px-1.5 py-0.5 text-[10px] text-ink-soft"
                            >
                              {skill}
                            </span>
                          ))}
                        </div>
                      </div>
                    )}
                  </motion.div>
                );
              })}
            </div>
          )}

          {screen === "match" && (
            <div className="h-full overflow-hidden">
              <p className="text-[11px] text-muted">{job.title}</p>
              <div className="mt-1 flex items-baseline gap-2">
                <span className="numeral text-4xl font-semibold text-ink">
                  {breakdown.score}
                </span>
                <span className="text-xs text-muted">out of 100</span>
              </div>

              <div className="mt-4 space-y-3">
                {[
                  {
                    label: "Skills",
                    value: breakdown.skills.score,
                    max: 50,
                    note: breakdown.skills.matched.length
                      ? `${breakdown.skills.matched.length} of ${job.skills.length} matched`
                      : "No overlap",
                  },
                  {
                    label: "Title",
                    value: breakdown.title.score,
                    max: 30,
                    note: breakdown.title.matched.length
                      ? breakdown.title.matched.join(", ")
                      : "No title words found",
                  },
                  {
                    label: "Location",
                    value: breakdown.location.score,
                    max: 10,
                    note: job.location === "Remote" ? "Remote role" : job.location,
                  },
                  {
                    label: "Education",
                    value: breakdown.education.score,
                    max: 10,
                    note: PROFILE.hasEducation ? "On the profile" : "Missing",
                  },
                ].map((row) => (
                  <div key={row.label}>
                    <div className="flex items-baseline justify-between text-[11px]">
                      <span className="font-medium text-ink">{row.label}</span>
                      <span className="numeral text-muted">
                        {row.value}/{row.max}
                      </span>
                    </div>
                    <div className="mt-1 h-1.5 overflow-hidden rounded-full bg-surface-2">
                      <div
                        className="h-full rounded-full bg-brand-500"
                        style={{ width: `${(row.value / row.max) * 100}%` }}
                      />
                    </div>
                    <p className="mt-1 text-[10px] text-muted">{row.note}</p>
                  </div>
                ))}
              </div>

              {breakdown.skills.missing.length > 0 && (
                <p className="mt-3 text-[10px] text-muted">
                  Missing: {breakdown.skills.missing.join(", ")}
                </p>
              )}
            </div>
          )}

          {screen === "applicants" && (
            <div className="h-full space-y-2 overflow-hidden">
              {APPLICANTS.map((person) => {
                const isShortlisted = shortlisted.includes(person.name);
                return (
                  <div
                    key={person.name}
                    className="flex items-center gap-2 rounded-xl border border-line bg-surface px-3 py-2"
                  >
                    <span className="flex h-7 w-7 items-center justify-center rounded-full bg-brand-100 text-[10px] font-semibold text-brand-700">
                      {person.name.slice(0, 1)}
                    </span>
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-[11px] font-semibold text-ink">
                        {person.name}
                      </p>
                      <p className="numeral text-[10px] text-muted">
                        {person.score}% match
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() =>
                        setShortlisted((prev) =>
                          prev.includes(person.name)
                            ? prev.filter((n) => n !== person.name)
                            : [...prev, person.name]
                        )
                      }
                      className={cn(
                        "rounded-md border px-2 py-1 text-[10px] font-semibold transition-colors",
                        isShortlisted
                          ? SHORTLIST_STYLE
                          : "border-line text-muted hover:border-brand-500 hover:text-brand-600"
                      )}
                    >
                      {isShortlisted ? "Shortlisted" : "Shortlist"}
                    </button>
                  </div>
                );
              })}
              <p className="pt-1 text-[10px] text-muted">
                Ordered by match score for this job.
              </p>
            </div>
          )}
        </div>

        {screen === "deck" && (
          <div className="flex items-center justify-center gap-4 border-t border-line bg-surface py-3">
            <button
              type="button"
              onClick={() => advance("pass")}
              aria-label="Pass on this job"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-line text-muted transition-colors hover:border-danger-500 hover:text-danger-500"
            >
              <X className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => advance("like")}
              aria-label="Like this job and apply"
              className="flex h-11 w-11 items-center justify-center rounded-full bg-brand-500 text-on-brand transition-colors hover:bg-brand-600"
            >
              <Check className="h-5 w-5" />
            </button>
          </div>
        )}

        <div className="grid grid-cols-3 border-t border-line bg-surface">
          {TABS.map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setScreen(tab.id)}
              className={cn(
                "flex flex-col items-center gap-1 py-2 text-[9px] font-medium transition-colors",
                screen === tab.id ? "text-brand-600" : "text-muted hover:text-ink"
              )}
            >
              <tab.icon className="h-3.5 w-3.5" />
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      <p className="mt-3 text-center text-xs text-muted">
        Tap a tab, or drag the card left and right.
        {liked.length > 0 && ` ${liked.length} liked and applied.`}
      </p>
    </div>
  );
};
