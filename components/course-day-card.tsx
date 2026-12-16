import type { CourseDay } from "@/lib/course";

export function CourseDayCard({ lesson }: { lesson: CourseDay }) {
  return (
    <article className="learning-card">
      <p className="card-label">DAY {lesson.day.toString().padStart(2, "0")}</p>
      <h3>{lesson.title}</h3>
      <p>{lesson.objective}</p>
      <h4>Key topics</h4>
      <ul>
        {lesson.topics.map((topic) => (
          <li key={topic}>{topic}</li>
        ))}
      </ul>
      <h4>Practical task</h4>
      <p>{lesson.practicalTask}</p>
      <p>
        <strong>Learning outcome:</strong> {lesson.outcome}
      </p>
    </article>
  );
}
