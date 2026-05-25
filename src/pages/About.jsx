import { motion } from "framer-motion";
import { FaReact, FaJs, FaCode, FaBook } from "react-icons/fa";
import "../styles/About.css";

function About() {
  const techs = [
    { icon: <FaReact />, name: "React JS", desc: "Library untuk membangun UI interaktif" },
    { icon: <FaJs />, name: "JavaScript", desc: "Bahasa pemrograman utama" },
    { icon: <FaCode />, name: "Array of Objects", desc: "Struktur data utama aplikasi" },
    { icon: <FaBook />, name: "Framer Motion", desc: "Library animasi modern" },
  ];

  return (
    <div className="about-page">
      <motion.section
        className="about-hero"
        initial={{ opacity: 0, y: -30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <h1 className="about-title">Tentang Project</h1>
        <p className="about-subtitle">
          Digital Student Yearbook — Aplikasi Buku Tahunan Digital
        </p>
      </motion.section>

      <div className="about-content">
        <motion.div
          className="about-card"
          initial={{ opacity: 0, x: -40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <h2>Tujuan Tugas SKL</h2>
          <p>
            Project ini dibuat sebagai tugas Ujian Praktik Kejuruan Sekolah
            Menengah Kejuruan jurusan Rekayasa Perangkat Lunak. Tujuannya adalah
            untuk mendemonstrasikan pemahaman tentang:
          </p>
          <ul>
            <li>Penggunaan <strong>React JS</strong> sebagai framework frontend</li>
            <li>Penerapan <strong>Array of Objects</strong> untuk menyimpan data</li>
            <li>Penggunaan <strong>map()</strong> untuk rendering data</li>
            <li>Pembuatan <strong>komponen reusable</strong> (StudentCard)</li>
            <li>Routing dengan <strong>react-router-dom</strong></li>
            <li>Animasi menggunakan <strong>Framer Motion</strong></li>
          </ul>
        </motion.div>

        <motion.div
          className="about-card"
          initial={{ opacity: 0, x: 40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
        >
          <h2>Array of Objects</h2>
          <p>
            Data siswa disimpan dalam bentuk array of objects. Setiap object
            merepresentasikan satu siswa dengan properti seperti:
          </p>
          <pre className="code-block">
{`const students = [
  {
    id: 1,
    name: "Ahmad",
    class: "X RPL 1",
    hobby: "Coding",
    quote: "...",
    image: "",
    instagram: "@ahmad"
  }
]`}
          </pre>
          <p>
            Data kemudian di-render menggunakan method <code>map()</code> dan
            ditampilkan melalui komponen <code>StudentCard</code> yang reusable.
          </p>
        </motion.div>

        <motion.div
          className="about-card"
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
        >
          <h2>Technology Stack</h2>
          <div className="tech-grid">
            {techs.map((tech, i) => (
              <motion.div
                key={i}
                className="tech-item"
                whileHover={{ scale: 1.05 }}
              >
                <div className="tech-icon">{tech.icon}</div>
                <h4>{tech.name}</h4>
                <p>{tech.desc}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
}

export default About;
