"use client";

import {
  useEffect,
  useRef,
  useState,
  type FormEvent,
} from "react";
import { Icon } from "./icons";
import {
  entranceExams,
  governmentExams,
  schoolClasses,
} from "@/lib/site";

type FieldName =
  | "studentName"
  | "guardianName"
  | "phone"
  | "currentClass"
  | "interest"
  | "message";

type FormErrors = Partial<Record<FieldName, string>>;

type EnquirySummary = {
  name: string;
  currentClass: string;
  interest: string;
};

const inputClasses =
  "mt-2 block w-full min-h-12 rounded-xl border border-brand-purple/15 bg-brand-ivory/50 px-4 py-3 text-base text-brand-ink shadow-sm outline-none transition-colors placeholder:text-brand-muted/90 focus:border-brand-purple/45 focus:bg-white focus:ring-4 focus:ring-brand-purple/10 aria-[invalid=true]:border-brand-magenta aria-[invalid=true]:bg-brand-magenta/5";

const labelClasses = "block text-[13px] font-bold text-brand-ink";

const requiredMark = (
  <span className="text-brand-magenta" aria-hidden="true">
    *
  </span>
);

function FieldError({
  id,
  message,
}: {
  id: string;
  message?: string;
}) {
  if (!message) {
    return null;
  }

  return (
    <p
      id={id}
      role="alert"
      className="mt-1.5 flex items-start gap-1.5 text-[11px] font-semibold leading-5 text-brand-magenta"
    >
      <Icon name="close" className="mt-1 h-3 w-3 shrink-0" />
      {message}
    </p>
  );
}

