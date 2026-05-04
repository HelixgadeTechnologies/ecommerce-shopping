"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import styles from "./page.module.css";

const checkoutItems = [
  {
    id: "c1",
    name: "Gradient Graphic T-shirt",
    color: "White",
    price: 145,
    quantity: 1,
    image: "/images/p6-graphic.jpg",
  },
  {
    id: "c2",
    name: "Checkered Shirt",
    color: "Red",
    price: 180,
    quantity: 1,
    image: "/images/p3-checkered.jpg",
  }
];

export default function CheckoutPage() {
  const router = useRouter();
  const [paymentMethod, setPaymentMethod] = useState("credit");
  const [showModal, setShowModal] = useState(false);

  const subtotal = checkoutItems.reduce((acc, item) => acc + (item.price * item.quantity), 0);
  const discount = Math.round(subtotal * 0.20);
  const deliveryFee = 15;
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
            <Link href="/cart" className={styles.breadcrumbLink}>Cart</Link>
            <span className={styles.breadcrumbSeparator}>&gt;</span>
            <span className={styles.breadcrumbCurrent}>Checkout</span>
          </nav>

          <h1 className={styles.pageTitle}>CHECKOUT</h1>

          <div className={styles.checkoutLayout}>
            
            {/* Form Area */}
            <div className={styles.formArea}>
              
              {/* Delivery Section */}
              <section className={styles.formSection}>
                <h2 className={styles.sectionTitle}>
                  <span className={styles.stepNumber}>1</span>
                  Delivery Address
                </h2>
                
                <div className={styles.formGrid}>
                  <div className={styles.formGroup}>
                    <label className={styles.label}>First Name</label>
                    <input type="text" className={styles.input} placeholder="e.g. Alex" />
                  </div>
                  <div className={styles.formGroup}>
                    <label className={styles.label}>Last Name</label>
                    <input type="text" className={styles.input} placeholder="e.g. Morgan" />
                  </div>
                  <div className={`${styles.formGroup} ${styles.formGroupFull}`}>
                    <label className={styles.label}>Street Address</label>
                    <input type="text" className={styles.input} placeholder="House number and street name" />
                  </div>
                  <div className={styles.formGroup}>
                    <label className={styles.label}>City</label>
                    <input type="text" className={styles.input} placeholder="City" />
                  </div>
                  <div className={styles.formGroup}>
                    <label className={styles.label}>Zip Code</label>
                    <input type="text" className={styles.input} placeholder="Zip Code" />
                  </div>
                  <div className={`${styles.formGroup} ${styles.formGroupFull}`}>
                    <label className={styles.label}>Country</label>
                    <input type="text" className={styles.input} placeholder="Country" />
                  </div>
                </div>
              </section>

              {/* Payment Section */}
              <section className={styles.formSection}>
                <h2 className={styles.sectionTitle}>
                  <span className={styles.stepNumber}>2</span>
                  Payment Method
                </h2>

                <div className={styles.paymentMethods}>
                  
                  {/* Credit Card */}
                  <label className={`${styles.paymentOption} ${paymentMethod === 'credit' ? styles.paymentOptionActive : ''}`}>
                    <div className={styles.paymentLabel}>
                      <div className={styles.radioCircle}>
                        <div className={styles.radioCircleInner}></div>
                      </div>
                      <input 
                        type="radio" 
                        name="payment" 
                        value="credit" 
                        checked={paymentMethod === 'credit'}
                        onChange={() => setPaymentMethod('credit')}
                        style={{ display: 'none' }} 
                      />
                      Credit Card
                    </div>
                    <div style={{ display: 'flex', gap: '4px' }}>
                      <svg width="32" height="20" viewBox="0 0 32 20" fill="none"><rect width="32" height="20" rx="4" fill="#1434CB"/><path d="M12 14H10V6h2v8zm4 0h-2V6h2v8zm4 0h-2V6h2v8zm4 0h-2V6h2v8z" fill="#fff"/></svg>
                    </div>
                  </label>

                  {/* PayPal */}
                  <label className={`${styles.paymentOption} ${paymentMethod === 'paypal' ? styles.paymentOptionActive : ''}`}>
                    <div className={styles.paymentLabel}>
                      <div className={styles.radioCircle}>
                        <div className={styles.radioCircleInner}></div>
                      </div>
                      <input 
                        type="radio" 
                        name="payment" 
                        value="paypal" 
                        checked={paymentMethod === 'paypal'}
                        onChange={() => setPaymentMethod('paypal')}
                        style={{ display: 'none' }} 
                      />
                      PayPal
                    </div>
                    <svg width="32" height="20" viewBox="0 0 32 20" fill="none"><rect width="32" height="20" rx="4" fill="#003087"/><path d="M11 14H8.5L10 6h4.5c2 0 3 1 2.5 3s-2.5 2.5-4.5 2.5H11v2.5zm1.5-6.5h1.5c1 0 1.5-.5 1.5-1.5s-.5-1.5-1.5-1.5h-2l-.5 3z" fill="#009CDE"/></svg>
                  </label>

                </div>

                {/* Credit Card Inputs (Conditional) */}
                {paymentMethod === 'credit' && (
                  <div className={styles.formGrid} style={{ marginTop: '24px' }}>
                    <div className={`${styles.formGroup} ${styles.formGroupFull}`}>
                      <label className={styles.label}>Card Number</label>
                      <input type="text" className={styles.input} placeholder="0000 0000 0000 0000" />
                    </div>
                    <div className={styles.formGroup}>
                      <label className={styles.label}>Expiry Date</label>
                      <input type="text" className={styles.input} placeholder="MM/YY" />
                    </div>
                    <div className={styles.formGroup}>
                      <label className={styles.label}>CVC</label>
                      <input type="text" className={styles.input} placeholder="123" />
                    </div>
                  </div>
                )}
              </section>

            </div>

            {/* Order Summary (Sidebar) */}
            <div className={styles.summaryContainer}>
              <h2 className={styles.summaryTitle}>Order Summary</h2>
              
              <div className={styles.cartItems}>
                {checkoutItems.map((item) => (
                  <div key={item.id} className={styles.cartItem}>
                    <div className={styles.itemImageWrapper}>
                      <Image src={item.image} alt={item.name} fill style={{ objectFit: "cover" }} />
                    </div>
                    <div className={styles.itemDetails}>
                      <h3 className={styles.itemName}>{item.name}</h3>
                      <div className={styles.itemMeta}>Color: {item.color}</div>
                      <div className={styles.itemPrice}>₦{item.price} <span style={{fontWeight: 400, color: 'var(--color-text-secondary)'}}>x {item.quantity}</span></div>
                    </div>
                  </div>
                ))}
              </div>

              <hr className={styles.summaryDivider} />
              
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

              <button 
                className={styles.placeOrderBtn}
                onClick={() => setShowModal(true)}
              >
                Place Order
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M5 12h14"></path>
                  <path d="M12 5l7 7-7 7"></path>
                </svg>
              </button>
            </div>

          </div>
        </div>
      </main>

      {/* Success Modal */}
      {showModal && (
        <div className={styles.modalOverlay}>
          <div className={styles.modalContent}>
            <div className={styles.successIcon}>
              <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                <polyline points="20 6 9 17 4 12"></polyline>
              </svg>
            </div>
            <h2 className={styles.modalTitle}>Purchase Successful!</h2>
            <p className={styles.modalMessage}>
              Thank you for your order. We've sent a confirmation email to your inbox.
            </p>
            <button 
              className={styles.backHomeBtn}
              onClick={() => router.push("/")}
            >
              Back to Home
            </button>
          </div>
        </div>
      )}

      <Footer />
    </>
  );
}
