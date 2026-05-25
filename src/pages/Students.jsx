import { useState } from "react";
import { motion } from "framer-motion";
import { FaSearch } from "react-icons/fa";
import students from "../data/students";
import StudentCard from "../components/StudentCard";
import "../styles/Students.css";

function Students() {
  const [search, setSearch] = useState("");
  const [filterClass, setFilterClass] = useState("Semua");

  const classes = ["Semua", ...new Set(students.map((s) => s.class))];

  const filteredStudents = students.filter((student) => {
    const matchSearch = student.name.toLowerCase().includes(search.toLowerCase());
    const matchClass = filterClass === "Semua" || student.class === filterClass;
    return matchSearch && matchClass;
  });

  return (
    <div className="students-page">
      <motion.div
        className="students-header"
        initial={{ opacity: 0, y: -30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <h1 className="students-title">Our Students</h1>
        <p className="students-subtitle">
          Kenali lebih dekat siswa-siswi jurusan RPL
        </p>
      </motion.div>

      <motion.div
        className="students-controls"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.2 }}
      >
        <div className="search-box">
          <FaSearch className="search-icon" />
          <input
            type="text"
            placeholder="Cari siswa..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="search-input"
          />
        </div>

        <div className="filter-box">
          <select
            value={filterClass}
            onChange={(e) => setFilterClass(e.target.value)}
            className="filter-select"
          >
            {classes.map((cls) => (
              <option key={cls} value={cls}>
                {cls === "Semua" ? "Semua Kelas" : cls}
              </option>
            ))}
          </select>
        </div>
      </motion.div>

      <motion.div
        className="students-grid"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5, delay: 0.3 }}
      >
        {filteredStudents.length > 0 ? (
          filteredStudents.map((student, i) => (
            <StudentCard key={student.id} student={student} index={i} />
          ))
        ) : (
          <div className="no-results">
            <p>Tidak ada siswa yang cocok dengan pencarianmu.</p>
          </div>
        )}
      </motion.div>
    </div>
  );
}

export default Students;
