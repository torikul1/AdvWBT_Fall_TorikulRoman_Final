
import { useStudents } from "../context/StudentContext";
import type { SortOption } from "../types/student";

function SortControls() {
  const { sortBy, setSortBy } = useStudents();

  return (
    <div className="control-group">
      <label htmlFor="student-sort" className="control-label">
        Sort By
      </label>
      <select
        id="student-sort"
        className="control-select"
        value={sortBy}
        onChange={(e) => setSortBy(e.target.value as SortOption)}
      >
        <option value="name-asc">Name (A–Z)</option>
        <option value="name-desc">Name (Z–A)</option>
        <option value="gpa-desc">GPA (High to Low)</option>
        <option value="gpa-asc">GPA (Low to High)</option>
      </select>
    </div>
  );
}

export default SortControls;