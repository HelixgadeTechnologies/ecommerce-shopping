import Link from "next/link";
import styles from "./Header.module.css";

export default function Header() {
  return (
    <div className={styles.wrapper}>
      <div className={styles.topBar}>
        <div className={styles.topBarContent}>
          <p>
            Sign up and get 20% off to your first order.{" "}
            <Link href="/signup" className={styles.topBarLink}>
              Sign Up Now
            </Link>
          </p>
        </div>
        <button className={styles.closeTopBar} aria-label="Close">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M18 6L6 18M6 6l12 12" />
          </svg>
        </button>
      </div>

      <header className={styles.header} id="site-header">
        <div className={styles.container}>
          <div className={styles.leftNav}>
            <button className={styles.mobileMenu} aria-label="Menu">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>
            <Link href="/" className={styles.logo} id="logo-link">
              SHOP.CO
            </Link>
          </div>

          <nav className={styles.nav} id="main-nav" aria-label="Main navigation">
            <Link href="/shop" className={styles.navLink}>
              Shop
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" style={{ marginLeft: "4px" }}>
                <path d="M6 9l6 6 6-6" />
              </svg>
            </Link>
            <Link href="/on-sale" className={styles.navLink}>
              On Sale
            </Link>
            <Link href="/new-arrivals" className={styles.navLink}>
              New Arrivals
            </Link>
            <Link href="/brands" className={styles.navLink}>
              Brands
            </Link>
          </nav>

          <div className={styles.searchBar}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#999" strokeWidth="2" className={styles.searchIcon}>
              <circle cx="11" cy="11" r="8" />
              <path d="M21 21l-4.35-4.35" />
            </svg>
            <input type="text" placeholder="Search for products..." className={styles.searchInput} />
          </div>

          <div className={styles.actions}>
            <button className={styles.mobileSearch} aria-label="Search">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="11" cy="11" r="8" />
                <path d="M21 21l-4.35-4.35" />
              </svg>
            </button>
            <Link href="/cart" className={styles.actionLink} aria-label="Cart">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="9" cy="21" r="1" />
                <circle cx="20" cy="21" r="1" />
                <path d="M1 1h4l2.68 13.39a2 2 0 002 1.61h9.72a2 2 0 002-1.61L23 6H6" />
              </svg>
            </Link>
            <Link href="/profile" className={styles.actionLink} aria-label="Profile">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2" />
                <circle cx="12" cy="7" r="4" />
              </svg>
            </Link>
          </div>
        </div>
      </header>
    </div>
  );
}
