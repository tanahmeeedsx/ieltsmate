
import {
  ArrowRight,
  ArrowUpRight,
  AudioLines,
  BookOpen,
  BrainCircuit,
  CalendarDays,
  Clock3,
  Flame,
  Headphones,
  LayoutDashboard,
  Mic2,
  MoreHorizontal,
  PenLine,
  Play,
  Plus,
  Search,
  Settings2,
  Sparkles,
  Target,
  TrendingUp,
  Trophy,
} from "lucide-react";

import { NavLink, useNavigate } from "react-router-dom";

const skills = [
  {
    name: "Listening",
    subtitle: "Understand every word",
    score: "7.5",
    progress: 76,
    color: "bg-[#B8F28B]",
    icon: Headphones,
    lessons: "18 / 24 lessons",
    change: "+0.5",
    path: "/learning",
  },
  {
    name: "Reading",
    subtitle: "Read between the lines",
    score: "7.0",
    progress: 68,
    color: "bg-[#B9D9FF]",
    icon: BookOpen,
    lessons: "16 / 24 lessons",
    change: "+0.5",
    path: "/learning",
  },
  {
    name: "Writing",
    subtitle: "Write with confidence",
    score: "6.5",
    progress: 54,
    color: "bg-[#FFD6A5]",
    icon: PenLine,
    lessons: "13 / 24 lessons",
    change: "+1.0",
    path: "/learning",
  },
  {
    name: "Speaking",
    subtitle: "Speak naturally",
    score: "7.0",
    progress: 71,
    color: "bg-[#E2D4FF]",
    icon: Mic2,
    lessons: "17 / 24 lessons",
    change: "+0.5",
    path: "/speaking",
  },
];

const week = [
  { day: "M", height: 48, active: true },
  { day: "T", height: 76, active: true },
  { day: "W", height: 58, active: true },
  { day: "T", height: 90, active: true },
  { day: "F", height: 65, active: true },
  { day: "S", height: 35, active: false },
  { day: "S", height: 18, active: false },
];

function Sidebar() {
  const navItems = [
    { name: "Overview", icon: LayoutDashboard, path: "/" },
    { name: "My learning", icon: BookOpen, path: "/learning" },
    { name: "Practice tests", icon: Target, path: "/practice" },
    { name: "AI speaking", icon: AudioLines, path: "/speaking" },
  ];

  const navClass = ({ isActive }) =>
    isActive
      ? "flex w-full items-center gap-3 rounded-xl bg-[#101C25] px-3 py-3 text-left text-[13px] font-semibold !text-white shadow-lg shadow-ink/10 transition"
      : "flex w-full items-center gap-3 rounded-xl px-3 py-3 text-left text-[13px] font-semibold !text-[#45564F] transition hover:!bg-[#F0F3EC] hover:!text-[#192832] dark:!text-[#A5B5AE] dark:hover:!bg-white/5";

  return (
    <aside className="fixed inset-y-0 left-0 z-20 hidden w-[250px] flex-col border-r border-[#E4E8DF] bg-[#FBFCF8] px-6 py-7 dark:border-white/10 dark:bg-[#192832] lg:flex">
      <NavLink to="/" className="mb-12 flex items-center gap-3">
        <div className="flex h-10 w-10 items-center justify-center rounded-[14px] bg-ink text-mint">
          <AudioLines size={22} strokeWidth={2.5} />
        </div>

        <div>
          <p className="font-display text-[19px] font-extrabold tracking-tight text-[#192832] dark:text-white">
            ieltsmate<span className="text-[#83C95B]">.</span>
          </p>
          <p className="text-[10px] font-semibold uppercase tracking-[2px] text-[#68766F] dark:text-[#9AA5A0]">
            Your learning space
          </p>
        </div>
      </NavLink>

      <p className="mb-4 px-3 text-[10px] font-bold uppercase tracking-[2px] text-[#68766F] dark:text-[#9AA5A0]">
        Workspace
      </p>

      <nav className="space-y-1">
        {navItems.map(({ name, icon: Icon, path }) => (
          <NavLink
            key={path}
            to={path}
            end={path === "/"}
            className={navClass}
          >
            {({ isActive }) => (
              <>
                <Icon size={18} />
                <span>{name}</span>
                {isActive && (
                  <span className="ml-auto h-1.5 w-1.5 rounded-full bg-mint" />
                )}
              </>
            )}
          </NavLink>
        ))}
      </nav>

      <p className="mb-4 mt-10 px-3 text-[10px] font-bold uppercase tracking-[2px] text-[#68766F] dark:text-[#9AA5A0]">
        Personal
      </p>

      <nav className="space-y-1">
        <NavLink to="/achievements" className={navClass}>
          <Trophy size={18} />
          <span>Achievements</span>
        </NavLink>

        <NavLink to="/planner" className={navClass}>
          <CalendarDays size={18} />
          <span>Study planner</span>
        </NavLink>
      </nav>

      <div className="mt-auto">
        <div className="relative overflow-hidden rounded-2xl bg-ink p-4 text-white">
          <div className="absolute -right-8 -top-8 h-24 w-24 rounded-full border-[14px] border-mint/10" />
          <Sparkles className="mb-4 text-mint" size={20} />

          <p className="font-display text-sm font-bold text-white">
            A little progress every day.
          </p>

          <p className="mt-1 text-[11px] leading-relaxed text-white/70">
            Your future band score is built one session at a time.
          </p>

          <div className="mt-4 h-1.5 overflow-hidden rounded-full bg-white/10">
            <div className="h-full w-[72%] rounded-full bg-mint" />
          </div>

          <p className="mt-2 text-[10px] text-white/70">
            Your journey is in motion.
          </p>
        </div>

        <button
          type="button"
          onClick={() => window.dispatchEvent(new CustomEvent("open-settings"))}
          className="mt-5 flex w-full items-center gap-3 rounded-xl px-3 py-3 text-left text-[13px] font-semibold !text-[#45564F] transition hover:!bg-[#F0F3EC] hover:!text-[#192832] dark:!text-[#A5B5AE] dark:hover:!bg-white/5"
        >
          <Settings2 size={18} />
          Settings
        </button>
      </div>
    </aside>
  );
}

