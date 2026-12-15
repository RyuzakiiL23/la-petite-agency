"use client";

import { useEffect, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import { site } from "@/data/site";

const projectTypes = ["Website", "Design", "Branding", "Not sure yet"];

function Dropdown({
  name,
  options,
  labels,
  className,
}: {
  name: string;
  options: string[];
  labels: Record<string, string>;
  className: string;
}) {
  const [open, setOpen] = useState(false);
  const [selected, setSelected] = useState<string[]>([options[0]]);
  const value = options.filter((o) => selected.includes(o)).join(", ");
  const [active, setActive] = useState(0);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function onDoc(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    }
    document.addEventListener("mousedown", onDoc);
    return () => document.removeEventListener("mousedown", onDoc);
  }, []);

  // "Not sure yet" (last option) is exclusive; at least one must stay selected.
  function toggle(i: number) {
    const o = options[i];
    const exclusive = i === options.length - 1;
    setActive(i);
    setSelected((cur) => {
      if (cur.includes(o)) return cur.length > 1 ? cur.filter((x) => x !== o) : cur;
      if (exclusive) return [o];
      return [...cur.filter((x) => x !== options[options.length - 1]), o];
    });
  }

  function onKeyDown(e: React.KeyboardEvent) {
    if (e.key === "Escape") return setOpen(false);
    if (e.key === "ArrowDown" || e.key === "ArrowUp") {
      e.preventDefault();
      if (!open) return setOpen(true);
      setActive((a) =>
        e.key === "ArrowDown"
          ? Math.min(a + 1, options.length - 1)
          : Math.max(a - 1, 0),
      );
    } else if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      if (open) toggle(active);
      else setOpen(true);
    }
  }

  return (
    <div ref={ref} className="relative">
      <input type="hidden" name={name} value={value} />
      <button
        type="button"
        aria-haspopup="listbox"
        aria-expanded={open}
        onClick={() => setOpen((o) => !o)}
        onKeyDown={onKeyDown}
        className={`${className} flex items-center justify-between text-start cursor-pointer ${
          open ? "border-primary" : ""
        }`}
      >
        <span className="truncate pe-2">{selected.length ? options.filter((o) => selected.includes(o)).map((o) => labels[o] ?? o).join(", ") : ""}</span>
        <svg
          className={`h-4 w-4 text-gray-400 transition-transform ${open ? "rotate-180" : ""}`}
          viewBox="0 0 20 20"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
        >
          <path d="M5 8l5 5 5-5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </button>
      {open && (
        <ul
          role="listbox"
          aria-multiselectable="true"
          className="absolute z-20 mt-2 w-full overflow-hidden rounded-lg border border-white/30 bg-[#0b0913] py-1 shadow-xl"
        >
          {options.map((o, i) => (
            <li
              key={o}
              role="option"
              aria-selected={selected.includes(o)}
              onMouseEnter={() => setActive(i)}
              onClick={() => toggle(i)}
              className={`flex cursor-pointer items-center justify-between px-4 py-2.5 text-sm transition-colors ${
                i === active ? "bg-primary text-black" : "text-white"
              }`}
            >
              {labels[o] ?? o}
              <span
                aria-hidden
                className={`flex h-4 w-4 items-center justify-center rounded border text-[10px] leading-none ${
                  selected.includes(o)
                    ? i === active
                      ? "border-black bg-black text-primary"
                      : "border-primary bg-primary text-black"
                    : i === active
                      ? "border-black"
                      : "border-white/40"
                }`}
              >
                {selected.includes(o) && "✓"}
              </span>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default function ContactForm() {
  const { t } = useTranslation();
  const hasWhatsapp = site.whatsapp.length > 0;
  const [channel, setChannel] = useState<"email" | "whatsapp">(
    hasWhatsapp ? "whatsapp" : "email",
  );
  const [sent, setSent] = useState<null | "email" | "whatsapp">(null);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState("");

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const name = String(f.get("name")).trim();
    const email = String(f.get("email")).trim();
    const type = String(f.get("type"));
    const budget = String(f.get("budget") || "").trim() || "-";
    const message = String(f.get("message")).trim();

    if (channel === "whatsapp") {
      const text = [
        `Hi ${site.name}! I'd like to start a project.`,
        "",
        `Name: ${name}`,
        `Email: ${email}`,
        `Project type: ${type}`,
        `Budget: ${budget}`,
        "",
        message,
      ].join("\n");
      window.open(
        `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}`,
        "_blank",
        "noopener,noreferrer",
      );
      setSent("whatsapp");
      return;
    }

    setError("");
    setSending(true);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          email,
          type,
          budget,
          message,
          website: f.get("website"), // honeypot
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data.code ?? "generic");
      setSent("email");
    } catch (err) {
      const code = err instanceof Error ? err.message : "generic";
      const known = [
        "not_configured",
        "rate_limited",
        "invalid_request",
        "invalid_fields",
        "send_failed",
      ].includes(code);
      setError(
        `${t(`contact.errors.${known ? code : "generic"}`)}${
          hasWhatsapp ? ` ${t("contact.errors.alsoWhatsapp")}` : ""
        }`,
      );
    } finally {
      setSending(false);
    }
  }

  const field =
    "w-full bg-transparent border border-white/30 rounded-lg px-4 py-3 text-white placeholder:text-gray-500 focus:outline-none focus:border-primary";

  if (sent) {
    return (
      <div className="rounded-2xl border border-white/20 p-8 text-white space-y-4">
        <h2 className="text-3xl font-bold">{t("contact.sent.title")}</h2>
        {sent === "whatsapp" ? (
          <p className="text-gray-300">
            {t("contact.sent.whatsapp1")}{" "}
            <a
              className="underline"
              href={`https://wa.me/${site.whatsapp}`}
              target="_blank"
              rel="noopener noreferrer"
            >
              {t("contact.sent.whatsappLink")}
            </a>
            .
          </p>
        ) : (
          <p className="text-gray-300">
            {t("contact.sent.email1")}{" "}
            <span className="underline">{t("contact.sent.emailYour")}</span>{" "}
            {t("contact.sent.email2")}
          </p>
        )}
        <button
          type="button"
          onClick={() => setSent(null)}
          className="text-sm underline text-gray-400 cursor-pointer"
        >
          {t("contact.sent.again")}
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="space-y-5 text-white">
      <div className="grid gap-5 md:grid-cols-2">
        <label className="block">
          <span className="text-sm text-gray-400">{t("contact.form.name")}</span>
          <input name="name" required className={field} placeholder={t("contact.form.namePlaceholder")} />
        </label>
        <label className="block">
          <span className="text-sm text-gray-400">{t("contact.form.email")}</span>
          <input name="email" type="email" required dir="ltr" className={`${field} text-start`} placeholder={t("contact.form.emailPlaceholder")} />
        </label>
      </div>
      <div className="grid gap-5 md:grid-cols-2">
        <div className="block">
          <span className="text-sm text-gray-400">{t("contact.form.projectType")} <span className="text-gray-500">{t("contact.form.selectAll")}</span></span>
          <Dropdown
            name="type"
            options={projectTypes}
            labels={Object.fromEntries(
              projectTypes.map((p) => [p, t(`contact.form.types.${p}`)]),
            )}
            className={field}
          />
        </div>
        <label className="block">
          <span className="text-sm text-gray-400">{t("contact.form.budget")}</span>
          <input name="budget" className={field} placeholder={t("contact.form.budgetPlaceholder")} />
        </label>
      </div>
      <label className="block">
        <span className="text-sm text-gray-400">{t("contact.form.message")}</span>
        <textarea name="message" required rows={6} minLength={10} className={field} />
      </label>
      <input
        name="website"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        className="hidden"
      />
      <fieldset className="space-y-2">
        <legend className="text-sm text-gray-400 mb-2">{t("contact.form.continueWith")}</legend>
        <div className="flex gap-3">
          {(hasWhatsapp ? (["whatsapp", "email"] as const) : (["email"] as const)).map(
            (c) => (
              <label
                key={c}
                className={`cursor-pointer rounded-full border px-5 py-2 text-sm transition-colors ${
                  channel === c
                    ? "border-primary bg-primary text-black"
                    : "border-white/30 hover:border-white"
                }`}
              >
                <input
                  type="radio"
                  name="channel"
                  value={c}
                  checked={channel === c}
                  onChange={() => setChannel(c)}
                  className="sr-only"
                />
                {c === "whatsapp" ? t("contact.form.whatsapp") : t("contact.form.emailChannel")}
              </label>
            ),
          )}
        </div>
      </fieldset>
      {error && (
        <p role="alert" className="text-sm text-red-400">
          {error}
        </p>
      )}
      <button
        type="submit"
        disabled={sending}
        className="px-8 py-3 rounded-full font-semibold border border-white hover:bg-primary hover:border-primary hover:text-black transition-all cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
      >
        {sending ? t("contact.form.sending") : t("contact.form.send")}
      </button>
    </form>
  );
}
