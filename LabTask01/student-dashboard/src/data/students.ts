export interface CourseItem {
  code: string;
  title: string;
  color?: string;
}

export interface StudentRecord {
  id: string;
  name: string;
  avatar: string;
  gpa: number;
  major: string;
  courses: CourseItem[];
}

export type SortOption = "default" | "name-asc" | "gpa-desc";

export const INITIAL_STUDENTS: StudentRecord[] = [
  {
    id: "22-46810-1",
    name: "Arafat Rahman",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Arafat",
    gpa: 3.86,
    major: "Computer Science",
    courses: [
      { code: "CS301", title: "Algorithms", color: "#2563eb" },
      { code: "CS305", title: "Web Engineering", color: "#0d9488" },
      { code: "MATH204", title: "Linear Algebra", color: "#7c3aed" },
    ],
  },
  {
    id: "22-46922-1",
    name: "Nusrat Jahan",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Nusrat",
    gpa: 3.92,
    major: "Software Engineering",
    courses: [
      { code: "SE310", title: "System Design", color: "#db2777" },
      { code: "CS305", title: "Web Engineering", color: "#0d9488" },
    ],
  },
  {
    id: "22-47015-2",
    name: "Tanvir Hasan",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Tanvir",
    gpa: 3.64,
    major: "Data Science",
    courses: [
      { code: "DS210", title: "Probability & Stats", color: "#ea580c" },
      { code: "CS301", title: "Algorithms", color: "#2563eb" },
    ],
  },
  {
    id: "22-47109-1",
    name: "Maliha Chowdhury",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Maliha",
    gpa: 3.79,
    major: "Computer Science",
    courses: [
      { code: "CS312", title: "Operating Systems", color: "#4f46e5" },
      { code: "MATH204", title: "Linear Algebra", color: "#7c3aed" },
      { code: "SE310", title: "System Design", color: "#db2777" },
    ],
  },
];

export function fetchStudentsSimulated(): Promise<StudentRecord[]> {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(INITIAL_STUDENTS);
    }, 1500);
  });
}