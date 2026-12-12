"use client";

export interface SearchBarProps {
  query: string;
  onQueryChange: (value: string) => void;
  selectedMajor: string;
  onMajorChange: (major: string) => void;
  majors: string[];
}

export default function SearchBar({
  query,
  onQueryChange,
  selectedMajor,
  onMajorChange,
  majors,
}: SearchBarProps) {
  return (
    <div className="search-controls">
      <input
        type="text"
        className="search-input"
        placeholder="Search by student name or major..."
        value={query}
        onChange={(e) => onQueryChange(e.target.value)}
        aria-label="Search students by name or major"
      />

      <select
        className="major-select"
        value={selectedMajor}
        onChange={(e) => onMajorChange(e.target.value)}
        aria-label="Filter by major"
      >
        {majors.map((major) => (
          <option key={major} value={major}>
            {major === "All" ? "All Majors" : major}
          </option>
        ))}
      </select>
    </div>
  );
}