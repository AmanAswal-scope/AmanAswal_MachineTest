import { motion } from "framer-motion";

function WelcomeMarquee() {
  return (
    <div className="welcome-marquee">
      <motion.div
        className="marquee-track"
        animate={{ x: ["100%", "-100%"] }}
        transition={{
          repeat: Infinity,
          duration: 15,
          ease: "linear",
        }}
      >
        {/* Repeat text enough times to fill width */}
        {Array.from({ length: 10 }).map((_, index) => (
          <span key={index} className="marquee-text">
            Welcome to <span className="pink">Bisky</span>
          </span>
        ))}
      </motion.div>
    </div>
  );
}

export default WelcomeMarquee;
