import type { NavLinkItem, Student } from "../types/student";

export const NAV_LINKS: NavLinkItem[] = [
  { label: "Overview", href: "#overview" },
  { label: "Register", href: "#add-student-heading" },
  { label: "Students", href: "#students" },
];

export const STUDENTS_DATA: Student[] = [
  {
    id: "2246501",
    name: "Torikul Islam",
    avatar: "https://api.dicebear.com/9.x/initials/svg?seed=Torikul%20Islam",
    gpa: 3.85,
    major: "CSE",
    courses: [
      { courseName: "Advanced Web Tech", color: "#2563eb" },
      { courseName: "Software Engineering", color: "#0d9488" },
      { courseName: "AI & Agents", color: "#7c3aed" },
    ],
  },
  {
    id: "2246502",
    name: "Nusrat Jahan",
    avatar: "https://api.dicebear.com/9.x/initials/svg?seed=Nusrat%20Jahan",
    gpa: 3.9,
    major: "CSE",
    courses: [
      { courseName: "Advanced Web Tech", color: "#2563eb" },
      { courseName: "Database Systems", color: "#d97706" },
    ],
  },
  {
    id: "2246503",
    name: "Tanvir Ahmed",
    avatar: "https://api.dicebear.com/9.x/initials/svg?seed=Tanvir%20Ahmed",
    gpa: 3.62,
    major: "CSSE",
    courses: [
      { courseName: "Software Engineering", color: "#0d9488" },
      { courseName: "Cloud Computing", color: "#db2777" },
    ],
  },
  {
    id: "2246504",
    name: "Farhana Akter",
    avatar: "https://api.dicebear.com/9.x/initials/svg?seed=Farhana%20Akter",
    gpa: 3.78,
    major: "SE",
    courses: [
      { courseName: "Advanced Web Tech", color: "#2563eb" },
      { courseName: "Database Systems", color: "#d97706" },
      { courseName: "Cloud Computing", color: "#db2777" },
    ],
  },
];