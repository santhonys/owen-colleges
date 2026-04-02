import Link from "next/link";
import { notFound } from "next/navigation";
import { AppShell } from "@/components/AppShell";
import { MarkdownContent } from "@/components/MarkdownContent";
import { getSchoolBySlug, getSchoolMarkdown } from "@/lib/schools";

function money(value) {
  if (!value) return "—";
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0
  }).format(value);
}

function Facts({ school }) {
  const facts = [
    ["Location", school.location || "—"],
    ["Type", school.type || "—"],
    ["Setting", school.setting || "—"],
    ["Tier", school.tier || "—"],
    ["Undergrad size", school.undergradSize?.toLocaleString() || "—"],
    ["Acceptance rate", school.acceptanceRate || "—"],
    ["Middle 50 ACT", school.middle50Act || "—"],
    ["Middle 50 SAT", school.middle50Sat || "—"],
    ["Ranking", school.ranking ? `#${school.ranking}` : "—"],
    ["Est. net price", money(school.estimatedNetPrice)]
  ];

  return (
    <div className="facts-grid">
      {facts.map(([label, value]) => (
        <div className="fact" key={label}>
          <span className="fact-label">{label}</span>
          <span className="fact-value">{value}</span>
        </div>
      ))}
    </div>
  );
}

export default async function SchoolPage({ params }) {
  const { slug } = await params;
  const school = await getSchoolBySlug(slug);

  if (!school) notFound();

  const schoolMarkdown = await getSchoolMarkdown(school.schoolFile);
  const visitMarkdown = await getSchoolMarkdown(school.visitFile);

  return (
    <AppShell currentPath="/">
      <section className="detail-grid">
        <div className="detail-stack">
          <section className="panel page-panel">
            <div className="eyebrow">{school.location || "School detail"}</div>
            <h2 className="detail-title">{school.name}</h2>
            <div className="detail-meta">
              <span className="pill">{school.type || "School"}</span>
              {school.setting ? <span className="pill secondary">{school.setting}</span> : null}
              {school.visitStatus ? <span className="pill accent">{school.visitStatus}</span> : null}
            </div>

            <div className="why-card">
              <div className="why-label">Why still on list?</div>
              <p className="why-text">{school.whyStillOnList || "Still waiting on a clearer reason."}</p>
            </div>

            <div className="score-row">
              <div className="score">
                <span className="score-label">Owen gut</span>
                <span className="score-value">{school.owenGut ?? "—"}</span>
              </div>
              <div className="score">
                <span className="score-label">Parent gut</span>
                <span className="score-value">{school.parentGut ?? "—"}</span>
              </div>
            </div>

            <div className="actions">
              <Link href={`/debrief/${school.slug}`} className="button primary">
                Open quick debrief
              </Link>
              <Link href="/" className="button">
                Back to board
              </Link>
            </div>
          </section>

          <section className="panel page-panel">
            <div className="eyebrow">Quick facts</div>
            <h3>The board-level context</h3>
            <Facts school={school} />
          </section>

          <section className="panel page-panel">
            <div className="eyebrow">School notes</div>
            <h3>Existing research markdown</h3>
            <MarkdownContent
              source={schoolMarkdown}
              fallback="No school note yet. The app is ready whenever the markdown is."
            />
          </section>
        </div>

        <div className="detail-stack">
          <section className="panel page-panel">
            <div className="eyebrow">Visit debrief</div>
            <h3>What the family has captured so far</h3>
            <MarkdownContent
              source={visitMarkdown}
              fallback="No visit debrief yet. Use the quick debrief flow after a campus visit."
            />
          </section>

          <section className="panel page-panel">
            <div className="eyebrow">Source files</div>
            <h3>File-based and inspectable</h3>
            <ul className="simple-list">
              <li>
                School markdown: <code>{school.schoolFile}</code>
              </li>
              <li>
                Visit markdown: <code>{school.visitFile}</code>
              </li>
              <li>
                Structured board data: <code>app-data/schools.json</code>
              </li>
            </ul>
          </section>
        </div>
      </section>
    </AppShell>
  );
}
