import Link from "next/link";
import { AppShell } from "@/components/AppShell";
import { SchoolCard } from "@/components/SchoolCard";
import { getSchools, groupSchoolsByBoard, summarizeStats } from "@/lib/schools";

export default async function HomePage() {
  const schools = await getSchools();
  const columns = groupSchoolsByBoard(schools);
  const stats = summarizeStats(schools);

  return (
    <AppShell currentPath="/">
      <section className="hero">
        <div className="panel hero-main">
          <div className="eyebrow">Board-first MVP</div>
          <h2>Keep the schools organized. Capture the real feeling. Narrow the list honestly.</h2>
          <p className="hero-copy">
            This version is intentionally simple: school cards, detail pages, archive history, and
            a fast post-visit debrief. No fake precision. No heavy backend. Just the stuff that
            helps the family remember what actually mattered.
          </p>

          <ul className="highlight-list">
            <li>Every live school needs a reason it is still alive.</li>
            <li>Every visit should turn into a quick same-day debrief.</li>
            <li>The board should make the current search shape obvious in one glance.</li>
          </ul>

          <div className="actions">
            <Link href="/archive" className="button primary">
              View archived schools
            </Link>
          </div>
        </div>

        <aside className="panel hero-side">
          <div className="stat-grid">
            <div className="stat-card">
              <div className="stat-label">Total schools</div>
              <div className="stat-value">{stats.total}</div>
              <div className="stat-note">The current full universe of tracked options.</div>
            </div>
            <div className="stat-card">
              <div className="stat-label">Still active</div>
              <div className="stat-value">{stats.active}</div>
              <div className="stat-note">Everything not yet archived out of the process.</div>
            </div>
            <div className="stat-card">
              <div className="stat-label">Visited</div>
              <div className="stat-value">{stats.visited}</div>
              <div className="stat-note">Schools with a real in-person read instead of theory.</div>
            </div>
            <div className="stat-card">
              <div className="stat-label">Need research</div>
              <div className="stat-value">{stats.needResearch}</div>
              <div className="stat-note">The schools still waiting for clearer signal.</div>
            </div>
          </div>
        </aside>
      </section>

      <section className="board" aria-label="College board">
        {columns.map((column) => (
          <section key={column.key} className="column">
            <div className="column-head">
              <div>
                <div className="column-title">{column.title}</div>
                <div className="stat-note">{column.description}</div>
              </div>
              <div className="column-count">{column.schools.length}</div>
            </div>

            {column.schools.length ? (
              column.schools.map((school) => <SchoolCard key={school.slug} school={school} />)
            ) : (
              <div className="empty-state">Nothing in this lane yet.</div>
            )}
          </section>
        ))}
      </section>

      <p className="footer-note">
        Want to capture a visit fast? Open any school and jump into its quick debrief page.
      </p>
    </AppShell>
  );
}