function SkillCard({ skill, onClick }) {
  const Icon = skill.icon;

  return (
    <button
      type="button"
      onClick={onClick}
      className="group w-full rounded-[20px] border border-[#E7EAE2] bg-white p-5 text-left transition duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-ink/[0.04] dark:border-white/10 dark:bg-[#192832]"
    >
      <div className="flex items-start justify-between">
        <div className={`flex h-11 w-11 items-center justify-center rounded-[14px] ${skill.color}`}>
          <Icon size={20} className="text-ink" />
        </div>

        <span className="flex items-center gap-1 rounded-full bg-[#F0F7EC] px-2.5 py-1 text-[10px] font-bold text-[#5D9D3E]">
          <ArrowUpRight size={12} />
          {skill.change}
        </span>
      </div>

      <div className="mt-5 flex items-end justify-between">
        <div>
          <h3 className="font-display text-[16px] font-extrabold">
            {skill.name}
          </h3>
          <p className="mt-1 text-[11px] text-muted">{skill.subtitle}</p>
        </div>

        <p className="font-display text-[27px] font-extrabold tracking-tight">
          {skill.score}
          <span className="text-[11px] font-medium text-muted"> / 9</span>
        </p>
      </div>

      <div className="mt-5 h-[6px] overflow-hidden rounded-full bg-[#F0F1EC] dark:bg-white/10">
        <div
          className="h-full rounded-full bg-ink transition-all duration-700 dark:bg-mint"
          style={{ width: `${skill.progress}%` }}
        />
      </div>

      <div className="mt-3 flex items-center justify-between text-[10px] font-medium text-muted">
        <span>{skill.lessons}</span>
        <span>{skill.progress}%</span>
      </div>
    </button>
  );
}

