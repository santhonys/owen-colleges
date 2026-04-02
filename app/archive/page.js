import { AppShell } from "@/components/AppShell";
import { SchoolCard } from "@/components/SchoolCard";
import { getSchools } from "@/lib/schools";

export default async function ArchivePage() {
  const schools = await getSchools();
  const archived = schools.filter((school) => school.boardStatus === "not-a-fit");

  return (
    <AppShell currentPath="/archive">
      <section className="panel page-panel">
        <div className="eyebrow">Archive</div>
        <h2>Schools that are out, with context</h2>
        <p className="hero-copy">
          The point of the archive is simple: once a school is out, we keep the reason so the
          family does not have to debate it from scratch later.
        </p>
      </section>

      <section style={{ marginTop: 18 }} className="board">
        {archived.length ? (
          archived.map((school) => <SchoolCard key={school.slug} school={school} />)
        ) : (
          <div className="panel page-panel">
            <div className="eyebrow">Nothing archived yet</div>
            <h2>The list is still wide open</h2>
            <p className="hero-copy">
              When a school drops out, give it a clear reason so the archive becomes useful memory
              instead of a graveyard.
            </p>
          </div>
        )}
      </section>
    </AppShell>
  );
}