export function AdmissionForm() {
  const formRef = useRef<HTMLFormElement>(null);
  const statusRef = useRef<HTMLDivElement>(null);
  const [submitted, setSubmitted] = useState(false);
  const [attempted, setAttempted] = useState(false);
  const [errors, setErrors] = useState<FormErrors>({});
  const [summary, setSummary] = useState<EnquirySummary | null>(null);

  const errorField = Object.keys(errors)[0] as FieldName | undefined;

  useEffect(() => {
    if (submitted) {
      statusRef.current?.focus();
    }
  }, [submitted]);

  useEffect(() => {
    if (errorField) {
      document.getElementById(errorField)?.focus();
    }
  }, [errorField]);

  function clearError(field: FieldName) {
    setErrors((previous) => {
      if (!previous[field]) {
        return previous;
      }
      const next = { ...previous };
      delete next[field];
      return next;
    });
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);

    const studentName = String(data.get("studentName") ?? "").trim();
    const guardianName = String(data.get("guardianName") ?? "").trim();
    const phoneRaw = String(data.get("phone") ?? "").trim();
    const phone = phoneRaw.replace(/[\s-]/g, "");
    const currentClass = String(data.get("currentClass") ?? "");
    const interest = String(data.get("interest") ?? "");
    const message = String(data.get("message") ?? "").trim();

    const nextErrors: FormErrors = {};

    if (!studentName) {
      nextErrors.studentName = "Enter the student's full name.";
    } else if (studentName.length < 2) {
      nextErrors.studentName = "Enter at least two characters for the name.";
    }

    if (guardianName.length > 80) {
      nextErrors.guardianName = "Keep the guardian name under 80 characters.";
    }

    if (!phone) {
      nextErrors.phone =
        "Enter a 10-digit Indian mobile number starting with 6, 7, 8 or 9.";
    } else if (!/^[6-9]\d{9}$/.test(phone)) {
      nextErrors.phone =
        "Enter a 10-digit Indian mobile number starting with 6, 7, 8 or 9.";
    }

    if (!currentClass) {
      nextErrors.currentClass = "Select the student's current class.";
    }

    if (!interest) {
      nextErrors.interest = "Select the course or exam pathway of interest.";
    }

    if (message.length > 500) {
      nextErrors.message = "Keep the message under 500 characters.";
    }

    setAttempted(true);

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      setSubmitted(false);
      setSummary(null);
      return;
    }

    setErrors({});
    setSummary({
      name: studentName,
      currentClass,
      interest,
    });
    setSubmitted(true);
  }

  function editDetails() {
    setSubmitted(false);
    setAttempted(false);
    setErrors({});
    requestAnimationFrame(() => {
      document.getElementById("studentName")?.focus();
    });
  }

  function startAnother() {
    formRef.current?.reset();
    setSummary(null);
    setErrors({});
    setAttempted(false);
    setSubmitted(false);
    requestAnimationFrame(() => {
      document.getElementById("studentName")?.focus();
    });
  }

  return (
    <div>
      {submitted && summary ? (
        <div
          ref={statusRef}
          tabIndex={-1}
          role="status"
          aria-live="polite"
          className="rounded-[1.5rem] border border-brand-gold/35 bg-brand-gold-soft/20 p-6 sm:p-7"
        >
          <span className="grid h-12 w-12 place-items-center rounded-2xl bg-brand-gold text-brand-plum">
            <Icon name="check" className="h-6 w-6" />
          </span>
          <h3 className="mt-5 font-display text-2xl leading-tight text-brand-ink">
            Thank you, {summary.name}.
          </h3>
          <p className="mt-2 text-sm leading-7 text-brand-muted">
            Your demo enquiry for{" "}
            <strong className="font-bold text-brand-ink">
              {summary.interest}
            </strong>{" "}
            ({summary.currentClass}) has been validated in the browser.
          </p>
          <div className="mt-4 rounded-xl border border-brand-purple/10 bg-white/70 p-4">
            <p className="text-xs leading-6 text-brand-muted">
              <strong className="font-bold text-brand-ink">
                No information was sent or stored.
              </strong>{" "}
              This is a website demo. The institute&apos;s official enquiry
              channel will be connected before launch.
            </p>
          </div>
          <div className="mt-5 flex flex-col gap-2 sm:flex-row">
            <button
              type="button"
              onClick={editDetails}
              className="inline-flex min-h-11 items-center justify-center rounded-full border border-brand-purple/20 bg-white px-5 text-sm font-bold text-brand-purple transition-colors hover:bg-brand-lilac/60"
            >
              Edit details
            </button>
            <button
              type="button"
              onClick={startAnother}
              className="inline-flex min-h-11 items-center justify-center rounded-full px-5 text-sm font-bold text-brand-purple transition-colors hover:bg-brand-lilac/60"
            >
              Start another enquiry
            </button>
          </div>
        </div>
      ) : null}

      <form
        ref={formRef}
        id="admission-enquiry-form"
        onSubmit={handleSubmit}
        noValidate
        className={submitted ? "hidden" : "space-y-5"}
      >
        {attempted && Object.keys(errors).length > 0 ? (
          <div
            role="alert"
            className="rounded-xl border border-brand-magenta/25 bg-brand-magenta/5 px-4 py-3 text-xs font-semibold leading-5 text-brand-magenta"
          >
            Please check the highlighted fields below.
          </div>
        ) : null}

        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label htmlFor="studentName" className={labelClasses}>
              Student name {requiredMark}
            </label>
            <input
              id="studentName"
              name="studentName"
              type="text"
              required
              maxLength={80}
              autoComplete="name"
              placeholder="Full name"
              aria-invalid={Boolean(errors.studentName)}
              aria-describedby={
                errors.studentName ? "studentName-error" : undefined
              }
              onInput={() => clearError("studentName")}
              className={inputClasses}
            />
            <FieldError
              id="studentName-error"
              message={errors.studentName}
            />
          </div>

          <div>
            <label htmlFor="guardianName" className={labelClasses}>
              Parent / guardian name{" "}
              <span className="font-normal text-brand-muted">(optional)</span>
            </label>
            <input
              id="guardianName"
              name="guardianName"
              type="text"
              maxLength={80}
              autoComplete="name"
              placeholder="Parent or guardian name"
              aria-invalid={Boolean(errors.guardianName)}
              aria-describedby={
                errors.guardianName ? "guardianName-error" : undefined
              }
              onInput={() => clearError("guardianName")}
              className={inputClasses}
            />
            <FieldError
              id="guardianName-error"
              message={errors.guardianName}
            />
          </div>
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label htmlFor="phone" className={labelClasses}>
              Mobile number {requiredMark}
            </label>
            <input
              id="phone"
              name="phone"
              type="tel"
              required
              inputMode="tel"
              autoComplete="tel"
              maxLength={10}
              placeholder="10-digit mobile number"
              aria-invalid={Boolean(errors.phone)}
              aria-describedby={
                errors.phone ? "phone-error phone-hint" : "phone-hint"
              }
              onInput={() => clearError("phone")}
              className={inputClasses}
            />
            <p id="phone-hint" className="mt-1.5 text-[11px] text-brand-muted">
              Used only for the institute to respond to this enquiry.
            </p>
            <FieldError id="phone-error" message={errors.phone} />
          </div>

          <div>
            <label htmlFor="currentClass" className={labelClasses}>
              Current class {requiredMark}
            </label>
            <select
              id="currentClass"
              name="currentClass"
              required
              defaultValue=""
              aria-invalid={Boolean(errors.currentClass)}
              aria-describedby={
                errors.currentClass ? "currentClass-error" : undefined
              }
              onChange={() => clearError("currentClass")}
              className={inputClasses}
            >
              <option value="" disabled>
                Select the current class
              </option>
              {schoolClasses.map((className) => (
                <option key={className} value={className}>
                  {className}
                </option>
              ))}
              <option value="Other / not a school student">
                Other / not a school student
              </option>
            </select>
            <FieldError
              id="currentClass-error"
              message={errors.currentClass}
            />
          </div>
        </div>

        <div>
          <label htmlFor="interest" className={labelClasses}>
            Interested course {requiredMark}
          </label>
          <select
            id="interest"
            name="interest"
            required
            defaultValue=""
            aria-invalid={Boolean(errors.interest)}
            aria-describedby={errors.interest ? "interest-error" : undefined}
            onChange={() => clearError("interest")}
            className={inputClasses}
          >
            <option value="" disabled>
              Select a course or exam pathway
            </option>
            <optgroup label="School education">
              <option value="School education — Classes VI–XII (all subjects)">
                Classes VI–XII — All subjects
              </option>
            </optgroup>
            <optgroup label="Government exam preparation">
              {governmentExams.map((exam) => (
                <option
                  key={exam.name}
                  value={`Government exams — ${exam.name}`}
                >
                  {exam.name}
                </option>
              ))}
            </optgroup>
            <optgroup label="Entrance exam preparation">
              {entranceExams.map((exam) => (
                <option key={exam.name} value={`Entrance exams — ${exam.name}`}>
                  {exam.name}
                </option>
              ))}
            </optgroup>
            <option value="Other / not sure">Other / not sure</option>
          </select>
          <FieldError id="interest-error" message={errors.interest} />
        </div>

        <div>
          <label htmlFor="message" className={labelClasses}>
            Message{" "}
            <span className="font-normal text-brand-muted">(optional)</span>
          </label>
          <textarea
            id="message"
            name="message"
            rows={4}
            maxLength={500}
            placeholder="Preferred subjects, exam goal or anything else the institute should know"
            aria-invalid={Boolean(errors.message)}
            aria-describedby={
              errors.message ? "message-error" : "message-hint"
            }
            onInput={() => clearError("message")}
            className={`${inputClasses} resize-y`}
          />
          <p id="message-hint" className="mt-1.5 text-[11px] text-brand-muted">
            Optional. Up to 500 characters.
          </p>
          <FieldError id="message-error" message={errors.message} />
        </div>

        <p className="text-[11px] leading-5 text-brand-muted">
          <span className="text-brand-magenta" aria-hidden="true">
            *
          </span>{" "}
          Required fields. This demo form validates in your browser and does
          not send or store any information.
        </p>

        <button
          type="submit"
          className="btn-gold group inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full border px-6 text-sm font-bold"
        >
          Submit demo enquiry
          <Icon
            name="arrowRight"
            className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
          />
        </button>
      </form>
    </div>
  );
}
