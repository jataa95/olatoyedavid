"use client";

import { useEffect, useState, type FormEvent } from "react";
import { site, works } from "@/content/site";
import { Arrow } from "./ui";

const options = [
  ...works.map((w) => `The work “${w.title}”`),
  "A commissioned painting",
  "Within-price sales",
  "An exhibition or collaboration",
  "Something else",
];

export function Enquiry() {
  const [interest, setInterest] = useState(options[0]);
  const [sent, setSent] = useState<null | "mail" | "dm">(null);

  useEffect(() => {
    const on = (e: Event) => {
      const title = (e as CustomEvent<string>).detail;
      const match = options.find((o) => o.includes(`“${title}”`));
      if (match) setInterest(match);
    };
    window.addEventListener("enquire", on);
    return () => window.removeEventListener("enquire", on);
  }, []);

  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const d = new FormData(e.currentTarget);
    const body = [
      `Hello David,`,
      ``,
      `${d.get("story") || ""}`,
      ``,
      `Interested in: ${interest}`,
      `Based in: ${d.get("country") || "-"}`,
      ``,
      `${d.get("name")} · ${d.get("email")}`,
    ].join("\n");

    if (site.email) {
      const subject = `Enquiry: ${interest}`;
      window.location.href = `mailto:${site.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
      setSent("mail");
      return;
    }
    // No studio email yet: copy the message and open an Instagram DM.
    try {
      await navigator.clipboard.writeText(body);
    } catch {}
    window.open(site.instagram.dm, "_blank", "noopener");
    setSent("dm");
  }

  return (
    <form className="form" onSubmit={submit}>
      <div className="form__row">
        <label>
          <span>Your name</span>
          <input name="name" required autoComplete="name" placeholder="Adaeze Okafor" />
        </label>
        <label>
          <span>Email</span>
          <input name="email" type="email" required autoComplete="email" placeholder="you@example.com" />
        </label>
      </div>
      <fieldset>
        <legend>I’m interested in</legend>
        <div className="chips">
          {options.map((o) => (
            <label key={o} className={`chip ${interest === o ? "is-on" : ""}`}>
              <input type="radio" name="interest" value={o} checked={interest === o} onChange={() => setInterest(o)} />
              {o}
            </label>
          ))}
        </div>
      </fieldset>
      <label>
        <span>Where are you based?</span>
        <input name="country" autoComplete="country-name" placeholder="Lagos, London, New York…" />
      </label>
      <label>
        <span>Tell David more</span>
        <textarea name="story" rows={4} placeholder="The work you saw, the room it would live in, or the idea you have…" />
      </label>
      <button className="pill pill--accent" type="submit">
        <span>{site.email ? "Send enquiry" : "Send via Instagram"}</span>
        <span className="pill__dot">
          <Arrow />
        </span>
      </button>
      <p className="form__note" aria-live="polite">
        {sent === "dm"
          ? "Your message has been copied. Paste it into the Instagram chat that just opened."
          : sent === "mail"
            ? "Your email app should open with the message ready to send."
            : site.email
              ? <>Or write directly to <a href={`mailto:${site.email}`}>{site.email}</a></>
              : <>Or message <a href={site.instagram.href} target="_blank" rel="noreferrer">{site.instagram.handle}</a> on Instagram directly.</>}
      </p>
    </form>
  );
}
