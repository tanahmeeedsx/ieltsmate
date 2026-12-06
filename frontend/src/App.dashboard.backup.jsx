
import {
  ArrowRight, ArrowUpRight, AudioLines, BookOpen, BrainCircuit,
  CalendarDays, Clock3, Flame, Headphones, LayoutDashboard,
  Mic2, MoreHorizontal, PenLine, Play, Plus, Search, Sparkles,
  Target, TrendingUp, Trophy
} from "lucide-react";
import { NavLink, useNavigate } from "react-router-dom";

const navigation = [
  { name: "Overview", icon: LayoutDashboard, path: "/" },
  { name: "My learning", icon: BookOpen, path: "/learning" },
  { name: "Practice tests", icon: Target, path: "/practice" },
  { name: "AI speaking", icon: AudioLines, path: "/speaking" },
  { name: "Achievements", icon: Trophy, path: "/achievements" },
  { name: "Study planner", icon: CalendarDays, path: "/planner" },
];

const skills = [
  { name: "Listening", score: "7.5", progress: 76, lessons: "18 / 24 lessons", change: "+0.5", icon: Headphones, path: "/learning" },
  { name: "Reading", score: "7.0", progress: 68, lessons: "16 / 24 lessons", change: "+0.5", icon: BookOpen, path: "/learning" },
  { name: "Writing", score: "6.5", progress: 54, lessons: "13 / 24 lessons", change: "+1.0", icon: PenLine, path: "/learning" },
  { name: "Speaking", score: "7.0", progress: 71, lessons: "17 / 24 lessons", change: "+0.5", icon: Mic2, path: "/speaking" },
];

const week = [
  { day: "M", height: 48 },
  { day: "T", height: 76 },
  { day: "W", height: 58 },
  { day: "T", height: 90 },
  { day: "F", height: 65 },
  { day: "S", height: 35 },
  { day: "S", height: 18 },
];

const cardClass = "rounded-2xl border border-[var(--border-color)] bg-[var(--surface)]";
const primaryButton = "inline-flex items-center justify-center gap-2 rounded-xl bg-[#168BEB] px-4 py-3 text-xs font-bold text-white transition hover:bg-[#0876CE] dark:bg-[#168BEB] dark:hover:bg-[#38BDF8] dark:hover:text-[#081629]";

function Sidebar() {
  return (
    <aside className="fixed inset-y-0 left-0 z-20 hidden w-[250px] flex-col border-r border-[var(--border-color)] bg-[var(--surface)] px-5 py-7 lg:flex">
      <NavLink to="/" className="mb-12 flex items-center gap-3 px-2">
        <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#168BEB] text-white">
          <AudioLines size={23} />
        </div>
        <div>
          <p className="font-display text-xl font-extrabold tracking-tight">ieltsmate<span className="text-[#168BEB]">.</span></p>
          <p className="text-[10px] font-semibold uppercase tracking-widest text-muted">Your learning space</p>
        </div>
      </NavLink>

      <p className="mb-3 px-3 text-[10px] font-bold uppercase tracking-[2px] text-muted">Workspace</p>

      <nav className="space-y-1">
        {navigation.map(({ name, icon: Icon, path }) => (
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
            {name}
          </NavLink>
        ))}
      </nav>

      <div className="mt-auto rounded-2xl bg-[#123B70] p-4 text-white dark:bg-[#193858]">
        <Sparkles size={21} className="mb-4 text-[#7DD3FC]" />
        <p className="font-display text-sm font-bold">A little progress every day.</p>
        <p className="mt-2 text-[11px] leading-relaxed text-blue-100">Your future band score is built one session at a time.</p>
        <div className="mt-4 h-1.5 overflow-hidden rounded-full bg-white/20">
          <div className="h-full w-[72%] rounded-full bg-[#38BDF8]" />
        </div>
      </div>
    </aside>
  );
}

