"use client";

import { useEffect, useMemo, useState } from "react";
import "@/styles/dashboard.css";
import DashboardHeader, { type NavItem } from "../components/DashboardHeader";
import StatBadge from "../components/StatBadge";
import StudentCard from "../components/StudentCard";
import SearchBar from "../components/SearchBar";
import SortControls from "../components/SortControls";
import {
  fetchStudentsSimulated,
  type SortOption,
  type StudentRecord,
} from "../data/students";

const NAV_ITEMS: NavItem[] = [
  { label: "Overview", href: "#overview" },
  { label: "Students", href: "#students" },
];

export default function HomePage() {
  const [students, setStudents] = useState<StudentRecord[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(true);

  const [searchQuery, setSearchQuery] = useState<string>("");
  const [selectedMajor, setSelectedMajor] = useState<string>("All");
  const [sortBy, setSortBy] = useState<SortOption>("default");
  const [favoriteIds, setFavoriteIds] = useState<string[]>([]);

  useEffect(() => {
    let isCancelled = false;
    setIsLoading(true);

    fetchStudentsSimulated().then((data) => {
      if (!isCancelled) {
        setStudents(data);
        setIsLoading(false);
      }
    });

    return () => {
      isCancelled = true;
    };
  }, []);

  const majors = useMemo<string[]>(() => {
    return ["All", ...Array.from(new Set(students.map((s) => s.major)))];
  }, [students]);

  const displayedStudents = useMemo<StudentRecord[]>(() => {
    const q = searchQuery.trim().toLowerCase();

    const filtered = students.filter((student) => {
      const matchesQuery =
        q === "" ||
        student.name.toLowerCase().includes(q) ||
        student.major.toLowerCase().includes(q);
      const matchesMajor =
        selectedMajor === "All" || student.major === selectedMajor;

      return matchesQuery && matchesMajor;
    });

    const sorted = [...filtered];
    if (sortBy === "name-asc") {
      sorted.sort((a, b) => a.name.localeCompare(b.name));
    } else if (sortBy === "gpa-desc") {
      sorted.sort((a, b) => b.gpa - a.gpa);
    }

    return sorted;
  }, [students, searchQuery, selectedMajor, sortBy]);

  useEffect(() => {
    if (isLoading) {
      document.title = "Dashboard — Loading Students...";
    } else {
      const count = displayedStudents.length;
      document.title = `Dashboard — ${count} ${count === 1 ? "Student" : "Students"}`;
    }
  }, [displayedStudents.length, isLoading]);

  const handleToggleFavorite = (studentId: string, isFavorite: boolean) => {
    setFavoriteIds((prev) => {
      if (isFavorite) {
        return prev.includes(studentId) ? prev : [...prev, studentId];
      }
      return prev.filter((id) => id !== studentId);
    });
  };

  const averageGpa =
    students.length > 0
      ? (
          students.reduce((sum, s) => sum + s.gpa, 0) / students.length
        ).toFixed(2)
      : "0.00";

  return (
    <div className="dashboard-container">
      <DashboardHeader
        title="Student Dashboard"
        tagline="Interactive academic directory, live search, sorting & favorites"
        navItems={NAV_ITEMS}
        favoritesCount={favoriteIds.length}
      />

      <section id="overview" className="summary-bar" aria-label="Dashboard Summary">
        <StatBadge label="Total Students" value={students.length} />
        <StatBadge label="Displayed" value={displayedStudents.length} />
        <StatBadge label="Average GPA" value={averageGpa} />
        <StatBadge label="Credits" value={90} />
      </section>

      <section id="students" aria-label="Student Directory">
        <h2 className="section-heading">Students</h2>

        <div className="toolbar">
          <SearchBar
            query={searchQuery}
            onQueryChange={setSearchQuery}
            selectedMajor={selectedMajor}
            onMajorChange={setSelectedMajor}
            majors={majors}
          />

          <SortControls sortBy={sortBy} onSortChange={setSortBy} />
        </div>

        {isLoading ? (
          <div className="loading-box" role="status" aria-live="polite">
            <span className="spinner" aria-hidden="true" />
            <p>Loading student records...</p>
          </div>
        ) : displayedStudents.length === 0 ? (
          <p className="empty-state">No students match your current filter.</p>
        ) : (
          <div className="student-grid">
            {displayedStudents.map((student) => (
              <StudentCard
                key={student.id}
                name={student.name}
                id={student.id}
                avatar={student.avatar}
                gpa={student.gpa}
                major={student.major}
                courses={student.courses}
                onToggleFavorite={handleToggleFavorite}
              />
            ))}
          </div>
        )}
      </section>
    </div>
  );
}