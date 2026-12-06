
import { useState } from "react";
import { Link } from "react-router-dom";
import {
  AudioLines,
  ArrowLeft,
  ArrowRight,
  Mail,
  LoaderCircle,
  CheckCircle2,
} from "lucide-react";
import { forgotPassword } from "../services/auth";

export default function ForgotPassword() {
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit(event) {
    event.preventDefault();
    setError("");
    setMessage("");
    setSubmitting(true);

    try {
      const response = await forgotPassword(email.trim());
      setMessage(
        response?.message ||
        "If an account exists with this email, password reset instructions have been sent."
      );
    } catch (err) {
      setError(err.message || "Unable to process your request.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <main className="flex min-h-screen items-center justify-center bg-[var(--app-bg)] px-5 py-12">
      <div className="w-full max-w-md">
        <Link to="/login" className="mb-10 inline-flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[var(--accent)] text-white">
            <AudioLines size={23} />
          </div>
          <span className="text-2xl font-bold text-[var(--text-primary)]">
            IELTSMate
          </span>
        </Link>

        <div className="mb-8">
          <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-[var(--accent)]">
            Account recovery
          </p>

          <h1 className="text-3xl font-bold text-[var(--text-primary)]">
            Forgot your password?
          </h1>

          <p className="mt-3 text-sm leading-6 text-[var(--text-secondary)]">
            Enter the email address associated with your account.
            We'll send instructions to reset your password.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label
              htmlFor="email"
              className="mb-2 block text-sm font-semibold text-[var(--text-primary)]"
            >
              Email address
            </label>

            <div className="relative">
              <Mail
                size={19}
                className="absolute left-4 top-1/2 -translate-y-1/2 text-[var(--text-muted)]"
              />

              <input
                id="email"
                type="email"
                required
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                placeholder="you@example.com"
                className="w-full rounded-xl border border-[var(--border-color)] bg-[var(--surface)] py-3.5 pl-12 pr-4 text-[var(--text-primary)] outline-none placeholder:text-[var(--text-muted)] focus:border-[var(--accent)] focus:ring-2 focus:ring-[var(--accent)]/20"
              />
            </div>
          </div>

          {error && (
            <div role="alert" className="rounded-xl border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm text-red-600 dark:text-red-300">
              {error}
            </div>
          )}

          {message && (
            <div className="flex gap-3 rounded-xl border border-green-500/30 bg-green-500/10 px-4 py-3 text-sm leading-6 text-green-700 dark:text-green-300">
              <CheckCircle2 size={20} className="mt-0.5 shrink-0" />
              {message}
            </div>
          )}

          <button
            type="submit"
            disabled={submitting}
            className="flex w-full items-center justify-center gap-2 rounded-xl bg-[var(--accent)] px-5 py-3.5 font-semibold text-white transition hover:brightness-110 disabled:opacity-60"
          >
            {submitting ? (
              <>
                <LoaderCircle size={19} className="animate-spin" />
                Sending...
              </>
            ) : (
              <>
                Send reset instructions
                <ArrowRight size={19} />
              </>
            )}
          </button>
        </form>

        <Link
          to="/login"
          className="mt-8 flex items-center justify-center gap-2 text-sm font-semibold text-[var(--accent)] hover:underline"
        >
          <ArrowLeft size={16} />
          Back to sign in
        </Link>
      </div>
    </main>
  );
}

