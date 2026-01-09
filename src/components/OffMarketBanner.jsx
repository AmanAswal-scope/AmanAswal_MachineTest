import bannerbg from "../assets/images/bgbanner.png";
import banner from "../assets/images/banner.png";

function OffMarketBanner() {
  return (
    <div
      className="offmarket-banner"
      style={{ backgroundImage: `url(${bannerbg})` }}
    >
      {/* Dark overlay stays tilted with the container */}
      <div className="offmarket-overlay" />

      {/* Content wrapper corrects the angle for text and images */}
      <div className="offmarket-content">
        
        {/* CTA */}
        <div className="offmarket-cta">
          Play Off Market Games
        </div>

        {/* Character */}
        <img
          src={banner}
          alt="Dealer"
          className="offmarket-dealer"
        />

        {/* Purple Badge */}
        <div className="offmarket-badge">R</div>
        
      </div>
    </div>
  );
}

export default OffMarketBanner;