import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import "./Terminal.css";

function Terminal() {
  const navigate = useNavigate();

  return (
    <div className="terminal">
      {/* Background overlay */}
      <div className="terminal__overlay" />

      {/* Departure board at the top */}
      <div className="terminal__board">
        <span>✈ DREAM DESTINATIONS</span>
        <span>DEPARTURES</span>
      </div>

      {/* Main content */}
      <motion.div
        className="terminal__content"
        initial={{ opacity: 0, y: 60 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, ease: "easeOut" }}
      >
        <p className="terminal__tagline">
          WHERE IN THE WORLD DO YOU DREAM OF GOING?
        </p>
        <h1 className="terminal__title">Dream Destinations</h1>
        <p className="terminal__sub">
          Pack your imagination. No passport required — yet.
        </p>

        <motion.button
          className="terminal__btn"
          onClick={() => navigate("/onboarding")}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.97 }}
        >
          Check In ✈
        </motion.button>
      </motion.div>

      {/* Bottom strip */}
      <div className="terminal__footer">
        <span>🇳🇬 Abuja</span>
        <span>✈ Now Boarding: Your Dreams</span>
        <span>Gate: Imagination</span>
      </div>
    </div>
  );
}

export default Terminal;
