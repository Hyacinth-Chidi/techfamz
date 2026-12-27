"use client";

import React, { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { Check, Loader2, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";
import { COMMON_SKILLS, COUNTRY_SUGGESTIONS, MAX_SKILLS, ROLES, STEPS } from "./claim-data";
import { PassportPreview } from "./PassportPreview";
import { Stepper } from "./Stepper";

type FormData = { fullName: string; email: string; country: string; role: string; githubUrl: string };
type Errors = Partial<Record<keyof FormData | "skill", string>>;

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function validateStep(step: number, data: FormData): Errors {
  const errors: Errors = {};
  if (step === 0) {
    if (data.fullName.trim().length < 2) errors.fullName = "Enter your full name (at least 2 characters).";
    if (!EMAIL_RE.test(data.email.trim())) errors.email = "Enter a valid email address, like name@example.com.";
  }
  if (step === 1) {
    if (!data.role) errors.role = "Choose the role that fits you best.";
    const link = data.githubUrl.trim();
    if (link && (/\s/.test(link) || !link.includes("."))) {
      errors.githubUrl = "Enter a link like github.com/yourname, or leave it empty.";
    }
  }
  return errors;
}

const labelClass = "mb-2 block font-[650] text-text-primary";
const fieldErrorClass = "mt-2 text-[0.9375rem] font-medium text-danger";
const hintClass = "mt-2 text-[0.9375rem] text-text-muted";

export default function ClaimTIDPage() {
  const router = useRouter();
  const [step, setStep] = useState(0);
  const [maxReached, setMaxReached] = useState(0);
  const [formData, setFormData] = useState<FormData>({ fullName: "", email: "", country: "", role: "", githubUrl: "" });
  const [skills, setSkills] = useState<string[]>([]);
  const [customSkill, setCustomSkill] = useState("");
  const [errors, setErrors] = useState<Errors>({});
  const [submitError, setSubmitError] = useState("");
  const [loading, setLoading] = useState(false);

  const headingRef = useRef<HTMLHeadingElement>(null);
  const hasNavigated = useRef(false);

  // Move focus to the new step's heading (not on first load, so the page doesn't jump)
  useEffect(() => {
    if (hasNavigated.current) headingRef.current?.focus();
  }, [step]);

  const update = (field: keyof FormData, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) setErrors((prev) => ({ ...prev, [field]: undefined }));
  };

  const goTo = (target: number) => {
    hasNavigated.current = true;
    setErrors({});
    setSubmitError("");
    setStep(target);
    setMaxReached((m) => Math.max(m, target));
  };

  const handleContinue = () => {
    const found = validateStep(step, formData);
    if (Object.keys(found).length > 0) {
      setErrors(found);
      const firstField = Object.keys(found)[0];
      document.getElementById(firstField === "role" ? "role-0" : firstField)?.focus();
      return;
    }
    goTo(step + 1);
  };

  const toggleSkill = (skill: string) => {
    setErrors((prev) => ({ ...prev, skill: undefined }));
    setSkills((prev) =>
      prev.includes(skill) ? prev.filter((s) => s !== skill) : prev.length < MAX_SKILLS ? [...prev, skill] : prev
    );
  };

  const addCustomSkill = () => {
    const value = customSkill.trim().replace(/\s+/g, " ");
    if (!value) return;
    if (value.length > 30) {
      setErrors((prev) => ({ ...prev, skill: "Keep each skill under 30 characters." }));
      return;
    }
    if (skills.some((s) => s.toLowerCase() === value.toLowerCase())) {
      setErrors((prev) => ({ ...prev, skill: `${value} is already selected.` }));
      return;
    }
    if (skills.length >= MAX_SKILLS) {
      setErrors((prev) => ({ ...prev, skill: `You can choose up to ${MAX_SKILLS} skills. Remove one to add another.` }));
      return;
    }
    setSkills((prev) => [...prev, value]);
    setCustomSkill("");
    setErrors((prev) => ({ ...prev, skill: undefined }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    // Enter on an earlier step means "Continue", not "submit"
    if (step < STEPS.length - 1) {
      handleContinue();
      return;
    }

    // Re-check everything before sending
    for (let i = 0; i < STEPS.length - 1; i++) {
      const found = validateStep(i, formData);
      if (Object.keys(found).length > 0) {
        goTo(i);
        setErrors(found);
        return;
      }
    }

    setLoading(true);
    setSubmitError("");
    try {
      const res = await fetch("/api/tid", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...formData, skills }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "We couldn't create your TID. Please try again.");

      router.push(`/tid/${data.developer.tid}?${data.existing ? "existing" : "new"}=true`);
    } catch (err: unknown) {
      setSubmitError(err instanceof Error ? err.message : "We couldn't create your TID. Please try again.");
      setLoading(false);
    }
  };

  const isLast = step === STEPS.length - 1;
  const current = STEPS[step];

  return (
    <main>
      <div className="wrap pt-10 pb-20 lg:pt-[60px] lg:pb-[100px]">
        <header className="mb-10 lg:mb-11">
          <h1 className="display display-2">Mint Your Developer Passport</h1>
          <p className="lede mt-[18px] max-w-[42rem]">
            Your permanent developer identity in the African tech ecosystem, with a public page anyone can check. Preview your card in real time as you complete your profile.
          </p>
        </header>

        <div className="grid items-start gap-14 lg:grid-cols-2 lg:gap-[60px]">
          <section aria-label="Claim your TID" className="min-w-0">
            <form onSubmit={handleSubmit} noValidate>
              <Stepper steps={STEPS} current={step} maxReached={maxReached} onSelect={goTo} />

              <p className="mt-8 text-sm text-text-muted">
                Step {step + 1} of {STEPS.length}
              </p>
              <h2 ref={headingRef} tabIndex={-1} className="display display-3 mt-1 outline-none">
                {current.title}
              </h2>
              <p className="mt-3 mb-8">{current.description}</p>

              {/* Step 1: About you */}
              {step === 0 && (
                <div className="flex flex-col gap-5">
                  <div>
                    <label htmlFor="fullName" className={labelClass}>Full name</label>
                    <Input
                      id="fullName"
                      autoComplete="name"
                      placeholder="e.g. Chinua Achebe"
                      value={formData.fullName}
                      onChange={(e) => update("fullName", e.target.value)}
                      aria-invalid={Boolean(errors.fullName)}
                      aria-describedby={errors.fullName ? "fullName-error" : undefined}
                    />
                    {errors.fullName && <p id="fullName-error" className={fieldErrorClass}>{errors.fullName}</p>}
                  </div>
                  <div>
                    <label htmlFor="email" className={labelClass}>Email address</label>
                    <Input
                      id="email"
                      type="email"
                      autoComplete="email"
                      placeholder="name@example.com"
                      value={formData.email}
                      onChange={(e) => update("email", e.target.value)}
                      aria-invalid={Boolean(errors.email)}
                      aria-describedby={errors.email ? "email-error" : "email-hint"}
                    />
                    {errors.email ? (
                      <p id="email-error" className={fieldErrorClass}>{errors.email}</p>
                    ) : (
                      <p id="email-hint" className={hintClass}>
                        Already have a TID? Use the same email to open your existing passport.
                      </p>
                    )}
                  </div>
                  <div>
                    <label htmlFor="country" className={labelClass}>
                      Country <span className="font-normal text-text-muted">(optional)</span>
                    </label>
                    <Input
                      id="country"
                      autoComplete="country-name"
                      list="country-suggestions"
                      placeholder="e.g. Ghana, Kenya, Nigeria"
                      value={formData.country}
                      onChange={(e) => update("country", e.target.value)}
                    />
                    <datalist id="country-suggestions">
                      {COUNTRY_SUGGESTIONS.map((c) => (
                        <option key={c} value={c} />
                      ))}
                    </datalist>
                  </div>
                </div>
              )}

              {/* Step 2: Role */}
              {step === 1 && (
                <div className="flex flex-col gap-6">
                  <fieldset aria-describedby={errors.role ? "role-error" : undefined}>
                    <legend className={labelClass}>Primary role</legend>
                    <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                      {ROLES.map((role, i) => {
                        const selected = formData.role === role;
                        return (
                          <label
                            key={role}
                            className={cn(
                              "flex min-h-[52px] cursor-pointer items-center justify-between gap-3 border-[1.5px] px-4 py-2.5 transition-colors",
                              "has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-(--focus)",
                              selected
                                ? "border-brand bg-accent-blue-glow-soft font-[650] text-text-primary"
                                : "border-border-glass-hover hover:border-text-secondary hover:text-text-primary"
                            )}
                          >
                            <input
                              id={`role-${i}`}
                              type="radio"
                              name="role"
                              value={role}
                              checked={selected}
                              onChange={() => update("role", role)}
                              className="sr-only"
                            />
                            {role}
                            <span
                              className={cn(
                                "flex size-5 shrink-0 items-center justify-center rounded-full border-[1.5px]",
                                selected ? "border-brand bg-brand text-white" : "border-border-glass-hover"
                              )}
                              aria-hidden="true"
                            >
                              {selected && <Check size={12} strokeWidth={3} />}
                            </span>
                          </label>
                        );
                      })}
                    </div>
                    {errors.role && <p id="role-error" className={fieldErrorClass}>{errors.role}</p>}
                  </fieldset>

                  <div>
                    <label htmlFor="githubUrl" className={labelClass}>
                      GitHub or portfolio <span className="font-normal text-text-muted">(optional)</span>
                    </label>
                    <Input
                      id="githubUrl"
                      autoComplete="url"
                      placeholder="github.com/yourhandle"
                      value={formData.githubUrl}
                      onChange={(e) => update("githubUrl", e.target.value)}
                      aria-invalid={Boolean(errors.githubUrl)}
                      aria-describedby={errors.githubUrl ? "githubUrl-error" : undefined}
                    />
                    {errors.githubUrl && <p id="githubUrl-error" className={fieldErrorClass}>{errors.githubUrl}</p>}
                  </div>
                </div>
              )}

              {/* Step 3: Skills */}
              {step === 2 && (
                <div className="flex flex-col gap-5">
                  <div className="flex flex-wrap items-baseline justify-between gap-x-4">
                    <span className="font-[650] text-text-primary">Suggested skills</span>
                    <span className="text-[0.9375rem] text-text-muted tabular-nums" aria-live="polite">
                      {skills.length} of {MAX_SKILLS} selected
                    </span>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {COMMON_SKILLS.map((skill) => {
                      const selected = skills.includes(skill);
                      const full = !selected && skills.length >= MAX_SKILLS;
                      return (
                        <button
                          key={skill}
                          type="button"
                          onClick={() => toggleSkill(skill)}
                          aria-pressed={selected}
                          disabled={full}
                          className={cn(
                            "inline-flex min-h-10 cursor-pointer items-center gap-1.5 border-[1.5px] px-3.5 text-[0.9375rem] font-medium transition-colors",
                            selected
                              ? "border-brand bg-brand text-white"
                              : "border-border-glass-hover hover:border-text-secondary hover:text-text-primary",
                            full && "cursor-not-allowed opacity-40 hover:border-border-glass-hover hover:text-text-secondary"
                          )}
                        >
                          {selected && <Check size={14} aria-hidden="true" />}
                          {skill}
                        </button>
                      );
                    })}
                  </div>

                  <div>
                    <label htmlFor="skill" className={labelClass}>Add another skill</label>
                    <div className="flex gap-2">
                      <Input
                        id="skill"
                        placeholder="e.g. Kotlin, Figma, Solidity"
                        value={customSkill}
                        onChange={(e) => {
                          setCustomSkill(e.target.value);
                          if (errors.skill) setErrors((prev) => ({ ...prev, skill: undefined }));
                        }}
                        onKeyDown={(e) => {
                          if (e.key === "Enter") {
                            e.preventDefault();
                            addCustomSkill();
                          }
                        }}
                        aria-invalid={Boolean(errors.skill)}
                        aria-describedby={errors.skill ? "skill-error" : undefined}
                      />
                      <Button type="button" variant="ink" size="lg" onClick={addCustomSkill}>
                        Add
                      </Button>
                    </div>
                    {errors.skill && <p id="skill-error" className={fieldErrorClass}>{errors.skill}</p>}
                  </div>

                  {skills.some((s) => !COMMON_SKILLS.includes(s)) && (
                    <div className="flex flex-wrap gap-2">
                      {skills
                        .filter((s) => !COMMON_SKILLS.includes(s))
                        .map((s) => (
                          <span
                            key={s}
                            className="inline-flex min-h-10 max-w-full items-center gap-1 bg-brand pl-3.5 text-[0.9375rem] font-medium text-white"
                          >
                            <span className="min-w-0 truncate">{s}</span>
                            <button
                              type="button"
                              onClick={() => toggleSkill(s)}
                              aria-label={`Remove ${s}`}
                              className="grid size-10 shrink-0 cursor-pointer place-items-center outline-offset-[-3px] outline-white hover:bg-black/20"
                            >
                              <X size={16} />
                            </button>
                          </span>
                        ))}
                    </div>
                  )}

                  <p className="text-[0.9375rem] text-text-muted">Skills are optional and you can skip this step.</p>
                </div>
              )}

              {/* Step 4: Review */}
              {step === 3 && (
                <div>
                  {submitError && (
                    <p role="alert" className="mb-6 border-[1.5px] border-danger px-4 py-3.5 font-medium text-danger">
                      {submitError}
                    </p>
                  )}

                  <div className="rows">
                  {[
                    {
                      title: "About you",
                      step: 0,
                      rows: [
                        ["Full name", formData.fullName.trim()],
                        ["Email", formData.email.trim()],
                        ["Country", formData.country.trim() || "Not provided"],
                      ],
                    },
                    {
                      title: "Your role",
                      step: 1,
                      rows: [
                        ["Primary role", formData.role],
                        ["GitHub or portfolio", formData.githubUrl.trim() || "Not provided"],
                      ],
                    },
                  ].map((section) => (
                    <section key={section.title} className="py-5">
                      <div className="mb-3 flex items-baseline justify-between gap-4">
                        <h3 className="text-lg font-[750] text-text-primary">{section.title}</h3>
                        <button type="button" onClick={() => goTo(section.step)} className="under cursor-pointer text-[0.9375rem]">
                          Edit<span className="sr-only"> {section.title.toLowerCase()}</span>
                        </button>
                      </div>
                      <dl className="grid gap-2">
                        {section.rows.map(([label, value]) => (
                          <div key={label} className="grid gap-x-4 sm:grid-cols-[170px_1fr]">
                            <dt className="text-text-muted">{label}</dt>
                            <dd className="min-w-0 break-words text-text-primary">{value}</dd>
                          </div>
                        ))}
                      </dl>
                    </section>
                  ))}

                    <section className="py-5">
                      <div className="mb-3 flex items-baseline justify-between gap-4">
                        <h3 className="text-lg font-[750] text-text-primary">Your skills</h3>
                        <button type="button" onClick={() => goTo(2)} className="under cursor-pointer text-[0.9375rem]">
                          Edit<span className="sr-only"> skills</span>
                        </button>
                      </div>
                      {skills.length > 0 ? (
                        <p className="break-words text-text-primary">{skills.join(", ")}</p>
                      ) : (
                        <p className="text-text-muted">No skills selected</p>
                      )}
                    </section>
                  </div>

                  <p className="mt-6 text-[0.9375rem]">
                    Once issued, your TID is permanently linked to your profile. Anyone can confirm it on your public Techfamz page or by scanning the QR code on your card. Your email is never shown publicly.
                  </p>
                </div>
              )}

              {/* Actions */}
              <div className="mt-9 flex flex-wrap items-center gap-x-7 gap-y-3">
                {isLast ? (
                  <Button type="submit" size="lg" disabled={loading}>
                    {loading ? "Creating your TID..." : "Mint Your Developer Passport"}
                    {loading && <Loader2 className="animate-spin" />}
                  </Button>
                ) : (
                  <Button type="button" size="lg" onClick={handleContinue}>
                    {step === 2 && skills.length === 0 ? "Skip for now" : "Continue"}
                  </Button>
                )}

                {step > 0 ? (
                  <Button type="button" variant="outline" onClick={() => goTo(step - 1)} disabled={loading}>
                    Back
                  </Button>
                ) : (
                  <span className="text-[0.9375rem] text-text-muted">Takes about a minute</span>
                )}
              </div>
            </form>
          </section>

          {/* Live preview and reassurance */}
          <aside className="min-w-0 lg:sticky lg:top-28" aria-label="Passport preview">
            <PassportPreview fullName={formData.fullName} role={formData.role} country={formData.country} skills={skills} />

            <dl className="mt-8 grid gap-x-8 gap-y-5 sm:grid-cols-2">
              <div>
                <dt className="font-[650] text-text-primary">Public Verification</dt>
                <dd className="text-[0.9375rem]">Anyone can confirm your TID on its public Techfamz page.</dd>
              </div>
              <div>
                <dt className="font-[650] text-text-primary">Private Email</dt>
                <dd className="text-[0.9375rem]">Your email is never shown on your public profile.</dd>
              </div>
            </dl>
          </aside>
        </div>
      </div>
    </main>
  );
}
