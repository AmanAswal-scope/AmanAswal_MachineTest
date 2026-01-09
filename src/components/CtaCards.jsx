import mail from "../assets/images/mail.png";
import questionmark from "../assets/images/questionmark.png";

function CtaCards() {
  return (
    <div className="container py-5">
      <div className="row g-4">
        
        {/* SUBSCRIBE CARD */}
        <div className="col-md-6">
          <div className="cta-card">
            <div className="cta-content">
              <h3>Subscribe to our news!</h3>
              <p>
                Please provide your email to receive regular updates on our promotions and tournaments.
              </p>
              <div className="subscribe-form">
                <div className="input-group-custom">
                   <span className="mail-icon">📧</span>
                   <input type="email" placeholder="Your Email Address..." />
                </div>
                <button className="btn-pink-gradient">Subscribe</button>
              </div>
            </div>
            <img src={mail} alt="Mail" className="cta-side-image mail-img" />
          </div>
        </div>

        {/* FAQ CARD */}
        <div className="col-md-6">
          <div className="cta-card">
            <div className="cta-content">
              <h3>Got any questions?</h3>
              <p>
                Visit our FAQ section for comprehensive information on frequently asked questions.
              </p>
              <button className="btn-faq-glass">FAQ Page</button>
            </div>
            <img src={questionmark} alt="FAQ" className="cta-side-image faq-img" />
          </div>
        </div>

      </div>
    </div>
  );
}

export default CtaCards;