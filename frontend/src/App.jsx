
import { useNavigate, useLocation, Routes, Route, NavLink } from "react-router-dom";
import {
  LayoutDashboard,
  BookOpen,
  Target,
  AudioLines,
  Trophy,
  CalendarDays,
  Settings2,
  ArrowLeft,
  ArrowRight,
  Sparkles,
  Clock3,
  Construction,
} from "lucide-react";

import Dashboard from "./App.dashboard.backup.jsx";

const navigation = [
  { label: "Overview", path: "/", icon: LayoutDashboard },
  { label: "My learning", path: "/learning", icon: BookOpen },
  { label: "Practice tests", path: "/practice", icon: Target },
  { label: "AI speaking", path: "/speaking", icon: AudioLines },
  { label: "Achievements", path: "/achievements", icon: Trophy },
  { label: "Study planner", path: "/planner", icon: CalendarDays },
];

function AppSidebar() {
  return (
    <aside className="fixed inset-y-0 left-0 hidden w-[250px] flex-col border-r border-[#E4E8DF] bg-[#FBFCF8] px-6 py-7 dark:border-white/10 dark:bg-[#192832] lg:flex">
      <NavLink to="/" className="mb-12 flex items-center gap-3">
        <div className="flex h-10 w-10 items-center justify-center rounded-[14px] bg-ink text-mint">
          <AudioLines size={22} />
        </div>
        <div>
          <p className="font-display text-[19px] font-extrabold tracking-tight">
            ieltsmate<span className="text-[#83C95B]">.</span>
          </p>
          <p className="text-[10px] font-semibold uppercase tracking-[2px] text-muted">
            Your learning space
          </p>
        </div>
      </NavLink>

      <p className="mb-4 px-3 text-[10px] font-bold uppercase tracking-[2px] text-muted">
        Workspace
      </p>

      <nav className="space-y-1">
        {navigation.map(({ label, path, icon: Icon }) => (
          <NavLink
            key={path}
            to={path}
            end={path === "/"}
            className={({ isActive }) =>
              `flex items-center gap-3 rounded-xl px-3 py-3 text-[13px] font-semibold transition ${
                isActive
                  ? "bg-ink text-white shadow-lg shadow-ink/10"
                  : "text-[#74817E] hover:bg-[#F0F3EC] hover:text-ink dark:text-[#A5B5AE] dark:hover:bg-white/5"
              }`
            }
          >
            <Icon size={18} />
            {label}
          </NavLink>
        ))}
      </nav>

      <div className="mt-auto">
        <div className="rounded-2xl bg-ink p-4 text-white">
          <Sparkles className="mb-4 text-mint" size={20} />
          <p className="font-display text-sm font-bold">
            A little progress every day.
          </p>
          <p className="mt-1 text-[11px] leading-relaxed text-white/50">
            Your future band score is built one session at a time.
          </p>
        </div>

        <button className="mt-5 flex w-full items-center gap-3 rounded-xl px-3 py-3 text-left text-[13px] font-semibold text-muted hover:bg-[#F0F3EC]">
          <Settings2 size={18} />
          Settings
        </button>
      </div>
    </aside>
  );
}

const pageContent = {
  "/learning": {
    eyebrow: "YOUR LEARNING JOURNEY",
    title: "My learning",
    description: "Build your IELTS skills through structured lessons and focused practice.",
    icon: BookOpen,
    cards: [
      ["Listening", "Improve your ability to understand spoken English."],
      ["Reading", "Develop reading speed and comprehension."],
      ["Writing", "Master Task 1 and Task 2 response techniques."],
      ["Speaking", "Build fluency, vocabulary and confidence."],
    ],
  },
  "/practice": {
    eyebrow: "TEST YOUR PROGRESS",
    title: "Practice tests",
    description: "Prepare with realistic IELTS-style practice sessions.",
    icon: Target,
    cards: [
      ["Listening test", "Practice all four listening sections."],
      ["Reading test", "Work through academic reading passages."],
      ["Writing test", "Practice Task 1 and Task 2 under time limits."],
      ["Full mock test", "Experience a complete IELTS-style test."],
    ],
  },
  "/speaking": {
    eyebrow: "YOUR AI LEARNING COMPANION",
    title: "AI speaking",
    description: "Prepare to speak naturally, confidently and clearly.",
    icon: AudioLines,
    cards: [
      ["Part 1 · Introduction", "Practice familiar topics and personal questions."],
      ["Part 2 · Cue card", "Develop a structured two-minute response."],
      ["Part 3 · Discussion", "Explore complex questions and extended answers."],
      ["Feedback", "Review fluency, vocabulary and grammar."],
    ],
  },
  "/achievements": {
    eyebrow: "CELEBRATE YOUR PROGRESS",
    title: "Achievements",
    description: "Your consistency matters. Track the milestones along your journey.",
    icon: Trophy,
    cards: [
      ["Learning streak", "Keep showing up and build a lasting habit."],
      ["Practice milestones", "Celebrate every completed practice session."],
      ["Skill progress", "See how your four IELTS skills improve."],
      ["Personal best", "Keep working towards your target band."],
    ],
  },
  "/planner": {
    eyebrow: "MAKE EVERY DAY COUNT",
    title: "Study planner",
    description: "Create a balanced study routine and stay consistent.",
    icon: CalendarDays,
    cards: [
      ["Daily study goals", "Break your preparation into manageable tasks."],
      ["Weekly schedule", "Balance listening, reading, writing and speaking."],
      ["Study reminders", "Build a consistent preparation routine."],
      ["Progress review", "Reflect on your weekly learning."],
    ],
  },
};

