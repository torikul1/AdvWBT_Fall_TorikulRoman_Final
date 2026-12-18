export interface CourseItem {
  courseName: string;
  color?: string;
}

export interface Student {
  id: string;
  name: string;
  avatar: string;
  gpa: number;
  major: string;
  courses: CourseItem[];
}

export interface NavLinkItem {
  label: string;
  href: string;
}

export type SortOption = "name-asc" | "name-desc" | "gpa-desc" | "gpa-asc";