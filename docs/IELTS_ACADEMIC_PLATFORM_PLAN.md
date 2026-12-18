# IELTSMate Academic Platform — Implementation Plan

## Product decision

- Exam: IELTS Academic
- Experience: Learning/practice mode and strict exam mode
- Evaluation: AI-assisted Writing and Speaking feedback, clearly labelled as estimates rather than official IELTS scores
- Persistence: authenticated, server-side attempts and progress; local drafts may be used for recovery
- Safety: preserve existing authentication, data and monitoring; use additive Alembic migrations only
- Git: all work on `feat/ielts-academic-platform`; do not merge PR #14 or this branch without explicit owner approval

## Official IELTS Academic format baseline

Use the current IELTS public format as the specification baseline. Do not copy protected official test content; author original IELTS-style material and cite/link official public preparation resources where useful.

- Listening: approximately 30 minutes, 4 parts, 40 questions; recordings played once in strict exam mode; everyday/social contexts in Parts 1–2 and education/training contexts in Parts 3–4.
- Academic Reading: 60 minutes, 3 passages, 40 questions; total passage length approximately 2,150–2,750 words.
- Academic Writing: 60 minutes, Task 1 (at least 150 words, approximately 20 minutes) and Task 2 (at least 250 words, approximately 40 minutes); Task 2 contributes twice as much as Task 1.
- Speaking: 11–14 minutes, 3 parts; Part 1 interview (4–5 minutes), Part 2 long turn with 1-minute preparation and up to 2 minutes speaking (3–4 minutes including preparation), Part 3 discussion (4–5 minutes).

Official reference pages:
- https://ielts.org/take-a-test/test-types/ielts-academic-test
- https://ielts.org/take-a-test/test-types/ielts-academic-test/ielts-academic-format-listening
- https://ielts.org/take-a-test/test-types/ielts-academic-test/ielts-academic-format-reading
- https://ielts.org/take-a-test/test-types/ielts-academic-test/ielts-academic-format-writing
- https://ielts.org/take-a-test/test-types/ielts-academic-test/ielts-academic-format-speaking
- https://ielts.org/take-a-test/preparation-resources/sample-test-questions/academic-test

## Repository audit (2026-12-18)

- Existing frontend: React 19, Vite, Tailwind 4, React Router.
- Existing backend: FastAPI, SQLAlchemy, Alembic, PostgreSQL.
- Existing authentication: JWT bearer auth and users table.
- Existing practice UI: `frontend/src/pages/IELTSPractice.jsx`.
- Existing practice content is illustrative: one short Listening transcript with 5 MCQs using browser speech synthesis; one short Reading passage with 5 MCQs; Writing Task 2 only; Speaking Part 2 only.
- Existing practice history is stored in localStorage under `ieltsmate_practice_v1`; it is not account-synced.
- Backend currently has auth routes and user/password-reset models only; no exam content, attempts, answers, evaluations or progress API.
- Existing feature PR #14 remains open and unmerged. This implementation branch is separate and based on `feat/ielts-practice-mvp`.

## Target architecture

### Content domain
- `ExamSet`: skill, mode, title, version, duration, instructions, publication status.
- `Section`: ordered section/part, instructions, media reference, time allowance.
- `Passage` / `AudioAsset` / `WritingPrompt` / `SpeakingPrompt`: typed source material.
- `Question`: type, prompt, options, accepted answers, word limit, points, explanation, order.
- `QuestionGroup`: shared passage/audio context and grouped questions.
- Content metadata: original authoring source, review status, difficulty, tags, and content version.

### Attempt domain
- `TestAttempt`: user, exam set/version, mode, start/submit timestamps, status, elapsed time.
- `AttemptAnswer`: question, answer payload, correctness, awarded points.
- `WritingSubmission`: Task 1/Task 2 response, word count, timing.
- `SpeakingSubmission`: audio object reference, transcript, duration, consent metadata.
- `Evaluation`: criterion-level feedback, estimated band/range, model/provider/version, rubric version, confidence and limitations.
- `ProgressSnapshot`: skill-level trend derived from completed attempts, never fabricated demo values.

### API direction
- `GET /exam-sets` and `GET /exam-sets/{id}`
- `POST /attempts`, `GET /attempts/{id}`, `PATCH /attempts/{id}/answers`, `POST /attempts/{id}/submit`
- `GET /attempts` and `GET /progress/summary`
- `POST /evaluations/writing` and `POST /evaluations/speaking` behind a provider abstraction and authenticated rate limits.
- Never send answer keys to the browser before submission in strict exam mode.

## Delivery phases

1. **Foundation and data contract** — content schemas, attempt lifecycle, additive database migration, API contracts, seed/content format, test strategy.
2. **Listening and Reading engine** — four Listening parts/40 items and three Academic Reading passages/40 items; varied question types, timer, navigation, answer review, strict playback rules, scoring and band lookup tables with source/version.
3. **Writing engine** — Task 1 visual prompt types and Task 2 essay, 60-minute shared timer, word counts, autosave, submit flow, criterion-based AI feedback.
4. **Speaking engine** — all three parts, preparation timer, microphone capture, replay, transcription and criterion-based feedback; explicit recording consent and deletion controls.
5. **Full mock exam orchestration** — realistic section order and timing, exam lock/submit behavior, optional separately scheduled Speaking session, unified results.
6. **Learning and analytics** — lessons, targeted drills, error review, authentic history, skill trends, study planner and non-fabricated dashboard metrics.
7. **Quality and release** — accessibility, mobile/desktop, security, migrations, API/UI tests, load and failure handling, deployment/runbook.

## Non-negotiable quality rules

- Strict exam mode must not use browser-generated speech as a substitute for authored audio recordings.
- Listening audio is played once in strict mode; practice mode may permit replay.
- Reading passage length and question count must meet the selected exam blueprint.
- Writing and Speaking feedback must be criterion-based and clearly marked AI-estimated, not official.
- Do not fabricate an overall band when there is insufficient evidence; show unavailable/not enough data.
- Keep answer keys server-side until the attempt is submitted in strict mode.
- Persist attempts to the authenticated account; local storage may only be a recovery cache.
- All schema changes are additive, reversible where practical, and delivered via Alembic migrations.
- Never delete/reset PostgreSQL volumes or user data.
- Never merge any branch or PR without explicit approval.

## First implementation milestone

Implement and test the content/attempt foundation before replacing the current practice screen. The first usable release should support versioned exam content and saved attempts so all four skills and full mocks share one reliable engine.
