import Link from "next/link";

const navigation = [
  { label: "Home", href: "/" },
  { label: "About", href: "/#about" },
  { label: "Divisions", href: "/#divisions" },
  { label: "AI Training", href: "/#ai-training" },
];

export function SiteHeader() {
  return (
    <header className="site-header">
      <div className="header-inner">
        <Link className="brand" href="/" aria-label="DHANUNJAYA AI WORLD home">
          <span className="brand-mark" aria-hidden="true">
            DW
          </span>
          <span className="brand-name">DHANUNJAYA AI WORLD</span>
        </Link>
        <nav className="main-nav" aria-label="Main navigation">
          {navigation.map((item) => (
            <Link key={item.label} href={item.href}>
              {item.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
