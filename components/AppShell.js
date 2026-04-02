import Link from "next/link";

const navItems = [
  { href: "/", label: "Board" },
  { href: "/archive", label: "Archive" }
];

export function AppShell({ children, currentPath = "/" }) {
  return (
    <main className="shell">
      <header className="topbar">
        <div className="wordmark">
          <span className="eyebrow">Owenshowalter.com</span>
          <h1 className="title">Owen College Tracker</h1>
          <p className="subtitle">
            A warm, lightweight college clubhouse built to keep the list clear, the visits
            memorable, and the reasons honest.
          </p>
        </div>

        <nav className="nav" aria-label="Primary">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`nav-link${currentPath === item.href ? " active" : ""}`}
            >
              {item.label}
            </Link>
          ))}
        </nav>
      </header>

      {children}
    </main>
  );
}
