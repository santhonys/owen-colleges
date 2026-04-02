import Link from "next/link";
import { AppShell } from "@/components/AppShell";

export default function NotFound() {
  return (
    <AppShell currentPath="/">
      <section className="panel page-panel">
        <div className="eyebrow">Not found</div>
        <h2>That school page does not exist yet</h2>
        <p className="hero-copy">
          The simplest fix is usually to go back to the board and open a school from there.
        </p>
        <div className="actions">
          <Link href="/" className="button primary">
            Return to board
          </Link>
        </div>
      </section>
    </AppShell>
  );
}
