"use client";

import { useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { zodResolver } from "@hookform/resolvers/zod";
import NextImage from "next/image";
import { useForm, type UseFormReturn } from "react-hook-form";
import { z } from "zod";
import {
  IconAt,
  IconCalendarStats,
  IconCameraPlus,
  IconCheck,
  IconCircleCheck,
  IconClockEdit,
  IconEye,
  IconEyeOff,
  IconFileExport,
  IconIdBadge2,
  IconLockPassword,
  IconLogin2,
  IconPhotoUp,
  IconShieldLock,
  IconUserSquareRounded,
} from "@tabler/icons-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select } from "@/components/ui/select";
import { Logo } from "@/components/logo";
import { Weave } from "@/components/weave";
import { cn } from "@/lib/utils";
import { api, setToken } from "@/lib/api";
import { compressImage } from "@/lib/image";

const SECURITY_QUESTIONS = [
  "What was the name of your first pet?",
  "What city were you born in?",
  "What is your mother's maiden name?",
  "What was the name of your first school?",
  "What is the name of your favourite movie?",
];

const loginSchema = z.object({
  email: z.string().min(1, "Email is required").email("Enter a valid email"),
  password: z.string().min(1, "Password is required"),
});

const registerSchema = z.object({
  name: z.string().optional(),
  email: z.string().min(1, "Email is required").email("Enter a valid email"),
  password: z.string().min(6, "Password must be at least 6 characters"),
  securityQuestion: z.string().min(1, "Choose a security question"),
  securityAnswer: z.string().min(2, "Security answer must be at least 2 characters"),
});

type LoginValues = z.infer<typeof loginSchema>;
type RegisterValues = z.infer<typeof registerSchema>;
type Mode = "signin" | "register" | "forgot";

function errorMessage(err: unknown): string {
  return err instanceof Error ? err.message : "Something went wrong. Please try again.";
}

export default function AuthPage() {
  const router = useRouter();
  const [mode, setMode] = useState<Mode>("signin");
  const [serverError, setServerError] = useState("");
  const [submitting, setSubmitting] = useState(false);


  const [avatar, setAvatar] = useState<string | null>(null);
  const fileRef = useRef<HTMLInputElement>(null);

  const [showPassword, setShowPassword] = useState(false);

  const login = useForm<LoginValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: { email: "", password: "" },
  });

  const register = useForm<RegisterValues>({
    resolver: zodResolver(registerSchema),
    defaultValues: { email: "", password: "", securityQuestion: "", securityAnswer: "" },
  });

  const onFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const dataUrl = await compressImage(file);
      setAvatar(dataUrl);
    } catch (err) {
      setServerError(errorMessage(err));
    }
  };

  const onLogin = async (values: LoginValues) => {
    setSubmitting(true);
    setServerError("");
    try {
      const { token } = await api.auth.login(values.email, values.password);
      setToken(token);
      router.replace("/");
    } catch (err) {
      setServerError(errorMessage(err));
    } finally {
      setSubmitting(false);
    }
  };

  const onRegister = async (values: RegisterValues) => {
    setSubmitting(true);
    setServerError("");
    try {
      const { token } = await api.auth.register({
        ...values,
        name: values.name?.trim() || undefined,
        image: avatar ?? undefined,
      });
      setToken(token);
      router.replace("/");
    } catch (err) {
      setServerError(errorMessage(err));
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="grid min-h-dvh bg-page lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)]">
      <main className="flex min-h-dvh flex-col px-5 py-6 sm:px-10 lg:px-16 lg:py-10">
        <div className="flex items-center gap-3">
          <Logo size={32} className="rounded-lg" />
          <span className="font-heading text-lg font-bold tracking-tight text-ink">Hourweft</span>
        </div>

        <div className="mx-auto flex w-full max-w-[400px] flex-1 flex-col justify-center py-10">
          {/* Below lg the brand panel is hidden, so a woven band carries it. */}
          <div className="mb-10 overflow-hidden rounded-2xl bg-slate-950 ring-1 ring-white/10 bg-[radial-gradient(120%_90%_at_100%_0%,color-mix(in_oklab,var(--color-brand-600)_45%,transparent),transparent_70%)] lg:hidden">
            <Weave className="h-24 w-full" />
            <p className="px-5 pb-5 font-heading text-2xl font-bold leading-tight tracking-tight text-white">
              Track your work, effortlessly.
            </p>
          </div>

          <div role="tablist" className="mb-10 grid grid-cols-2 rounded-xl bg-slate-100 p-1 dark:bg-card dark:ring-1 dark:ring-border">
            {(["signin", "register"] as const).map((m) => (
              <button
                key={m}
                type="button"
                role="tab"
                aria-selected={mode === m}
                onClick={() => {
                  setMode(m);
                  setServerError("");
                  login.clearErrors();
                  register.clearErrors();
                }}
                className={cn(
                  "flex h-10 items-center justify-center gap-2 whitespace-nowrap rounded-lg text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500",
                  mode === m
                    ? "bg-card text-ink shadow-[0_1px_2px_rgb(15_23_42/0.08),0_0_0_1px_rgb(15_23_42/0.04)] dark:bg-raised"
                    : "text-ink-muted hover:text-ink"
                )}
              >
                {m === "signin" ? <IconLogin2 className="h-4 w-4" /> : <IconIdBadge2 className="h-4 w-4" />}
                {m === "signin" ? "Sign in" : "Create account"}
              </button>
            ))}
          </div>

          {serverError && (
            <div className="mb-4 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-medium text-red-700 dark:border-red-500/30 dark:bg-red-500/10 dark:text-red-300">
              {serverError}
            </div>
          )}

          {mode === "signin" ? (
            <SignInForm
              register={login}
              submitting={submitting}
              showPassword={showPassword}
              onTogglePassword={() => setShowPassword((s) => !s)}
              onSubmit={onLogin}
              onForgot={() => setMode("forgot")}
            />
          ) : mode === "register" ? (
            <RegisterForm
              register={register}
              submitting={submitting}
              showPassword={showPassword}
              onTogglePassword={() => setShowPassword((s) => !s)}
              onSubmit={onRegister}
              avatar={avatar}
              fileRef={fileRef}
              onFile={onFile}
              onClearAvatar={() => setAvatar(null)}
            />
          ) : (
            <ForgotPasswordForm onDone={() => setMode("signin")} />
          )}

        </div>

        <p className="text-xs text-ink-muted">
          Your timesheets stay organised and accessible across your workspace.
        </p>
      </main>

      {/* Brand panel, inset from the page edge: hours woven into the week. */}
      <aside className="sticky top-0 hidden h-dvh p-3 lg:block">
        <div className="relative isolate flex h-full flex-col overflow-hidden rounded-[28px] bg-slate-950 p-14 ring-1 ring-white/10">
          <div className="absolute inset-0 -z-10 bg-[radial-gradient(90%_70%_at_85%_10%,color-mix(in_oklab,var(--color-brand-600)_55%,transparent),transparent_65%),radial-gradient(70%_60%_at_0%_100%,color-mix(in_oklab,var(--color-brand-800)_70%,transparent),transparent_70%)]" />
          <Logo size={40} white className="rounded-xl" />
          {/* The weave has its own band; no text sits over it. */}
          <div className="relative -mx-14 my-8 min-h-0 flex-1">
            <Weave className="absolute inset-0 h-full w-full" />
          </div>
          <div className="max-w-md space-y-5">
            <h2 className="font-heading text-5xl font-bold leading-[1.05] tracking-tight text-white">
              Track your work,
              <br />
              effortlessly.
            </h2>
            <p className="text-base leading-relaxed text-slate-300">
              Log your daily work, review monthly timesheets and export everything when you
              need it.
            </p>
            <ul className="flex flex-wrap gap-2 pt-3">
              {[
                { feature: "Daily logging", Icon: IconClockEdit },
                { feature: "Monthly review", Icon: IconCalendarStats },
                { feature: "Easy Export", Icon: IconFileExport },
              ].map(({ feature, Icon }) => (
                <li
                  key={feature}
                  className="flex items-center gap-2 rounded-full bg-white/5 px-3.5 py-1.5 text-sm font-medium text-slate-200 ring-1 ring-white/10 backdrop-blur"
                >
                  <Icon className="h-4 w-4 text-brand-300" />
                  {feature}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </aside>
    </div>
  );
}

function Field({
  label,
  children,
  hint,
}: {
  label: string;
  children: React.ReactNode;
  hint?: React.ReactNode;
}) {
  return (
    <div className="space-y-2">
      <Label className="text-sm font-medium text-ink-secondary">{label}</Label>
      {children}
      {hint}
    </div>
  );
}

function SignInForm({
  register,
  submitting,
  showPassword,
  onTogglePassword,
  onSubmit,
  onForgot,
}: {
  register: UseFormReturn<LoginValues>;
  submitting: boolean;
  showPassword: boolean;
  onTogglePassword: () => void;
  onSubmit: (values: LoginValues) => void;
  onForgot: () => void;
}) {
  const {
    handleSubmit,
    register: field,
    formState: { errors },
  } = register;

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-5" noValidate>
      <div>
        <h2 className="font-heading text-[32px] font-bold leading-tight tracking-tight text-ink">
          Welcome back
        </h2>
        <p className="mt-2 text-sm text-ink-muted">
          Sign in to continue to your workspace.
        </p>
      </div>

      <Field label="Email">
        <div className="relative">
          <IconAt className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-muted" />
          <Input
            type="email"
            autoComplete="username"
            placeholder="name@company.com"
            className="h-12 pl-10"
            disabled={submitting}
            aria-invalid={!!errors.email}
            {...field("email")}
          />
        </div>
        {errors.email && <p className="text-sm text-red-600 dark:text-red-400">{errors.email.message}</p>}
      </Field>

      <Field label="Password">
        <div className="relative">
          <IconLockPassword className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-muted" />
          <Input
            type={showPassword ? "text" : "password"}
            autoComplete="current-password"
            placeholder="Enter your password"
            className="h-12 pl-10 pr-10"
            disabled={submitting}
            aria-invalid={!!errors.password}
            {...field("password")}
          />
          <button
            type="button"
            onClick={onTogglePassword}
            className="absolute right-1.5 top-1/2 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-lg text-ink-muted transition-colors hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500"
            aria-label={showPassword ? "Hide password" : "Show password"}
          >
            {showPassword ? <IconEyeOff className="h-4 w-4" /> : <IconEye className="h-4 w-4" />}
          </button>
        </div>
        {errors.password && <p className="text-sm text-red-600 dark:text-red-400">{errors.password.message}</p>}
      </Field>

      <button
        type="button"
        onClick={onForgot}
        className="block text-sm font-medium text-brand-600 transition-colors hover:text-brand-700"
      >
        Forgot password?
      </button>

      <Button type="submit" size="lg" className="h-12 w-full text-base shadow-[inset_0_1px_0_rgb(255_255_255/0.2),0_8px_20px_-8px_var(--color-brand-600)]" disabled={submitting}>
        {submitting ? "Signing in…" : "Sign in"}
      </Button>
    </form>
  );
}

function RegisterForm({
  register,
  submitting,
  showPassword,
  onTogglePassword,
  onSubmit,
  avatar,
  fileRef,
  onFile,
  onClearAvatar,
}: {
  register: UseFormReturn<RegisterValues>;
  submitting: boolean;
  showPassword: boolean;
  onTogglePassword: () => void;
  onSubmit: (values: RegisterValues) => void;
  avatar: string | null;
  fileRef: React.RefObject<HTMLInputElement | null>;
  onFile: (e: React.ChangeEvent<HTMLInputElement>) => void;
  onClearAvatar: () => void;
}) {
  const {
    handleSubmit,
    trigger,
    register: field,
    formState: { errors },
  } = register;
  const [step, setStep] = useState<1 | 2>(1);

  // Step 1 checks only its own fields, so Enter there never shows security errors early.
  const next = async () => {
    if (await trigger(["name", "email", "password"])) setStep(2);
  };

  return (
    <form
      onSubmit={
        step === 1
          ? (e) => {
              e.preventDefault();
              void next();
            }
          : handleSubmit(onSubmit)
      }
      className="space-y-5"
      noValidate
    >
      <div>
        <h2 className="font-heading text-[32px] font-bold leading-tight tracking-tight text-ink">
          Create your account
        </h2>
        <p className="mt-2 text-sm text-ink-muted">
          Start logging your work in under a minute.
        </p>
      </div>

      <ol className="flex items-center gap-3 pb-1">
        {(["Basic details", "Security"] as const).map((label, i) => {
          const n = i + 1;
          const current = step === n;
          const done = step > n;
          return (
            <li key={label} aria-current={current ? "step" : undefined} className="flex flex-1 items-center gap-3 last:flex-none">
              <span
                className={cn(
                  "flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-xs font-semibold",
                  current && "bg-brand-600 text-white",
                  done && "bg-brand-100 text-brand-700 dark:bg-brand-500/15 dark:text-brand-300",
                  !current && !done && "bg-slate-100 text-ink-muted dark:bg-raised"
                )}
              >
                {done ? <IconCheck className="h-4 w-4" /> : n}
              </span>
              <span className={cn("whitespace-nowrap text-sm font-medium", current ? "text-ink" : "text-ink-muted")}>
                {label}
              </span>
              {i === 0 && <span className="h-px flex-1 bg-border" />}
            </li>
          );
        })}
      </ol>

      {step === 1 ? (
        <>
          <div className="flex items-center gap-4">
            <div className="relative flex h-16 w-16 shrink-0 items-center justify-center overflow-hidden rounded-full bg-brand-50 text-brand-600 ring-1 ring-border dark:bg-brand-500/15 dark:text-brand-300">
              {avatar ? (
                <NextImage
                  src={avatar}
                  alt="Avatar preview"
                  fill
                  unoptimized
                  className="object-cover"
                />
              ) : (
                <IconCameraPlus className="h-6 w-6" />
              )}
            </div>
            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <Button type="button" variant="outline" size="sm" onClick={() => fileRef.current?.click()}>
                  <IconPhotoUp className="h-4 w-4" />
                  Upload photo
                </Button>
                {avatar && (
                  <Button type="button" variant="ghost" size="sm" onClick={onClearAvatar}>
                    Remove
                  </Button>
                )}
              </div>
              <p className="text-xs text-ink-muted">
                PNG or JPG · optional
              </p>
              <input
                ref={fileRef}
                type="file"
                accept="image/*"
                className="hidden"
                onChange={onFile}
              />
            </div>
          </div>

          <Field label="Name (optional)">
            <div className="relative">
              <IconUserSquareRounded className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-muted" />
              <Input
                type="text"
                autoComplete="name"
                placeholder="Your full name"
                className="h-12 pl-10"
                disabled={submitting}
                {...field("name")}
              />
            </div>
          </Field>

          <Field label="Email">
            <div className="relative">
              <IconAt className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-muted" />
              <Input
                type="email"
                autoComplete="username"
                placeholder="name@company.com"
                className="h-12 pl-10"
                disabled={submitting}
                aria-invalid={!!errors.email}
                {...field("email")}
              />
            </div>
            {errors.email && <p className="text-sm text-red-600 dark:text-red-400">{errors.email.message}</p>}
          </Field>

          <Field label="Password">
            <div className="relative">
              <IconLockPassword className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-muted" />
              <Input
                type={showPassword ? "text" : "password"}
                autoComplete="new-password"
                placeholder="At least 6 characters"
                className="h-12 pl-10 pr-10"
                disabled={submitting}
                aria-invalid={!!errors.password}
                {...field("password")}
              />
              <button
                type="button"
                onClick={onTogglePassword}
                className="absolute right-1.5 top-1/2 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-lg text-ink-muted transition-colors hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500"
                aria-label={showPassword ? "Hide password" : "Show password"}
              >
                {showPassword ? <IconEyeOff className="h-4 w-4" /> : <IconEye className="h-4 w-4" />}
              </button>
            </div>
            {errors.password && <p className="text-sm text-red-600 dark:text-red-400">{errors.password.message}</p>}
          </Field>

          <Button type="submit" size="lg" className="h-12 w-full text-base shadow-[inset_0_1px_0_rgb(255_255_255/0.2),0_8px_20px_-8px_var(--color-brand-600)]">
            Continue
          </Button>
        </>
      ) : (
        <>
          <Field label="Security question">
            <Select
              className="h-12"
              disabled={submitting}
              aria-invalid={!!errors.securityQuestion}
              {...field("securityQuestion")}
            >
              <option value="">Choose a question…</option>
              {SECURITY_QUESTIONS.map((q) => (
                <option key={q} value={q}>
                  {q}
                </option>
              ))}
            </Select>
            {errors.securityQuestion && (
              <p className="text-sm text-red-600 dark:text-red-400">{errors.securityQuestion.message}</p>
            )}
          </Field>

          <Field label="Security answer" hint={<p className="text-xs text-ink-muted">You will use this to reset your password if you ever forget it.</p>}>
            <Input
              type="text"
              autoComplete="off"
              placeholder="Type your answer"
              className="h-12"
              disabled={submitting}
              aria-invalid={!!errors.securityAnswer}
              {...field("securityAnswer")}
            />
            {errors.securityAnswer && (
              <p className="text-sm text-red-600 dark:text-red-400">{errors.securityAnswer.message}</p>
            )}
          </Field>

          <div className="flex gap-3">
            <Button type="button" variant="outline" size="lg" className="h-12" disabled={submitting} onClick={() => setStep(1)}>
              Back
            </Button>
            <Button type="submit" size="lg" className="h-12 flex-1 text-base shadow-[inset_0_1px_0_rgb(255_255_255/0.2),0_8px_20px_-8px_var(--color-brand-600)]" disabled={submitting}>
              {submitting ? "Creating account…" : "Create account"}
            </Button>
          </div>
        </>
      )}
    </form>
  );
}

type ForgotStep = "email" | "answer" | "reset" | "done";

function ForgotPasswordForm({ onDone }: { onDone: () => void }) {
  const [step, setStep] = useState<ForgotStep>("email");
  const [email, setEmail] = useState("");
  const [question, setQuestion] = useState("");
  const [answer, setAnswer] = useState("");
  const [resetToken, setResetToken] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  const heading =
    step === "email"
      ? "Reset your password"
      : step === "answer"
        ? "Security question"
        : step === "reset"
          ? "Choose a new password"
          : "Password updated";

  const sub =
    step === "email"
      ? "Enter your account email to get started."
      : step === "answer"
        ? question
        : step === "reset"
          ? "Pick a strong password you haven't used before."
          : "Your password has been reset successfully.";

  const askQuestion = async () => {
    setBusy(true);
    setError("");
    try {
      const res = await api.auth.forgotPassword(email);
      setQuestion(res.question);
      setStep("answer");
    } catch (err) {
      setError(errorMessage(err));
    } finally {
      setBusy(false);
    }
  };

  const verifyAnswer = async () => {
    setBusy(true);
    setError("");
    try {
      const res = await api.auth.verifySecurityAnswer(email, answer);
      setResetToken(res.resetToken);
      setStep("reset");
    } catch (err) {
      setError(errorMessage(err));
    } finally {
      setBusy(false);
    }
  };

  const doReset = async () => {
    if (newPassword.length < 6) {
      setError("Password must be at least 6 characters");
      return;
    }
    if (newPassword !== confirm) {
      setError("Passwords do not match");
      return;
    }
    setBusy(true);
    setError("");
    try {
      await api.auth.resetPassword(email, resetToken, newPassword);
      setStep("done");
    } catch (err) {
      setError(errorMessage(err));
    } finally {
      setBusy(false);
    }
  };

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        if (step === "email") void askQuestion();
        else if (step === "answer") void verifyAnswer();
        else if (step === "reset") void doReset();
      }}
      className="space-y-5"
      noValidate
    >
      <div>
        <h2 className="font-heading text-[32px] font-bold leading-tight tracking-tight text-ink">
          {heading}
        </h2>
        <p className="mt-2 text-sm text-ink-muted">{sub}</p>
      </div>

      {error && (
        <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-medium text-red-700 dark:border-red-500/30 dark:bg-red-500/10 dark:text-red-300">
          {error}
        </div>
      )}

      {step !== "done" && (
        <ol className="flex items-center gap-1.5 text-xs font-medium text-ink-muted">
          {(["email", "answer", "reset"] as const).map((s, i) => {
            const currentIdx = (["email", "answer", "reset"] as const).indexOf(step);
            return (
              <li key={s} className="flex items-center gap-1.5">
                <span
                  className={cn(
                    "flex h-6 w-6 items-center justify-center rounded-full text-xs",
                    currentIdx === i
                      ? "bg-brand-600 text-white"
                      : currentIdx > i
                        ? "bg-brand-100 text-brand-700 dark:bg-brand-500/15 dark:text-brand-300"
                        : "bg-slate-100 dark:bg-raised"
                  )}
                >
                  {i + 1}
                </span>
                {i < 2 && <span className="h-px w-6 bg-border" />}
              </li>
            );
          })}
        </ol>
      )}

      {step === "email" && (
        <Field label="Email">
          <div className="relative">
            <IconAt className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-muted" />
            <Input
              type="email"
              autoComplete="username"
              placeholder="name@company.com"
              className="h-12 pl-10"
              disabled={busy}
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>
        </Field>
      )}

      {step === "answer" && (
        <Field label="Your answer">
          <div className="relative">
            <IconShieldLock className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-muted" />
            <Input
              type="text"
              autoComplete="off"
              placeholder="Security answer"
              className="h-12 pl-10"
              disabled={busy}
              value={answer}
              onChange={(e) => setAnswer(e.target.value)}
            />
          </div>
        </Field>
      )}

      {step === "reset" && (
        <>
          <Field label="New password">
            <Input
              type="password"
              autoComplete="new-password"
              placeholder="At least 6 characters"
              className="h-12"
              disabled={busy}
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
            />
          </Field>
          <Field label="Confirm new password">
            <Input
              type="password"
              autoComplete="new-password"
              placeholder="Repeat password"
              className="h-12"
              disabled={busy}
              value={confirm}
              onChange={(e) => setConfirm(e.target.value)}
            />
          </Field>
        </>
      )}

      {step === "done" ? (
        <div className="space-y-4">
          <div className="flex flex-col items-center gap-3 rounded-2xl bg-emerald-50 px-6 py-8 dark:bg-emerald-500/10 text-center">
            <IconCircleCheck className="h-10 w-10 text-emerald-500" />
            <p className="text-sm text-emerald-700 dark:text-emerald-300">
              You can now sign in with your new password.
            </p>
          </div>
          <Button type="button" size="lg" className="w-full text-base" onClick={onDone}>
            Back to sign in
          </Button>
        </div>
      ) : (
        <Button type="submit" size="lg" className="h-12 w-full text-base shadow-[inset_0_1px_0_rgb(255_255_255/0.2),0_8px_20px_-8px_var(--color-brand-600)]" disabled={busy}>
          {busy
            ? "Please wait…"
            : step === "email"
              ? "Continue"
              : step === "answer"
                ? "Verify answer"
                : "Reset password"}
        </Button>
      )}
    </form>
  );
}