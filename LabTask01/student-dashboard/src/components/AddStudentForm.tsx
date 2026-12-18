import { useState, type ChangeEvent, type FormEvent } from "react";
import { useStudents } from "../context/StudentContext";
import type { CourseItem, Student } from "../types/student";

const COURSE_COLORS = ["#2563eb", "#0d9488", "#7c3aed", "#d97706", "#db2777"];

interface FormState {
  name: string;
  id: string;
  major: string;
  gpa: string;
  coursesText: string;
}

type FormErrors = Partial<Record<keyof FormState, string>>;

const INITIAL_FORM: FormState = {
  name: "",
  id: "",
  major: "",
  gpa: "",
  coursesText: "",
};

function AddStudentForm() {
  const { students, addStudent } = useStudents();
  const [form, setForm] = useState<FormState>(INITIAL_FORM);
  const [errors, setErrors] = useState<FormErrors>({});

  const validate = (): FormErrors => {
    const nextErrors: FormErrors = {};
    const trimmedName = form.name.trim();
    const trimmedId = form.id.trim();
    const trimmedMajor = form.major.trim();
    const gpaNum = Number(form.gpa);

    if (!trimmedName) {
      nextErrors.name = "Full name is required.";
    }

    if (!trimmedId) {
      nextErrors.id = "Student ID is required.";
    } else if (!/^\d+$/.test(trimmedId)) {
      nextErrors.id = "Student ID must be numeric (digits only).";
    } else if (students.some((s) => s.id === trimmedId)) {
      nextErrors.id = "Student ID must be unique.";
    }

    if (!trimmedMajor) {
      nextErrors.major = "Major is required.";
    }

    if (form.gpa === "" || Number.isNaN(gpaNum) || gpaNum < 0 || gpaNum > 4) {
      nextErrors.gpa = "GPA must be between 0 and 4.0.";
    }

    return nextErrors;
  };

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    const fieldName = e.target.name as keyof FormState;
    setForm((prev) => ({ ...prev, [fieldName]: e.target.value }));
    if (errors[fieldName]) {
      setErrors((prev) => ({ ...prev, [fieldName]: undefined }));
    }
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    const parsedCourses: CourseItem[] = form.coursesText
      .split(",")
      .map((c) => c.trim())
      .filter(Boolean)
      .map((courseName, idx) => ({
        courseName,
        color: COURSE_COLORS[idx % COURSE_COLORS.length],
      }));

    const newStudent: Student = {
      id: form.id.trim(),
      name: form.name.trim(),
      major: form.major.trim(),
      gpa: Number(Number(form.gpa).toFixed(2)),
      avatar: `https://api.dicebear.com/9.x/initials/svg?seed=${encodeURIComponent(
        form.name.trim()
      )}`,
      courses: parsedCourses,
    };

    addStudent(newStudent);
    setForm(INITIAL_FORM);
    setErrors({});
  };

  return (
    <section className="form-card" aria-labelledby="add-student-heading">
      <h2 id="add-student-heading" className="section-title">
        Add New Student
      </h2>

      <form onSubmit={handleSubmit} noValidate className="student-form">
        <div className="form-grid">
          <div className="form-field">
            <label htmlFor="name">Full Name</label>
            <input
              id="name"
              name="name"
              type="text"
              value={form.name}
              onChange={handleChange}
              placeholder="e.g., Sajib Hasan"
            />
            {errors.name && <p className="field-error">{errors.name}</p>}
          </div>

          <div className="form-field">
            <label htmlFor="id">Student ID</label>
            <input
              id="id"
              name="id"
              type="text"
              inputMode="numeric"
              value={form.id}
              onChange={handleChange}
              placeholder="e.g., 2246505"
            />
            {errors.id && <p className="field-error">{errors.id}</p>}
          </div>

          <div className="form-field">
            <label htmlFor="major">Major</label>
            <input
              id="major"
              name="major"
              type="text"
              value={form.major}
              onChange={handleChange}
              placeholder="e.g., CSE"
            />
            {errors.major && <p className="field-error">{errors.major}</p>}
          </div>

          <div className="form-field">
            <label htmlFor="gpa">GPA (0–4.0)</label>
            <input
              id="gpa"
              name="gpa"
              type="number"
              step="0.01"
              min="0"
              max="4"
              value={form.gpa}
              onChange={handleChange}
              placeholder="e.g., 3.75"
            />
            {errors.gpa && <p className="field-error">{errors.gpa}</p>}
          </div>
        </div>

        <div className="form-field">
          <label htmlFor="coursesText">Courses (comma-separated)</label>
          <input
            id="coursesText"
            name="coursesText"
            type="text"
            value={form.coursesText}
            onChange={handleChange}
            placeholder="e.g., React, Algorithms, Databases"
          />
        </div>

        <button type="submit" className="btn-primary">
          Register Student
        </button>
      </form>
    </section>
  );
}

export default AddStudentForm;