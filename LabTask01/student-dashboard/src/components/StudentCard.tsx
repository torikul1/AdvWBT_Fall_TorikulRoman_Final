import CourseTag from "./CourseTag";
import StatBadge from "./StatBadge";
import { useStudents } from "../context/StudentContext";
import type { CourseItem } from "../types/student";

interface StudentCardProps {
  name: string;
  id: string;
  avatar: string;
  gpa: number;
  major: string;
  courses?: CourseItem[];
}

function StudentCard({
  name,
  id,
  avatar,
  gpa,
  major,
  courses = [],
}: StudentCardProps) {
  const { favorites, toggleFavorite, removeStudent } = useStudents();
  const isFavorite = favorites.includes(id);

  return (
    <article className="student-card">
      <div className="student-card__header">
        <img src={avatar} alt={name} className="student-card__avatar" />
        <div className="student-card__identity">
          <h2 className="student-card__name">{name}</h2>
          <p className="student-card__info">
            ID: {id} • {major}
          </p>
        </div>
        <button
          type="button"
          className={`fav-btn ${isFavorite ? "fav-btn--active" : ""}`}
          onClick={() => toggleFavorite(id)}
          aria-label={isFavorite ? `Remove ${name} from favorites` : `Add ${name} to favorites`}
        >
          {isFavorite ? "★" : "☆"}
        </button>
      </div>

      <div className="student-card__badges">
        <StatBadge label="GPA" value={Number(gpa).toFixed(2)} />
      </div>

      <div>
        <p className="student-card__courses-title">Enrolled Courses</p>
        <div className="student-card__courses">
          {courses.map((course) => (
            <CourseTag
              key={course.courseName}
              courseName={course.courseName}
              color={course.color}
            />
          ))}
        </div>
      </div>

      <div className="student-card__footer">
        <button
          type="button"
          className="btn-danger"
          onClick={() => removeStudent(id)}
        >
          Remove Student
        </button>
      </div>
    </article>
  );
}

export default StudentCard;