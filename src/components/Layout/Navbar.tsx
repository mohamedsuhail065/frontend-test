import { useState, type ReactNode } from "react";
import styles from "./Navbar.module.css";
import logo from "../../assets/logo.png";
import PropTypes from "prop-types";

const Navbar = () => {
  const [open, setOpen] = useState(false);

  return (
    <>
      <div className={styles.navbarWrapper}>
        <div className={styles.topBar}>FREE UK SHIPPING ON ORDERS OVER £40</div>

        <nav className={styles.navbar}>
          <div className={styles.navLeft}>
            <button className={styles.leftBtn}>SHOP</button>
            <button className={styles.leftBtn}>ABOUT</button>
            <button className={styles.leftBtn}>LEARN</button>
          </div>
          <div className={styles.navTitle}>
            <img src={logo} alt="Logo" className={styles.navImg}/>
          </div>
          <div className={styles.navRight}>
            <button className={styles.navBtn} style={{ padding: "8px" }}>
              SEARCH
            </button>
            <button className={styles.navBtn}>
              CART <span className={styles.cartCount}>0</span>
            </button>
          </div>
          <button
            className={styles.burger}
            type="button"
            aria-label="Toggle menu"
            onClick={() => setOpen((v) => !v)}
          >
            <span />
            <span />
            <span />
          </button>
        </nav>
        {open && (
          <div className={styles.mobileMenu}>
            <button className={styles.mobileItem}>SHOP</button>
            <button className={styles.mobileItem}>ABOUT</button>
            <button className={styles.mobileItem}>LEARN</button>
            <button className={styles.mobileItem}>SEARCH</button>
            <button className={styles.mobileItem}>
              CART <span className={styles.cartCount}>0</span>
            </button>
          </div>
        )}
      </div>
    </>
  );
};

export default Navbar;

function NavLink({
  children,
  onClick,
}: {
  children: ReactNode;
  onClick?: () => void;
}) {
  return (
    <button className={styles.navLink} onClick={onClick} type="button">
      {children}
    </button>
  );
}

NavLink.propTypes = {
  children: PropTypes.node.isRequired,
  onClick: PropTypes.func,
};
