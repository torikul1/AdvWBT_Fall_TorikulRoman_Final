import type { CSSProperties } from "react";

export interface CourseTagProps {
  courseName: string;
  color?: string;
}

function CourseTag({ courseName, color = "#1d4ed8" }: CourseTagProps) {
  const tagStyle = {
    "--tag-color": color,
  } as CSSProperties;

  return (
    <span className="course-tag" style={tagStyle}>
      {courseName}
    </span>
  );
}

export default CourseTag;