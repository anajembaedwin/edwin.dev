"use client";

import { useState } from "react";

type Status = "idle" | "sending" | "success" | "error";

export function ContactForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState<Status>("idle");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("sending");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, message }),
      });

      if (res.ok) {
        setStatus("success");
        setName("");
        setEmail("");
        setMessage("");
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  };

  if (status === "success") {
    return (
      <div className="font-mono text-sm">
        <p style={{ color: "var(--accent-green)" }}>
          ✓ Message sent. Exit code 0.
        </p>
        <p style={{ color: "var(--text-muted)" }} className="ml-2 mt-1">
          {`  I'll get back to you within 48h.`}
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="font-mono text-sm space-y-4">
      <div className="flex items-start gap-2">
        <label
          htmlFor="name"
          className="text-xs whitespace-nowrap mt-1"
          style={{ color: "var(--text-muted)", minWidth: "160px" }}
        >
          Enter your name:
        </label>
        <input
          id="name"
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
          className="flex-1 bg-transparent outline-none text-sm border-b pb-0.5"
          style={{
            borderColor: "var(--border-strong)",
            color: "var(--text-primary)",
            caretColor: "var(--accent-blue)",
          }}
          placeholder="_______________"
        />
      </div>

      <div className="flex items-start gap-2">
        <label
          htmlFor="email"
          className="text-xs whitespace-nowrap mt-1"
          style={{ color: "var(--text-muted)", minWidth: "160px" }}
        >
          Enter your email:
        </label>
        <input
          id="email"
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
          className="flex-1 bg-transparent outline-none text-sm border-b pb-0.5"
          style={{
            borderColor: "var(--border-strong)",
            color: "var(--text-primary)",
            caretColor: "var(--accent-blue)",
          }}
          placeholder="_______________"
        />
      </div>

      <div className="flex items-start gap-2">
        <label
          htmlFor="message"
          className="text-xs whitespace-nowrap mt-1"
          style={{ color: "var(--text-muted)", minWidth: "160px" }}
        >
          Enter your message:
        </label>
        <textarea
          id="message"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          required
          rows={4}
          className="flex-1 bg-transparent outline-none text-sm border-b pb-0.5 resize-none"
          style={{
            borderColor: "var(--border-strong)",
            color: "var(--text-primary)",
            caretColor: "var(--accent-blue)",
          }}
          placeholder="_______________"
        />
      </div>

      {status === "error" && (
        <p style={{ color: "var(--accent-red)" }}>
          ✗ Send failed. Exit code 1. Try again.
        </p>
      )}

      <div className="pt-2">
        <button
          type="submit"
          disabled={status === "sending"}
          className="border px-4 py-1.5 text-sm transition-colors duration-200"
          style={{
            borderColor: "var(--border-strong)",
            color:
              status === "sending"
                ? "var(--text-muted)"
                : "var(--accent-green)",
            backgroundColor: "transparent",
            cursor: status === "sending" ? "not-allowed" : "pointer",
          }}
        >
          {status === "sending" ? "[ running ./send... ]" : "[ run ./send ]"}
        </button>
      </div>
    </form>
  );
}
