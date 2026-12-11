import CourseTag from "./CourseTag";
import StatBadge from "./StatBadge";

export interface CourseItem {
  code: string;
  title: string;
  color?: string;
}

export interface StudentCardProps {
  name: string;
  id: string;
  avatar: string;
  gpa: number;
  major: string;
  courses: CourseItem[];
}

function StudentCard({
  name,
  id,
  avatar,
  gpa,
  major,
  courses,
}: StudentCardProps) {
  return (
    <article className="student-card">
      <div className="student-top">
        <img
          src={avatar}
          alt={`${name}'s avatar`}
          className="student-avatar"
        />
        <div>
          <h3 className="student-name">{name}</h3>
          <p className="student-meta">
            ID: {id} • {major}
          </p>
        </div>
      </div>

      <div className="student-stats-row">
        <StatBadge label="GPA" value={gpa.toFixed(2)} />
      </div>

      <div>
        <p className="courses-section-label">Enrolled Courses</p>
        <div className="course-tags">
          {courses.map((course) => (
            <CourseTag
              key={course.code}
              courseName={`${course.code} - ${course.title}`}
              color={course.color}
            />
          ))}
        </div>
      </div>
    </article>
  );
}

export default StudentCard;