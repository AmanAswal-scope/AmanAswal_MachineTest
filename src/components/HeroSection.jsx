import { motion } from "framer-motion";
import slot from "../assets/images/slot.png";
import coin from "../assets/images/coin.png";
import background from "../assets/images/background.png";
import winbig from "../assets/images/winbig.png";

function HeroSection() {
  return (
    <section
      className="hero-section"
      style={{
        backgroundImage: `url(${background})`,
      }}
    >
      <div className="container py-5">
        <div className="row align-items-center">
          
          {/* LEFT TEXT */}
          <div className="col-md-6 text-center text-md-start text-white">
            <motion.h1
              className="fw-bold"
              initial={{ opacity: 0, x: -40 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 1 }}
            >
              <img src={winbig} className="winbig-img" alt="Win Big" />
            </motion.h1>

            <motion.h2
              className="in-bisky-text mb-4"
              animate={{ y: [0, -8, 0] }}
              transition={{ repeat: Infinity, duration: 2 }}
            >
              In Bisky
            </motion.h2>

            <button className="hero-play-btn">
              <span className="hero-btn-text">Play Now</span>
            </button>
          </div>

          {/* RIGHT IMAGE (SLOT & COINS) */}
          <div className="col-md-6 position-relative text-center slot-container">
            {/* The Main Slot Machine */}
            <img src={slot} className="img-fluid slot-machine-img" alt="slot" />

            {/* Scattered Floating Coins */}
            
            {/* Top Left - Small, Tilted */}
            <motion.img
              src={coin}
              className="coin coin-tl"
              animate={{ y: [0, -15, 0], rotate: [-15, -10, -15] }}
              transition={{ repeat: Infinity, duration: 3, ease: "easeInOut" }}
            />

            {/* Top Right - Medium, Opposite Tilt */}
            <motion.img
              src={coin}
              className="coin coin-tr"
              animate={{ y: [0, -20, 0], rotate: [20, 25, 20] }}
              transition={{ repeat: Infinity, duration: 4, ease: "easeInOut", delay: 0.5 }}
            />

            {/* Bottom Left - Large, Blurred (Foreground effect) */}
            <motion.img
              src={coin}
              className="coin coin-bl"
              animate={{ y: [0, -25, 0], scale: [1, 1.05, 1] }}
              transition={{ repeat: Infinity, duration: 3.5, ease: "easeInOut" }}
            />

            {/* Mid Right - Small/Faded (Background effect) */}
            <motion.img
              src={coin}
              className="coin coin-mr"
              animate={{ y: [0, -10, 0] }}
              transition={{ repeat: Infinity, duration: 5, ease: "easeInOut" }}
            />
            
            {/* Near Center - Subtle movement */}
            <motion.img
              src={coin}
              className="coin coin-center"
              animate={{ x: [0, 10, 0], y: [0, -10, 0] }}
              transition={{ repeat: Infinity, duration: 6, ease: "linear" }}
            />
          </div>

        </div>
      </div>
    </section>
  );
}

export default HeroSection;