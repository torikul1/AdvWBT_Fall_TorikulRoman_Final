import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { STUDENTS_DATA } from "../data/studentsData";
import type { SortOption, Student } from "../types/student";

const STUDENTS_STORAGE_KEY = "student_dashboard_students_v1";
const FAVORITES_STORAGE_KEY = "student_dashboard_favorites_v1";

interface StudentContextValue {
  students: Student[];
  visibleStudents: Student[];
  favorites: string[];
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  sortBy: SortOption;
  setSortBy: (sort: SortOption) => void;
  addStudent: (student: Student) => void;
  removeStudent: (id: string) => void;
  toggleFavorite: (id: string) => void;
  notification: string;
  clearNotification: () => void;
}

export const StudentContext = createContext<StudentContextValue | null>(null);

function loadInitialStudents(): Student[] {
  try {
    const raw = localStorage.getItem(STUDENTS_STORAGE_KEY);
    if (!raw) return STUDENTS_DATA;
    const parsed: unknown = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as Student[]) : STUDENTS_DATA;
  } catch {
    return STUDENTS_DATA;
  }
}

function loadInitialFavorites(): string[] {
  try {
    const raw = localStorage.getItem(FAVORITES_STORAGE_KEY);
    if (!raw) return [];
    const parsed: unknown = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as string[]) : [];
  } catch {
    return [];
  }
}

export function StudentProvider({ children }: { children: ReactNode }) {
  const [students, setStudents] = useState<Student[]>(loadInitialStudents);
  const [favorites, setFavorites] = useState<string[]>(loadInitialFavorites);
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [sortBy, setSortBy] = useState<SortOption>("name-asc");
  const [notification, setNotification] = useState<string>("");

 
  useEffect(() => {
    try {
      localStorage.setItem(STUDENTS_STORAGE_KEY, JSON.stringify(students));
    } catch {
    
    }
  }, [students]);


  useEffect(() => {
    try {
      localStorage.setItem(FAVORITES_STORAGE_KEY, JSON.stringify(favorites));
    } catch {

    }
  }, [favorites]);


  useEffect(() => {
    if (!notification) return;
    const timer = window.setTimeout(() => setNotification(""), 3000);
    return () => window.clearTimeout(timer);
  }, [notification]);

  const addStudent = (newStudent: Student) => {
    setStudents((prev) => [newStudent, ...prev]);
    setNotification(`Student "${newStudent.name}" added successfully.`);
  };

  const removeStudent = (id: string) => {
    setStudents((prev) => prev.filter((student) => student.id !== id));
    setFavorites((prev) => prev.filter((favId) => favId !== id));
    setNotification("Student removed from dashboard.");
  };

  const toggleFavorite = (id: string) => {
    setFavorites((prev) =>
      prev.includes(id) ? prev.filter((favId) => favId !== id) : [...prev, id]
    );
  };

  const visibleStudents = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const filtered = students.filter((s) => {
      if (!q) return true;
      const inCourses = s.courses.some((c) =>
        c.courseName.toLowerCase().includes(q)
      );
      return (
        s.name.toLowerCase().includes(q) ||
        s.id.toLowerCase().includes(q) ||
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

  return (
    <StudentContext.Provider
      value={{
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
      }}
    >
      {children}
    </StudentContext.Provider>
  );
}

export function useStudents(): StudentContextValue {
  const ctx = useContext(StudentContext);
  if (!ctx) {
    throw new Error("useStudents must be used inside StudentProvider");
  }
  return ctx;
}