"use client";

import { useState } from "react";
import CourseTag from "./CourseTag";
import StatBadge from "./StatBadge";
import type { CourseItem } from "../data/students";

export interface StudentCardProps {
  name: string;
  id: string;
  avatar: string;
  gpa: number;
  major: string;
  courses: CourseItem[];
  onToggleFavorite?: (studentId: string, isFavorite: boolean) => void;
}

export default function StudentCard({
  name,
  id,
  avatar,
  gpa,
  major,
  courses,
  onToggleFavorite,
}: StudentCardProps) {
  const [isFavorite, setIsFavorite] = useState<boolean>(false);

  const handleFavoriteClick = () => {
    const nextState = !isFavorite;
    setIsFavorite(nextState);
    onToggleFavorite?.(id, nextState);
  };

  return (
    <article className={`student-card ${isFavorite ? "student-card--favorite" : ""}`}>
      <div className="student-top">
        <img
          src={avatar}
          alt={`${name}'s avatar`}
          className="student-avatar"
        />
        <div className="student-info">
          <h3 className="student-name">{name}</h3>
          <p className="student-meta">
            ID: {id} • {major}
          </p>
        </div>

        <button
          type="button"
          onClick={handleFavoriteClick}
          className={`fav-btn ${isFavorite ? "fav-btn--active" : ""}`}
          aria-pressed={isFavorite}
          aria-label={isFavorite ? `Remove ${name} from favorites` : `Add ${name} to favorites`}
          title={isFavorite ? "Favorited" : "Add to favorites"}
        >
          {isFavorite ? "♥" : "♡"}
        </button>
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