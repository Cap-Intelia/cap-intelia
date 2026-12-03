import { useState, type FormEvent } from "react";
import { z } from "zod";
import { CONTACT } from "@/lib/site";

const schema = z.object({
  name: z.string().trim().min(1, "Indiquez votre nom").max(100),
  email: z.string().trim().email("E-mail invalide").max(255),
  message: z.string().trim().min(1, "Écrivez un message").max(2000),
});

export function ContactForm() {
  const [status, setStatus] = useState<"idle" | "sending" | "ok" | "error">("idle");
  const [error, setError] = useState("");

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const fd = new FormData(form);
    if (fd.get("_honey")) return;
    const parsed = schema.safeParse(Object.fromEntries(fd));
    if (!parsed.success) { setError(parsed.error.issues[0]?.message ?? "Formulaire invalide"); return; }
    setError(""); setStatus("sending");
    try {
      const res = await fetch(`https://formsubmit.co/ajax/${CONTACT.email}`, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({ ...parsed.data, _subject: "Nouvelle demande de contact — cap-intelia.fr", _template: "table" }),
      });
      if (!res.ok) throw new Error();
      form.reset(); setStatus("ok");
    } catch { setStatus("error"); }
  }

  if (status === "ok") return <p className="rounded-xl bg-primary-foreground/10 p-4 text-sm">Merci, votre message est bien envoyé. Nous revenons vers vous rapidement.</p>;

  const input = "w-full rounded-lg border border-primary-foreground/20 bg-primary-foreground/5 px-3 py-2 text-sm text-primary-foreground placeholder:text-primary-foreground/50 focus:border-accent focus:outline-hidden";
  return (
    <form onSubmit={onSubmit} className="space-y-3" noValidate>
      <input name="_honey" type="text" tabIndex={-1} autoComplete="off" className="hidden" />
      <input name="name" aria-label="Nom" placeholder="Nom" maxLength={100} className={input} />
      <input name="email" type="email" aria-label="E-mail" placeholder="E-mail" maxLength={255} className={input} />
      <textarea name="message" aria-label="Message" placeholder="Votre message" rows={3} maxLength={2000} className={input} />
      {error && <p className="text-xs text-accent-soft">{error}</p>}
      {status === "error" && <p className="text-xs text-accent-soft">L'envoi a échoué. Écrivez-nous à {CONTACT.email}.</p>}
      <button type="submit" disabled={status === "sending"} className="btn btn-accent w-full">{status === "sending" ? "Envoi…" : "Envoyer"}</button>
    </form>
  );
}
