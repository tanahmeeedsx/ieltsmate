import { useEffect, useMemo, useState } from "react";
import { useAuth } from "../context/AuthContext";
import { evaluateSubmission } from "../services/evaluation";
import AIEvaluationResult from "../components/AIEvaluationResult";
import { Headphones, BookOpen, PenLine, Mic2, CheckCircle2, Clock3, Volume2, RotateCcw, Save, History, Target } from "lucide-react";

const STORAGE_KEY = "ieltsmate_practice_v1";
const skills = ["Listening", "Reading", "Writing", "Speaking"];

const listeningSet = {
  title: "Campus sustainability project",
  transcript: "Good morning. Today I want to tell you about our campus sustainability project. The first activity is a recycling survey, which will take place in the library on Tuesday. Volunteers should arrive at 9:30 am and bring a student identification card. The second activity is a tree-planting session on Friday. We will meet beside the sports centre. Gloves and tools will be provided, but please bring a bottle of water. If you have questions, contact the student office before Wednesday.",
  questions: [
    { q: "Where will the recycling survey take place?", options: ["The library", "The sports centre", "The student office"], answer: 0 },
    { q: "What time should volunteers arrive?", options: ["9:00 am", "9:30 am", "10:30 am"], answer: 1 },
    { q: "What should volunteers bring to the survey?", options: ["A bottle of water", "Gardening gloves", "Student identification"], answer: 2 },
    { q: "When is the tree-planting session?", options: ["Tuesday", "Wednesday", "Friday"], answer: 2 },
    { q: "Where should questions be directed?", options: ["The library desk", "The student office", "The sports centre"], answer: 1 },
  ],
};

const readingSet = {
  title: "Urban green spaces and public health",
  passage: "Urban green spaces are increasingly recognised as essential parts of healthy cities. Parks, gardens and tree-lined streets provide places for exercise and relaxation, while also reducing the urban heat effect. Research in several cities suggests that residents who live near accessible green spaces are more likely to walk regularly. However, the benefits are not distributed equally. In some neighbourhoods, parks are poorly maintained or difficult to reach safely. City planners therefore need to consider not only the total area of green space but also its location, quality and accessibility. Community involvement can improve the long-term success of these projects because local residents can identify practical needs that may be overlooked by outside planners.",
  questions: [
    { q: "Which environmental effect can green spaces help reduce?", options: ["Urban heat", "Coastal erosion", "Noise from airports"], answer: 0 },
    { q: "People near accessible green spaces are more likely to…", options: ["Drive to work", "Walk regularly", "Move to rural areas"], answer: 1 },
    { q: "What is the main concern about the distribution of green spaces?", options: ["All parks are too large", "Benefits are unequal", "Residents dislike gardens"], answer: 1 },
    { q: "What should planners consider besides total area?", options: ["Location, quality and access", "Ticket prices", "Tourist numbers"], answer: 0 },
    { q: "Why is community involvement useful?", options: ["It replaces all planners", "It identifies local needs", "It reduces the number of parks"], answer: 1 },
  ],
};

const writingTask = {
  title: "Task 2 · Opinion essay",
  prompt: "Some people believe that university education should be free for everyone. To what extent do you agree or disagree?",
  guidance: "Write at least 250 words. Aim for a clear position, developed main ideas, relevant examples and a logical conclusion.",
};

const speakingTask = {
  title: "Part 2 · Cue card",
  prompt: "Describe a skill you learned that was useful to you. You should say: what the skill was, when and how you learned it, who helped you, and explain why it has been useful.",
  guidance: "You have one minute to prepare and should aim to speak for up to two minutes. Use the notes area to plan key ideas, then practise aloud.",
};

function loadHistory() {
  try {
    const value = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
    return Array.isArray(value) ? value : [];
  } catch {
    return [];
  }
}

function ScorePill({ score, total }) {
  return <span className="rounded-full bg-[var(--accent-soft)] px-3 py-1 text-xs font-bold text-[#0876CE] dark:text-[#7DD3FC]">{score}/{total} correct</span>;
}

