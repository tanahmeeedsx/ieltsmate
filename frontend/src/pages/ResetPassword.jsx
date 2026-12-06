
import { useState } from "react";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import {
  AudioLines,
  ArrowRight,
  LockKeyhole,
  Eye,
  EyeOff,
  LoaderCircle,
  CheckCircle2,
} from "lucide-react";
import { resetPassword } from "../services/auth";

export default function ResetPassword() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();

  const token = searchParams.get("token") || "";

  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);

  async function handleSubmit(event) {
    event.preventDefault();
    setError("");

    if (!token) {
      setError("Password reset token is missing. Please request a new reset link.");
      return;
    }

    if (password.length < 8) {
      setError("Password must be at least 8 characters long.");
      return;
    }

    if (password !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    setSubmitting(true);

    try {
      await resetPassword(token, password);
      setSuccess(true);
    } catch (err) {
      setError(err.message || "Unable to reset your password.");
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

        {success ? (
          <div>
            <CheckCircle2 size={42} className="mb-5 text-green-500" />

            <h1 className="text-3xl font-bold text-[var(--text-primary)]">
              Password updated!
            </h1>

            <p className="mt-3 text-sm leading-6 text-[var(--text-secondary)]">
              Your password has been successfully changed. You can now sign in using your new password.
            </p>

            <button
              onClick={() => navigate("/login", { replace: true })}
              className="mt-7 flex w-full items-center justify-center gap-2 rounded-xl bg-[var(--accent)] px-5 py-3.5 font-semibold text-white transition hover:brightness-110"
            >
              Go to sign in <ArrowRight size={18} />
            </button>
          </div>
        ) : (
          <>
            <div className="mb-8">
              <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-[var(--accent)]">
                Account recovery
              </p>

              <h1 className="text-3xl font-bold text-[var(--text-primary)]">
                Create a new password
              </h1>

              <p className="mt-3 text-sm text-[var(--text-secondary)]">
                Choose a strong password for your IELTSMate account.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <label htmlFor="password" className="mb-2 block text-sm font-semibold text-[var(--text-primary)]">
                  New password
                </label>

                <div className="relative">
                  <LockKeyhole size={19} className="absolute left-4 top-1/2 -translate-y-1/2 text-[var(--text-muted)]" />

                  <input
                    id="password"
                    type={showPassword ? "text" : "password"}
                    required
                    minLength={8}
                    value={password}
                    onChange={(event) => setPassword(event.target.value)}
                    placeholder="At least 8 characters"
                    className="w-full rounded-xl border border-[var(--border-color)] bg-[var(--surface)] py-3.5 pl-12 pr-12 text-[var(--text-primary)] outline-none placeholder:text-[var(--text-muted)] focus:border-[var(--accent)] focus:ring-2 focus:ring-[var(--accent)]/20"
                  />

                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    aria-label="Toggle password visibility"
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-[var(--text-muted)]"
                  >
                    {showPassword ? <EyeOff size={19} /> : <Eye size={19} />}
                  </button>
                </div>
              </div>

              <div>
                <label htmlFor="confirmPassword" className="mb-2 block text-sm font-semibold text-[var(--text-primary)]">
                  Confirm new password
                </label>

                <div className="relative">
                  <LockKeyhole size={19} className="absolute left-4 top-1/2 -translate-y-1/2 text-[var(--text-muted)]" />

                  <input
                    id="confirmPassword"
                    type={showConfirm ? "text" : "password"}
                    required
                    value={confirmPassword}
                    onChange={(event) => setConfirmPassword(event.target.value)}
                    placeholder="Enter password again"
                    className="w-full rounded-xl border border-[var(--border-color)] bg-[var(--surface)] py-3.5 pl-12 pr-12 text-[var(--text-primary)] outline-none placeholder:text-[var(--text-muted)] focus:border-[var(--accent)] focus:ring-2 focus:ring-[var(--accent)]/20"
                  />

                  <button
                    type="button"
                    onClick={() => setShowConfirm(!showConfirm)}
                    aria-label="Toggle confirm password visibility"
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-[var(--text-muted)]"
                  >
                    {showConfirm ? <EyeOff size={19} /> : <Eye size={19} />}
                  </button>
                </div>
              </div>

              {error && (
                <div role="alert" className="rounded-xl border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm text-red-600 dark:text-red-300">
                  {error}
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
                    Updating...
                  </>
                ) : (
                  <>
                    Reset password <ArrowRight size={18} />
                  </>
                )}
              </button>
            </form>

            <Link to="/login" className="mt-8 block text-center text-sm font-semibold text-[var(--accent)] hover:underline">
              Back to sign in
            </Link>
          </>
        )}
      </div>
    </main>
  );
}

