

function Footer() {
  return (
    <footer className="footer-bitsky">
      <div className="container py-5">
        <div className="row g-4">

          {/* Column 1: Brand & Description */}
          <div className="col-lg-4 col-md-12">
            <h2>Bistsky.bet</h2>
            <p className="footer-description">
              It is a long established fact that a reader will be distracted by 
              the readable content of a page when looking at its layout.
            </p>
          </div>

          {/* Column 2: Platform */}
          <div className="col-lg-2 col-md-4">
            <h6 className="footer-title">Platform</h6>
            <ul className="footer-links">
              <li>Casino</li>
              <li>Sportsbook</li>
              <li>FAQ</li>
            </ul>
          </div>

          {/* Column 3: About us */}
          <div className="col-lg-2 col-md-4">
            <h6 className="footer-title">About us</h6>
            <ul className="footer-links">
              <li>About Us</li>
              <li>Privacy Policy</li>
              <li>Terms and Conditions</li>
              <li>How To Play</li>
            </ul>
          </div>

          {/* Column 4: Contact & Socials */}
          <div className="col-lg-4 col-md-4">
            <h6 className="footer-title">Contact</h6>
            <ul className="footer-contact">
              <li>Support : <span>support@bitsky.com</span></li>
              <li>Partners : <span>partners@bitsky.com</span></li>
              <li>Legal : <span>legal@bitsky.com</span></li>
            </ul>
            <div className="footer-socials mt-3">
              <span className="social-circle telegram"></span>
              <span className="social-circle discord"></span>
              <span className="social-circle twitter"></span>
              <span className="social-circle instagram"></span>
              <span className="social-circle youtube"></span>
            </div>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="footer-bottom mt-5">
          <p className="text-center mb-0">
            2024 Bitsky.bet, All Rights Reserved
          </p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;