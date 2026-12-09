import { useState, type FormEvent } from "react";
import { trackEvent } from "@/lib/posthog";

type Status = "idle" | "sending" | "error" | "sent";

export function ContactForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [botcheck, setBotcheck] = useState("");
  const [status, setStatus] = useState<Status>("idle");
  const [errorMsg, setErrorMsg] = useState("");

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setErrorMsg("");

    if (botcheck) return;

    const isValidEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    if (!name.trim() || !isValidEmail || !message.trim()) {
      setStatus("error");
      setErrorMsg("Please fill in all fields with a valid email.");
      return;
    }

    const accessKey = import.meta.env.VITE_WEB3FORMS_ACCESS_KEY || "86cd6deb-f484-403f-b03a-c3952b75fcad";

    setStatus("sending");

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          access_key: accessKey,
          name: name.trim(),
          email: email.trim(),
          message: message.trim(),
          botcheck,
          subject: `Portfolio enquiry from ${name.trim()}`,
        }),
      });

      const data = await response.json();

      if (data.success) {
        setStatus("sent");
        trackEvent("contact_form_sent", {});
        setName("");
        setEmail("");
        setMessage("");
      } else {
        setStatus("error");
        setErrorMsg(data.message || "Failed to send. Try again.");
      }
    } catch {
      setStatus("error");
      setErrorMsg("Network error. Please email directly.");
    }
  };

  const fieldClass =
    "w-full min-h-12 border border-hairline-strong bg-canvas px-4 py-3 text-fluid-sm text-ink placeholder:text-mute focus:border-accent focus:outline-none disabled:opacity-60";

  const busy = status === "sending" || status === "sent";

  return (
    <form onSubmit={handleSubmit} noValidate data-ph-no-capture className="mt-6 flex w-full flex-col gap-4 text-left">
      <input
        type="text"
        name="botcheck"
        value={botcheck}
        onChange={(event) => setBotcheck(event.target.value)}
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        className="hidden"
      />
      <div className="grid gap-3 sm:grid-cols-2">
        <label className="flex flex-col gap-1.5">
          <span className="font-mono text-fluid-caption uppercase tracking-widest text-mute">name</span>
          <input
            type="text"
            name="name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Your name"
            className={fieldClass}
            autoComplete="name"
            disabled={busy}
            aria-invalid={status === "error" && !name.trim()}
          />
        </label>
        <label className="flex flex-col gap-1.5">
          <span className="font-mono text-fluid-caption uppercase tracking-widest text-mute">email</span>
          <input
            type="email"
            name="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@example.com"
            className={fieldClass}
            autoComplete="email"
            disabled={busy}
            aria-invalid={status === "error" && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)}
          />
        </label>
      </div>
      <label className="flex flex-col gap-1.5">
        <span className="font-mono text-fluid-caption uppercase tracking-widest text-mute">message</span>
        <textarea
          name="message"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Tell me about your project…"
          rows={4}
          className={`${fieldClass} resize-y`}
          disabled={busy}
          aria-invalid={status === "error" && !message.trim()}
        />
      </label>

      <div className="mt-1 flex flex-wrap items-center gap-3">
        <button
          type="submit"
          disabled={busy}
          className="pill-primary min-h-12 px-6 disabled:cursor-not-allowed disabled:opacity-70"
        >
          <span className="text-term-green">$</span> {status === "sending" ? "sending..." : status === "sent" ? "sent ✓" : "send message"}
        </button>
        {status === "error" && (
          <span className="text-fluid-caption text-term-red" role="alert">
            {errorMsg || "Something went wrong. Please try again or email directly."}
          </span>
        )}
        {status === "sent" && (
          <span className="text-fluid-caption text-signal" role="status">
            Message sent! I'll get back to you soon.
          </span>
        )}
      </div>
      <p className="font-mono text-xs leading-relaxed text-mute">Form fields are excluded from analytics and sent securely through Web3Forms.</p>
    </form>
  );
}
