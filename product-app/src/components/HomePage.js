import React from "react";
import "./HomePage.css";
import ProductList from "./ProductList";

function HomePage() {
  return (
    <div className="home-page">
      {/* Banner Section */}
      <section id="home" className="banner">
        <div className="banner-content">
          <h1 className="banner-title">Welcome to ShopHub</h1>
          <p className="banner-subtitle">Discover Amazing Products at Unbeatable Prices</p>
          <button className="banner-btn">Shop Now</button>
        </div>
        <div className="banner-image">
          <div className="banner-emoji">🛒</div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="about">
        <div className="about-container">
          <div className="about-content">
            <h2>About ShopHub</h2>
            <p>
              ShopHub is your ultimate destination for premium products and exceptional customer service. 
              With over 10 years of experience, we've served millions of satisfied customers worldwide.
            </p>
            <div className="about-features">
              <div className="feature">
                <span className="feature-icon">✅</span>
                <h4>Quality Assured</h4>
                <p>100% authentic products</p>
              </div>
              <div className="feature">
                <span className="feature-icon">🚚</span>
                <h4>Fast Delivery</h4>
                <p>Free shipping on orders</p>
              </div>
              <div className="feature">
                <span className="feature-icon">💰</span>
                <h4>Best Prices</h4>
                <p>Competitive pricing</p>
              </div>
              <div className="feature">
                <span className="feature-icon">🛡️</span>
                <h4>Secure Payment</h4>
                <p>Safe transactions</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Products Section */}
      <section id="products" className="products-section">
        <div className="section-header">
          <h2>Featured Products</h2>
          <p>Check out our latest collection</p>
        </div>
        <ProductList />
      </section>

      {/* Services Section */}
      <section id="services" className="services">
        <div className="section-header">
          <h2>Our Services</h2>
          <p>What we offer to our customers</p>
        </div>
        <div className="services-grid">
          <div className="service-card">
            <div className="service-icon">📦</div>
            <h3>Product Delivery</h3>
            <p>Fast and reliable delivery to your doorstep within 24-48 hours.</p>
          </div>
          <div className="service-card">
            <div className="service-icon">🔄</div>
            <h3>Easy Returns</h3>
            <p>Hassle-free returns within 30 days of purchase.</p>
          </div>
          <div className="service-card">
            <div className="service-icon">💬</div>
            <h3>24/7 Support</h3>
            <p>Our customer support team is always ready to help you.</p>
          </div>
          <div className="service-card">
            <div className="service-icon">🎁</div>
            <h3>Special Offers</h3>
            <p>Exclusive deals and discounts for our loyal customers.</p>
          </div>
        </div>
      </section>

      {/* Blog Section */}
      <section id="blog" className="blog">
        <div className="section-header">
          <h2>Latest Blog Posts</h2>
          <p>Stay updated with our insights</p>
        </div>
        <div className="blog-grid">
          <article className="blog-card">
            <div className="blog-image">📱</div>
            <h3>Top 10 Shopping Tips</h3>
            <p className="blog-date">March 5, 2026</p>
            <p>Learn the best practices for online shopping and save more money.</p>
            <a href="#blog" className="read-more">Read More →</a>
          </article>
          <article className="blog-card">
            <div className="blog-image">🌟</div>
            <h3>Product Quality Guide</h3>
            <p className="blog-date">March 3, 2026</p>
            <p>How to identify quality products and make informed purchases.</p>
            <a href="#blog" className="read-more">Read More →</a>
          </article>
          <article className="blog-card">
            <div className="blog-image">🚀</div>
            <h3>New Arrivals This Month</h3>
            <p className="blog-date">March 1, 2026</p>
            <p>Discover the latest and most trending products in our store.</p>
            <a href="#blog" className="read-more">Read More →</a>
          </article>
        </div>
      </section>

      {/* FAQ Section */}
      <section id="faq" className="faq">
        <div className="section-header">
          <h2>Frequently Asked Questions</h2>
          <p>Find answers to common questions</p>
        </div>
        <div className="faq-container">
          <div className="faq-item">
            <div className="faq-question">
              <h4>How do I place an order?</h4>
              <span className="faq-icon">+</span>
            </div>
            <div className="faq-answer">
              <p>Simply browse our products, add items to your cart, and proceed to checkout. Follow the payment instructions to complete your order.</p>
            </div>
          </div>

          <div className="faq-item">
            <div className="faq-question">
              <h4>What is your return policy?</h4>
              <span className="faq-icon">+</span>
            </div>
            <div className="faq-answer">
              <p>We offer a 30-day return policy. If you're not satisfied with your purchase, you can return it for a full refund or exchange.</p>
            </div>
          </div>

          <div className="faq-item">
            <div className="faq-question">
              <h4>Do you offer free shipping?</h4>
              <span className="faq-icon">+</span>
            </div>
            <div className="faq-answer">
              <p>Yes! We offer free shipping on all orders above ₹500. Orders below this amount have a flat shipping charge of ₹50.</p>
            </div>
          </div>

          <div className="faq-item">
            <div className="faq-question">
              <h4>How can I track my order?</h4>
              <span className="faq-icon">+</span>
            </div>
            <div className="faq-answer">
              <p>Once your order is shipped, you'll receive a tracking number via email. Use it to track your package in real-time.</p>
            </div>
          </div>

          <div className="faq-item">
            <div className="faq-question">
              <h4>Is my payment information secure?</h4>
              <span className="faq-icon">+</span>
            </div>
            <div className="faq-answer">
              <p>Absolutely! We use industry-standard SSL encryption to protect your payment information. Your data is completely secure.</p>
            </div>
          </div>

          <div className="faq-item">
            <div className="faq-question">
              <h4>Can I cancel my order?</h4>
              <span className="faq-icon">+</span>
            </div>
            <div className="faq-answer">
              <p>You can cancel your order within 24 hours of placing it. After that, the order will be processed for shipment.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="contact">
        <div className="section-header">
          <h2>Get In Touch</h2>
          <p>We'd love to hear from you</p>
        </div>
        <div className="contact-container">
          <div className="contact-info">
            <div className="contact-item">
              <span className="contact-icon">📍</span>
              <div>
                <h4>Address</h4>
                <p>123 Shopping Street, Commerce City, CC 12345</p>
              </div>
            </div>
            <div className="contact-item">
              <span className="contact-icon">📞</span>
              <div>
                <h4>Phone</h4>
                <p>+1 (555) 123-4567</p>
              </div>
            </div>
            <div className="contact-item">
              <span className="contact-icon">✉️</span>
              <div>
                <h4>Email</h4>
                <p>support@shophub.com</p>
              </div>
            </div>
          </div>
          <form className="contact-form">
            <input type="text" placeholder="Your Name" required />
            <input type="email" placeholder="Your Email" required />
            <textarea placeholder="Your Message" rows="5" required></textarea>
            <button type="submit" className="submit-btn">Send Message</button>
          </form>
        </div>
      </section>
    </div>
  );
}

export default HomePage;
