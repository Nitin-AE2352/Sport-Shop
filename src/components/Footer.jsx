import { useState } from 'react';
import { Link } from 'react-router-dom';

export default function Footer() {
  const [newsletterMessage, setNewsletterMessage] = useState('');

  const submitNewsletter = (event) => {
    event.preventDefault();
    const email = new FormData(event.currentTarget).get('email');
    if (!email) return;
    setNewsletterMessage(`You're on the list: ${email}`);
    event.currentTarget.reset();
  };

  return (
    <footer className="site-footer">
      <div className="footer-main">
        <div className="footer-brand">
          <div className="brand brand-light"><span className="brand-mark">SZ</span><span>SPORTZONE</span></div>
          <p>Engineered for every level of play.</p>
          <div className="socials">
            <a href="https://www.instagram.com/" target="_blank" rel="noreferrer" aria-label="Instagram">IG</a>
            <a href="https://www.youtube.com/" target="_blank" rel="noreferrer" aria-label="YouTube">YT</a>
          </div>
        </div>
        <div>
          <h3>Discover</h3>
          <Link to="/shop">Shop all</Link>
          <Link to="/shop?category=Cricket">Cricket</Link>
          <Link to="/shop?category=Running">Running</Link>
          <Link to="/shop?category=Football">Football</Link>
        </div>
        <div>
          <h3>Support</h3>
          <Link to="/checkout">Track order</Link>
          <a href="mailto:support@sportzone.in?subject=Returns">Returns</a>
          <a href="mailto:support@sportzone.in?subject=Delivery">Delivery</a>
          <a href="mailto:support@sportzone.in">Contact us</a>
        </div>
        <div className="footer-newsletter">
          <h3>Get in the game</h3>
          <p>New launches, training guides and member-only offers.</p>
          <form onSubmit={submitNewsletter}>
            <input name="email" type="email" required placeholder="Email address" aria-label="Email address" />
            <button type="submit">Join</button>
          </form>
          {newsletterMessage && <p role="status">{newsletterMessage}</p>}
        </div>
      </div>
      <div className="footer-bottom">
        <span>© 2026 SPORTZONE India</span>
        <div><span>Privacy</span><span>Terms</span></div>
      </div>
    </footer>
  );
}
