"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { newArrivals, topSelling, reviews } from "@/lib/data";
import styles from "./page.module.css";

// Helper component for stars
function StarRating({ rating }: { rating: number }) {
  const fullStars = Math.floor(rating);
  const hasHalfStar = rating % 1 !== 0;
  
  return (
    <div style={{ display: "flex", alignItems: "center", gap: "2px" }}>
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
    </div>
  );
}

export default function ProductDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  // Use React.use to unwrap the params promise (Next 15+ convention, React 19)
  const resolvedParams = React.use(params);
  const { slug } = resolvedParams;
  const router = useRouter();

  const [activeImage, setActiveImage] = useState(0);
  const [activeColor, setActiveColor] = useState(0);
  const [activeSize, setActiveSize] = useState("Large");
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState("reviews");

  // Find product or use a fallback mock
  const allProducts = [...newArrivals, ...topSelling];
  const foundProduct = allProducts.find(p => p.slug === slug);
  
  const product = foundProduct || {
    id: "mock_1",
    name: "ONE LIFE GRAPHIC T-SHIRT",
    slug: "one-life-graphic-t-shirt",
    price: 260,
    compareAtPrice: 300,
    discountPercentage: 40,
    rating: 4.5,
    image: "/images/prod-tshirt-tape.png", // fallback image
  };

  const images = [
    product.image,
    product.image, // duplicating for mock thumbnails
    product.image
  ];

  const colors = ["#4B5320", "#1C2833", "#000000"]; // Olive, Dark Blue, Black
  const sizes = ["Small", "Medium", "Large", "X-Large"];

  const handleDecrease = () => setQuantity(q => q > 1 ? q - 1 : 1);
  const handleIncrease = () => setQuantity(q => q + 1);

  return (
    <>
      <Header />
      <main className={styles.page}>
        <div className="container">
          
          {/* Breadcrumbs */}
          <nav className={styles.breadcrumbs}>
            <Link href="/" className={styles.breadcrumbLink}>Home</Link>
            <span className={styles.breadcrumbSeparator}>&gt;</span>
            <Link href="/shop" className={styles.breadcrumbLink}>Shop</Link>
            <span className={styles.breadcrumbSeparator}>&gt;</span>
            <Link href="/shop/men" className={styles.breadcrumbLink}>Men</Link>
            <span className={styles.breadcrumbSeparator}>&gt;</span>
            <span className={styles.breadcrumbCurrent}>T-shirts</span>
          </nav>

          {/* Product Section */}
          <section className={styles.productSection}>
            {/* Gallery */}
            <div className={styles.imageGallery}>
              <div className={styles.thumbnailList}>
                {images.map((img, i) => (
                  <button 
                    key={i} 
                    className={`${styles.thumbnailBtn} ${activeImage === i ? styles.thumbnailBtnActive : ""}`}
                    onClick={() => setActiveImage(i)}
                  >
                    <Image src={img} alt={`${product.name} thumbnail ${i + 1}`} fill style={{ objectFit: "cover" }} />
                  </button>
                ))}
              </div>
              <div className={styles.mainImage}>
                <Image src={images[activeImage]} alt={product.name} fill style={{ objectFit: "cover" }} priority />
              </div>
            </div>

            {/* Product Info */}
            <div className={styles.productInfo}>
              <h1 className={styles.title}>{product.name.toUpperCase()}</h1>
              
              <div className={styles.rating}>
                <StarRating rating={product.rating} />
                <span className={styles.ratingNumber}>{product.rating}/5</span>
              </div>

              <div className={styles.priceRow}>
                <span className={styles.price}>₦{product.price}</span>
                {product.compareAtPrice && (
                  <span className={styles.comparePrice}>₦{product.compareAtPrice}</span>
                )}
                {product.discountPercentage && (
                  <span className={styles.discountBadge}>-{product.discountPercentage}%</span>
                )}
              </div>

              <p className={styles.description}>
                This graphic t-shirt which is perfect for any occasion. Crafted from a soft and 
                breathable fabric, it offers superior comfort and style.
              </p>

              <hr className={styles.infoDivider} />

              <div className={styles.options}>
                <h3 className={styles.optionTitle}>Select Colors</h3>
                <div className={styles.colors}>
                  {colors.map((color, i) => (
                    <button 
                      key={i} 
                      className={`${styles.colorBtn} ${activeColor === i ? styles.colorBtnActive : ""}`}
                      style={{ backgroundColor: color }}
                      onClick={() => setActiveColor(i)}
                      aria-label={`Select color ${color}`}
                    >
                      {activeColor === i && (
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                          <polyline points="20 6 9 17 4 12" />
                        </svg>
                      )}
                    </button>
                  ))}
                </div>
              </div>

              <hr className={styles.infoDivider} />

              <div className={styles.options}>
                <h3 className={styles.optionTitle}>Choose Size</h3>
                <div className={styles.sizes}>
                  {sizes.map((size) => (
                    <button 
                      key={size} 
                      className={`${styles.sizeBtn} ${activeSize === size ? styles.sizeBtnActive : ""}`}
                      onClick={() => setActiveSize(size)}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>

              <hr className={styles.infoDivider} />

              <div className={styles.actions}>
                <div className={styles.quantitySelector}>
                  <button className={styles.quantityBtn} onClick={handleDecrease} aria-label="Decrease quantity">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="5" y1="12" x2="19" y2="12"/></svg>
                  </button>
                  <span className={styles.quantityValue}>{quantity}</span>
                  <button className={styles.quantityBtn} onClick={handleIncrease} aria-label="Increase quantity">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>
                  </button>
                </div>
                <button 
                  className={styles.addToCartBtn}
                  onClick={() => router.push('/cart')}
                >
                  Add to Cart
                </button>
              </div>

            </div>
          </section>

          {/* Tabs Section */}
          <div className={styles.tabs}>
            <button 
              className={`${styles.tabBtn} ${activeTab === 'details' ? styles.tabBtnActive : ''}`}
              onClick={() => setActiveTab('details')}
            >
              Product Details
            </button>
            <button 
              className={`${styles.tabBtn} ${activeTab === 'reviews' ? styles.tabBtnActive : ''}`}
              onClick={() => setActiveTab('reviews')}
            >
              Rating & Reviews
            </button>
            <button 
              className={`${styles.tabBtn} ${activeTab === 'faqs' ? styles.tabBtnActive : ''}`}
              onClick={() => setActiveTab('faqs')}
            >
              FAQs
            </button>
          </div>

          {/* Reviews Section */}
          {activeTab === 'reviews' && (
            <section className={styles.reviewsArea}>
              <div className={styles.reviewsHeader}>
                <h2 className={styles.reviewsTitle}>All Reviews <span className={styles.reviewsCount}>(451)</span></h2>
                <div className={styles.reviewsActions}>
                  <button className={styles.filterBtn} aria-label="Filter">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3"></polygon></svg>
                  </button>
                  <button className={styles.sortBtn}>
                    Latest
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M6 9l6 6 6-6"/></svg>
                  </button>
                  <button className={styles.writeReviewBtn}>
                    Write a Review
                  </button>
                </div>
              </div>

              <div className={styles.reviewsGrid}>
                {reviews.map((review, idx) => (
                  <div key={idx} className={styles.reviewCard}>
                    <div className={styles.reviewCardHeader}>
                      <StarRating rating={review.rating} />
                      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className={styles.reviewDots}>
                        <circle cx="12" cy="12" r="1"/><circle cx="19" cy="12" r="1"/><circle cx="5" cy="12" r="1"/>
                      </svg>
                    </div>
                    <div className={styles.reviewerInfo}>
                      {review.name}
                      {review.verified && (
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="#01AB31">
                          <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/>
                        </svg>
                      )}
                    </div>
                    <p className={styles.reviewText}>"{review.text}"</p>
                    <span className={styles.reviewDate}>Posted on August {14 + idx}, 2023</span>
                  </div>
                ))}
                {/* Adding 3 more duplicate reviews to match the grid in the image */}
                {reviews.map((review, idx) => (
                  <div key={`dup-${idx}`} className={styles.reviewCard}>
                    <div className={styles.reviewCardHeader}>
                      <StarRating rating={review.rating} />
                      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className={styles.reviewDots}>
                        <circle cx="12" cy="12" r="1"/><circle cx="19" cy="12" r="1"/><circle cx="5" cy="12" r="1"/>
                      </svg>
                    </div>
                    <div className={styles.reviewerInfo}>
                      {review.name}
                      {review.verified && (
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="#01AB31">
                          <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/>
                        </svg>
                      )}
                    </div>
                    <p className={styles.reviewText}>"{review.text}"</p>
                    <span className={styles.reviewDate}>Posted on August {17 + idx}, 2023</span>
                  </div>
                ))}
              </div>

              <div className={styles.loadMoreWrapper}>
                <button className={styles.btnOutline}>Load More Reviews</button>
              </div>
            </section>
          )}

          <hr className={styles.divider} />

          {/* You Might Also Like Section */}
          <section className={styles.relatedSection}>
            <h2 className={styles.sectionTitle}>YOU MIGHT ALSO LIKE</h2>
            <div className={styles.productGrid}>
              {topSelling.slice(0, 4).map((item) => (
                <div key={`related-${item.id}`} className={styles.relatedCard}>
                  <div className={styles.relatedImageWrapper}>
                    <Image src={item.image} alt={item.name} fill style={{ objectFit: "cover" }} />
                  </div>
                  <h3 className={styles.relatedTitle}>
                    <Link href={`/products/${item.slug}`} style={{textDecoration: 'none', color: 'inherit'}}>
                      {item.name}
                    </Link>
                  </h3>
                  <div style={{marginBottom: "8px"}}>
                    <StarRating rating={item.rating} />
                  </div>
                  <div className={styles.priceRow} style={{marginBottom: 0}}>
                    <span className={styles.price}>₦{item.price}</span>
                    {item.compareAtPrice && (
                      <span className={styles.comparePrice}>₦{item.compareAtPrice}</span>
                    )}
                    {item.discountPercentage && (
                      <span className={styles.discountBadge}>-{item.discountPercentage}%</span>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </section>

        </div>
      </main>
      <Footer />
    </>
  );
}
