import styles from "./InfoStrip.module.css";
import infoImage from "../../assets/Untitled-1.png";
import infoImage2 from "../../assets/Placement Area 1.png";
import infoImage3 from "../../assets/Image 6.png";
import fabulousLogo from "../../assets/fab-mag.png";
import closerLogo from "../../assets/Closer_logo.png";
import refinery29Logo from "../../assets/refinery-29.png";
import mailOnlineLogo from "../../assets/mailonline-vector-logo.png";
import thisMorningLogo from "../../assets/This_Morning_TV_Logo.png";
import cosmopolitanLogo from "../../assets/cosmo.png";

const InfoStrip = () => {
  return (
    <>
      <div className={styles.infoStrip}>
        <img src={infoImage} alt="InfoStrip" className={styles.infoImage} />
        <div className={styles.infoCaption}>PRODUCTS PROVEN TO PLUMP</div>
        <div className={styles.infoText}>
          Clean, conscious and clinically proven, our plumpers deliver real
          results so you can plump up your beauty, naturally.
        </div>
        <div className={styles.infoButton}>SEE THE RESULTS</div>
      </div>
      <div className={styles.infoStrip2}>
        <div className={styles.leftCard}>
          <img src={infoImage2} alt="Infostrip" className={styles.leftImage} />
          <div className={styles.overlay}>
            <span className={styles.trendingBadge}>TRENDING ON TIKTOK</span>
            <h2 className={styles.overlayTitle}>
              YOUR LIPS
              <br />
              BUT JUICIER
            </h2>
          </div>
        </div>

        <div className={styles.rightCard}>
          <div className={styles.productContent}>
            <img
              src={infoImage3}
              alt="Plump Juice"
              className={styles.rightImage}
            />

            <div className={styles.productDetails}>
              <h3 className={styles.productName}>PLUMP JUICE</h3>
              <p className={styles.productVariant}>Coconut • Clear</p>
              <p className={styles.productPrice}>£18.00</p>
              <button className={styles.addToCartBtn}>ADD TO CART</button>
            </div>
          </div>

          <button className={styles.arrowBtn} type="button">
            →
          </button>
        </div>
      </div>
      <div className={styles.featuredSection}>
        <h3 className={styles.featuredTitle}>FEATURED IN</h3>
        <div className={styles.logoGrid}>
          <img src={fabulousLogo} alt="Fabulous" className={styles.logo} />
          <img src={closerLogo} alt="Closer" className={styles.logo} />
          <img
            src={refinery29Logo}
            alt="Refinery29"
            className={styles.logo}
            width={165}
            height={35}
          />
          <img src={mailOnlineLogo} alt="Mail Online" className={styles.logo} width={190} height={25}/>
          <img
            src={thisMorningLogo}
            alt="This Morning"
            className={styles.logo}
          />
          <img
            src={cosmopolitanLogo}
            alt="Cosmopolitan"
            className={styles.logo}
            width={210}
            height={30}
          />
        </div>
      </div>
    </>
  );
};

export default InfoStrip;