function SkillCard({ skill }) {
  const Icon = skill.icon;
  const navigate = useNavigate();

  return (
    <button
      type="button"
      onClick={() => navigate(skill.path)}
      className={`${cardClass} group w-full p-5 text-left transition hover:-translate-y-1 hover:border-[#168BEB] hover:shadow-lg hover:shadow-blue-500/5`}
    >
      <div className="flex items-start justify-between">
        <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[var(--accent-soft)] text-[#168BEB] dark:text-[#7DD3FC]">
          <Icon size={21} />
        </div>
        <span className="flex items-center gap-1 rounded-full bg-[var(--accent-soft)] px-2.5 py-1 text-[10px] font-bold text-[#0876CE] dark:text-[#7DD3FC]">
          <ArrowUpRight size={12} /> {skill.change}
        </span>
      </div>

      <div className="mt-5 flex items-end justify-between gap-2">
        <div>
          <h3 className="font-display text-base font-extrabold">{skill.name}</h3>
          <p className="mt-1 text-[11px] text-muted">Your current progress</p>
        </div>
        <p className="font-display text-3xl font-extrabold">
          {skill.score}<span className="text-xs font-medium text-muted"> / 9</span>
        </p>
      </div>

      <div className="mt-5 h-2 overflow-hidden rounded-full bg-[var(--surface-secondary)]">
        <div className="h-full rounded-full bg-[#168BEB] transition-all" style={{ width: `${skill.progress}%` }} />
      </div>
      <div className="mt-3 flex justify-between text-[10px] text-muted">
        <span>{skill.lessons}</span><span>{skill.progress}%</span>
      </div>
    </button>
  );
}

export default function Dashboard() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-paper text-ink">
      <Sidebar />

      <main className="min-h-screen lg:ml-[250px]">
        <header className="sticky top-0 z-10 flex h-[76px] items-center justify-between border-b border-[var(--border-color)] bg-[var(--app-bg)]/90 px-5 backdrop-blur-xl sm:px-8">
          <div>
            <p className="text-[11px] text-muted">Your IELTSMate workspace</p>
            <p className="mt-1 text-sm font-bold">Your learning dashboard</p>
          </div>
          <div className="flex items-center gap-3">
            <button onClick={() => navigate("/practice")} className="hidden items-center gap-2 rounded-xl border border-[var(--border-color)] bg-[var(--surface)] px-3 py-2.5 text-xs font-semibold sm:flex">
              <Search size={15} /> Explore practice
            </button>
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#168BEB] text-sm font-bold text-white">T</div>
          </div>
        </header>

        <div className="mx-auto max-w-[1440px] px-5 py-8 sm:px-8 xl:px-11">
          <section className="mb-8 flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
            <div>
              <p className="mb-2 flex items-center gap-2 text-[11px] font-bold uppercase tracking-[2px] text-[#168BEB] dark:text-[#7DD3FC]">
                <Sparkles size={14} /> YOUR PERSONAL IELTS SPACE
              </p>
              <h1 className="font-display text-3xl font-extrabold tracking-tight sm:text-4xl">
                Hey, Tomal<span className="text-[#168BEB]">.</span>
              </h1>
              <p className="mt-2 text-sm text-muted">Small steps today. A bigger score tomorrow.</p>
            </div>
            <button onClick={() => navigate("/practice")} className={primaryButton}>
              <Plus size={16} /> New practice session
            </button>
          </section>

          <section className="grid gap-5 xl:grid-cols-[1.65fr_1fr]">
            <div className="relative min-h-[260px] overflow-hidden rounded-3xl bg-[#123B70] p-7 text-white sm:p-9 dark:bg-[#10243D]">
              <div className="absolute -right-20 -top-24 h-80 w-80 rounded-full border border-white/10" />
              <div className="absolute -right-8 -top-12 h-60 w-60 rounded-full border border-white/10" />
              <div className="relative flex h-full flex-col justify-between gap-8">
                <div className="flex items-center justify-between">
                  <span className="rounded-full border border-white/20 bg-white/10 px-3 py-1.5 text-[10px] font-bold uppercase tracking-widest text-[#7DD3FC]">Your north star</span>
                  <Target size={22} className="text-white/60" />
                </div>
                <div className="flex flex-col justify-between gap-7 sm:flex-row sm:items-end">
                  <div>
                    <p className="text-xs text-blue-100">Your target IELTS band</p>
                    <div className="mt-1 flex items-baseline gap-3">
                      <span className="font-display text-7xl font-extrabold tracking-tight text-[#7DD3FC]">8.0</span>
                      <span className="text-xs text-white/60">/ 9.0</span>
                    </div>
                    <p className="mt-3 max-w-xs text-xs leading-relaxed text-blue-100">Every practice session takes you one step closer to your goal.</p>
                  </div>
                  <div className="rounded-2xl border border-white/15 bg-white/10 p-4 sm:min-w-[155px]">
                    <div className="flex items-center gap-2 text-[10px] font-semibold text-blue-100"><TrendingUp size={13} /> CURRENT ESTIMATE</div>
                    <p className="mt-2 font-display text-3xl font-extrabold">7.0</p>
                    <p className="mt-2 text-[10px] font-semibold text-[#7DD3FC]">On your way</p>
                  </div>
                </div>
              </div>
            </div>

            <div className={`${cardClass} flex flex-col justify-between p-6`}>
              <div className="flex items-center justify-between">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-orange-100 text-orange-600 dark:bg-orange-500/15 dark:text-orange-300">
                  <Flame size={21} />
                </div>
                <MoreHorizontal size={20} className="text-muted" />
              </div>
              <div className="mt-6">
                <p className="font-display text-4xl font-extrabold">12 <span className="text-base font-semibold text-muted">days</span></p>
                <h3 className="mt-1 font-display text-base font-bold">You're building a habit.</h3>
                <p className="mt-1 text-xs text-muted">Your current learning streak</p>
              </div>
              <div className="mt-6 flex items-end justify-between gap-2">
                {week.map((item, index) => (
                  <div key={index} className="flex flex-1 flex-col items-center gap-2">
                    <div className="flex h-12 w-full items-end justify-center">
                      <div className={`w-full max-w-[22px] rounded-t-md ${index < 5 ? "bg-[#168BEB]" : "bg-[var(--surface-secondary)]"}`} style={{ height: `${item.height}%` }} />
                    </div>
                    <span className="text-[9px] font-semibold text-muted">{item.day}</span>
                  </div>
                ))}
              </div>
            </div>
          </section>

          <section className="mt-9">
            <div className="mb-5">
              <p className="text-[10px] font-bold uppercase tracking-[2px] text-[#168BEB] dark:text-[#7DD3FC]">THE FOUR PILLARS</p>
              <h2 className="mt-1 font-display text-xl font-extrabold">Your skill breakdown</h2>
            </div>
            <div className="grid gap-4 sm:grid-cols-2 2xl:grid-cols-4">
              {skills.map(skill => <SkillCard key={skill.name} skill={skill} />)}
            </div>
          </section>

          <section className="mt-9 grid gap-5 xl:grid-cols-[1.4fr_1fr]">
            <div className={`${cardClass} p-6 sm:p-7`}>
              <p className="text-[10px] font-bold uppercase tracking-[2px] text-[#168BEB] dark:text-[#7DD3FC]">PICK UP WHERE YOU LEFT OFF</p>
              <h2 className="mt-1 font-display text-xl font-extrabold">Continue learning</h2>
              <div className="mt-6 flex flex-col gap-5 sm:flex-row sm:items-center">
                <div className="flex h-28 w-full shrink-0 items-center justify-center rounded-2xl bg-[var(--accent-soft)] text-[#168BEB] dark:text-[#7DD3FC] sm:w-32">
                  <Headphones size={38} />
                </div>
                <div className="flex-1">
                  <span className="rounded-full bg-[var(--accent-soft)] px-2.5 py-1 text-[9px] font-bold uppercase tracking-wider text-[#0876CE] dark:text-[#7DD3FC]">Listening · Section 3</span>
                  <h3 className="mt-3 font-display text-base font-extrabold">Academic conversation practice</h3>
                  <p className="mt-1 text-xs text-muted">12 questions · Approximately 15 minutes</p>
                  <div className="mt-4 flex flex-wrap items-center gap-4">
                    <button onClick={() => navigate("/practice")} className={primaryButton}><Play size={13} fill="currentColor" /> Open practice tests</button>
                    <span className="flex items-center gap-1 text-[10px] text-muted"><Clock3 size={12} /> 8 min left</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="relative overflow-hidden rounded-3xl bg-[#DCEEFF] p-6 dark:bg-[#193858] sm:p-7">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white text-[#168BEB] dark:bg-[#10243D] dark:text-[#7DD3FC]">
                <BrainCircuit size={21} />
              </div>
              <p className="mt-5 text-[10px] font-bold uppercase tracking-[2px] text-[#0876CE] dark:text-[#7DD3FC]">YOUR AI LEARNING COMPANION</p>
              <h2 className="mt-2 max-w-xs font-display text-2xl font-extrabold leading-tight">Meet the smarter way to prepare.</h2>
              <p className="mt-2 text-xs leading-relaxed text-[#31577F] dark:text-[#C0D9F0]">Get feedback, improve your answers and discover what is holding your band score back.</p>
              <button onClick={() => navigate("/speaking")} className="mt-5 inline-flex items-center gap-2 rounded-xl bg-[#123B70] px-4 py-3 text-[11px] font-bold text-white transition hover:bg-[#168BEB] dark:bg-[#081629]">
                Explore AI speaking <ArrowRight size={14} />
              </button>
            </div>
          </section>

          <footer className="mt-10 flex flex-col justify-between gap-2 border-t border-[var(--border-color)] py-6 text-[10px] text-muted sm:flex-row">
            <p>© 2026 IELTSMate. Built for your next big milestone.</p>
            <p className="flex items-center gap-1">Made for focused learning <Sparkles size={11} /></p>
          </footer>
        </div>
      </main>

      <div className="fixed bottom-5 right-5 z-30 lg:hidden">
        <button onClick={() => navigate("/learning")} aria-label="Open learning" className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#168BEB] text-white shadow-xl">
          <LayoutDashboard size={21} />
        </button>
      </div>
    </div>
  );
}

