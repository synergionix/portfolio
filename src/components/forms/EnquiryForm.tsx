import { useEffect, useId, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { AlertCircle, ArrowRight, CheckCircle2, Loader2, Send, ShieldCheck } from "lucide-react";
import { serviceOptions, site } from "@/content/site";
import { cn } from "@/lib/utils";

type Variant = "contact" | "consultation";
type Status = "idle" | "submitting" | "success" | "error";

type FormValues = {
  name: string;
  email: string;
  company: string;
  phone: string;
  service: string;
  message: string;
  preferredDate: string;
  preferredTime: string;
  gotcha: string;
};

const emptyValues: FormValues = {
  name: "",
  email: "",
  company: "",
  phone: "",
  service: "",
  message: "",
  preferredDate: "",
  preferredTime: "",
  gotcha: "",
};

const endpoints: Record<Variant, string> = {
  contact: "https://formspree.io/f/xkgbaqlb",
  consultation: "https://formspree.io/f/xvgrnvpa",
};

const preferredTimes = [
  "9:00 AM",
  "10:00 AM",
  "11:00 AM",
  "1:00 PM",
  "2:00 PM",
  "3:00 PM",
  "4:00 PM",
];

type EnquiryFormProps = {
  variant: Variant;
  /** Optional service preselected (must match one of serviceOptions). */
  defaultService?: string;
  className?: string;
};

export default function EnquiryForm({
  variant,
  defaultService = "",
  className,
}: EnquiryFormProps) {
  const isConsultation = variant === "consultation";
  const uid = useId().replace(/:/g, "");
  const fieldId = (name: string) => `${uid}-${name}`;
  const [values, setValues] = useState<FormValues>({
    ...emptyValues,
    service: defaultService,
  });
  const [status, setStatus] = useState<Status>("idle");
  const [errorMessage, setErrorMessage] = useState("");
  const statusRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (status === "success" || status === "error") {
      statusRef.current?.focus();
    }
  }, [status]);

  const update =
    (field: keyof FormValues) =>
    (event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
      setValues((current) => ({ ...current, [field]: event.target.value }));
    };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (status === "submitting") return;

    setStatus("submitting");
    setErrorMessage("");

    const payload = {
      name: values.name.trim(),
      email: values.email.trim(),
      company: values.company.trim(),
      phone: values.phone.trim(),
      service: values.service,
      message: values.message.trim(),
      ...(isConsultation
        ? { preferredDate: values.preferredDate, preferredTime: values.preferredTime }
        : {}),
      _gotcha: values.gotcha,
      _replyto: values.email.trim(),
      _subject: isConsultation
        ? `Consultation request from ${values.name.trim()} - ${values.service}`
        : `New inquiry from ${values.name.trim()} - ${values.service}`,
    };

    try {
      const response = await fetch(endpoints[variant], {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify(payload),
      });

      if (!response.ok) {
        let detail = "";
        try {
          const data = (await response.json()) as { errors?: { message?: string }[] };
          detail = data.errors?.map((item) => item.message ?? "").filter(Boolean).join(" ") ?? "";
        } catch {
          // Ignore parse failures; fall back to the generic message.
        }
        throw new Error(detail || "The form could not be submitted.");
      }

      setStatus("success");
      setValues({ ...emptyValues, service: defaultService });
    } catch (error) {
      setErrorMessage(
        error instanceof Error && error.message && error.message !== "The form could not be submitted."
          ? error.message
          : "Something went wrong while sending your message.",
      );
      setStatus("error");
    }
  };

  if (status === "success") {
    return (
      <div
        ref={statusRef}
        role="status"
        tabIndex={-1}
        className={cn(
          "flex flex-col items-start border border-primary/25 bg-primary/[0.045] p-7 outline-none sm:p-9",
          className,
        )}
      >
        <span className="flex h-12 w-12 items-center justify-center border border-primary/25 bg-white text-primary">
          <CheckCircle2 className="h-6 w-6" aria-hidden="true" />
        </span>
        <h3 className="mt-5 text-[1.6rem] font-extrabold leading-tight tracking-[-0.03em] text-ink">
          {isConsultation ? "Consultation request received." : "Message sent successfully."}
        </h3>
        <p className="mt-3 max-w-md text-[15px] leading-relaxed text-muted-foreground">
          {isConsultation
            ? "Thank you. We will contact you within 24 hours to confirm your appointment and share the meeting details."
            : "Thank you for getting in touch. We will get back to you within 24 hours."}
        </p>
        <p className="mt-4 text-[13px] leading-relaxed text-muted-foreground">
          Need to add something urgent? Email{" "}
          <a
            href={`mailto:${site.email}`}
            className="font-semibold text-primary underline underline-offset-4 hover:text-ink"
          >
            {site.email}
          </a>
          .
        </p>
        <button
          type="button"
          onClick={() => setStatus("idle")}
          className="mt-7 inline-flex h-11 items-center gap-2 rounded-[3px] border border-ink/20 bg-white px-5 text-[13px] font-bold text-ink transition-colors hover:border-ink/45"
        >
          {isConsultation ? "Submit Another Request" : "Send Another Message"}
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>
    );
  }

  const isSubmitting = status === "submitting";

  return (
    <form onSubmit={handleSubmit} noValidate={false} className={cn("space-y-6", className)}>
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor={fieldId("name")} className="field-label">
            Full Name <span className="text-destructive">*</span>
          </label>
          <input
            id={fieldId("name")}
            name="name"
            type="text"
            required
            autoComplete="name"
            value={values.name}
            onChange={update("name")}
            placeholder="Your full name"
            className="field-input"
          />
        </div>
        <div>
          <label htmlFor={fieldId("email")} className="field-label">
            Email Address <span className="text-destructive">*</span>
          </label>
          <input
            id={fieldId("email")}
            name="email"
            type="email"
            required
            autoComplete="email"
            value={values.email}
            onChange={update("email")}
            placeholder="you@company.com"
            className="field-input"
          />
        </div>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor={fieldId("company")} className="field-label">
            Company Name
          </label>
          <input
            id={fieldId("company")}
            name="company"
            type="text"
            autoComplete="organization"
            value={values.company}
            onChange={update("company")}
            placeholder="Your organisation"
            className="field-input"
          />
        </div>
        <div>
          <label htmlFor={fieldId("phone")} className="field-label">
            Phone Number
          </label>
          <input
            id={fieldId("phone")}
            name="phone"
            type="tel"
            autoComplete="tel"
            value={values.phone}
            onChange={update("phone")}
            placeholder="+91 or international number"
            className="field-input"
          />
        </div>
      </div>

      <div>
        <label htmlFor={fieldId("service")} className="field-label">
          Service of Interest <span className="text-destructive">*</span>
        </label>
        <select
          id={fieldId("service")}
          name="service"
          required
          value={values.service}
          onChange={update("service")}
          className="field-input appearance-none bg-[length:14px] bg-[right_0.9rem_center] bg-no-repeat pr-10"
          style={{
            backgroundImage:
              "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 20 20' fill='none' stroke='%230f1a2b' stroke-width='1.8' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='m5 7.5 5 5 5-5'/%3E%3C/svg%3E\")",
          }}
        >
          <option value="" disabled>
            Select a Service
          </option>
          {serviceOptions.map((option) => (
            <option key={option} value={option}>
              {option}
            </option>
          ))}
        </select>
      </div>

      {isConsultation && (
        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label htmlFor={fieldId("preferredDate")} className="field-label">
              Preferred Date
            </label>
            <input
              id={fieldId("preferredDate")}
              name="preferredDate"
              type="date"
              value={values.preferredDate}
              onChange={update("preferredDate")}
              className="field-input"
            />
          </div>
          <div>
            <label htmlFor={fieldId("preferredTime")} className="field-label">
              Preferred Time
            </label>
            <select
              id={fieldId("preferredTime")}
              name="preferredTime"
              value={values.preferredTime}
              onChange={update("preferredTime")}
              className="field-input appearance-none bg-[length:14px] bg-[right_0.9rem_center] bg-no-repeat pr-10"
              style={{
                backgroundImage:
                  "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 20 20' fill='none' stroke='%230f1a2b' stroke-width='1.8' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='m5 7.5 5 5 5-5'/%3E%3C/svg%3E\")",
              }}
            >
              <option value="">Select a Time (IST)</option>
              {preferredTimes.map((time) => (
                <option key={time} value={time}>
                  {time}
                </option>
              ))}
            </select>
          </div>
        </div>
      )}

      <div>
        <label htmlFor={fieldId("message")} className="field-label">
          {isConsultation ? "Tell Us About Your Project" : "Message"}{" "}
          {!isConsultation && <span className="text-destructive">*</span>}
        </label>
        <textarea
          id={fieldId("message")}
          name="message"
          required={!isConsultation}
          rows={isConsultation ? 4 : 5}
          value={values.message}
          onChange={update("message")}
          placeholder={
            isConsultation
              ? "Describe your current challenges, systems and goals..."
              : "Tell us about your project, timeline or requirements..."
          }
          className="field-input h-auto min-h-[132px] resize-y py-3 leading-relaxed"
        />
      </div>

      {/* Honeypot for spam bots — hidden from assistive technology and keyboard users */}
      <div className="hidden" aria-hidden="true">
        <label htmlFor={fieldId("gotcha")}>Leave this field empty</label>
        <input
          id={fieldId("gotcha")}
          name="_gotcha"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={values.gotcha}
          onChange={update("gotcha")}
        />
      </div>

      {status === "error" && (
        <div
          ref={statusRef}
          role="alert"
          tabIndex={-1}
          className="flex items-start gap-3 border border-destructive/30 bg-destructive/[0.05] p-4 text-[13px] leading-relaxed text-foreground outline-none"
        >
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-destructive" aria-hidden="true" />
          <div>
            <p className="font-bold text-ink">We Could Not Send Your Message.</p>
            <p className="mt-1 text-muted-foreground">
              {errorMessage} Please try again, or email us directly at{" "}
              <a
                href={`mailto:${site.email}`}
                className="font-semibold text-primary underline underline-offset-4"
              >
                {site.email}
              </a>
              .
            </p>
          </div>
        </div>
      )}

      <div className="flex flex-col gap-4 border-t border-border pt-6 sm:flex-row sm:items-center sm:justify-between">
        <p className="flex items-start gap-2 text-[12px] leading-relaxed text-muted-foreground sm:max-w-[260px]">
          <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
          <span>
            We use your details only to respond to this enquiry. See our{" "}
            <Link to="/privacy/" className="font-semibold text-primary underline underline-offset-2">
              Privacy Policy
            </Link>
            .
          </span>
        </p>
        <button
          type="submit"
          disabled={isSubmitting}
          className="group inline-flex h-12 shrink-0 items-center justify-center gap-2 rounded-[3px] bg-primary px-7 text-sm font-bold text-white transition-colors hover:bg-blue-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-70"
        >
          {isSubmitting ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
              {isConsultation ? "Scheduling..." : "Sending..."}
            </>
          ) : isConsultation ? (
            <>
              Schedule Consultation
              <ArrowRight
                className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </>
          ) : (
            <>
              Send Message
              <Send className="h-4 w-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
            </>
          )}
        </button>
      </div>
    </form>
  );
}
