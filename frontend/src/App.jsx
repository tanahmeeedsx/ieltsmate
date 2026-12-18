
import { Routes, Route, NavLink, Outlet, useNavigate, useLocation } from "react-router-dom";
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
  Construction,
  LogOut,
} from "lucide-react";

import Dashboard from "./App.dashboard.backup.jsx";
import Login from "./pages/Login.jsx";
import Register from "./pages/Register.jsx";
import ForgotPassword from "./pages/ForgotPassword.jsx";
import ResetPassword from "./pages/ResetPassword.jsx";
import IELTSPractice from "./pages/IELTSPractice.jsx";
import ProtectedRoute from "./components/ProtectedRoute.jsx";
import PublicRoute from "./components/PublicRoute.jsx";
import { useAuth } from "./context/AuthContext";

const navigation = [
  { label: "Overview", path: "/", icon: LayoutDashboard },
  { label: "My learning", path: "/learning", icon: BookOpen },
  { label: "Practice tests", path: "/practice", icon: Target },
  { label: "Speaking practice", path: "/speaking", icon: AudioLines },
  { label: "Achievements", path: "/achievements", icon: Trophy },
  { label: "Study planner", path: "/planner", icon: CalendarDays },
];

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

const cardClass =
  "rounded-2xl border border-[var(--border-color)] bg-[var(--surface)]";

function AppSidebar() {
  const { logout, user } = useAuth();
  const navigate = useNavigate();

  function handleLogout() {
    logout();
    navigate("/login", { replace: true });
  }

  return (
    <aside className="fixed inset-y-0 left-0 z-30 hidden w-[250px] flex-col border-r border-[var(--border-color)] bg-[var(--surface)] px-5 py-7 lg:flex">
      <NavLink to="/" className="mb-12 flex items-center gap-3 px-2">
        <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#168BEB] text-white">
          <AudioLines size={23} />
        </div>
        <div>
          <p className="font-display text-xl font-extrabold tracking-tight text-[var(--text-primary)]">
            ieltsmate<span className="text-[#168BEB]">.</span>
          </p>
          <p className="text-[10px] font-semibold uppercase tracking-widest text-[var(--text-muted)]">
            Your learning space
          </p>
        </div>
      </NavLink>

      <p className="mb-3 px-3 text-[10px] font-bold uppercase tracking-[2px] text-[var(--text-muted)]">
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
                  ? "bg-[#168BEB] text-white shadow-md shadow-blue-500/20"
                  : "text-[var(--text-secondary)] hover:bg-[var(--surface-secondary)] hover:text-[var(--text-primary)]"
              }`
            }
          >
            <Icon size={18} />
            {label}
          </NavLink>
        ))}
      </nav>

      <div className="mt-auto">
        <div className="rounded-2xl bg-[#123B70] p-4 text-white dark:bg-[#193858]">
          <Sparkles className="mb-4 text-[#7DD3FC]" size={20} />
          <p className="font-display text-sm font-bold">
            A little progress every day.
          </p>
          <p className="mt-2 text-[11px] leading-relaxed text-blue-100">
            Your future band score is built one session at a time.
          </p>
          <div className="mt-4 h-1.5 overflow-hidden rounded-full bg-white/20">
            <div className="h-full w-[72%] rounded-full bg-[#38BDF8]" />
          </div>
        </div>

        {user && (
          <div className="mt-5 border-b border-[var(--border-color)] px-3 pb-4">
            <p className="truncate text-xs font-bold text-[var(--text-primary)]">
              {user.full_name}
            </p>
            <p className="mt-1 truncate text-[10px] text-[var(--text-muted)]">
              {user.email}
            </p>
          </div>
        )}

        <button
          type="button"
          className="mt-4 flex w-full items-center gap-3 rounded-xl px-3 py-3 text-left text-[13px] font-semibold text-[var(--text-secondary)] transition hover:bg-[var(--surface-secondary)] hover:text-[var(--text-primary)]"
        >
          <Settings2 size={18} />
          Settings
        </button>

        <button
          type="button"
          onClick={handleLogout}
          className="mt-2 flex w-full items-center gap-3 rounded-xl px-3 py-3 text-left text-[13px] font-semibold text-red-500 transition hover:bg-red-500/10"
        >
          <LogOut size={18} />
          Logout
        </button>
      </div>
    </aside>
  );
}

function WorkspacePage({ page }) {
  const Icon = page.icon;

  return (
    <div className="mx-auto max-w-[1100px] px-5 py-9 sm:px-9">
      <section className="mb-8">
        <p className="mb-2 flex items-center gap-2 text-[10px] font-bold uppercase tracking-[2px] text-[#168BEB] dark:text-[#7DD3FC]">
          <Sparkles size={13} />
          {page.eyebrow}
        </p>
        <h1 className="font-display text-3xl font-extrabold tracking-tight text-[var(--text-primary)] sm:text-4xl">
          {page.title}
          <span className="text-[#168BEB]">.</span>
        </h1>
        <p className="mt-2 max-w-xl text-sm leading-relaxed text-[var(--text-secondary)]">
          {page.description}
        </p>
      </section>

      <section className="mb-8 overflow-hidden rounded-3xl bg-[#123B70] p-7 text-white sm:p-9 dark:bg-[#10243D]">
        <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-center">
          <div className="flex items-center gap-4">
            <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-white/10 text-[#7DD3FC]">
              <Icon size={27} />
            </div>
            <div>
              <p className="font-display text-xl font-extrabold">
                {page.title}
              </p>
              <p className="mt-1 text-xs text-blue-100">
                Your IELTSMate workspace
              </p>
            </div>
          </div>
          <span className="w-fit rounded-full border border-white/20 bg-white/10 px-3 py-2 text-[10px] font-bold uppercase tracking-wider text-[#7DD3FC]">
            Coming soon
          </span>
        </div>

        <p className="mt-7 max-w-xl text-sm leading-relaxed text-blue-100">
          Your learning experience is being prepared. This workspace is the
          foundation for your upcoming lessons, practice tools and progress tracking.
        </p>
        <div className="mt-5 flex items-center gap-2 text-xs font-semibold text-[#7DD3FC]">
          <Construction size={15} />
          Workspace setup in progress
        </div>
      </section>

      <section>
        <div className="mb-5 flex items-center justify-between">
          <div>
            <p className="text-[10px] font-bold uppercase tracking-[2px] text-[#168BEB] dark:text-[#7DD3FC]">
              YOUR WORKSPACE
            </p>
            <h2 className="mt-1 font-display text-xl font-extrabold text-[var(--text-primary)]">
              Explore your workspace
            </h2>
          </div>
          <span className="rounded-full bg-[var(--surface-secondary)] px-3 py-1.5 text-[9px] font-bold uppercase tracking-wider text-[var(--text-muted)]">
            Coming next
          </span>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          {page.cards.map(([title, description], index) => (
            <article
              key={title}
              className={`${cardClass} p-5 transition hover:-translate-y-1 hover:border-[#168BEB] hover:shadow-lg hover:shadow-blue-500/5`}
            >
              <div className="mb-5 flex items-center justify-between">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[var(--accent-soft)] text-[#168BEB] dark:text-[#7DD3FC]">
                  <Icon size={19} />
                </span>
                <span className="text-[10px] font-semibold text-[var(--text-muted)]">
                  0{index + 1}
                </span>
              </div>
              <h3 className="font-display text-base font-extrabold text-[var(--text-primary)]">
                {title}
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-[var(--text-secondary)]">
                {description}
              </p>
            </article>
          ))}
        </div>
      </section>

      <footer className="mt-10 border-t border-[var(--border-color)] py-6 text-[10px] text-[var(--text-muted)]">
        IELTSMate · Your learning space
      </footer>
    </div>
  );
}

