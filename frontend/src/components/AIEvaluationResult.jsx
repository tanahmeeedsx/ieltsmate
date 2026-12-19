import { CheckCircle2, Lightbulb, Award, BookOpen } from "lucide-react";

export default function AIEvaluationResult({ result }) {
  if (!result) return null;

  return (
    <section className="mt-6 space-y-5 rounded-2xl border border-[#168BEB]/30 bg-[var(--surface)] p-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="text-xs font-bold uppercase tracking-widest text-[#168BEB]">AI PRACTICE EVALUATION</p>
          <h3 className="mt-2 font-display text-lg font-extrabold">Your estimated IELTS band</h3>
        </div>
        <div className="rounded-xl bg-[#168BEB]/10 px-5 py-3 text-center">
          <span className="text-3xl font-extrabold text-[#168BEB]">{result.estimated_overall_band}</span>
          <p className="text-[10px] text-[var(--text-muted)]">Practice estimate</p>
        </div>
      </div>

      <div className="grid gap-3 sm:grid-cols-2">
        {result.criteria?.map((item, index) => (
          <article key={`${item.name}-${index}`} className="rounded-xl bg-[var(--surface-secondary)] p-4">
            <div className="flex items-center justify-between gap-2">
              <h4 className="text-xs font-bold">{item.name}</h4>
              <span className="font-bold text-[#168BEB]">{item.estimated_band ?? "N/A"}</span>
            </div>
            <p className="mt-2 text-xs leading-relaxed text-[var(--text-secondary)]">{item.feedback}</p>
          </article>
        ))}
      </div>

      {[
        { title: "Strengths", icon: CheckCircle2, items: result.strengths },
        { title: "Improvement priorities", icon: Lightbulb, items: result.improvements },
        { title: "Grammar feedback", icon: BookOpen, items: result.grammar_feedback },
        { title: "Vocabulary feedback", icon: Award, items: result.vocabulary_feedback },
      ].map(({ title, icon: Icon, items }) => (
        <div key={title}>
          <h4 className="mb-2 flex items-center gap-2 text-sm font-bold"><Icon size={15} className="text-[#168BEB}"/>{title}</h4>
          <ul className="list-disc space-y-1 pl-5 text-xs leading-relaxed text-[var(--text-secondary)]">
            {(items || []).map((item, index) => <li key={index}>{item}</li>)}
          </ul>
        </div>
      ))}

      {result.improved_example && (
        <div className="rounded-xl bg-[var(--surface-secondary)] p-4">
          <h4 className="mb-2 text-sm font-bold">Improved example</h4>
          <p className="whitespace-pre-wrap text-xs leading-relaxed text-[var(--text-secondary)]">{result.improved_example}</p>
        </div>
      )}

      {result.pronunciation_assessment && (
        <p className="text-xs text-[var(--text-muted)]">{result.pronunciation_assessment}</p>
      )}

      <p className="border-t border-[var(--border-color)] pt-3 text-[10px] leading-relaxed text-[var(--text-muted)]">
        {result.disclaimer || "AI-generated practice feedback only. This is not an official IELTS score."}
      </p>
    </section>
  );
}
