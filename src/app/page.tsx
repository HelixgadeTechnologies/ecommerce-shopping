import Image from "next/image";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { newArrivals, topSelling, reviews } from "@/lib/data";
import styles from "./page.module.css";

function StarRating({ rating }: { rating: number }) {
  const fullStars = Math.floor(rating);
  const hasHalfStar = rating % 1 !== 0;
  
  return (
    <div className={styles.starRating}>
      {[...Array(fullStars)].map((_, i) => (
        <svg key={i} width="16" height="16" viewBox="0 0 24 24" fill="#FFC633">
          <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
        </svg>
      ))}
      {hasHalfStar && (
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
          <defs>
            <linearGradient id="halfStar">
              <stop offset="50%" stopColor="#FFC633" />
              <stop offset="50%" stopColor="transparent" />
            </linearGradient>
          </defs>
          <path fill="url(#halfStar)" stroke="#FFC633" strokeWidth="1" d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
        </svg>
      )}
      <span className={styles.ratingNumber}>{rating}/5</span>
    </div>
  );
}

function ProductCard({ product }: { product: any }) {
  return (
    <Link href={`/products/${product.slug}`} className={styles.productCard} style={{textDecoration: 'none', color: 'inherit'}}>
      <div className={styles.productImageWrapper}>
        <Image src={product.image} alt={product.name} fill style={{ objectFit: "cover" }} />
      </div>
      <h3 className={styles.productName}>{product.name}</h3>
      <StarRating rating={product.rating} />
      <div className={styles.priceRow}>
        <span className={styles.price}>₦{product.price}</span>
        {product.compareAtPrice && (
          <span className={styles.comparePrice}>₦{product.compareAtPrice}</span>
        )}
        {product.discountPercentage && (
          <span className={styles.discountBadge}>-{product.discountPercentage}%</span>
        )}
      </div>
    </Link>
  );
}

export default function Home() {
  return (
    <>
      <Header />
      <main>
        {/* ====== HERO SECTION ====== */}
        <section className={styles.hero}>
          <div className="container">
            <div className={styles.heroContent}>
              <div className={styles.heroText}>
                <h1 className={styles.heroTitle}>FIND CLOTHES THAT MATCHES YOUR STYLE</h1>
                <p className={styles.heroSubtitle}>
                  Browse through our diverse range of meticulously crafted garments, designed 
                  to bring out your individuality and cater to your sense of style.
                </p>
                <Link href="/shop" className={styles.btnPrimary}>Shop Now</Link>
                
                <div className={styles.stats}>
                  <div className={styles.statItem}>
                    <h4>200+</h4>
                    <p>International Brands</p>
                  </div>
                  <div className={styles.statDivider} />
                  <div className={styles.statItem}>
                    <h4>2,000+</h4>
                    <p>High-Quality Products</p>
                  </div>
                  <div className={styles.statDivider} />
                  <div className={styles.statItem}>
                    <h4>30,000+</h4>
                    <p>Happy Customers</p>
                  </div>
                </div>
              </div>
              <div className={styles.heroImage}>
                <Image 
                  src="/images/shopco-hero.png" 
                  alt="Stylish couple" 
                  fill 
                  style={{ objectFit: "cover", objectPosition: "top center" }} 
                  priority
                />
              </div>
            </div>
          </div>
        </section>

        {/* ====== BRANDS ====== */}
        <div className={styles.brands}>
          <div className="container">
            <div className={styles.brandsInner}>
              <span className={styles.brandLogo}>VERSACE</span>
              <span className={styles.brandLogo}>ZARA</span>
              <span className={styles.brandLogo}>GUCCI</span>
              <span className={styles.brandLogo}>PRADA</span>
              <span className={styles.brandLogo}>Calvin Klein</span>
            </div>
          </div>
        </div>

        {/* ====== NEW ARRIVALS ====== */}
        <section className={styles.productSection}>
          <div className="container">
            <h2 className={styles.sectionTitle}>NEW ARRIVALS</h2>
            <div className={styles.productGrid}>
              {newArrivals.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
            <div className={styles.viewAllWrapper}>
              <Link href="/shop" className={styles.btnOutline}>View All</Link>
            </div>
          </div>
        </section>

        <hr className={styles.divider} />

        {/* ====== TOP SELLING ====== */}
        <section className={styles.productSection}>
          <div className="container">
            <h2 className={styles.sectionTitle}>TOP SELLING</h2>
            <div className={styles.productGrid}>
              {topSelling.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
            <div className={styles.viewAllWrapper}>
              <Link href="/shop" className={styles.btnOutline}>View All</Link>
            </div>
          </div>
        </section>

        {/* ====== BROWSE BY DRESS STYLE ====== */}
        <section className={styles.browseSection}>
          <div className="container">
            <div className={styles.browseBox}>
              <h2 className={styles.sectionTitle}>BROWSE BY DRESS STYLE</h2>
              <div className={styles.browseGrid}>
                <div className={`${styles.browseCard} ${styles.browseCardSmall}`}>
                  <span className={styles.browseCardTitle}>Casual</span>
                  <Image src="/images/shopco-cat-casual.png" alt="Casual" fill style={{ objectFit: "cover" }} />
                </div>
                <div className={`${styles.browseCard} ${styles.browseCardLarge}`}>
                  <span className={styles.browseCardTitle}>Formal</span>
                  <Image src="/images/shopco-cat-formal.png" alt="Formal" fill style={{ objectFit: "cover" }} />
                </div>
                <div className={`${styles.browseCard} ${styles.browseCardLarge}`}>
                  <span className={styles.browseCardTitle}>Party</span>
                  <Image src="/images/shopco-cat-party.png" alt="Party" fill style={{ objectFit: "cover", objectPosition: "top" }} />
                </div>
                <div className={`${styles.browseCard} ${styles.browseCardSmall}`}>
                  <span className={styles.browseCardTitle}>Gym</span>
                  <Image src="/images/shopco-cat-gym.png" alt="Gym" fill style={{ objectFit: "cover" }} />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ====== OUR HAPPY CUSTOMERS ====== */}
        <section className={styles.testimonialSection}>
          <div className="container">
            <div className={styles.testimonialHeader}>
              <h2 className={styles.sectionTitleLeft}>OUR HAPPY CUSTOMERS</h2>
              <div className={styles.sliderControls}>
                <button aria-label="Previous">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M15 18l-6-6 6-6"/></svg>
                </button>
                <button aria-label="Next">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M9 18l6-6-6-6"/></svg>
                </button>
              </div>
            </div>
            <div className={styles.testimonialGrid}>
              {reviews.map((review) => (
                <div key={review.id} className={styles.testimonialCard}>
                  <StarRating rating={review.rating} />
                  <div className={styles.reviewerName}>
                    {review.name}
                    {review.verified && (
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="#01AB31" className={styles.verifiedIcon}>
                        <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/>
                      </svg>
                    )}
                  </div>
                  <p className={styles.reviewText}>"{review.text}"</p>
                </div>
              ))}
            </div>
          </div>
        </section>

      </main>
      <Footer />
    </>
  );
}
