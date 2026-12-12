"use client";

import type { SortOption } from "../data/students";

export interface SortControlsProps {
  sortBy: SortOption;
  onSortChange: (option: SortOption) => void;
}

const SORT_BUTTONS: { value: SortOption; label: string }[] = [
  { value: "default", label: "Default" },
  { value: "name-asc", label: "Name (A–Z)" },
  { value: "gpa-desc", label: "GPA (High to Low)" },
];

export default function SortControls({
  sortBy,
  onSortChange,
}: SortControlsProps) {
  return (
    <div className="sort-controls" role="group" aria-label="Sort students">
      <span className="sort-label">Sort by:</span>
      {SORT_BUTTONS.map((btn) => (
        <button
          key={btn.value}
          type="button"
          onClick={() => onSortChange(btn.value)}
          className={`sort-btn ${sortBy === btn.value ? "sort-btn--active" : ""}`}
          aria-pressed={sortBy === btn.value}
        >
          {btn.label}
        </button>
      ))}
    </div>
  );
}