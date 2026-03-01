"use client";

import { useState } from "react";

export function ContactForm() {
  const [status, setStatus] = useState<"idle" | "sending" | "ok" | "error">("idle");

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    setStatus("sending");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        body: JSON.stringify({
          imie: data.get("imie"),
          adres: data.get("adres"),
          tresc: data.get("tresc"),
        }),
        headers: { "Content-Type": "application/json" },
      });
      if (res.ok) {
        setStatus("ok");
        form.reset();
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  }

  return (
    <form onSubmit={handleSubmit} style={{ maxWidth: 500 }}>
      <p>
        <label>
          Imię i nazwisko / Nazwa: <br />
          <input name="imie" type="text" required />
        </label>
      </p>
      <p>
        <label>
          E-mail: <br />
          <input name="adres" type="email" required />
        </label>
      </p>
      <p>
        <label>
          Wiadomość: <br />
          <textarea name="tresc" required />
        </label>
      </p>
      <button type="submit" disabled={status === "sending"}>
        {status === "sending" ? "Wysyłanie…" : "Wyślij"}
      </button>
      {status === "ok" && <p style={{ color: "green" }}>Wiadomość została wysłana.</p>}
      {status === "error" && <p style={{ color: "red" }}>Wystąpił błąd. Spróbuj ponownie.</p>}
    </form>
  );
}
