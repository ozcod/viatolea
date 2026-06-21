"use client";

/**
 * Viatolea — Registration Form
 * --------------------------------------------------------
 * Faithful conversion of the "Detailed Registration Form"
 * section from mockup/wireframe.html (lines 3244-3751),
 * trimmed to the MVP field set:
 *
 *   - First name, Last name
 *   - Date of birth
 *   - Height (cm), Weight (kg)
 *   - Username, Email
 *
 * On submit, the profile is persisted to the Zustand store
 * (which writes to localStorage) and the user is routed
 * to the Log tab.
 */

import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import { useAppStore } from "@/lib/store";
import type { UserProfile } from "@/lib/types";

/* ------------------------------------------------------------------ */
/* Helpers                                                             */
/* ------------------------------------------------------------------ */
const todayISO = () => new Date().toISOString().slice(0, 10);

const makeId = () =>
  `usr_${Math.random().toString(36).slice(2, 10)}${Date.now().toString(36)}`;

/* ------------------------------------------------------------------ */
/* Field types                                                         */
/* ------------------------------------------------------------------ */
interface FormState {
  firstName: string;
  lastName: string;
  dateOfBirth: string;
  heightCm: string;
  weightKg: string;
  username: string;
  email: string;
}

type FormErrors = Partial<Record<keyof FormState, string>>;

const INITIAL: FormState = {
  firstName: "",
  lastName: "",
  dateOfBirth: "",
  heightCm: "",
  weightKg: "",
  username: "",
  email: "",
};

function validate(form: FormState): FormErrors {
  const errors: FormErrors = {};
  if (!form.firstName.trim()) errors.firstName = "First name is required";
  if (!form.lastName.trim()) errors.lastName = "Last name is required";
  if (!form.dateOfBirth) errors.dateOfBirth = "Date of birth is required";

  if (!form.heightCm) {
    errors.heightCm = "Height is required";
  } else if (Number(form.heightCm) < 50 || Number(form.heightCm) > 260) {
    errors.heightCm = "Enter a height between 50–260 cm";
  }

  if (!form.weightKg) {
    errors.weightKg = "Weight is required";
  } else if (Number(form.weightKg) < 20 || Number(form.weightKg) > 400) {
    errors.weightKg = "Enter a weight between 20–400 kg";
  }

  if (!form.username.trim()) errors.username = "Username is required";
  else if (form.username.length < 3)
    errors.username = "Username must be at least 3 characters";

  if (!form.email.trim()) errors.email = "Email is required";
  else if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(form.email))
    errors.email = "Enter a valid email address";

  return errors;
}

