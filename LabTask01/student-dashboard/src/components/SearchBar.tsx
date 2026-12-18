// src/components/SearchBar.tsx
import { useStudents } from "../context/StudentContext";

function SearchBar() {
  const { searchQuery, setSearchQuery } = useStudents();

  return (
    <div className="control-group">
      <label htmlFor="student-search" className="control-label">
        Search Students
      </label>
      <input
        id="student-search"
        type="search"
        className="control-input"
        placeholder="Search by name, ID, major, or course..."
        value={searchQuery}
        onChange={(e) => setSearchQuery(e.target.value)}
      />
    </div>
  );
}

export default SearchBar;