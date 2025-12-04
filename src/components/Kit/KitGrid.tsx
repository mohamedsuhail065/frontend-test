import PropTypes from 'prop-types';
import KitCard from './KitCard';
import styles from './KitGrid.module.css';

type Kit = {
  id: number;
  name: string;
  description: string;
  price: number;
  [key: string]: unknown;
};

interface KitGridProps {
  kits: Kit[];
}

export default function KitGrid({ kits }: KitGridProps) {
  return (
    <section className={styles.section}>
      <div className={styles.header}>
        <h2 className={styles.title}>PLUMPING KITS</h2>
        <button className={styles.viewAll}>SHOP ALL KITS</button>
      </div>
      
      <div className={styles.grid}>
        {kits.map(kit => (
          <KitCard key={kit.id} {...kit} price={kit.price.toString()} />
        ))}
      </div>
    </section>
  );
}

KitGrid.propTypes = {
  kits: PropTypes.arrayOf(
    PropTypes.shape({
      id: PropTypes.number.isRequired,
      name: PropTypes.string.isRequired,
      description: PropTypes.string.isRequired,
      price: PropTypes.number.isRequired,
    })
  ).isRequired,
};
