import PropTypes from 'prop-types';
import styles from './ProductCard.module.css';

type ProductCardProps = {
  name: string;
  description: string;
  price: string;
  image?: string;
};

export default function ProductCard({ name, description, price, image }: ProductCardProps) {
  return (
    <article className={styles.card}>
      <div className={styles.imageWrapper}>
        <img src={image} alt={name} className={styles.image} />
      </div>

      <h3 className={styles.name}>{name}</h3>
      <p className={styles.description}>{description}</p>
      <p className={styles.price}>{price}</p>

      {/* OPTIONAL COLOR DOTS PLACEHOLDER */}
      <div className={styles.dots}>
        <span />
        <span />
        <span />
      </div>
    </article>
  );
}

ProductCard.propTypes = {
  name: PropTypes.string.isRequired,
  description: PropTypes.string.isRequired,
  price: PropTypes.string.isRequired,
  image: PropTypes.string,
};
