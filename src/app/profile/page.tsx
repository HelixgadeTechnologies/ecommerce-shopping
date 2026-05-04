"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { topSelling } from "@/lib/data"; // Used for mock wishlist
import styles from "./page.module.css";

type Tab = 'details' | 'orders' | 'wishlist' | 'addresses' | 'payments';

export default function ProfilePage() {
  const [activeTab, setActiveTab] = useState<Tab>('details');

  const renderContent = () => {
    switch (activeTab) {
      case 'details':
        return (
          <>
            <h2 className={styles.sectionTitle}>Account Details</h2>
            
            <div className={styles.formGrid}>
              <div className={styles.formGroup}>
                <label className={styles.label}>First Name</label>
                <input type="text" className={styles.input} defaultValue="Alex" />
              </div>
              <div className={styles.formGroup}>
                <label className={styles.label}>Last Name</label>
                <input type="text" className={styles.input} defaultValue="Morgan" />
              </div>
              <div className={styles.formGroup}>
                <label className={styles.label}>Email Address</label>
                <input type="email" className={styles.input} defaultValue="alex.morgan@example.com" />
              </div>
              <div className={styles.formGroup}>
                <label className={styles.label}>Phone Number</label>
                <input type="tel" className={styles.input} defaultValue="+1 (555) 123-4567" />
              </div>
            </div>

            <hr className={styles.divider} />

            <h2 className={styles.sectionTitle}>Change Password</h2>
            <div className={styles.formGrid}>
              <div className={styles.formGroup}>
                <label className={styles.label}>Current Password</label>
                <input type="password" className={styles.input} placeholder="Enter current password" />
              </div>
              <div className={styles.formGroup}></div>
              <div className={styles.formGroup}>
                <label className={styles.label}>New Password</label>
                <input type="password" className={styles.input} placeholder="Enter new password" />
              </div>
              <div className={styles.formGroup}>
                <label className={styles.label}>Confirm New Password</label>
                <input type="password" className={styles.input} placeholder="Confirm new password" />
              </div>
            </div>

            <button className={styles.saveBtn}>Save Changes</button>
          </>
        );
      
      case 'orders':
        return (
          <>
            <div className={styles.sectionHeader}>
              <h2 className={styles.sectionTitle}>Order History</h2>
            </div>
            
            <div className={styles.orderList}>
              <div className={styles.orderCard}>
                <div className={styles.orderInfo}>
                  <h3>Order #ORD-2023-1042</h3>
                  <p>Placed on August 14, 2023 • 3 Items</p>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                  <span className={`${styles.orderStatus} ${styles.statusDelivered}`}>Delivered</span>
                  <span className={styles.orderTotal}>₦565</span>
                  <button className={styles.outlineBtn}>View Details</button>
                </div>
              </div>

              <div className={styles.orderCard}>
                <div className={styles.orderInfo}>
                  <h3>Order #ORD-2023-0891</h3>
                  <p>Placed on July 2, 2023 • 1 Item</p>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                  <span className={`${styles.orderStatus} ${styles.statusDelivered}`}>Delivered</span>
                  <span className={styles.orderTotal}>₦120</span>
                  <button className={styles.outlineBtn}>View Details</button>
                </div>
              </div>

              <div className={styles.orderCard}>
                <div className={styles.orderInfo}>
                  <h3>Order #ORD-2023-1105</h3>
                  <p>Placed on September 5, 2023 • 2 Items</p>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                  <span className={`${styles.orderStatus} ${styles.statusProcessing}`}>Processing</span>
                  <span className={styles.orderTotal}>₦380</span>
                  <button className={styles.outlineBtn}>View Details</button>
                </div>
              </div>
            </div>
          </>
        );

      case 'wishlist':
        return (
          <>
            <div className={styles.sectionHeader}>
              <h2 className={styles.sectionTitle}>My Wishlist</h2>
            </div>

            <div className={styles.wishlistGrid}>
              {topSelling.slice(0, 3).map((product) => (
                <div key={product.id} className={styles.wishlistCard}>
                  <button className={styles.removeWishlistBtn} aria-label="Remove from wishlist">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
                  </button>
                  <Link href={`/products/${product.slug}`} style={{textDecoration: 'none', color: 'inherit'}}>
                    <div className={styles.productImageWrapper}>
                      <Image src={product.image} alt={product.name} fill style={{ objectFit: "cover" }} />
                    </div>
                    <h3 className={styles.productName}>{product.name}</h3>
                    <div className={styles.price}>₦{product.price}</div>
                  </Link>
                </div>
              ))}
            </div>
          </>
        );

      case 'addresses':
        return (
          <>
            <div className={styles.sectionHeader}>
              <h2 className={styles.sectionTitle}>Address Book</h2>
              <button className={styles.outlineBtn}>Add New Address</button>
            </div>

            <div className={styles.cardsGrid}>
              <div className={styles.infoCard}>
                <div className={styles.infoCardHeader}>
                  <div className={styles.infoCardTitle}>
                    Home
                    <span className={styles.defaultBadge}>Default</span>
                  </div>
                </div>
                <div className={styles.infoCardBody}>
                  Alex Morgan<br />
                  123 Fashion Street, Apt 4B<br />
                  New York, NY 10001<br />
                  United States<br />
                  +1 (555) 123-4567
                </div>
                <div className={styles.infoCardActions}>
                  <span className={styles.actionLink}>Edit</span>
                  <span className={`${styles.actionLink} ${styles.actionLinkDelete}`}>Delete</span>
                </div>
              </div>

              <div className={styles.infoCard}>
                <div className={styles.infoCardHeader}>
                  <div className={styles.infoCardTitle}>
                    Work
                  </div>
                </div>
                <div className={styles.infoCardBody}>
                  Alex Morgan<br />
                  456 Corporate Blvd, Suite 200<br />
                  New York, NY 10005<br />
                  United States<br />
                  +1 (555) 987-6543
                </div>
                <div className={styles.infoCardActions}>
                  <span className={styles.actionLink}>Edit</span>
                  <span className={`${styles.actionLink} ${styles.actionLinkDelete}`}>Delete</span>
                </div>
              </div>
            </div>
          </>
        );

      case 'payments':
        return (
          <>
            <div className={styles.sectionHeader}>
              <h2 className={styles.sectionTitle}>Payment Methods</h2>
              <button className={styles.outlineBtn}>Add New Payment</button>
            </div>

            <div className={styles.cardsGrid}>
              <div className={styles.infoCard}>
                <div className={styles.infoCardHeader}>
                  <div className={styles.infoCardTitle}>
                    <svg width="32" height="20" viewBox="0 0 32 20" fill="none"><rect width="32" height="20" rx="4" fill="#1434CB"/><path d="M12 14H10V6h2v8zm4 0h-2V6h2v8zm4 0h-2V6h2v8zm4 0h-2V6h2v8z" fill="#fff"/></svg>
                    Visa ending in 4242
                    <span className={styles.defaultBadge}>Default</span>
                  </div>
                </div>
                <div className={styles.infoCardBody}>
                  Name on card: Alex Morgan<br />
                  Expires: 12/2026
                </div>
                <div className={styles.infoCardActions}>
                  <span className={styles.actionLink}>Edit</span>
                  <span className={`${styles.actionLink} ${styles.actionLinkDelete}`}>Delete</span>
                </div>
              </div>

              <div className={styles.infoCard}>
                <div className={styles.infoCardHeader}>
                  <div className={styles.infoCardTitle}>
                    <svg width="32" height="20" viewBox="0 0 32 20" fill="none"><rect width="32" height="20" rx="4" fill="#003087"/><path d="M11 14H8.5L10 6h4.5c2 0 3 1 2.5 3s-2.5 2.5-4.5 2.5H11v2.5zm1.5-6.5h1.5c1 0 1.5-.5 1.5-1.5s-.5-1.5-1.5-1.5h-2l-.5 3z" fill="#009CDE"/></svg>
                    PayPal
                  </div>
                </div>
                <div className={styles.infoCardBody}>
                  alex.morgan@example.com
                </div>
                <div className={styles.infoCardActions}>
                  <span className={`${styles.actionLink} ${styles.actionLinkDelete}`}>Remove</span>
                </div>
              </div>
            </div>
          </>
        );

      default:
        return null;
    }
  };

  return (
    <>
      <Header />
      <main className={styles.page}>
        <div className="container">
          
          {/* Breadcrumbs */}
          <nav className={styles.breadcrumbs}>
            <Link href="/" className={styles.breadcrumbLink}>Home</Link>
            <span className={styles.breadcrumbSeparator}>&gt;</span>
            <span className={styles.breadcrumbCurrent}>Profile</span>
          </nav>

          <h1 className={styles.pageTitle}>MY PROFILE</h1>

          <div className={styles.profileLayout}>
            
            {/* Sidebar */}
            <aside className={styles.sidebar}>
              <div className={styles.sidebarMenu}>
                <div 
                  className={`${styles.menuItem} ${activeTab === 'details' ? styles.menuItemActive : ''}`}
                  onClick={() => setActiveTab('details')}
                >
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path><circle cx="12" cy="7" r="4"></circle></svg>
                  Account Details
                </div>
                <div 
                  className={`${styles.menuItem} ${activeTab === 'orders' ? styles.menuItemActive : ''}`}
                  onClick={() => setActiveTab('orders')}
                >
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="9 11 12 14 22 4"></polyline><path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"></path></svg>
                  Order History
                </div>
                <div 
                  className={`${styles.menuItem} ${activeTab === 'wishlist' ? styles.menuItemActive : ''}`}
                  onClick={() => setActiveTab('wishlist')}
                >
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path></svg>
                  Wishlist
                </div>
                <div 
                  className={`${styles.menuItem} ${activeTab === 'addresses' ? styles.menuItemActive : ''}`}
                  onClick={() => setActiveTab('addresses')}
                >
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path><circle cx="12" cy="10" r="3"></circle></svg>
                  Address Book
                </div>
                <div 
                  className={`${styles.menuItem} ${activeTab === 'payments' ? styles.menuItemActive : ''}`}
                  onClick={() => setActiveTab('payments')}
                >
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="1" y="4" width="22" height="16" rx="2" ry="2"></rect><line x1="1" y1="10" x2="23" y2="10"></line></svg>
                  Payment Methods
                </div>
                <Link href="/" className={`${styles.menuItem} ${styles.menuItemLogout}`} style={{textDecoration: 'none'}}>
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"></path><polyline points="16 17 21 12 16 7"></polyline><line x1="21" y1="12" x2="9" y2="12"></line></svg>
                  Log Out
                </Link>
              </div>
            </aside>

            {/* Main Content */}
            <div className={styles.mainContent}>
              {renderContent()}
            </div>

          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
