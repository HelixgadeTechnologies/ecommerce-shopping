import Link from "next/link";
import styles from "./Footer.module.css";

export default function Footer() {
  return (
    <footer className={styles.footer} id="site-footer">
      <div className={styles.container}>
        
        {/* Newsletter Box */}
        <div className={styles.newsletterBox}>
          <h2 className={styles.newsletterTitle}>
            STAY UPTO DATE ABOUT OUR LATEST OFFERS
          </h2>
          <form className={styles.newsletterForm}>
            <div className={styles.inputWrapper}>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#999" strokeWidth="2" className={styles.inputIcon}>
                <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                <polyline points="22,6 12,13 2,6" />
              </svg>
              <input type="email" placeholder="Enter your email address" className={styles.input} required />
            </div>
            <button type="submit" className={styles.submitBtn}>
              Subscribe to Newsletter
            </button>
          </form>
        </div>

        {/* Footer Links */}
        <div className={styles.grid}>
          {/* Brand Column */}
          <div className={styles.brandCol}>
            <Link href="/" className={styles.logo}>SHOP.CO</Link>
            <p className={styles.brandDesc}>
              We have clothes that suits your style and which you're proud to wear. From women to men.
            </p>
            <div className={styles.socials}>
              <a href="#" aria-label="Twitter" className={styles.socialLink}>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M24 4.557c-.883.392-1.832.656-2.828.775 1.017-.609 1.798-1.574 2.165-2.724-.951.564-2.005.974-3.127 1.195-.897-.957-2.178-1.555-3.594-1.555-3.179 0-5.515 2.966-4.797 6.045-4.091-.205-7.719-2.165-10.148-5.144-1.29 2.213-.669 5.108 1.523 6.574-.806-.026-1.566-.247-2.229-.616-.054 2.281 1.581 4.415 3.949 4.89-.693.188-1.452.232-2.224.084.626 1.956 2.444 3.379 4.6 3.419-2.07 1.623-4.678 2.348-7.29 2.04 2.179 1.397 4.768 2.212 7.548 2.212 9.142 0 14.307-7.721 13.995-14.646.962-.695 1.797-1.562 2.457-2.549z"/></svg>
              </a>
              <a href="#" aria-label="Facebook" className={styles.socialLink}>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M9 8h-3v4h3v12h5v-12h3.642l.358-4h-4v-1.667c0-.955.192-1.333 1.115-1.333h2.885v-5h-3.808c-3.596 0-5.192 1.583-5.192 4.615v3.385z"/></svg>
              </a>
              <a href="#" aria-label="Instagram" className={styles.socialLink}>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1112.63 8 4 4 0 0116 11.37z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/></svg>
              </a>
              <a href="#" aria-label="Github" className={styles.socialLink}>
                 <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"></path></svg>
              </a>
            </div>
          </div>

          <div className={styles.linkGroup}>
            <div className={styles.linkCol}>
              <h4 className={styles.colTitle}>COMPANY</h4>
              <ul className={styles.linkList}>
                <li><Link href="#" className={styles.footerLink}>About</Link></li>
                <li><Link href="#" className={styles.footerLink}>Features</Link></li>
                <li><Link href="#" className={styles.footerLink}>Works</Link></li>
                <li><Link href="#" className={styles.footerLink}>Career</Link></li>
              </ul>
            </div>
            <div className={styles.linkCol}>
              <h4 className={styles.colTitle}>HELP</h4>
              <ul className={styles.linkList}>
                <li><Link href="#" className={styles.footerLink}>Customer Support</Link></li>
                <li><Link href="#" className={styles.footerLink}>Delivery Details</Link></li>
                <li><Link href="#" className={styles.footerLink}>Terms & Conditions</Link></li>
                <li><Link href="#" className={styles.footerLink}>Privacy Policy</Link></li>
              </ul>
            </div>
            <div className={styles.linkCol}>
              <h4 className={styles.colTitle}>FAQ</h4>
              <ul className={styles.linkList}>
                <li><Link href="#" className={styles.footerLink}>Account</Link></li>
                <li><Link href="#" className={styles.footerLink}>Manage Deliveries</Link></li>
                <li><Link href="#" className={styles.footerLink}>Orders</Link></li>
                <li><Link href="#" className={styles.footerLink}>Payments</Link></li>
              </ul>
            </div>
            <div className={styles.linkCol}>
              <h4 className={styles.colTitle}>RESOURCES</h4>
              <ul className={styles.linkList}>
                <li><Link href="#" className={styles.footerLink}>Free eBooks</Link></li>
                <li><Link href="#" className={styles.footerLink}>Development Tutorial</Link></li>
                <li><Link href="#" className={styles.footerLink}>How to - Blog</Link></li>
                <li><Link href="#" className={styles.footerLink}>Youtube Playlist</Link></li>
              </ul>
            </div>
          </div>
        </div>

        <div className={styles.bottom}>
          <p className={styles.copyright}>
            Shop.co © 2000-2023, All Rights Reserved
          </p>
          <div className={styles.payments}>
            <div className={styles.paymentIcon}>Visa</div>
            <div className={styles.paymentIcon}>Mastercard</div>
            <div className={styles.paymentIcon}>Paypal</div>
            <div className={styles.paymentIcon}>ApplePay</div>
            <div className={styles.paymentIcon}>GPay</div>
          </div>
        </div>
      </div>
    </footer>
  );
}
