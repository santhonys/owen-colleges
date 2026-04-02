"use client";

import { useEffect, useMemo, useState } from "react";

const defaultForm = {
  visitDate: "",
  weather: "",
  whoWent: "Owen, Anthony, Chelsea",
  surprised: "",
  bestMoment: "",
  pause: "",
  studentsHappy: "",
  couldSee: "",
  keepAliveReason: "",
  owenGut: "",
  parentGut: "",
  campusFeel: "",
  academicImpression: "",
  studentVibe: ""
};

function buildMarkdown(school, form) {
  return `# Visit Report: ${school.name}

> **Date:** ${form.visitDate || "TBD"}
> **Weather:** ${form.weather || "TBD"}
> **Who went:** ${form.whoWent || "TBD"}

## Fast Debrief

**What surprised us?**
${form.surprised || "-"}

**Best moment**
${form.bestMoment || "-"}

**What gave us pause?**
${form.pause || "-"}

**Did the students seem happy?**
${form.studentsHappy || "-"}

**Could Owen see himself here?**
${form.couldSee || "-"}

**Why is this school still on the list?**
${form.keepAliveReason || "-"}

## Quick Scores

| Category | Score |
| --- | --- |
| Owen gut | ${form.owenGut || "-"} |
| Parent gut | ${form.parentGut || "-"} |
| Campus feel | ${form.campusFeel || "-"} |
| Academic impression | ${form.academicImpression || "-"} |
| Student vibe | ${form.studentVibe || "-"} |
`;
}

export function DebriefForm({ school }) {
  const storageKey = `debrief:${school.slug}`;
  const [form, setForm] = useState(defaultForm);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const saved = window.localStorage.getItem(storageKey);
    if (!saved) return;

    try {
      setForm({ ...defaultForm, ...JSON.parse(saved) });
    } catch {
      window.localStorage.removeItem(storageKey);
    }
  }, [storageKey]);

  useEffect(() => {
    window.localStorage.setItem(storageKey, JSON.stringify(form));
  }, [form, storageKey]);

  const markdown = useMemo(() => buildMarkdown(school, form), [form, school]);

  function updateField(event) {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
  }

  async function copyMarkdown() {
    await navigator.clipboard.writeText(markdown);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1800);
  }

  function clearDraft() {
    window.localStorage.removeItem(storageKey);
    setForm(defaultForm);
  }

  return (
    <div className="debrief-layout">
      <section className="panel page-panel">
        <div className="eyebrow">Quick visit capture</div>
        <h2>Fill this out in the car ride home</h2>
        <p className="hero-copy">
          This draft saves in your browser, generates markdown you can paste into the visit file,
          and keeps the debrief under five minutes.
        </p>

        <div className="field">
          <label htmlFor="visitDate">Visit date</label>
          <input id="visitDate" name="visitDate" type="date" value={form.visitDate} onChange={updateField} />
        </div>

        <div className="field">
          <label htmlFor="weather">Weather</label>
          <input id="weather" name="weather" value={form.weather} onChange={updateField} placeholder="Sunny, cold, rainy..." />
        </div>

        <div className="field">
          <label htmlFor="whoWent">Who went</label>
          <input id="whoWent" name="whoWent" value={form.whoWent} onChange={updateField} />
        </div>

        <div className="field">
          <label htmlFor="surprised">What surprised you?</label>
          <textarea id="surprised" name="surprised" value={form.surprised} onChange={updateField} />
        </div>

        <div className="field">
          <label htmlFor="bestMoment">Best moment</label>
          <textarea id="bestMoment" name="bestMoment" value={form.bestMoment} onChange={updateField} />
        </div>

        <div className="field">
          <label htmlFor="pause">What gave you pause?</label>
          <textarea id="pause" name="pause" value={form.pause} onChange={updateField} />
        </div>

        <div className="field">
          <label htmlFor="studentsHappy">Did the students seem happy?</label>
          <textarea id="studentsHappy" name="studentsHappy" value={form.studentsHappy} onChange={updateField} />
        </div>

        <div className="field">
          <label htmlFor="couldSee">Could Owen see himself here?</label>
          <textarea id="couldSee" name="couldSee" value={form.couldSee} onChange={updateField} />
        </div>

        <div className="field">
          <label htmlFor="keepAliveReason">Why is this school still on the list?</label>
          <textarea id="keepAliveReason" name="keepAliveReason" value={form.keepAliveReason} onChange={updateField} />
        </div>

        <div className="field">
          <label htmlFor="owenGut">Owen gut score</label>
          <input id="owenGut" name="owenGut" type="number" min="1" max="10" value={form.owenGut} onChange={updateField} />
        </div>

        <div className="field">
          <label htmlFor="parentGut">Parent gut score</label>
          <input id="parentGut" name="parentGut" type="number" min="1" max="10" value={form.parentGut} onChange={updateField} />
        </div>

        <div className="field">
          <label htmlFor="campusFeel">Campus feel</label>
          <input id="campusFeel" name="campusFeel" type="number" min="1" max="10" value={form.campusFeel} onChange={updateField} />
        </div>

        <div className="field">
          <label htmlFor="academicImpression">Academic impression</label>
          <input
            id="academicImpression"
            name="academicImpression"
            type="number"
            min="1"
            max="10"
            value={form.academicImpression}
            onChange={updateField}
          />
        </div>

        <div className="field">
          <label htmlFor="studentVibe">Student vibe</label>
          <input id="studentVibe" name="studentVibe" type="number" min="1" max="10" value={form.studentVibe} onChange={updateField} />
        </div>

        <div className="actions">
          <button type="button" className="button primary" onClick={copyMarkdown}>
            {copied ? "Copied markdown" : "Copy markdown"}
          </button>
          <button type="button" className="button ghost" onClick={clearDraft}>
            Clear local draft
          </button>
        </div>
      </section>

      <aside className="panel page-panel">
        <div className="eyebrow">Paste into visit file</div>
        <h2>Generated markdown</h2>
        <p className="hero-copy">
          Copy this and paste it into <code>{school.visitFile}</code> when you are back at a keyboard.
        </p>
        <div className="generated">{markdown}</div>
      </aside>
    </div>
  );
}
