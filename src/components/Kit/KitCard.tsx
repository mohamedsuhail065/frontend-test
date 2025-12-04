// KitCard.jsx
import PropTypes from 'prop-types';
import styles from './KitCard.module.css';

interface KitCardProps {
  name: string;
  description: string;
  price: string;
  originalPrice?: string;
  discount?: string;
  image?: string;
}

export default function KitCard({ name, description, price, originalPrice, discount, image }: KitCardProps) {
  return (
    <article className={styles.card}>
      {discount && <span className={styles.discount}>{discount}</span>}
      
   <div className={styles.imageWrapper}>
        <img src={image} alt={name} className={styles.image} />
      </div>
      
      <h3 className={styles.name}>{name}</h3>
      <p className={styles.description}>{description}</p>
      
      <div className={styles.pricing}>
        <span className={styles.price}>{price}</span>
        {originalPrice && (
          <span className={styles.originalPrice}>{originalPrice}</span>
        )}
      </div>
      
    </article>
  );
}

KitCard.propTypes = {
  name: PropTypes.string.isRequired,
  description: PropTypes.string.isRequired,
  price: PropTypes.string.isRequired,
  originalPrice: PropTypes.string,
  discount: PropTypes.string,
  image: PropTypes.string,
};
