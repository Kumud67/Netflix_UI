import { FiFacebook, FiInstagram, FiTwitter, FiYoutube } from 'react-icons/fi';
import '../styles/Footer.css';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-content">
          <div className="footer-section">
            <h4>Company</h4>
            <ul>
              <li><a href="#about">About Us</a></li>
              <li><a href="#careers">Careers</a></li>
              <li><a href="#press">Press Release</a></li>
              <li><a href="#blog">Blog</a></li>
            </ul>
          </div>

          <div className="footer-section">
            <h4>Help & Support</h4>
            <ul>
              <li><a href="#help">Help Center</a></li>
              <li><a href="#account">Account Settings</a></li>
              <li><a href="#billing">Billing & Plans</a></li>
              <li><a href="#contact">Contact Us</a></li>
            </ul>
          </div>

          <div className="footer-section">
            <h4>Legal</h4>
            <ul>
              <li><a href="#privacy">Privacy Policy</a></li>
              <li><a href="#terms">Terms of Service</a></li>
              <li><a href="#cookie">Cookie Preferences</a></li>
              <li><a href="#corporate">Corporate Information</a></li>
            </ul>
          </div>

          <div className="footer-section">
            <h4>Follow Us</h4>
            <div className="social-links">
              <a href="#facebook" aria-label="Facebook"><FiFacebook size={20} /></a>
              <a href="#instagram" aria-label="Instagram"><FiInstagram size={20} /></a>
              <a href="#twitter" aria-label="Twitter"><FiTwitter size={20} /></a>
              <a href="#youtube" aria-label="YouTube"><FiYoutube size={20} /></a>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <p>&copy; 2024 Netflix Clone. All rights reserved.</p>
          <p className="disclaimer">
            This is a demonstration project. Not affiliated with Netflix, Inc.
          </p>
        </div>
      </div>
    </footer>
  );
}
