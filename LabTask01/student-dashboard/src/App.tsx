import "./styles/dashboard.css";
import DashboardHeader from "./components/DashboardHeader";
import StatBadge from "./components/StatBadge";
import SearchBar from "./components/SearchBar";
import SortControls from "./components/SortControls";
import AddStudentForm from "./components/AddStudentForm";
import StudentCard from "./components/StudentCard";
import { useStudents } from "./context/StudentContext";
import { NAV_LINKS } from "./data/studentsData";

function App() {
  const {
    students,
    visibleStudents,
    favorites,
    notification,
    clearNotification,
  } = useStudents();

  const avgGpa =
    students.length > 0
      ? (
          students.reduce((sum, s) => sum + Number(s.gpa || 0), 0) /
          students.length
        ).toFixed(2)
      : "0.00";

  return (
    <div className="app-wrapper">
      <DashboardHeader
        title="Student Dashboard"
        tagline="Global state with Context API, form validation, and localStorage persistence"
        navLinks={NAV_LINKS}
      />

      {notification && (
        <div className="toast-banner" role="status" aria-live="polite">
          <span>{notification}</span>
          <button
            type="button"
            className="toast-close"
            onClick={clearNotification}
            aria-label="Dismiss notification"
          >
            ×
          </button>
        </div>
      )}

      <section id="overview" className="summary-bar" aria-label="Dashboard Stats">
        <StatBadge label="Total Students" value={students.length} />
        <StatBadge label="Favorites" value={favorites.length} />
        <StatBadge label="Avg GPA" value={avgGpa} />
      </section>

      <AddStudentForm />

      <section className="toolbar" aria-label="Filter and sort controls">
        <SearchBar />
        <SortControls />
      </section>

      <main id="students">
        <h2 className="section-title">Students ({visibleStudents.length})</h2>

        {visibleStudents.length === 0 ? (
          <p className="empty-state">No students match the current filter.</p>
        ) : (
          <div className="student-grid">
            {visibleStudents.map((student) => (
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
      </main>
    </div>
  );
}

export default App;