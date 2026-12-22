"use client";

import { useQuotient } from "@quotientjs/react";
import { useCallback, useState } from "react";

// Email topic in Quotient ("Updates") that newsletter signups opt in to.
const NEWSLETTER_TOPIC = "updates";

// Newsletter signup. Returns true when Quotient sent a confirmation email
// (double opt-in) that the person still has to click.
function useSubscribe() {
  const { client } = useQuotient();

  return useCallback(
    async (emailAddress: string) => {
      if (!client) {
        throw new Error("Quotient client not initialized");
      }
      const res = await client.audience.people.subscribeToEmail({
        emailAddress,
        topics: [NEWSLETTER_TOPIC],
      });
      return Boolean(res.confirmationRequested);
    },
    [client],
  );
}

export function Subscribe() {
  const subscribe = useSubscribe();
  const [isExpanded, setIsExpanded] = useState(false);
  const [email, setEmail] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [mustConfirm, setMustConfirm] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setError("");

    try {
      const confirmationRequested = await subscribe(email);
      setMustConfirm(confirmationRequested);
      setIsSubmitted(true);
      setEmail("");
    } catch (err: unknown) {
      setError("Something went wrong. Please try again.");
      console.error("Subscribe error:", err);
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isSubmitted) {
    return (
      <div className="text-[0.85em] text-muted-foreground">
        {mustConfirm
          ? "Almost done: check your inbox to confirm."
          : "Subscribed. Thanks for joining."}
      </div>
    );
  }

  if (!isExpanded) {
    return (
      <button
        onClick={() => setIsExpanded(true)}
        className="text-[0.85em] text-primary underline underline-offset-[0.2em] decoration-1 hover:decoration-2"
      >
        Subscribe for updates →
      </button>
    );
  }

  return (
    <div>
      <form onSubmit={handleSubmit} className="flex items-center gap-2">
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="your@email.com"
          required
          autoFocus
          className="text-[0.85em] px-0 py-0.5 border-0 border-b border-input bg-transparent text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-foreground"
        />
        <button
          type="submit"
          disabled={isSubmitting}
          className="text-[0.85em] text-primary underline underline-offset-[0.2em] decoration-1 hover:decoration-2 disabled:opacity-50"
        >
          {isSubmitting ? "…" : "Subscribe"}
        </button>
        <button
          type="button"
          onClick={() => {
            setIsExpanded(false);
            setError("");
          }}
          className="text-[0.85em] text-muted-foreground hover:text-foreground transition-colors"
        >
          ×
        </button>
      </form>
      {error && <p className="text-destructive text-[0.85em] mt-2">{error}</p>}
    </div>
  );
}
