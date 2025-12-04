import PropTypes from "prop-types";
import heroImage1 from "../../assets/Hero_1.png";
import heroImage2 from "../../assets/Hero_2.png";
import heroImage3 from "../../assets/Hero_3.png";
import styles from "./ProductGrid.module.css";
import leftImage from "../../assets/Mask Group 4.png";
import ProductCard from "./ProductCard";

interface ProductGridProps {
  title: string;
  products: Array<{
    id: number;
    name: string;
    description: string;
    price: string;
    image?: string;
  }>;
}

export default function ProductGrid({ title, products }: ProductGridProps) {
  const badges = [
    "CLINICALLY PROVEN TO PLUMP",
    "100% NATURAL",
    "VEGAN",
    "CRUELTY-FREE",
  ];
  return (
    <>
      <div className={styles.heroImageDiv}>
        <div className={styles.card}>
          <img src={heroImage1} alt="Lip" className={styles.heroImage} />
          <div className={styles.cardText}>
            <span className={styles.cardLabel}>SHOP</span>
            <span className={styles.cardTitle}>LIP</span>
          </div>
        </div>

        <div className={styles.card}>
          <img src={heroImage2} alt="Face" className={styles.heroImage} />
          <div className={styles.cardText}>
            <span className={styles.cardLabel}>SHOP</span>
            <span className={styles.cardTitle}>FACE</span>
          </div>
        </div>

        <div className={styles.card}>
          <img src={heroImage3} alt="Kits" className={styles.heroImage} />
          <div className={styles.cardText}>
            <span className={styles.cardLabel}>SHOP</span>
            <span className={styles.cardTitle}>KITS</span>
          </div>
        </div>
      </div>
      <div className={styles.badges}>
        {badges.map((badge, index) => (
          <span key={index} className={styles.badge}>
            {badge}
          </span>
        ))}
      </div>
      <section className={styles.section}>
        <div className={styles.header}>
          <h2 className={styles.title}>{title}</h2>
          <button className={styles.arrowBtn}>→</button>
        </div>

        <div className={styles.grid}>
          {/* LEFT BIG CARD */}
          <div className={styles.bigCard}>
            <img
              src={leftImage}
              className={styles.bigImage}
              alt="Plump Collection"
            />

<div className={styles.overlayText}>SHOP ALL</div>

          </div>

          {/* RIGHT SIDE PRODUCTS */}
          {products.map((product) => (
            <ProductCard key={product.id} {...product} />
          ))}
        </div>
      </section>
    </>
  );
}

ProductGrid.propTypes = {
  title: PropTypes.string.isRequired,
  products: PropTypes.arrayOf(
    PropTypes.shape({
      id: PropTypes.number.isRequired,
      name: PropTypes.string.isRequired,
      description: PropTypes.string.isRequired,
      price: PropTypes.string.isRequired,
    })
  ).isRequired,
};
