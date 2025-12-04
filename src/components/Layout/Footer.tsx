import styles from "./Footer.module.css";
import { FaMeta } from "react-icons/fa6";
import { FaInstagram, FaTiktok } from "react-icons/fa";

const Footer = () => {
  return (
    <footer className={styles.footer}>
      <div className={styles.vipSection}>
        <div className={styles.vipContent}>
          <h2 className={styles.vipTitle}>GET ON THE VIP LIST</h2>
          <p className={styles.vipSubtitle}>
            Sign up for 15% off and be the first to know about our latest offers
            & news
          </p>
        </div>

        <div className={styles.vipForm}>
          <div className={styles.inputGroup}>
            <input
              type="text"
              placeholder="Your Name"
              className={styles.input}
            />
            <input
              type="email"
              placeholder="Your email"
              className={styles.input}
            />
          </div>
          <button className={styles.signupBtn}>SIGN UP</button>
          <p className={styles.privacyNote}>
            *By signing up, you agree to our Privacy Policy.
          </p>
        </div>
      </div>

      <div className={styles.footerLinks}>
        <div className={styles.linkColumn}>
          <h4 className={styles.columnTitle}>SHOP</h4>
          <a href="#" className={styles.footerLink}>
            Lip
          </a>
          <a href="#" className={styles.footerLink}>
            Face
          </a>
          <a href="#" className={styles.footerLink}>
            Kits
          </a>
          <a href="#" className={styles.footerLink}>
            Shop All
          </a>
        </div>

        <div className={styles.linkColumn}>
          <h4 className={styles.columnTitle}>ABOUT</h4>
          <a href="#" className={styles.footerLink}>
            Our Story
          </a>
          <a href="#" className={styles.footerLink}>
            Clinically Proven
          </a>
        </div>

        <div className={styles.linkColumn}>
          <h4 className={styles.columnTitle}>HELP</h4>
          <a href="#" className={styles.footerLink}>
            Contact Us
          </a>
          <a href="#" className={styles.footerLink}>
            FAQs
          </a>
        </div>

        <div className={styles.socialColumn}>
          <a href="#" className={styles.socialIcon} aria-label="Meta">
            <a href="#" className={styles.socialIcon} aria-label="Meta">
              <FaMeta size={24} color="white" />
            </a>
          </a>
          <a href="#" className={styles.socialIcon} aria-label="Instagram">
            <FaInstagram size={24} color="white" />
          </a>
          <a href="#" className={styles.socialIcon} aria-label="TikTok">
            <FaTiktok size={24} color="white" />
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
