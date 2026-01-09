import instagram from "../assets/images/instagram.png";
import whatsapp from "../assets/images/whatsapp.png";
import youtube from "../assets/images/youtube.png";
import twitch from "../assets/images/twitch.png";
import tiktok from "../assets/images/tiktok.png";
import facebook from "../assets/images/facebook.png";

function SocialMediaBar() {
  return (
    <div className="container py-5">
      <div className="social-container">
        {/* Floating Badge */}
        <div className="social-badge">
          Social Media
        </div>
        
        <div className="social-bar-main">
          <div className="social-follow-text">
            FOLLOW US ON &gt;&gt;
          </div>

          <div className="social-grid">
            <div className="social-item"><img src={youtube} alt="" /> Youtube</div>
            <div className="social-item"><img src={instagram} alt="" /> Instagram</div>
            <div className="social-item"><img src={twitch} alt="" /> Twitch</div>
            <div className="social-item"><img src={facebook} alt="" /> Facebook</div>
            <div className="social-item"><img src={whatsapp} alt="" /> WhatsApp</div>
            <div className="social-item"><img src={tiktok} alt="" /> Tik Tok</div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default SocialMediaBar;