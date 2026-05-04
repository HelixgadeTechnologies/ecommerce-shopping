"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { newArrivals, topSelling } from "@/lib/data";
import styles from "./page.module.css";

// Helper component for stars
function StarRating({ rating }: { rating: number }) {
  const fullStars = Math.floor(rating);
  const hasHalfStar = rating % 1 !== 0;
  
  return (
    <div style={{ display: "flex", alignItems: "center", gap: "2px", marginBottom: "8px" }}>
      {[...Array(fullStars)].map((_, i) => (
        <svg key={i} width="16" height="16" viewBox="0 0 24 24" fill="#FFC633">
          <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
        </svg>
      ))}
      {hasHalfStar && (
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
          <defs>
            <linearGradient id="halfStarShop">
              <stop offset="50%" stopColor="#FFC633" />
              <stop offset="50%" stopColor="transparent" />
            </linearGradient>
          </defs>
          <path fill="url(#halfStarShop)" stroke="#FFC633" strokeWidth="1" d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
        </svg>
      )}
      <span style={{ fontSize: "12px", marginLeft: "4px", color: "var(--color-text-secondary)" }}>{rating}/5</span>
    </div>
  );
}

export default function ShopPage() {
  // Combine all products to display in the grid
  const allProducts = [...newArrivals, ...topSelling];
  // Pad with some extra if needed to make 9 (3x3 grid)
  const displayProducts = allProducts.length >= 9 ? allProducts.slice(0, 9) : [...allProducts, ...allProducts].slice(0, 9);

  const colors = [
    "#00C12B", "#F50606", "#F5DD06", "#F57906", "#06CAF5",
    "#063AF5", "#7D06F5", "#F506A4", "#FFFFFF", "#000000"
  ];
  const sizes = ["XX-Small", "X-Small", "Small", "Medium", "Large", "X-Large", "XX-Large", "3X-Large", "4X-Large"];
  const categories = ["T-shirts", "Shorts", "Shirts", "Hoodie", "Jeans"];
  const stylesList = ["Casual", "Formal", "Party", "Gym"];

  return (
    <>
      <Header />
      <main className={styles.page}>
        <div className="container">
          
          {/* Breadcrumbs */}
          <nav className={styles.breadcrumbs}>
            <Link href="/" className={styles.breadcrumbLink}>Home</Link>
            <span className={styles.breadcrumbSeparator}>&gt;</span>
            <span className={styles.breadcrumbCurrent}>Casual</span>
          </nav>

          <div className={styles.shopLayout}>
            
            {/* Sidebar / Filters */}
            <aside className={styles.sidebar}>
              <div className={styles.filterHeader}>
                <h2 className={styles.filterTitle}>Filters</h2>
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className={styles.filterIcon}>
                  <line x1="4" y1="21" x2="4" y2="14"></line><line x1="4" y1="10" x2="4" y2="3"></line>
                  <line x1="12" y1="21" x2="12" y2="12"></line><line x1="12" y1="8" x2="12" y2="3"></line>
                  <line x1="20" y1="21" x2="20" y2="16"></line><line x1="20" y1="12" x2="20" y2="3"></line>
                  <line x1="1" y1="14" x2="7" y2="14"></line><line x1="9" y1="8" x2="15" y2="8"></line><line x1="17" y1="16" x2="23" y2="16"></line>
                </svg>
              </div>

              <hr className={styles.filterDivider} />

              <div className={styles.categoryList}>
                {categories.map((cat) => (
                  <div key={cat} className={styles.categoryItem}>
                    {cat}
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M9 18l6-6-6-6"/></svg>
                  </div>
                ))}
              </div>

              <hr className={styles.filterDivider} />

              {/* Price Filter */}
              <div>
                <div className={styles.filterSectionHeader}>
                  Price
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M18 15l-6-6-6 6"/></svg>
                </div>
                <div className={styles.priceSlider}>
                  <div className={styles.sliderTrack}>
                    <div className={styles.sliderFill}></div>
                    <div className={styles.sliderThumb} style={{ left: "20%" }}></div>
                    <div className={styles.sliderThumb} style={{ left: "80%" }}></div>
                  </div>
                  <div className={styles.sliderLabels}>
                    <span>₦50</span>
                    <span>₦200</span>
                  </div>
                </div>
              </div>

              <hr className={styles.filterDivider} />

              {/* Colors Filter */}
              <div>
                <div className={styles.filterSectionHeader}>
                  Colors
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M18 15l-6-6-6 6"/></svg>
                </div>
                <div className={styles.colorsGrid}>
                  {colors.map((color, i) => (
                    <div key={i} className={styles.colorSwatch} style={{ backgroundColor: color }}>
                      {color === "#063AF5" && (
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                          <polyline points="20 6 9 17 4 12" />
                        </svg>
                      )}
                    </div>
                  ))}
                </div>
              </div>

              <hr className={styles.filterDivider} />

              {/* Size Filter */}
              <div>
                <div className={styles.filterSectionHeader}>
                  Size
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M18 15l-6-6-6 6"/></svg>
                </div>
                <div className={styles.sizesGrid}>
                  {sizes.map((size) => (
                    <div key={size} className={`${styles.sizePill} ${size === "Large" ? styles.sizePillActive : ""}`}>
                      {size}
                    </div>
                  ))}
                </div>
              </div>

              <hr className={styles.filterDivider} />

              {/* Dress Style Filter */}
              <div>
                <div className={styles.filterSectionHeader}>
                  Dress Style
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M18 15l-6-6-6 6"/></svg>
                </div>
                <div className={styles.categoryList}>
                  {stylesList.map((style) => (
                    <div key={style} className={styles.categoryItem}>
                      {style}
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M9 18l6-6-6-6"/></svg>
                    </div>
                  ))}
                </div>
              </div>

              <button className={styles.applyBtn}>Apply Filter</button>

            </aside>

            {/* Main Content Area */}
            <div className={styles.mainContent}>
              <div className={styles.contentHeader}>
                <h1 className={styles.pageTitle}>Casual</h1>
                <div className={styles.headerControls}>
                  <span>Showing 1-10 of 100 Products</span>
                  <span>Sort by: <span className={styles.sortDropdown}>Most Popular <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M6 9l6 6 6-6"/></svg></span></span>
                </div>
              </div>

              <div className={styles.productGrid}>
                {displayProducts.map((product, idx) => (
                  <Link href={`/products/${product.slug}`} key={`${product.id}-${idx}`} className={styles.productCard} style={{textDecoration: 'none', color: 'inherit'}}>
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
                ))}
              </div>

              <hr className={styles.divider} style={{ margin: "32px 0 24px" }} />

              {/* Pagination */}
              <div className={styles.pagination}>
                <button className={styles.pageBtn}>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M15 18l-6-6 6-6"/></svg>
                  Previous
                </button>
                <div className={styles.pageNumbers}>
                  <span className={`${styles.pageNumber} ${styles.pageNumberActive}`}>1</span>
                  <span className={styles.pageNumber}>2</span>
                  <span className={styles.pageNumber}>3</span>
                  <span className={styles.pageDots}>...</span>
                  <span className={styles.pageNumber}>8</span>
                  <span className={styles.pageNumber}>9</span>
                  <span className={styles.pageNumber}>10</span>
                </div>
                <button className={styles.pageBtn}>
                  Next
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M9 18l6-6-6-6"/></svg>
                </button>
              </div>

            </div>

          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