function WorkspaceLayout() {
  return (
    <div className="min-h-screen bg-[var(--app-bg)] text-[var(--text-primary)]">
      <AppSidebar />
      <main className="min-h-screen lg:ml-[250px]">
        <Outlet />
      </main>
    </div>
  );
}

function SkillPracticeRoute() {\n  const { pathname } = useLocation();\n  const initialSkill = pathname === "/speaking" ? "Speaking" : "Listening";\n  return (\n    <>\n      <header className="sticky top-0 z-10 flex h-[76px] items-center justify-between border-b border-[var(--border-color)] bg-[var(--app-bg)]/90 px-5 backdrop-blur-xl sm:px-9">\n        <div><p className="text-[11px] text-[var(--text-muted)]">IELTSMate workspace</p><p className="mt-1 text-sm font-bold text-[var(--text-primary)]">Practice & learning</p></div>\n        <NavLink to="/" className="text-xs font-semibold text-[var(--text-secondary)] hover:text-[#168BEB]">Overview →</NavLink>\n      </header>\n      <IELTSPractice initialSkill={initialSkill} />\n    </>\n  );\n}\n\nfunction WorkspaceRoute({ page }) {
  return (
    <>
      <header className="sticky top-0 z-10 flex h-[76px] items-center justify-between border-b border-[var(--border-color)] bg-[var(--app-bg)]/90 px-5 backdrop-blur-xl sm:px-9">
        <div>
          <p className="text-[11px] text-[var(--text-muted)]">
            IELTSMate workspace
          </p>
          <p className="mt-1 text-sm font-bold text-[var(--text-primary)]">
            {page.title}
          </p>
        </div>
        <NavLink
          to="/"
          className="flex items-center gap-2 text-xs font-semibold text-[var(--text-secondary)] transition hover:text-[#168BEB]"
        >
          Overview <ArrowRight size={14} />
        </NavLink>
      </header>
      <WorkspacePage page={page} />
    </>
  );
}

function NotFound() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-[var(--app-bg)] px-5 text-center">
      <h1 className="font-display text-6xl font-extrabold text-[var(--text-primary)]">
        404
      </h1>
      <p className="mt-3 text-sm text-[var(--text-secondary)]">
        This page doesn't exist.
      </p>
      <NavLink
        to="/"
        className="mt-6 flex items-center gap-2 rounded-xl bg-[#168BEB] px-5 py-3 text-xs font-bold text-white transition hover:bg-[#0876CE]"
      >
        <ArrowLeft size={15} />
        Back to overview
      </NavLink>
    </div>
  );
}

export default function App() {
  return (
    <Routes>
      <Route element={<PublicRoute />}>
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />
        <Route path="/reset-password" element={<ResetPassword />} />
      </Route>

      <Route element={<ProtectedRoute />}>
        <Route element={<WorkspaceLayout />}>
          <Route path="/" element={<Dashboard />} />

          <Route path="/learning" element={<SkillPracticeRoute />} />\n          <Route path="/practice" element={<SkillPracticeRoute />} />\n          <Route path="/speaking" element={<SkillPracticeRoute />} />\n\n          {Object.entries(pageContent).filter(([path]) => path === "/achievements" || path === "/planner").map(([path, page]) => (
            <Route
              key={path}
              path={path}
              element={<WorkspaceRoute page={page} />}
            />
          ))}
        </Route>
      </Route>

      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}

