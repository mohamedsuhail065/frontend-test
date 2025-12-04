import Hero from "../components/Hero/Hero";
import ProductGrid from "../components/Product/ProductGrid";
import styles from "./Landing.module.css";
// @ts-expect-error: no declaration file for '../../data/product'
import { products, kits } from "../data/product";
import { useMemo } from "react";
import InfoStrip from "../components/InfoStrip/InfoStrip";
import KitGrid from "../components/Kit/KitGrid";
import BrandMessage from "../components/BrandMessage/BrandMessage";
import Footer from "../components/Layout/Footer";

const Landing = () => {
  const featuredProducts = useMemo(() => products.slice(0, 3), []);
  return (
    <div className={styles.page}>
      <div className={styles.frame}>
        <Hero />
      </div>
      <ProductGrid title="BEST IN PLUMP" products={featuredProducts} />
      <InfoStrip />
      <KitGrid kits={kits} />
      <BrandMessage />
      <Footer />
    </div>
  );
};

export default Landing;