function WorkspacePage({ page }) {
  const Icon = page.icon;

  return (
    <div className="mx-auto max-w-[1100px] px-5 py-10 sm:px-9">
      <div className="mb-8">
        <p className="mb-2 text-[10px] font-bold uppercase tracking-[2px] text-[#86A873]">
          {page.eyebrow}
        </p>
        <h1 className="font-display text-3xl font-extrabold tracking-tight sm:text-4xl">
          {page.title}<span className="text-[#91C96D]">.</span>
        </h1>
        <p className="mt-2 max-w-xl text-sm leading-relaxed text-muted">
          {page.description}
        </p>
      </div>

      <div className="mb-7 rounded-[24px] bg-ink p-7 text-white sm:p-9">
        <div className="flex items-center gap-3">
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/10 text-mint">
            <Icon size={24} />
          </div>
          <div>
            <p className="font-display text-lg font-bold">{page.title}</p>
            <p className="text-xs text-white/50">Your IELTSMate workspace</p>
          </div>
        </div>
        <p className="mt-6 max-w-lg text-sm leading-relaxed text-white/65">
          Your learning experience is being prepared. This workspace is the
          foundation for your upcoming lessons, practice tools and progress tracking.
        </p>
        <div className="mt-5 flex items-center gap-2 text-xs font-semibold text-mint">
          <Construction size={15} />
          Workspace setup in progress
        </div>
      </div>

      <div className="mb-4 flex items-center justify-between">
        <h2 className="font-display text-lg font-extrabold">Explore your workspace</h2>
        <span className="text-[10px] font-semibold text-muted">COMING NEXT</span>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        {page.cards.map(([title, description], index) => (
          <article
            key={title}
            className="rounded-2xl border border-[#E4E8DF] bg-white p-5 transition hover:-translate-y-1 hover:shadow-lg dark:border-white/10 dark:bg-[#192832]"
          >
            <div className="mb-5 flex items-center justify-between">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#EAF1E5] text-ink dark:bg-[#293D35] dark:text-mint">
                <Icon size={18} />
              </span>
              <span className="text-[10px] font-semibold text-muted">
                0{index + 1}
              </span>
            </div>
            <h3 className="font-display text-base font-extrabold">{title}</h3>
            <p className="mt-2 text-xs leading-relaxed text-muted">{description}</p>
          </article>
        ))}
      </div>
    </div>
  );
}

function NotFound() {
  return (
    <div className="flex min-h-[70vh] flex-col items-center justify-center px-5 text-center">
      <h1 className="font-display text-6xl font-extrabold">404</h1>
      <p className="mt-3 text-sm text-muted">This page doesn't exist.</p>
      <NavLink to="/" className="mt-6 flex items-center gap-2 rounded-xl bg-ink px-5 py-3 text-xs font-bold text-white">
        <ArrowLeft size={15} />
        Back to overview
      </NavLink>
    </div>
  );
}

export default function App() {
  const navigate = useNavigate();
  const location = useLocation();

  function handleDashboardNavigation(event) {
    if (location.pathname !== "/") return;

    const button = event.target.closest("button");
    if (!button) return;

    const label = button.innerText.trim();

    const destinations = {
      "Overview": "/",
      "My learning": "/learning",
      "Practice tests": "/practice",
      "AI speaking": "/speaking",
      "Achievements": "/achievements",
      "Study planner": "/planner",
    };

    if (destinations[label]) {
      navigate(destinations[label]);
    }
  }

  return (
    <div onClickCapture={handleDashboardNavigation}>
      <Routes>
        <Route path="/" element={<Dashboard />} />

        {Object.entries(pageContent).map(([path, page]) => (
          <Route
            key={path}
            path={path}
            element={
              <div className="min-h-screen bg-paper text-ink dark:bg-[#101A21] dark:text-[#EAF1EB]">
                <AppSidebar />
                <main className="min-h-screen lg:ml-[250px]">
                  <header className="flex h-[76px] items-center justify-between border-b border-[#E4E8DF] px-5 sm:px-9 dark:border-white/10">
                    <div>
                      <p className="text-[11px] text-muted">IELTSMate workspace</p>
                      <p className="mt-1 text-sm font-bold">{page.title}</p>
                    </div>
                    <NavLink to="/" className="flex items-center gap-2 text-xs font-semibold text-muted hover:text-ink dark:hover:text-white">
                      Overview <ArrowRight size={14} />
                    </NavLink>
                  </header>
                  <WorkspacePage page={page} />
                </main>
              </div>
            }
          />
        ))}

        <Route path="*" element={<NotFound />} />
      </Routes>
    </div>
  );
}

