"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import styles from "./page.module.css";

// Mock data based on the design
const initialCartItems = [
  {
    id: "c1",
    name: "Gradient Graphic T-shirt",
    size: "Large",
    color: "White",
    price: 145,
    quantity: 1,
    image: "/images/p6-graphic.jpg",
  },
  {
    id: "c2",
    name: "Checkered Shirt",
    size: "Medium",
    color: "Red",
    price: 180,
    quantity: 1,
    image: "/images/p3-checkered.jpg",
  },
  {
    id: "c3",
    name: "Skinny Fit Jeans",
    size: "Large",
    color: "Blue",
    price: 240,
    quantity: 1,
    image: "/images/p2-jeans.jpg",
  }
];

export default function CartPage() {
  const [items, setItems] = useState(initialCartItems);

  const handleDecrease = (id: string) => {
    setItems(items.map(item => {
      if (item.id === id && item.quantity > 1) {
        return { ...item, quantity: item.quantity - 1 };
      }
      return item;
    }));
  };

  const handleIncrease = (id: string) => {
    setItems(items.map(item => {
      if (item.id === id) {
        return { ...item, quantity: item.quantity + 1 };
      }
      return item;
    }));
  };

  const handleRemove = (id: string) => {
    setItems(items.filter(item => item.id !== id));
  };

  // Calculations
  const subtotal = items.reduce((acc, item) => acc + (item.price * item.quantity), 0);
  const discount = Math.round(subtotal * 0.20); // 20% discount as shown in mockup
  const deliveryFee = items.length > 0 ? 15 : 0;
  const total = subtotal - discount + deliveryFee;

  return (
    <>
      <Header />
      <main className={styles.page}>
        <div className="container">
          
          {/* Breadcrumbs */}
          <nav className={styles.breadcrumbs}>
            <Link href="/" className={styles.breadcrumbLink}>Home</Link>
            <span className={styles.breadcrumbSeparator}>&gt;</span>
            <span className={styles.breadcrumbCurrent}>Cart</span>
          </nav>

          <h1 className={styles.pageTitle}>YOUR CART</h1>

          <div className={styles.cartLayout}>
            
            {/* Cart Items List */}
            <div className={styles.cartItemsContainer}>
              {items.length === 0 ? (
                <p>Your cart is empty.</p>
              ) : (
                items.map((item, index) => (
                  <React.Fragment key={item.id}>
                    <div className={styles.cartItem}>
                      <div className={styles.itemImageWrapper}>
                        <Image src={item.image} alt={item.name} fill style={{ objectFit: "cover" }} />
                      </div>
                      <div className={styles.itemDetails}>
                        <div className={styles.itemHeader}>
                          <div>
                            <h3 className={styles.itemName}>{item.name}</h3>
                            <div className={styles.itemMeta}>
                              <div>Size: <span>{item.size}</span></div>
                              <div>Color: <span>{item.color}</span></div>
                            </div>
                          </div>
                          <button 
                            className={styles.itemDeleteBtn} 
                            onClick={() => handleRemove(item.id)}
                            aria-label={`Remove ${item.name}`}
                          >
                            <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                              <path d="M6 19c0 1.1.9 2 2 2h8c1.1 0 2-.9 2-2V7H6v12zM19 4h-3.5l-1-1h-5l-1 1H5v2h14V4z"/>
                            </svg>
                          </button>
                        </div>
                        <div className={styles.itemBottom}>
                          <span className={styles.itemPrice}>₦{item.price}</span>
                          <div className={styles.quantitySelector}>
                            <button className={styles.quantityBtn} onClick={() => handleDecrease(item.id)} aria-label="Decrease quantity">
                              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="5" y1="12" x2="19" y2="12"/></svg>
                            </button>
                            <span className={styles.quantityValue}>{item.quantity}</span>
                            <button className={styles.quantityBtn} onClick={() => handleIncrease(item.id)} aria-label="Increase quantity">
                              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                    {index < items.length - 1 && <hr className={styles.cartItemDivider} />}
                  </React.Fragment>
                ))
              )}
            </div>

            {/* Order Summary */}
            <div className={styles.summaryContainer}>
              <h2 className={styles.summaryTitle}>Order Summary</h2>
              
              <div className={styles.summaryRow}>
                <span>Subtotal</span>
                <span className={styles.summaryValue}>₦{subtotal}</span>
              </div>
              <div className={styles.summaryRow}>
                <span>Discount (-20%)</span>
                <span className={styles.discountValue}>-₦{discount}</span>
              </div>
              <div className={styles.summaryRow}>
                <span>Delivery Fee</span>
                <span className={styles.summaryValue}>₦{deliveryFee}</span>
              </div>
              
              <hr className={styles.summaryDivider} />
              
              <div className={styles.summaryTotalRow}>
                <span>Total</span>
                <span className={styles.totalValue}>₦{total}</span>
              </div>

              <div className={styles.promoCodeArea}>
                <div className={styles.promoInputWrapper}>
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className={styles.promoIcon}>
                    <path d="M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z"></path>
                    <line x1="7" y1="7" x2="7.01" y2="7"></line>
                  </svg>
                  <input type="text" placeholder="Add promo code" className={styles.promoInput} />
                </div>
                <button className={styles.promoApplyBtn}>Apply</button>
              </div>

              <Link href="/checkout" className={styles.checkoutBtn} style={{textDecoration: 'none'}}>
                Go to Checkout
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M5 12h14"></path>
                  <path d="M12 5l7 7-7 7"></path>
                </svg>
              </Link>
            </div>

          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
