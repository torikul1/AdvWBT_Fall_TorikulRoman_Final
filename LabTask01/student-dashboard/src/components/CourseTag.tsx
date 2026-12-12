import type { CSSProperties } from "react";
import styles from "./CourseTag.module.css";

export interface CourseTagProps {
  courseName: string;
  color?: string;
}

export default function CourseTag({
  courseName,
  color = "#1d4ed8",
}: CourseTagProps) {
  const tagStyle = {
    "--tag-color": color,
  } as CSSProperties;

  return (
    <span className={styles.tag} style={tagStyle}>
      {courseName}
    </span>
  );
}