import Link from "next/link";
import { notFound } from "next/navigation";
import { AppShell } from "@/components/AppShell";
import { DebriefForm } from "@/components/DebriefForm";
import { getSchoolBySlug } from "@/lib/schools";

export default async function DebriefPage({ params }) {
  const { slug } = await params;
  const school = await getSchoolBySlug(slug);

  if (!school) notFound();

  return (
    <AppShell currentPath="/">
      <section className="panel page-panel" style={{ marginBottom: 18 }}>
        <div className="eyebrow">Visit workflow</div>
        <h2>{school.name} quick debrief</h2>
        <p className="hero-copy">
          This page is meant for the first five minutes after a visit. Keep it quick, keep it
          human, and get the feeling down before the memory starts polishing itself.
        </p>

        <div className="actions">
          <Link href={`/schools/${school.slug}`} className="button">
            Back to school page
          </Link>
        </div>
      </section>

      <DebriefForm school={school} />
    </AppShell>
  );
}
