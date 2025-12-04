import styles from "./BrandMessage.module.css";
import plumpImage from "../../assets/Placement Area 2.png";
import instaImage1 from '../../assets/Placement Area-5.png';
import instaImage2 from '../../assets/Placement Area-4.png';
import instaImage3 from '../../assets/Placement Area 4.png';
import instaImage4 from '../../assets/Placement Area-3.png';
import instaImage5 from '../../assets/Placement Area 5.png';
import instaImage6 from '../../assets/Placement Area 3.png';

const BrandMessage = () => {
  return (
    <>
      <div className={styles.plumpSection}>
        <div className={styles.imageCard}>
          <img
            src={plumpImage}
            alt="Plump lips"
            className={styles.plumpImage}
          />
          <div className={styles.verticalTextStrip}>
            <span className={styles.verticalText}>YOU ARE YOUR BES</span>
            <span className={styles.verticalText}>
              YOU ARE YOUR BEST PROJECT
            </span>
            <span className={styles.verticalText}>
              YOU ARE YOUR BEST PRODUCT
            </span>
          </div>
        </div>

        <div className={styles.contentCard}>
          <h2 className={styles.plumpTitle}>
            MADE TO PLUMP,
            <br />
            MADE FOR
            <br />
            EVERYONE
          </h2>
          <p className={styles.plumpDescription}>
            We're here to empower you to celebrate your natural beauty and have
            fun while doing it. That's why we've created derm-approved, clean
            and conscious plumpers that you can actually feel good about
            obsessing over.
          </p>
          <button className={styles.discoverBtn}>DISCOVER MORE</button>
        </div>
      </div>
      <div className={styles.socialSection}>
        <div className={styles.socialHeader}>
          <h3 className={styles.socialHandle}>@PROJECT_COSMETICS</h3>
          <button className={styles.followBtn}>FOLLOW US</button>
        </div>

        <div className={styles.instagramGrid}>
          <div className={styles.instaCard}>
            <img
              src={instaImage1}
              alt="User review 1"
              className={styles.instaImage}
            />
          </div>
          <div className={styles.instaCard}>
            <img
              src={instaImage2}
              alt="User review 2"
              className={styles.instaImage}
            />
          </div>
          <div className={styles.instaCard}>
            <img
              src={instaImage3}
              alt="User review 3"
              className={styles.instaImage}
            />
          </div>
          <div className={styles.instaCard}>
            <img
              src={instaImage4}
              alt="User review 4"
              className={styles.instaImage}
            />
          </div>
          <div className={styles.instaCard}>
            <img
              src={instaImage5}
              alt="User review 5"
              className={styles.instaImage}
            />
          </div>
          <div className={styles.instaCard}>
            <img
              src={instaImage6}
              alt="User review 6"
              className={styles.instaImage}
            />
          </div>
        </div>
      </div>
    </>
  );
};

export default BrandMessage;
