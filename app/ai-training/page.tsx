import type { Metadata } from "next";
import Link from "next/link";
import { CourseDayCard } from "@/components/course-day-card";
import { beginnerCourse, courseProjects } from "@/lib/course";

export const metadata: Metadata = {
  title: "AI Training | DHANUNJAYA AI WORLD",
  description:
    "Explore a beginner-friendly seven-day introduction to artificial intelligence, AI assistants, prompt writing and responsible use.",
};

export default function AITrainingPage() {
  return (
    <main id="main-content">
      <section className="section-shell section-block">
        <p className="eyebrow">Division 01 · AI Training</p>
        <h1>Learn AI step by step.</h1>
        <p className="hero-description">
          Build a practical foundation in artificial intelligence, learn to
          work with AI assistants and create two small portfolio projects.
          No coding experience is required for this introductory pathway.
        </p>
        <div className="hero-actions">
          <Link className="button button-primary" href="#curriculum">
            Explore the seven lessons
          </Link>
          <Link className="button button-secondary" href="/">
            Back to home
          </Link>
        </div>
      </section>

      <section className="learning-section">
        <div className="section-shell learning-grid">
          <div>
            <p className="eyebrow">Your first learning pathway</p>
            <h2>{beginnerCourse.title}</h2>
            <p>{beginnerCourse.subtitle}</p>
            <p>
              <strong>Level:</strong> {beginnerCourse.level}
              <br />
              <strong>Duration:</strong> {beginnerCourse.duration}
              <br />
              <strong>Suggested study time:</strong> {beginnerCourse.dailyTime}
              <br />
              <strong>Coding:</strong> Not required
            </p>
            <span className="status-note">Curriculum draft · Learning content to be developed</span>
          </div>
          <div className="learning-card">
            <p className="card-label">What you will practise</p>
            <h3>Understand · Prompt · Verify · Build</h3>
            <ul>
              <li>Understand core AI concepts and limitations</li>
              <li>Compare AI assistants for different tasks</li>
              <li>Write structured prompts and check outputs</li>
              <li>Apply responsible AI and privacy practices</li>
              <li>Create two small portfolio projects</li>
            </ul>
          </div>
        </div>
      </section>

      <section className="section-shell section-block" id="curriculum">
        <div className="section-heading">
          <div>
            <p className="eyebrow">Seven-day curriculum</p>
            <h2>From first principles to practical work.</h2>
          </div>
          <p>
            Each lesson includes an objective, key topics, a practical task
            and a learning outcome. Work at your own pace.
          </p>
        </div>
        <div className="division-grid">
          {beginnerCourse.days.map((lesson) => (
            <CourseDayCard key={lesson.day} lesson={lesson} />
          ))}
        </div>
      </section>

      <section className="learning-section">
        <div className="section-shell section-block">
          <p className="eyebrow">Portfolio practice</p>
          <h2>Two mini projects</h2>
          <div className="division-grid">
            {courseProjects.map((project) => (
              <article className="learning-card" key={project.title}>
                <h3>{project.title}</h3>
                <p>{project.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section-shell closing-section">
        <p className="eyebrow">Learn with a critical mind</p>
        <h2>AI can assist. Human judgement remains essential.</h2>
        <p>{beginnerCourse.disclaimer}</p>
        <p>
          AI products, features, prices and privacy controls change. Check
          each provider&apos;s current official documentation before relying
          on a feature or sharing information.
        </p>
        <p className="closing-brand">PREPARED BY B DHANUNJAYA</p>
        <p className="closing-brand">DHANUNJAYA AI WORLD ❤️🌎💙</p>
      </section>
    </main>
  );
}
