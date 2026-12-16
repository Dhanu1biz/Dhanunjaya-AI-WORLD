import Link from "next/link";

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="footer-inner">
        <div>
          <strong>DHANUNJAYA AI WORLD ❤️🌎💙</strong>
          <p className="footer-copy">
            Learn AI. Lead The World. · Prepared by B Dhanunjaya
          </p>
          <p className="footer-copy">
            Educational and informational platform. Planned services and
            capabilities are not represented as operational until confirmed.
          </p>
        </div>
        <nav className="footer-links" aria-label="Footer navigation">
          <Link href="/#about">About</Link>
          <Link href="/#divisions">Divisions</Link>
          <Link href="/#ai-training">AI Training</Link>
        </nav>
      </div>
    </footer>
  );
}