function App() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-paper text-ink">
      <Sidebar />

      <main className="min-h-screen lg:ml-[250px]">
        <header className="sticky top-0 z-10 flex h-[76px] items-center justify-between border-b border-[#E7EAE2] bg-paper/90 px-5 backdrop-blur-xl sm:px-8 xl:px-11 dark:border-white/10">
          <div>
            <p className="text-[11px] font-medium text-muted">
              Your IELTSMate workspace
            </p>
            <p className="mt-0.5 font-display text-sm font-extrabold">
              Your learning dashboard
            </p>
          </div>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => navigate("/practice")}
              className="hidden h-10 items-center gap-2 rounded-xl border border-[#E4E8DF] bg-white px-3 text-xs text-muted transition hover:border-ink sm:flex dark:border-white/10 dark:bg-[#192832]"
            >
              <Search size={15} />
              Explore practice
              <span className="ml-2 rounded bg-[#F1F2EC] px-1.5 py-0.5 text-[9px]">
                →
              </span>
            </button>

            <button
              type="button"
              onClick={() => navigate("/learning")}
              aria-label="Open learning"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-[#E4E8DF] bg-white text-sm font-bold dark:border-white/10 dark:bg-[#192832]"
            >
              T
            </button>
          </div>
        </header>

        <div className="mx-auto max-w-[1440px] px-5 py-8 sm:px-8 xl:px-11">
          <section className="mb-8 flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
            <div>
              <p className="mb-2 flex items-center gap-2 text-[11px] font-bold uppercase tracking-[2px] text-[#79A65C]">
                <Sparkles size={13} />
                YOUR PERSONAL IELTS SPACE
              </p>

              <h1 className="font-display text-[30px] font-extrabold tracking-[-1.5px] sm:text-[38px]">
                Hey, Tomal<span className="text-[#91C96D]">.</span>
              </h1>

              <p className="mt-2 text-[13px] text-muted">
                Small steps today. A bigger score tomorrow.
              </p>
            </div>

            <button
              type="button"
              onClick={() => navigate("/practice")}
              className="flex h-11 items-center justify-center gap-2 self-start rounded-xl bg-ink px-5 text-xs font-bold text-white shadow-lg shadow-ink/10 transition hover:bg-[#263D49] sm:self-auto"
            >
              <Plus size={16} />
              New practice session
            </button>
          </section>

          <section className="grid gap-5 xl:grid-cols-[1.65fr_1fr]">
            <div className="relative min-h-[260px] overflow-hidden rounded-[26px] bg-ink p-7 text-white sm:p-9">
              <div className="absolute -right-20 -top-28 h-[340px] w-[340px] rounded-full border border-white/[0.07]" />
              <div className="absolute -right-8 -top-16 h-[250px] w-[250px] rounded-full border border-white/[0.07]" />
              <div className="absolute -bottom-28 right-[20%] h-64 w-64 rounded-full bg-mint/[0.06] blur-3xl" />

              <div className="relative z-[1] flex h-full flex-col justify-between gap-8">
                <div className="flex items-center justify-between">
                  <span className="rounded-full border border-white/15 bg-white/[0.07] px-3 py-1.5 text-[10px] font-bold uppercase tracking-[1.5px] text-mint">
                    Your north star
                  </span>
                  <Target size={21} className="text-white/50" />
                </div>

                <div className="flex flex-col justify-between gap-7 sm:flex-row sm:items-end">
                  <div>
                    <p className="text-[12px] font-medium text-white/50">
                      Your target IELTS band
                    </p>

                    <div className="mt-1 flex items-baseline gap-3">
                      <span className="font-display text-[76px] font-extrabold leading-none tracking-[-5px] text-mint">
                        8.0
                      </span>
                      <span className="text-xs text-white/40">/ 9.0</span>
                    </div>

                    <p className="mt-3 max-w-[310px] text-xs leading-relaxed text-white/55">
                      Every practice session takes you one step closer to your goal.
                    </p>
                  </div>

                  <div className="rounded-2xl border border-white/10 bg-white/[0.06] p-4 sm:min-w-[155px]">
                    <div className="flex items-center gap-2 text-[10px] font-semibold text-white/50">
                      <TrendingUp size={13} className="text-mint" />
                      CURRENT ESTIMATE
                    </div>

                    <p className="mt-2 font-display text-[32px] font-extrabold">
                      7.0
                    </p>

                    <div className="mt-2 flex items-center gap-1 text-[10px] font-semibold text-mint">
                      <ArrowUpRight size={13} />
                      On your way
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="flex flex-col justify-between rounded-[26px] border border-[#E7EAE2] bg-white p-6 dark:border-white/10 dark:bg-[#192832]">
              <div className="flex items-center justify-between">
                <div className="flex h-10 w-10 items-center justify-center rounded-[13px] bg-[#FFF1D9]">
                  <Flame size={20} className="text-[#D88A31]" />
                </div>
                <MoreHorizontal size={20} className="text-muted" />
              </div>

              <div className="mt-6">
                <p className="font-display text-[45px] font-extrabold tracking-[-2px]">
                  12 <span className="text-[17px] text-muted">days</span>
                </p>

                <h3 className="mt-1 font-display text-[15px] font-extrabold">
                  You're building a habit.
                </h3>

                <p className="mt-1 text-[11px] text-muted">
                  Your current learning streak
                </p>
              </div>

              <div className="mt-6 flex items-end justify-between gap-2">
                {week.map((item, index) => (
                  <div key={index} className="flex flex-1 flex-col items-center gap-2">
                    <div className="flex h-12 w-full items-end justify-center">
                      <div
                        className={`w-full max-w-[22px] rounded-t-md ${
                          item.active
                            ? "bg-[#B8F28B]"
                            : "bg-[#EDF0E9] dark:bg-white/10"
                        }`}
                        style={{ height: `${item.height}%` }}
                      />
                    </div>

                    <span className="text-[9px] font-semibold text-muted">
                      {item.day}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </section>

          <section className="mt-9">
            <div className="mb-5 flex items-end justify-between">
              <div>
                <p className="text-[10px] font-bold uppercase tracking-[2px] text-[#86A873]">
                  THE FOUR PILLARS
                </p>

                <h2 className="mt-1 font-display text-[21px] font-extrabold tracking-tight">
                  Your skill breakdown
                </h2>
              </div>

              <button
                type="button"
                onClick={() => navigate("/achievements")}
                className="hidden items-center gap-1 text-[11px] font-bold text-muted transition hover:text-ink sm:flex"
              >
                Detailed analytics <ArrowRight size={14} />
              </button>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 2xl:grid-cols-4">
              {skills.map((skill) => (
                <SkillCard
                  key={skill.name}
                  skill={skill}
                  onClick={() => navigate(skill.path)}
                />
              ))}
            </div>
          </section>

          <section className="mt-9 grid gap-5 xl:grid-cols-[1.4fr_1fr]">
            <div className="overflow-hidden rounded-[24px] border border-[#E7EAE2] bg-white p-6 sm:p-7 dark:border-white/10 dark:bg-[#192832]">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-[2px] text-[#86A873]">
                    PICK UP WHERE YOU LEFT OFF
                  </p>

                  <h2 className="mt-1 font-display text-[19px] font-extrabold">
                    Continue learning
                  </h2>
                </div>

                <button
                  type="button"
                  onClick={() => navigate("/learning")}
                  aria-label="Open learning"
                  className="rounded-full border border-[#E7EAE2] p-2 text-muted hover:text-ink"
                >
                  <MoreHorizontal size={18} />
                </button>
              </div>

              <div className="mt-6 flex flex-col gap-5 sm:flex-row sm:items-center">
                <div className="flex h-[110px] w-full shrink-0 items-center justify-center overflow-hidden rounded-2xl bg-[#EAF1E5] sm:w-[130px]">
                  <div className="relative flex h-16 w-16 items-center justify-center rounded-full border border-[#A7C994]">
                    <Headphones size={29} className="text-ink" />
                    <div className="absolute -right-1 -top-1 h-4 w-4 rounded-full border-2 border-[#EAF1E5] bg-mint" />
                  </div>
                </div>

                <div className="flex-1">
                  <span className="rounded-full bg-[#F0F7EC] px-2.5 py-1 text-[9px] font-bold uppercase tracking-wider text-[#67934D]">
                    Listening · Section 3
                  </span>

                  <h3 className="mt-3 font-display text-[16px] font-extrabold">
                    Academic conversation practice
                  </h3>

                  <p className="mt-1 text-[11px] text-muted">
                    12 questions · Approximately 15 minutes
                  </p>

                  <div className="mt-4 flex flex-wrap items-center gap-4">
                    <button
                      type="button"
                      onClick={() => navigate("/practice")}
                      className="flex items-center gap-2 rounded-xl bg-ink px-4 py-2.5 text-[11px] font-bold text-white transition hover:bg-[#263D49]"
                    >
                      <Play size={13} fill="currentColor" />
                      Open practice tests
                    </button>

                    <span className="flex items-center gap-1 text-[10px] text-muted">
                      <Clock3 size={12} />
                      8 min left
                    </span>
                  </div>
                </div>
              </div>
            </div>

            <div className="relative overflow-hidden rounded-[24px] bg-[#E7F2DE] p-6 sm:p-7">
              <div className="absolute -right-12 -top-12 h-40 w-40 rounded-full border-[22px] border-white/30" />

              <div className="relative">
                <div className="flex h-10 w-10 items-center justify-center rounded-[13px] bg-white/80">
                  <BrainCircuit size={21} className="text-ink" />
                </div>

                <p className="mt-5 text-[10px] font-bold uppercase tracking-[2px] text-[#65844F]">
                  YOUR AI LEARNING COMPANION
                </p>

                <h2 className="mt-2 max-w-[280px] font-display text-[23px] font-extrabold leading-tight tracking-tight">
                  Meet the smarter way to prepare.
                </h2>

                <p className="mt-2 max-w-[300px] text-[11px] leading-relaxed text-[#64755B]">
                  Get feedback, improve your answers and discover what is holding your band score back.
                </p>

                <button
                  type="button"
                  onClick={() => navigate("/speaking")}
                  className="mt-5 flex items-center gap-2 rounded-xl bg-ink px-4 py-3 text-[11px] font-bold text-white transition hover:bg-[#263D49]"
                >
                  Explore AI speaking <ArrowRight size={14} />
                </button>
              </div>
            </div>
          </section>

          <footer className="mt-10 flex flex-col justify-between gap-2 border-t border-[#E4E8DF] py-6 text-[10px] text-muted sm:flex-row">
            <p>© 2026 IELTSMate. Built for your next big milestone.</p>
            <p className="flex items-center gap-1">
              Made for focused learning <Sparkles size={11} />
            </p>
          </footer>
        </div>
      </main>

      <div className="fixed bottom-5 right-5 z-30 lg:hidden">
        <button
          type="button"
          onClick={() => navigate("/learning")}
          aria-label="Open learning"
          className="flex h-12 w-12 items-center justify-center rounded-2xl bg-ink text-mint shadow-xl"
        >
          <LayoutDashboard size={21} />
        </button>
      </div>
    </div>
  );
}

export default App;

