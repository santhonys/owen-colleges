import Link from "next/link";

function prettifyType(type) {
  if (!type) return "School";
  return type.replace(/-/g, " ");
}

function formatScore(value) {
  return value ?? "—";
}

export function SchoolCard({ school }) {
  return (
    <Link href={`/schools/${school.slug}`} className="card">
      <div>
        <div className="eyebrow">{school.location || "Location TBD"}</div>
        <h3 className="card-title">{school.name}</h3>
      </div>

      <div className="card-meta">
        <span className="pill">{prettifyType(school.type)}</span>
        {school.setting ? <span className="pill secondary">{school.setting}</span> : null}
        {school.visitStatus ? <span className="pill accent">{school.visitStatus}</span> : null}
      </div>

      {school.tags?.length ? (
        <div className="card-meta">
          {school.tags.slice(0, 4).map((tag) => (
            <span key={tag} className="pill secondary">
              {tag}
            </span>
          ))}
        </div>
      ) : null}

      <div className="why-card">
        <div className="why-label">Why still on list?</div>
        <p className="why-text">{school.whyStillOnList || "Still waiting on a clear reason."}</p>
      </div>

      <div className="score-row">
        <div className="score">
          <span className="score-label">Owen gut</span>
          <span className="score-value">{formatScore(school.owenGut)}</span>
        </div>
        <div className="score">
          <span className="score-label">Parent gut</span>
          <span className="score-value">{formatScore(school.parentGut)}</span>
        </div>
      </div>
    </Link>
  );
}
