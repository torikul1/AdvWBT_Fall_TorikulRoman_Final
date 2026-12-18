import { createContext, useContext, useEffect, useMemo, useState } from "react";
import PropTypes from "prop-types";
import { STUDENTS_DATA } from "../data/studentsData";

const STUDENTS_STORAGE_KEY = "student_dashboard_students_v1";
const FAVORITES_STORAGE_KEY = "student_dashboard_favorites_v1";

export const StudentContext = createContext(null);

function loadInitialStudents() {
  try {
    const raw = localStorage.getItem(STUDENTS_STORAGE_KEY);
    if (!raw) return STUDENTS_DATA;
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : STUDENTS_DATA;
  } catch {
    return STUDENTS_DATA;
  }
}

function loadInitialFavorites() {
  try {
    const raw = localStorage.getItem(FAVORITES_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function StudentProvider({ children }) {
  const [students, setStudents] = useState(loadInitialStudents);
  const [favorites, setFavorites] = useState(loadInitialFavorites);
  const [searchQuery, setSearchQuery] = useState("");
  const [sortBy, setSortBy] = useState("name-asc");
  const [notification, setNotification] = useState("");

  useEffect(() => {
    try {
      localStorage.setItem(STUDENTS_STORAGE_KEY, JSON.stringify(students));
    } catch {
      // Ignore storage errors
    }
  }, [students]);

  useEffect(() => {
    try {
      localStorage.setItem(FAVORITES_STORAGE_KEY, JSON.stringify(favorites));
    } catch {
      // Ignore storage errors
    }
  }, [favorites]);

  useEffect(() => {
    if (!notification) return;
    const timer = setTimeout(() => {
      setNotification("");
    }, 3000);
    return () => clearTimeout(timer);
  }, [notification]);

  const addStudent = (newStudent) => {
    setStudents((prev) => [newStudent, ...prev]);
    setNotification(`Student "${newStudent.name}" added successfully.`);
  };

  const removeStudent = (id) => {
    setStudents((prev) => prev.filter((student) => student.id !== id));
    setFavorites((prev) => prev.filter((favId) => favId !== id));
    setNotification("Student removed from dashboard.");
  };

  const toggleFavorite = (id) => {
    setFavorites((prev) =>
      prev.includes(id) ? prev.filter((favId) => favId !== id) : [...prev, id]
    );
  };

  const visibleStudents = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const filtered = students.filter((s) => {
      if (!q) return true;
      const inCourses = (s.courses || []).some((c) =>
        c.courseName.toLowerCase().includes(q)
      );
      return (
        s.name.toLowerCase().includes(q) ||
        String(s.id).toLowerCase().includes(q) ||
        s.major.toLowerCase().includes(q) ||
        inCourses
      );
    });

    return [...filtered].sort((a, b) => {
      if (sortBy === "gpa-desc") return b.gpa - a.gpa;
      if (sortBy === "gpa-asc") return a.gpa - b.gpa;
      if (sortBy === "name-desc") return b.name.localeCompare(a.name);
      return a.name.localeCompare(b.name);
    });
  }, [students, searchQuery, sortBy]);

  const value = {
    students,
    visibleStudents,
    favorites,
    searchQuery,
    setSearchQuery,
    sortBy,
    setSortBy,
    addStudent,
    removeStudent,
    toggleFavorite,
    notification,
    clearNotification: () => setNotification(""),
  };

  return (
    <StudentContext.Provider value={value}>
      {children}
    </StudentContext.Provider>
  );
}

StudentProvider.propTypes = {
  children: PropTypes.node.isRequired,
};

export function useStudents() {
  const ctx = useContext(StudentContext);
  if (!ctx) {
    throw new Error("useStudents must be used inside StudentProvider");
  }
  return ctx;
}