import Link from "next/link";
import { DivisionCard } from "@/components/division-card";
import { divisions } from "@/lib/divisions";

export default function HomePage() {
  return (
    <main id="main-content">
      <section className="hero section-shell">
        <div className="hero-copy">
          <p className="eyebrow">A platform for learning and human progress</p>
          <h1>
            Learn AI.
            <br />
            <span>Lead The World.</span>
          </h1>
          <p className="hero-description">
            Explore artificial intelligence, technology, education, business
            and initiatives designed to support a more capable and connected
            global community.
          </p>
          <div className="hero-actions">
            <Link className="button button-primary" href="#ai-training">
              Explore AI Training
            </Link>
            <Link className="button button-secondary" href="#divisions">
              Discover our divisions
            </Link>
          </div>
          <p className="hero-note">
            Learn continuously. Build responsibly. Create with purpose.
          </p>
        </div>
        <div className="hero-panel" aria-label="Project principles">
          <div className="orbit orbit-one" />
          <div className="orbit orbit-two" />
          <div className="hero-monogram">DW</div>
          <p className="panel-kicker">DHANUNJAYA AI WORLD</p>
          <p className="panel-statement">Knowledge into action.</p>
          <p className="panel-subtitle">Technology with a human purpose.</p>
        </div>
      </section>

      <section className="intro-band">
        <div className="section-shell intro-grid">
          <div>
            <p className="eyebrow">Our direction</p>
            <h2>One connected vision. Many possibilities.</h2>
          </div>
          <p>
            DHANUNJAYA AI WORLD is being developed as a long-term, modular
            digital initiative. We will introduce useful capabilities in
            stages, validate them carefully and expand as real needs emerge.
          </p>
        </div>
      </section>

      <section className="section-shell section-block" id="divisions">
        <div className="section-heading">
          <div>
            <p className="eyebrow">Explore the platform</p>
            <h2>Ten divisions. A shared purpose.</h2>
          </div>
          <p>
            Discover the areas that shape the platform&apos;s current vision.
          </p>
        </div>
        <div className="division-grid">
          {divisions.map((division) => (
            <DivisionCard key={division.slug} division={division} />
          ))}
        </div>
      </section>

      <section className="learning-section" id="ai-training">
        <div className="section-shell learning-grid">
          <div>
            <p className="eyebrow">Start learning</p>
            <h2>Build your AI knowledge, one step at a time.</h2>
            <p>
              Our planned beginner learning pathway will introduce AI
              concepts, responsible use, prompt writing and practical
              applications through guided exercises.
            </p>
            <span className="status-note">Course content in development</span>
          </div>
          <div className="learning-card">
            <p className="card-label">Learning pathway</p>
            <h3>AI for Beginners</h3>
            <p>
              A proposed introduction for learners who want to understand and
              use AI tools with confidence and care.
            </p>
            <ul>
              <li>Understand core AI concepts</li>
              <li>Practise clear prompting</li>
              <li>Explore real-world applications</li>
              <li>Learn responsible AI habits</li>
            </ul>
          </div>
        </div>
      </section>

      <section className="section-shell closing-section" id="about">
        <p className="eyebrow">The long-term commitment</p>
        <h2>Build for today. Architect for tomorrow. Evolve for generations.</h2>
        <p>
          We believe continuous learning and responsible innovation can help
          create meaningful opportunities while keeping people at the centre
          of progress.
        </p>
        <p className="closing-brand">DHANUNJAYA AI WORLD ❤️🌎💙</p>
      </section>
    </main>
  );
}
