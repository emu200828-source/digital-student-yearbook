import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { FaArrowRight, FaUserGraduate, FaBookOpen, FaRocket } from "react-icons/fa";
import "../styles/Home.css";

function Home() {
  const features = [
    { icon: <FaUserGraduate />, title: "Profil Siswa", desc: "Lihat profil lengkap siswa RPL" },
    { icon: <FaBookOpen />, title: "Buku Tahunan", desc: "Kumpulan kenangan digital" },
    { icon: <FaRocket />, title: "Modern UI", desc: "Tampilan modern & interaktif" },
  ];

  return (
    <div className="home">
      <div className="home-bg">
        <div className="bg-circle circle-1"></div>
        <div className="bg-circle circle-2"></div>
        <div className="bg-circle circle-3"></div>
      </div>

      <motion.section
        className="hero"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1 }}
      >
        <motion.div
          className="hero-content"
          initial={{ y: 60, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <motion.div
            className="hero-badge"
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: "spring", stiffness: 200, delay: 0.4 }}
          >
            📸 SKL RPL 2026
          </motion.div>

          <motion.h1
            className="hero-title"
            initial={{ y: 40, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.5 }}
          >
            Digital Student <span className="gradient-text">Yearbook</span>
          </motion.h1>

          <motion.p
            className="hero-desc"
            initial={{ y: 40, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.7 }}
          >
            Aplikasi buku tahunan digital berbasis web untuk menampilkan profil dan
            kenangan siswa jurusan Rekayasa Perangkat Lunak. Dibangun dengan React JS
            dan teknologi modern.
          </motion.p>

          <motion.div
            className="hero-actions"
            initial={{ y: 40, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.9 }}
          >
            <Link to="/students" className="btn-primary">
              Lihat Students <FaArrowRight className="btn-icon" />
            </Link>
            <Link to="/about" className="btn-secondary">
              Tentang Project
            </Link>
          </motion.div>
        </motion.div>

        <motion.div
          className="hero-visual"
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.6 }}
        >
          <div className="glass-card hero-card">
            <div className="hero-card-content">
              <span className="hero-card-emoji">🚀</span>
              <h3>Vibecoding</h3>
              <p>Build with passion</p>
            </div>
          </div>
        </motion.div>
      </motion.section>

      <motion.section
        className="features"
        initial={{ opacity: 0, y: 60 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.5 }}
      >
        <h2 className="features-title">Kenapa Aplikasi Ini?</h2>
        <div className="features-grid">
          {features.map((feature, i) => (
            <motion.div
              key={i}
              className="feature-card glass"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8 + i * 0.15 }}
              whileHover={{ y: -8 }}
            >
              <div className="feature-icon">{feature.icon}</div>
              <h3>{feature.title}</h3>
              <p>{feature.desc}</p>
            </motion.div>
          ))}
        </div>
      </motion.section>

      <footer className="home-footer">
        <p>&copy; 2026 Digital Student Yearbook — Dibuat dengan ❤️ untuk tugas SKL</p>
      </footer>
    </div>
  );
}

export default Home;
