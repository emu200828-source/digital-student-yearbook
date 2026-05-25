import { motion } from "framer-motion";
import { FaInstagram, FaQuoteLeft, FaHeart, FaCode } from "react-icons/fa";
import "../styles/StudentCard.css";

function StudentCard({ student, index }) {
  const getInitial = (name) => name.charAt(0).toUpperCase();

  const colors = ["#ff6b6b", "#48dbfb", "#ff9ff3", "#54a0ff", "#5f27cd", "#00d2d3", "#f368e0", "#ffa502"];

  const avatarColor = colors[index % colors.length];

  return (
    <motion.div
      className="student-card"
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      whileHover={{ y: -12, scale: 1.02 }}
    >
      <div className="card-glow"></div>

      <div className="card-avatar" style={{ background: `linear-gradient(135deg, ${avatarColor}, ${avatarColor}dd)` }}>
        {student.image ? (
          <img src={student.image} alt={student.name} />
        ) : (
          <span className="avatar-initial">{getInitial(student.name)}</span>
        )}
      </div>

      <div className="card-body">
        <h3 className="card-name">{student.name}</h3>
        <span className="card-class">{student.class}</span>

        <div className="card-hobby">
          <FaCode className="hobby-icon" />
          <span>{student.hobby}</span>
        </div>

        <div className="card-quote">
          <FaQuoteLeft className="quote-icon" />
          <p>"{student.quote}"</p>
        </div>

        <div className="card-instagram">
          <FaInstagram className="ig-icon" />
          <span>{student.instagram}</span>
        </div>
      </div>

      <div className="card-footer">
        <FaHeart className="heart-icon" />
      </div>
    </motion.div>
  );
}

export default StudentCard;
