function Stars({ rating }) {
  const full = Math.round(rating);
  return (
    <span className="stars">
      {"★".repeat(full)}
      <span className="empty">{"★".repeat(5 - full)}</span>
    </span>
  );
}

export default function CourseCard({ course }) {
  const [from, to] = course.color;

  return (
    <article className="course-card">
      <div className="thumb" style={{ background: `linear-gradient(135deg, ${from}, ${to})` }}>
        <span>{course.title.split(" ").slice(0, 2).join(" ")}</span>
      </div>
      <h3>{course.title}</h3>
      <p className="instructor">{course.instructor}</p>
      <p className="rating">
        <strong>{course.rating}</strong> <Stars rating={course.rating} />
        <span className="reviews">({course.reviews.toLocaleString()})</span>
      </p>
      <p className="price">
        <strong>E£{course.price}</strong>
        <span className="old">E£{course.oldPrice}</span>
      </p>
      {course.badge && <span className="badge">{course.badge}</span>}
    </article>
  );
}