export default function IELTSPractice({ initialSkill = "Listening" }) {
  const [skill, setSkill] = useState(initialSkill);
  const [answers, setAnswers] = useState({});
  const [revealed, setRevealed] = useState(false);
  const [writing, setWriting] = useState("");
  const [speakingNotes, setSpeakingNotes] = useState("");
  const [checks, setChecks] = useState({});
  const [history, setHistory] = useState(loadHistory);
  const [message, setMessage] = useState("");
  const [speakingTranscript, setSpeakingTranscript] = useState("");
  const [evaluation, setEvaluation] = useState(null);
  const [evaluating, setEvaluating] = useState(false);
  const [evaluationError, setEvaluationError] = useState("");
  const { token } = useAuth();

  useEffect(() => {
    setSkill(initialSkill);
  }, [initialSkill]);

  const questionSet = skill === "Listening" ? listeningSet : readingSet;
  const score = useMemo(() => questionSet.questions.reduce((sum, item, index) => sum + (answers[index] === item.answer ? 1 : 0), 0), [answers, questionSet]);
  const attempted = Object.keys(answers).length;

  function chooseSkill(next) {
    setSkill(next);
    setAnswers({});
    setRevealed(false);
    setChecks({});
    setMessage("");
    setEvaluation(null);
    setEvaluationError("");
  }

  async function requestEvaluation(type, text) {
    if (!token) {
      setEvaluationError("Please log in to use AI evaluation.");
      return;
    }
    setEvaluating(true);
    setEvaluationError("");
    setEvaluation(null);
    try {
      const result = await evaluateSubmission(token, {
        evaluation_type: type,
        prompt: type === "writing_task2" ? writingTask.prompt : speakingTask.prompt,
        response: text,
      });
      setEvaluation(result);
    } catch (error) {
      setEvaluationError(error.message || "Evaluation failed. Please try again.");
    } finally {
      setEvaluating(false);
    }
  }

  function saveAttempt(type, result, total, note = "", transcript = "") {
    const item = {
      id: Date.now(),
      skill: type,
      result,
      total,
      note,
      transcript,
      createdAt: new Date().toISOString(),
    };
    const next = [item, ...history].slice(0, 50);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    setHistory(next);
    setMessage("Your practice has been saved on this device.");
  }

  function playTranscript() {
    if (!("speechSynthesis" in window)) {
      setMessage("Text-to-speech is not available in this browser. Use the transcript instead.");
      return;
    }
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(listeningSet.transcript);
    utterance.lang = "en-GB";
    utterance.rate = 0.92;
    window.speechSynthesis.speak(utterance);
  }

  function finishObjective() {
    setRevealed(true);
    saveAttempt(skill, score, questionSet.questions.length, questionSet.title);
  }

  const tabs = [
    { name: "Listening", icon: Headphones },
    { name: "Reading", icon: BookOpen },
    { name: "Writing", icon: PenLine },
    { name: "Speaking", icon: Mic2 },
  ];

  return (
    <div className="mx-auto max-w-[1120px] px-5 py-8 sm:px-9">
      <header className="mb-8">
        <p className="mb-2 flex items-center gap-2 text-[10px] font-bold uppercase tracking-[2px] text-[#168BEB] dark:text-[#7DD3FC]"><Target size={14}/> IELTS SKILL PRACTICE</p>
        <h1 className="font-display text-3xl font-extrabold tracking-tight text-[var(--text-primary)] sm:text-4xl">Build your IELTS skills<span className="text-[#168BEB]">.</span></h1>
        <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[var(--text-secondary)]">Practise with sample tasks, check objective answers and reflect on your writing and speaking. Your history is saved locally in this browser.</p>
      </header>

      <nav className="mb-7 grid grid-cols-2 gap-2 sm:grid-cols-4" aria-label="IELTS skills">
        {tabs.map(({ name, icon: Icon }) => (
          <button key={name} type="button" onClick={() => chooseSkill(name)} aria-pressed={skill === name} className={`flex items-center justify-center gap-2 rounded-xl border px-3 py-3 text-sm font-bold transition ${skill === name ? "border-[#168BEB] bg-[#168BEB] text-white" : "border-[var(--border-color)] bg-[var(--surface)] text-[var(--text-secondary)] hover:border-[#168BEB]"}`}>
            <Icon size={17}/>{name}
          </button>
        ))}
      </nav>

      {(skill === "Listening" || skill === "Reading") && (
        <section className="grid gap-5 lg:grid-cols-[1.05fr_0.95fr]">
          <article className="rounded-2xl border border-[var(--border-color)] bg-[var(--surface)] p-5 sm:p-7">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div><p className="text-[10px] font-bold uppercase tracking-widest text-[#168BEB]">{skill} · SAMPLE SET</p><h2 className="mt-2 font-display text-xl font-extrabold">{questionSet.title}</h2></div>
              <span className="flex items-center gap-1 text-xs text-[var(--text-muted)]"><Clock3 size={14}/> 8–10 min</span>
            </div>
            {skill === "Listening" ? (
              <div className="mt-5 rounded-xl bg-[var(--surface-secondary)] p-4">
                <p className="text-xs leading-relaxed text-[var(--text-secondary)]">Listen to the browser-generated narration, then answer the questions. This is a text-to-speech study exercise, not an official IELTS audio recording.</p>
                <button type="button" onClick={playTranscript} className="mt-4 inline-flex items-center gap-2 rounded-lg bg-[#168BEB] px-4 py-2.5 text-xs font-bold text-white"><Volume2 size={15}/> Play listening passage</button>
                <details className="mt-4 text-xs text-[var(--text-secondary)]"><summary className="cursor-pointer font-bold">Show transcript</summary><p className="mt-3 leading-relaxed">{listeningSet.transcript}</p></details>
              </div>
            ) : (
              <div className="mt-5 rounded-xl bg-[var(--surface-secondary)] p-4"><p className="mb-2 text-xs font-bold text-[var(--text-primary)]">Read the passage</p><p className="text-sm leading-7 text-[var(--text-secondary)]">{readingSet.passage}</p></div>
            )}
          </article>
          <article className="rounded-2xl border border-[var(--border-color)] bg-[var(--surface)] p-5 sm:p-7">
            <div className="mb-5 flex items-center justify-between"><h2 className="font-display text-lg font-extrabold">Questions</h2><span className="text-xs text-[var(--text-muted)]">{attempted}/{questionSet.questions.length} answered</span></div>
            <div className="space-y-5">
              {questionSet.questions.map((item, index) => (
                <fieldset key={item.q} className="space-y-2">
                  <legend className="text-sm font-bold text-[var(--text-primary)]">{index + 1}. {item.q}</legend>
                  {item.options.map((option, optionIndex) => (
                    <label key={option} className={`flex cursor-pointer items-center gap-3 rounded-lg border px-3 py-2.5 text-xs transition ${answers[index] === optionIndex ? "border-[#168BEB] bg-[var(--accent-soft)]" : "border-[var(--border-color)]"} ${revealed && optionIndex === item.answer ? "border-emerald-500 bg-emerald-500/10" : ""}`}>
                      <input type="radio" name={`q-${index}`} checked={answers[index] === optionIndex} disabled={revealed} onChange={() => setAnswers(current => ({ ...current, [index]: optionIndex }))}/>
                      <span>{option}</span>
                      {revealed && optionIndex === item.answer && <CheckCircle2 className="ml-auto text-emerald-500" size={15}/>}
                    </label>
                  ))}
                </fieldset>
              ))}
            </div>
            <div className="mt-6 flex flex-wrap items-center gap-3">
              {!revealed ? <button type="button" disabled={attempted !== questionSet.questions.length} onClick={finishObjective} className="rounded-xl bg-[#168BEB] px-5 py-3 text-xs font-bold text-white disabled:cursor-not-allowed disabled:opacity-40">Check answers & save</button> : <><ScorePill score={score} total={questionSet.questions.length}/><button type="button" onClick={() => {setAnswers({});setRevealed(false);setMessage("");}} className="inline-flex items-center gap-2 rounded-xl border border-[var(--border-color)] px-4 py-3 text-xs font-bold"><RotateCcw size={14}/> Try again</button></>}
            </div>
          </article>
        </section>
      )}

      {skill === "Writing" && (
        <section className="grid gap-5 lg:grid-cols-[0.8fr_1.2fr]">
          <article className="rounded-2xl border border-[var(--border-color)] bg-[var(--surface)] p-6">
            <p className="text-[10px] font-bold uppercase tracking-widest text-[#168BEB]">WRITING TASK 2</p><h2 className="mt-2 font-display text-xl font-extrabold">{writingTask.title}</h2>
            <p className="mt-5 text-sm leading-7 text-[var(--text-secondary)]">{writingTask.prompt}</p>
            <p className="mt-4 rounded-xl bg-[var(--surface-secondary)] p-4 text-xs leading-relaxed text-[var(--text-secondary)]">{writingTask.guidance}</p>
            <p className="mt-4 text-xs text-[var(--text-muted)]">Suggested time: 40 minutes · Minimum: 250 words</p>
          </article>
          <article className="rounded-2xl border border-[var(--border-color)] bg-[var(--surface)] p-6">
            <label htmlFor="writing-response" className="font-display text-lg font-extrabold">Your essay</label>
            <textarea id="writing-response" value={writing} onChange={event => setWriting(event.target.value)} rows={16} placeholder="Write your essay here..." className="mt-4 w-full rounded-xl border border-[var(--border-color)] bg-[var(--app-bg)] p-4 text-sm leading-7 outline-none focus:border-[#168BEB]"/>
            <div className="mt-2 flex justify-between text-xs text-[var(--text-muted)]"><span>{writing.trim() ? writing.trim().split(/\s+/).length : 0} words</span><span>Saved only when you submit</span></div>
            <div className="mt-5 rounded-xl bg-[var(--surface-secondary)] p-4"><p className="text-xs font-bold">Self-review checklist</p><div className="mt-3 grid gap-2 sm:grid-cols-2">{["Clear position throughout","Each paragraph has one main idea","Examples support my points","Grammar and vocabulary are varied","Conclusion answers the question"].map(label => <label key={label} className="flex items-center gap-2 text-xs text-[var(--text-secondary)]"><input type="checkbox" checked={Boolean(checks[label])} onChange={e => setChecks(current => ({...current,[label]:e.target.checked}))}/>{label}</label>)}</div></div>
            <div className="mt-5 flex flex-wrap gap-3">
            <button type="button" disabled={!writing.trim()} onClick={() => saveAttempt("Writing", Object.values(checks).filter(Boolean).length, 5, writing.slice(0, 160))} className="mt-5 inline-flex items-center gap-2 rounded-xl bg-[#168BEB] px-5 py-3 text-xs font-bold text-white disabled:opacity-40"><Save size={14}/> Save practice</button>
            <button type="button" disabled={evaluating || writing.trim().split(/\s+/).filter(Boolean).length < 100} onClick={() => requestEvaluation("writing_task2", writing)} className="rounded-xl bg-[#087C55] px-5 py-3 text-xs font-bold text-white disabled:opacity-40">{evaluating ? "Evaluating..." : "Get AI feedback"}</button>
            </div>
            <p className="mt-3 text-[11px] text-[var(--text-muted)]">AI feedback is an estimated practice assessment, not an official IELTS score. Task 2 should contain at least 250 words.</p>
            {evaluationError && <p role="alert" className="mt-3 text-xs text-red-500">{evaluationError}</p>}
            {evaluation && <AIEvaluationResult result={evaluation}/>}
          </article>
        </section>
      )}

      {skill === "Speaking" && (
        <section className="grid gap-5 lg:grid-cols-[0.8fr_1.2fr]">
          <article className="rounded-2xl border border-[var(--border-color)] bg-[var(--surface)] p-6">
            <p className="text-[10px] font-bold uppercase tracking-widest text-[#168BEB]">SPEAKING PART 2</p><h2 className="mt-2 font-display text-xl font-extrabold">{speakingTask.title}</h2>
            <p className="mt-5 text-sm leading-7 text-[var(--text-secondary)]">{speakingTask.prompt}</p>
            <p className="mt-4 rounded-xl bg-[var(--surface-secondary)] p-4 text-xs leading-relaxed text-[var(--text-secondary)]">{speakingTask.guidance}</p>
            <p className="mt-4 text-xs text-[var(--text-muted)]">Suggested preparation: 1 minute · Speaking: up to 2 minutes</p>
          </article>
          <article className="rounded-2xl border border-[var(--border-color)] bg-[var(--surface)] p-6">
            <label htmlFor="speaking-notes" className="font-display text-lg font-extrabold">Your speaking plan / reflection</label>
            <textarea id="speaking-notes" value={speakingNotes} onChange={event => setSpeakingNotes(event.target.value)} rows={12} placeholder="Write key words, examples and phrases. Then practise speaking aloud..." className="mt-4 w-full rounded-xl border border-[var(--border-color)] bg-[var(--app-bg)] p-4 text-sm leading-7 outline-none focus:border-[#168BEB]"/>
            <label htmlFor="speaking-transcript" className="mt-5 block font-display text-base font-extrabold">Speaking transcript for AI feedback</label>
            <textarea id="speaking-transcript" value={speakingTranscript} onChange={event => setSpeakingTranscript(event.target.value)} rows={7} placeholder="Paste a transcript of your spoken answer here..." className="mt-3 w-full rounded-xl border border-[var(--border-color)] bg-[var(--app-bg)] p-4 text-sm leading-7 outline-none focus:border-[#168BEB]"/>
            <p className="mt-2 text-xs text-[var(--text-muted)]">AI evaluates your transcript. Pronunciation cannot be assessed without audio.</p>
            <div className="mt-5 rounded-xl bg-[var(--surface-secondary)] p-4"><p className="text-xs font-bold">Self-review checklist</p><div className="mt-3 grid gap-2 sm:grid-cols-2">{["I spoke for 1–2 minutes","My answer had a clear structure","I used linking phrases naturally","I varied vocabulary and grammar","My pronunciation was understandable"].map(label => <label key={label} className="flex items-center gap-2 text-xs text-[var(--text-secondary)]"><input type="checkbox" checked={Boolean(checks[label])} onChange={e => setChecks(current => ({...current,[label]:e.target.checked}))}/>{label}</label>)}</div></div>
            <button type="button" disabled={!speakingNotes.trim() && !speakingTranscript.trim()} onClick={() => saveAttempt("Speaking", Object.values(checks).filter(Boolean).length, 5, speakingNotes.slice(0,160), speakingTranscript)} className="mt-5 inline-flex items-center gap-2 rounded-xl bg-[#168BEB] px-5 py-3 text-xs font-bold text-white disabled:opacity-40"><Save size={14}/> Save practice</button>
            <button type="button" disabled={evaluating || speakingTranscript.trim().split(/\s+/).filter(Boolean).length < 20} onClick={() => requestEvaluation("speaking", speakingTranscript)} className="mt-4 rounded-xl bg-[#087C55] px-5 py-3 text-xs font-bold text-white disabled:opacity-40">{evaluating ? "Evaluating..." : "Get AI speaking feedback"}</button>
            {evaluationError && <p role="alert" className="mt-3 text-xs text-red-500">{evaluationError}</p>}
            {evaluation && <AIEvaluationResult result={evaluation}/>}
            <p className="mt-3 text-[11px] text-[var(--text-muted)]">Transcript-based practice estimate only; pronunciation is not assessed.</p>
          </article>
        </section>
      )}

      {message && <p role="status" className="mt-5 rounded-xl bg-emerald-500/10 p-3 text-xs font-semibold text-emerald-600">{message}</p>}

      <section className="mt-8 rounded-2xl border border-[var(--border-color)] bg-[var(--surface)] p-5 sm:p-6">
        <div className="mb-4 flex items-center gap-2"><History size={17} className="text-[#168BEB]"/><h2 className="font-display text-lg font-extrabold">Recent practice</h2></div>
        {history.length === 0 ? <p className="text-xs text-[var(--text-muted)]">No saved sessions yet. Complete a practice activity to see it here.</p> : <div className="divide-y divide-[var(--border-color)]">{history.slice(0,8).map(item => <div key={item.id} className="flex flex-wrap items-center justify-between gap-2 py-3"><div><p className="text-sm font-bold">{item.skill}</p><p className="mt-1 text-[11px] text-[var(--text-muted)]">{item.note || "Practice session"} · {new Date(item.createdAt).toLocaleString()}</p>{item.transcript && <details className="mt-2 text-xs text-[var(--text-secondary)]"><summary className="cursor-pointer font-semibold">View saved speaking transcript</summary><p className="mt-2 whitespace-pre-wrap leading-relaxed">{item.transcript}</p></details>}</div><span className="rounded-full bg-[var(--accent-soft)] px-3 py-1 text-xs font-bold">{item.result}/{item.total}</span></div>)}</div>}
      </section>
      <p className="mt-6 text-center text-[10px] leading-relaxed text-[var(--text-muted)]">Practice materials are illustrative. Scores and self-assessments are not official IELTS results.</p>
    </div>
  );
}
