import { useState } from "react";
import "./styles/dashboard.css";
import DashboardHeader, { type NavItem } from "./components/DashboardHeader";
import StatBadge from "./components/StatBadge";
import StudentCard, { type CourseItem } from "./components/StudentCard";

interface StudentRecord {
  id: string;
  name: string;
  avatar: string;
  gpa: number;
  major: string;
  courses: CourseItem[];
}

const NAV_ITEMS: NavItem[] = [
  { label: "Overview", href: "#overview" },
  { label: "Students", href: "#students" },
  { label: "Courses", href: "#courses" },
];

const STUDENTS: StudentRecord[] = [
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

function App() {
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [selectedMajor, setSelectedMajor] = useState<string>("All");

  const majors: string[] = [
    "All",
    ...Array.from(new Set(STUDENTS.map((student) => student.major))),
  ];

  const filteredStudents: StudentRecord[] = STUDENTS.filter((student) => {
    const query = searchQuery.trim().toLowerCase();
    const matchesQuery =
      query === "" ||
      student.name.toLowerCase().includes(query) ||
      student.id.toLowerCase().includes(query);
    const matchesMajor =
      selectedMajor === "All" || student.major === selectedMajor;

    return matchesQuery && matchesMajor;
  });

  const averageGpa: string = (
    STUDENTS.reduce((sum: number, s: StudentRecord) => sum + s.gpa, 0) /
    STUDENTS.length
  ).toFixed(2);

  return (
    <div className="dashboard-container">
      <DashboardHeader
        title="Student Dashboard"
        tagline="Academic overview, enrolled courses, and performance snapshot"
        navItems={NAV_ITEMS}
      />

      <section id="overview" className="summary-bar" aria-label="Dashboard Summary">
        <StatBadge label="Total Students" value={STUDENTS.length} />
        <StatBadge label="Showing" value={filteredStudents.length} />
        <StatBadge label="Average GPA" value={averageGpa} />
        <StatBadge label="Credits" value={90} />
      </section>

      <section id="students" aria-label="Student Directory">
        <h2 className="section-heading">Students</h2>

        <div className="filter-bar">
          <input
            type="text"
            className="search-input"
            placeholder="Search by name or student ID..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />

          <select
            className="major-select"
            value={selectedMajor}
            onChange={(e) => setSelectedMajor(e.target.value)}
            aria-label="Filter by Major"
          >
            {majors.map((major) => (
              <option key={major} value={major}>
                {major === "All" ? "All Majors" : major}
              </option>
            ))}
          </select>
        </div>

        {filteredStudents.length === 0 ? (
          <p className="empty-state">No matching students found.</p>
        ) : (
          <div className="student-grid">
            {filteredStudents.map((student) => (
              <StudentCard
                key={student.id}
                name={student.name}
                id={student.id}
                avatar={student.avatar}
                gpa={student.gpa}
                major={student.major}
                courses={student.courses}
              />
            ))}
          </div>
        )}
      </section>
    </div>
  );
}

export default App;