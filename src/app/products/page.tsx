import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { newArrivals, topSelling } from "@/lib/data";
import { formatCurrency } from "@/lib/utils";
import styles from "./page.module.css";

const products = [...newArrivals, ...topSelling];

export const metadata: Metadata = {
  title: "Shop All Products — Honeypot",
  description: "Browse our curated collection of premium artisanal honeys.",
};

export default function ProductsPage() {
  return (
    <>
      <Header />
      
      <main className={styles.productsPage}>
        <div className="container">
          <header className={styles.header}>
            <h1 className={styles.title}>Our Collection</h1>
            <p className={styles.subtitle}>
              Discover our carefully curated selection of artisanal honeys, 
              each expressing the unique terroir of its floral source. Raw, 
              unfiltered, and exceptionally pure.
            </p>
          </header>

          <div className={styles.grid}>
            {products.map((product, index) => (
              <article 
                key={product.id} 
                className={styles.productCard}
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className={styles.imageWrapper}>
                  {product.compareAtPrice && (
                    <span className={`${styles.badge} ${styles.saleBadge}`}>Sale</span>
                  )}

                  <Image
                    src={product.image}
                    alt={product.name}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    style={{ objectFit: "cover" }}
                  />
                </div>
                
                <div className={styles.content}>
                  <span className={styles.category}>{product.category}</span>
                  <h2 className={styles.productTitle}>
                    <Link href={`/products/${product.slug}`}>
                      {product.name}
                    </Link>
                  </h2>
                  <p className={styles.description}>{product.description}</p>
                  
                  <div className={styles.footer}>
                    <div className={styles.priceContainer}>
                      <span className={styles.price}>
                        {formatCurrency(product.price)}
                      </span>
                      {product.compareAtPrice && (
                        <span className={styles.comparePrice}>
                          {formatCurrency(product.compareAtPrice)}
                        </span>
                      )}
                    </div>
                    
                    <button 
                      className={styles.addToCart} 
                      aria-label={`Add ${product.name} to cart`}
                    >
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <line x1="12" y1="5" x2="12" y2="19" />
                        <line x1="5" y1="12" x2="19" y2="12" />
                      </svg>
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </main>

      <Footer />
    </>
  );
}
