import './Contact.css'

export default function Contact() {
  return (
    <footer id="contact" className="contact">
      <div className="contact-inner container">

        <div className="contact-top">
          <h2 className="section-title">Get In Touch</h2>
          <p className="contact-sub">
            Open to opportunities, collaborations, and conversations.
          </p>
        </div>

        <div className="contact-grid">
          <div className="contact-item">
            <span className="contact-label">Email</span>
            <a href="mailto:anikethalarnkar342@gmail.com" className="contact-value">
              anikethalarnkar342@gmail.com
            </a>
          </div>

          <div className="contact-item">
            <span className="contact-label">Contact</span>
            <span className="contact-value">9999999999</span>
          </div>

          <div className="contact-item">
            <span className="contact-label">GitHub</span>
            <a
              href="https://github.com/anikethalarnkar342-sys"
              target="_blank"
              rel="noopener noreferrer"
              className="contact-value"
            >
              anikethalarnkar342-sys ↗
            </a>
          </div>
        </div>

        <div className="contact-bottom">
          <span className="logo-small">ANIKET<span>HALARNKAR</span></span>
          <p className="copyright">&copy; 2026 by Aniket Halarnkar. All rights reserved.</p>
        </div>
      </div>

      {/* Decorative bottom line */}
      <div className="footer-accent" aria-hidden="true" />
    </footer>
  )
}