/* ------------------------------------------------------------------ */
/* Component                                                           */
/* ------------------------------------------------------------------ */
export default function RegisterClient() {
  const router = useRouter();
  const setUser = useAppStore((s) => s.setUser);

  const [form, setForm] = useState<FormState>(INITIAL);
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);

  const update = <K extends keyof FormState>(key: K, value: FormState[K]) => {
    setForm((f) => ({ ...f, [key]: value }));
    if (errors[key]) setErrors((e) => ({ ...e, [key]: undefined }));
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (submitting) return;

    const v = validate(form);
    if (Object.keys(v).length > 0) {
      setErrors(v);
      return;
    }

    setSubmitting(true);

    // Simulate small delay so the submit button can show its loading state
    await new Promise((r) => setTimeout(r, 600));

    const profile: UserProfile = {
      id: makeId(),
      name: `${form.firstName} ${form.lastName}`.trim(),
      createdAt: todayISO(),
      age: computeAge(form.dateOfBirth),
      heightCm: Number(form.heightCm),
      weightKg: Number(form.weightKg),
      goals: "",
    };

    setUser(profile);
    setSuccess(true);

    // Brief "Welcome Aboard" beat, then route
    setTimeout(() => router.push("/log"), 1200);
  };

  return (
    <div className="flex flex-col min-h-screen">
      {/* ---- Header ---- */}
      <header className="bg-mint-surface/80 backdrop-blur w-full top-0 sticky z-50 flex justify-between items-center px-margin-mobile py-md">
        <div className="mx-auto flex items-center justify-center h-10">
          <Image
            src="/logo.svg"
            alt="Viatolea"
            width={240}
            height={80}
            className="w-auto object-contain h-8"
          />
        </div>
      </header>

      <main className="flex-grow w-full max-w-2xl mx-auto px-margin-mobile pb-2xl pt-lg">
        {/* Welcome hero */}
        <section className="mb-xl text-center">
          <h2 className="font-headline-lg-mobile text-headline-lg-mobile text-on-surface mb-xs md:font-headline-lg md:text-headline-lg">
            Create Your Profile
          </h2>
          <p className="font-body-md text-on-surface-variant">
            Let&apos;s set up your personalized health journey.
          </p>
        </section>

        {/* Profile picture placeholder */}
        <div className="flex justify-center mb-xl relative">
          <div className="group relative">
            <div className="w-32 h-32 rounded-full bg-surface-container-lowest border-4 border-white shadow-lg overflow-hidden flex items-center justify-center">
              <span className="material-symbols-outlined text-outline-variant text-5xl">
                person
              </span>
            </div>
            <button
              type="button"
              aria-label="Add profile photo"
              className="absolute bottom-1 right-1 bg-primary text-on-primary w-10 h-10 rounded-full flex items-center justify-center shadow-md bounce-effect hover:scale-105 transition-all"
            >
              <span className="material-symbols-outlined text-xl">
                photo_camera
              </span>
            </button>
          </div>
        </div>

        <form className="space-y-xl" onSubmit={handleSubmit} noValidate>
          {/* Personal Details */}
          <Section
            icon="person_book"
            title="Personal Details"
          >
            <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter">
              <Field
                label="First Name"
                error={errors.firstName}
              >
                <input
                  type="text"
                  value={form.firstName}
                  onChange={(e) => update("firstName", e.target.value)}
                  placeholder="e.g. Alex"
                  className={inputClass(errors.firstName)}
                />
              </Field>
              <Field label="Last Name" error={errors.lastName}>
                <input
                  type="text"
                  value={form.lastName}
                  onChange={(e) => update("lastName", e.target.value)}
                  placeholder="e.g. Rivera"
                  className={inputClass(errors.lastName)}
                />
              </Field>
              <Field
                label="Date of Birth"
                error={errors.dateOfBirth}
                className="md:col-span-2"
              >
                <input
                  type="date"
                  value={form.dateOfBirth}
                  onChange={(e) => update("dateOfBirth", e.target.value)}
                  className={inputClass(errors.dateOfBirth)}
                />
              </Field>
            </div>
          </Section>

          {/* Physical Metrics */}
          <section className="bg-primary-container/10 p-lg rounded-2xl border border-primary/10">
            <SectionHeader icon="monitor_heart" title="Physical Metrics" />
            <div className="grid grid-cols-2 gap-gutter">
              <Field label="Height (cm)" error={errors.heightCm}>
                <div className="relative">
                  <input
                    type="number"
                    inputMode="numeric"
                    min={50}
                    max={260}
                    value={form.heightCm}
                    onChange={(e) => update("heightCm", e.target.value)}
                    placeholder="175"
                    className={inputClass(errors.heightCm) + " pr-10"}
                  />
                  <span className="absolute right-md top-1/2 -translate-y-1/2 font-label-sm text-outline-variant pointer-events-none">
                    cm
                  </span>
                </div>
              </Field>
              <Field label="Weight (kg)" error={errors.weightKg}>
                <div className="relative">
                  <input
                    type="number"
                    inputMode="decimal"
                    min={20}
                    max={400}
                    value={form.weightKg}
                    onChange={(e) => update("weightKg", e.target.value)}
                    placeholder="70"
                    className={inputClass(errors.weightKg) + " pr-10"}
                  />
                  <span className="absolute right-md top-1/2 -translate-y-1/2 font-label-sm text-outline-variant pointer-events-none">
                    kg
                  </span>
                </div>
              </Field>
            </div>
          </section>

          {/* Account & Security */}
          <Section icon="shield_person" title="Account & Security">
            <div className="space-y-md">
              <Field label="Username" error={errors.username}>
                <input
                  type="text"
                  value={form.username}
                  onChange={(e) => update("username", e.target.value)}
                  placeholder="alex_habitmaster"
                  autoCapitalize="none"
                  autoComplete="username"
                  className={inputClass(errors.username)}
                />
              </Field>
              <Field label="Email Address" error={errors.email}>
                <input
                  type="email"
                  value={form.email}
                  onChange={(e) => update("email", e.target.value)}
                  placeholder="alex@example.com"
                  autoCapitalize="none"
                  autoComplete="email"
                  className={inputClass(errors.email)}
                />
              </Field>
            </div>
          </Section>

          {/* Submit */}
          <div className="pt-xl pb-2xl">
            <button
              type="submit"
              disabled={submitting}
              className={`
                squishy-button w-full
                ${
                  success
                    ? "bg-tertiary-container text-on-tertiary-container"
                    : "bg-primary-container text-on-primary-container"
                }
                font-headline-sm text-headline-sm py-md rounded-2xl
                flex items-center justify-center gap-sm shadow-lg
                active:scale-95 transition-all
                disabled:opacity-70 disabled:cursor-not-allowed
              `}
            >
              {submitting && !success ? (
                <>
                  <span className="material-symbols-outlined animate-spin">
                    progress_activity
                  </span>
                  Creating…
                </>
              ) : success ? (
                <>
                  <span className="material-symbols-outlined">check_circle</span>
                  Welcome Aboard!
                </>
              ) : (
                <>
                  Create Account
                  <span className="material-symbols-outlined">arrow_forward</span>
                </>
              )}
            </button>
            <p className="text-center mt-lg font-body-sm text-outline">
              Already have an account?{" "}
              <a className="text-primary font-label-lg hover:underline" href="#">
                Log in here
              </a>
            </p>
          </div>
        </form>
      </main>

      {/* Bottom gradient bar (visual flourish from the wireframe) */}
      <div className="fixed bottom-0 left-0 w-full h-1 bg-gradient-to-r from-primary via-water-accent to-tertiary opacity-40 z-50" />
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Sub-components                                                      */
/* ------------------------------------------------------------------ */

function inputClass(hasError?: string) {
  return [
    "w-full bg-surface-container-lowest border-2 rounded-xl px-md py-sm font-body-md transition-all",
    "placeholder:text-outline-variant",
    hasError
      ? "border-strawberry-error focus:border-strawberry-error"
      : "border-outline-variant/30 focus:border-primary focus:shadow-[0_0_0_2px_rgba(50,106,61,0.10)]",
  ].join(" ");
}

function Section({
  icon,
  title,
  children,
}: {
  icon: string;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section className="space-y-md">
      <SectionHeader icon={icon} title={title} />
      {children}
    </section>
  );
}

function SectionHeader({ icon, title }: { icon: string; title: string }) {
  return (
    <div className="flex items-center gap-xs mb-sm">
      <span
        className="material-symbols-outlined text-primary"
        style={{ fontVariationSettings: '"FILL" 1' }}
        aria-hidden="true"
      >
        {icon}
      </span>
      <h3 className="font-label-lg text-label-lg text-primary uppercase tracking-wider">
        {title}
      </h3>
    </div>
  );
}

function Field({
  label,
  error,
  children,
  className = "",
}: {
  label: string;
  error?: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={`space-y-xs ${className}`}>
      <label className="font-label-lg text-label-lg text-on-surface ml-base block">
        {label}
      </label>
      {children}
      {error && (
        <p
          role="alert"
          className="ml-base text-label-sm text-strawberry-error font-label-sm"
        >
          {error}
        </p>
      )}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Utils                                                               */
/* ------------------------------------------------------------------ */
function computeAge(dob: string): number | undefined {
  if (!dob) return undefined;
  const birth = new Date(dob);
  if (Number.isNaN(birth.getTime())) return undefined;
  const now = new Date();
  let age = now.getFullYear() - birth.getFullYear();
  const m = now.getMonth() - birth.getMonth();
  if (m < 0 || (m === 0 && now.getDate() < birth.getDate())) age--;
  return age;
}
