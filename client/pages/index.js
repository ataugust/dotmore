import Head from 'next/head';
import { useState, useEffect } from 'react';

export default function Home() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const totalSlides = 4;

  useEffect(() => {
    const slideInterval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % totalSlides);
    }, 5000);

    return () => clearInterval(slideInterval);
  }, []);

  const changeSlide = (n) => {
    setCurrentSlide((prev) => (prev + n + totalSlides) % totalSlides);
    // Note: In a real app, you might want to reset the timer here, 
    // but React's state update is simple enough. 
    // To strictly reset timer, we'd need more complex useEffect logic or a ref.
  };

  return (
    <>
      <Head>
        <title>CDS Dubai | Conduit Drainage Solutions</title>
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css" />
      </Head>

      {/* TOP BAR */}
      <div className="top-bar">
        <div className="container top-bar-flex">
          <span><i className="fas fa-check-circle" style={{ color: 'var(--accent)' }}></i> Approved by Dubai Municipality</span>
          <span><i className="fas fa-phone-alt" style={{ color: 'var(--accent)' }}></i> 24/7 Emergency: <strong>+971 56 803 4488</strong></span>
        </div>
      </div>

      {/* NAVIGATION */}
      <header>
        <div className="container">
          <nav>
            <div className="logo">
              CDS DUBAI
              <span>Conduit Drainage Solutions</span>
            </div>
            <div className="nav-links">
              <a href="#about">About</a>
              <a href="#services">Services</a>
              <a href="#why-us">Why Us</a>
              <a href="#faq">FAQ</a>
              <a href="#contact">Contact</a>
            </div>
            <a href="tel:+971568034488" className="btn btn-primary"><i className="fas fa-phone"></i> Call Now</a>
          </nav>
        </div>
      </header>

      {/* HERO SLIDER SECTION */}
      <section className="hero-slider-section">

        {/* Controls */}
        <button className="slider-arrow prev-arrow" onClick={() => changeSlide(-1)}><i className="fas fa-chevron-left"></i></button>
        <button className="slider-arrow next-arrow" onClick={() => changeSlide(1)}><i className="fas fa-chevron-right"></i></button>

        {/* Slide 1: Truck Image -> Focus on Transport */}
        <div className={`slide-item ${currentSlide === 0 ? 'active' : ''}`}>
          <div className="slide-overlay"></div>
          <img src="DSC09445.jpg" className="slide-image" alt="Waste Truck Fleet" />
          <div className="slide-content">
            <h1>Expert Waste Management & Drainage Solutions</h1>
            <p>Trusted by Dubai Municipality. We operate a modern fleet for residential & commercial clients across the UAE.</p>
            <div className="flex gap-4">
              <a href="#contact" className="btn btn-primary">Get a Quote</a>
              <a href="#services" className="btn btn-outline">Our Services</a>
            </div>
          </div>
        </div>

        {/* Slide 2: Drainage Image -> Focus on Drainage Services */}
        <div className={`slide-item ${currentSlide === 1 ? 'active' : ''}`}>
          <div className="slide-overlay"></div>
          <img src="DSC09467.jpg" className="slide-image" alt="Drainage Cleaning" />
          <div className="slide-content">
            <h1>Tailored for Homes, Offices & Commercial Units</h1>
            <p>From routine pipe maintenance to emergency unblocking, we deliver results with eco-safe high-pressure technology.</p>
            <div>
              <a href="#services" className="btn btn-primary">View Drainage Services</a>
            </div>
          </div>
        </div>

        {/* Slide 3: Tank Image -> Focus on Tank Cleaning */}
        <div className={`slide-item ${currentSlide === 2 ? 'active' : ''}`}>
          <div className="slide-overlay"></div>
          <img src="DSC09466.jpg" className="slide-image" alt="Tank Cleaning" />
          <div className="slide-content">
            <h1>Smart Waste Management & Tank Cleaning</h1>
            <p>Serving Dubai for 8+ years. Certified compliance for water, sewage, and industrial tank sanitation.</p>
            <div>
              <a href="#contact" className="btn btn-primary">Book Tank Cleaning</a>
            </div>
          </div>
        </div>

        {/* Slide 4: Team/Industrial -> Focus on Team & Safety */}
        <div className={`slide-item ${currentSlide === 3 ? 'active' : ''}`}>
          <div className="slide-overlay"></div>
          <img src="DSC09471.jpg" className="slide-image" alt="CDS Dubai Team" />
          <div className="slide-content">
            <h1>Dubai Municipality Approved Service Provider</h1>
            <p>Safety, Compliance, and Satisfaction Guaranteed. We are available 24/7 for emergency support.</p>
            <div>
              <a href="#about" className="btn btn-outline">Learn About Us</a>
            </div>
          </div>
        </div>

      </section>

      {/* ABOUT & CTA SECTION */}
      <section id="about" className="section-padding">
        <div className="container">
          <div className="about-grid">

            {/* Left: Text */}
            <div className="about-text">
              <span style={{ color: 'var(--accent)', fontWeight: 'bold', letterSpacing: '1px', textTransform: 'uppercase' }}>Who We Are</span>
              <h3>CDS Dubai – Dubai’s Trusted Environmental Services Company</h3>
              <p>Founded with a mission to deliver reliable, eco-conscious waste management and hygiene solutions, CDS Dubai has become a preferred choice for leading brands, healthcare providers, hospitality groups, and residential communities across Dubai.</p>
              <p style={{ marginTop: '15px' }}>Our services are 100% compliant with Dubai Municipality regulations and delivered by an experienced, trained team backed by a modern fleet.</p>

              <ul className="check-list">
                <li>8+ Years Industry Experience</li>
                <li>300+ Happy Clients</li>
                <li>Dubai Municipality Approved</li>
                <li>Emergency Services Available</li>
                <li>Transparent Pricing</li>
                <li>100% Satisfaction Guaranteed</li>
              </ul>

              <a href="#services" className="btn btn-primary">View All Services</a>
            </div>

            {/* Right: CTA Box */}
            <div className="cta-box">
              <h3>Get Our Service Now</h3>
              <p>CDS Dubai operates a dedicated fleet of specialized vehicles for efficient medical waste and sewage collection. We ensure safe, timely service—any time, any day.</p>
              <br />
              <p>Have questions? Contact us anytime.</p>

              <a href="tel:+971568034488" style={{ textDecoration: 'none' }}>
                <div className="phone-big">
                  <i className="fab fa-whatsapp"></i> +971 56 803 4488
                </div>
              </a>
            </div>

          </div>
        </div>
      </section>

      {/* STATS STRIP */}
      <section className="stats-section">
        <div className="container">
          <div className="stats-grid">
            <div className="stat-item">
              <h2>300+</h2>
              <p>Happy Clients</p>
            </div>
            <div className="stat-item">
              <h2>20+</h2>
              <p>Industries Served</p>
            </div>
            <div className="stat-item">
              <h2>8+</h2>
              <p>Years Experience</p>
            </div>
            <div className="stat-item">
              <h2>25+</h2>
              <p>Professional Workers</p>
            </div>
          </div>
        </div>
      </section>

      {/* SERVICES SECTION */}
      <section id="services" className="section-padding" style={{ backgroundColor: '#f9f9f9' }}>
        <div className="container">
          <div className="section-title">
            <h2>Our Services</h2>
            <p>Bespoke environmental solutions for the entire Dubai Emirates.</p>
          </div>

          <div className="services-grid">
            {/* Service 1 */}
            <div className="service-card">
              <div className="service-img-holder">
                <img src="DSC09459.jpg" alt="Medical Waste" />
              </div>
              <div className="service-content">
                <h3>Medical Waste Management</h3>
                <p>Safe collection, transport, and disposal of clinical and hazardous waste in full compliance with DHA regulations.</p>
                <a href="#contact" className="service-link">Get a Quote</a>
              </div>
            </div>

            {/* Service 2 */}
            <div className="service-card">
              <div className="service-img-holder">
                <img src="DSC09467.jpg" alt="Wastewater" />
              </div>
              <div className="service-content">
                <h3>Wastewater Collection</h3>
                <p>Efficient liquid waste removal for residential and commercial needs using state-of-the-art tankers.</p>
                <a href="#contact" className="service-link">Get a Quote</a>
              </div>
            </div>

            {/* Service 3 */}
            <div className="service-card">
              <div className="service-img-holder">
                <img src="DSC09466.jpg" alt="Tank Cleaning" />
              </div>
              <div className="service-content">
                <h3>Tank Cleaning Services</h3>
                <p>Thorough cleaning and sanitation for water, oil, fuel, and sewage tanks to maintain hygiene and efficiency.</p>
                <a href="#contact" className="service-link">Get a Quote</a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* VIDEO SECTION */}
      <section className="section-padding">
        <div className="container">
          <div className="section-title">
            <h2>See Us In Action</h2>
            <p>Precision execution by our expert team.</p>
          </div>

          <div className="video-wrapper">
            {/* 
              NOTE: Ensure "TRUCK REEL .mp4" is in the folder.
              Ideally, compress this video to <10MB for fast loading.
            */}
            <video controls poster="DSC09445.jpg">
              <source src="TRUCK%20REEL%20.mp4" type="video/mp4" />
              Your browser does not support the video tag.
            </video>
          </div>
        </div>
      </section>

      {/* WHY CHOOSE US (DARK) */}
      <section id="why-us" className="section-padding why-us-section">
        <div className="container">
          <div className="section-title">
            <h2>Why Choose CDS Dubai?</h2>
          </div>

          <div className="features-grid">
            <div className="feature-box">
              <i className="fas fa-hand-holding-usd"></i>
              <h4>Cost-Effective Solutions</h4>
              <p>Leveraging scale to provide competitive pricing without compromising quality.</p>
            </div>
            <div className="feature-box">
              <i className="fas fa-thumbs-up"></i>
              <h4>Customer Satisfaction</h4>
              <p>300+ satisfied clients including industry leaders like Hilton and Coca-Cola.</p>
            </div>
            <div className="feature-box">
              <i className="fas fa-user-shield"></i>
              <h4>Expertise & Experience</h4>
              <p>8+ years experience handling hazardous and non-hazardous waste safely.</p>
            </div>
            <div className="feature-box">
              <i className="fas fa-clock"></i>
              <h4>Flexible Scheduling</h4>
              <p>We work around your operations to ensure minimal disruption.</p>
            </div>
            <div className="feature-box">
              <i className="fas fa-headset"></i>
              <h4>24/7 Support</h4>
              <p>Dedicated support team available round the clock for emergencies.</p>
            </div>
            <div className="feature-box">
              <i className="fas fa-file-contract"></i>
              <h4>Commitment to Compliance</h4>
              <p>Strict adherence to Dubai Municipality regulations for safe disposal.</p>
            </div>
          </div>
        </div>
      </section>

      {/* BLOG SECTION */}
      <section id="blog" className="section-padding">
        <div className="container">
          <div className="section-title">
            <h2>Latest Blog & Articles</h2>
            <p>Updates on waste management trends and regulations.</p>
          </div>

          <div className="blog-grid">
            <div className="blog-card">
              <div className="blog-content">
                <span className="blog-date">September 13, 2025</span>
                <h4>How to Apply for Expired Medicine Disposal Certificate</h4>
                <p>Learn the correct process for disposing of pharmaceuticals through Dubai Municipality...</p>
                <a href="#" className="service-link">Read More</a>
              </div>
            </div>
            <div className="blog-card">
              <div className="blog-content">
                <span className="blog-date">July 26, 2025</span>
                <h4>Efficient and Safe Laboratory Waste Collection in Dubai</h4>
                <p>Strict regulatory frameworks designed to protect public health in labs...</p>
                <a href="#" className="service-link">Read More</a>
              </div>
            </div>
            <div className="blog-card">
              <div className="blog-content">
                <span className="blog-date">June 21, 2025</span>
                <h4>How to Register Your Company on the Dubai Municipality Portal</h4>
                <p>A step-by-step guide for companies operating in Dubai requiring DM approval...</p>
                <a href="#" className="service-link">Read More</a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ SECTION (IMPROVED & EXPANDED) */}
      <section id="faq" className="section-padding" style={{ background: '#f4f8fb' }}>
        <div className="container">
          <div className="section-title"><h2>Frequently Asked Questions</h2></div>

          <div style={{ maxWidth: '800px', margin: '0 auto' }}>

            {/* General Info */}
            <details>
              <summary>Who is CDS Dubai and where do you operate?</summary>
              <p>We deliver end-to-end waste-management solutions, septic & industrial tank cleaning, and specialized cleaning services across Dubai. We serve all seven emirates with rapid-response teams based in Dubai, Sharjah, and Abu Dhabi.</p>
            </details>

            <details>
              <summary>Are you Dubai Municipality Approved?</summary>
              <p>Yes. CDS Dubai is Dubai Municipality–approved, registered with the Ministry of Climate Change & Environment (MOCCAE), and fully insured for public liability, professional indemnity, and employee welfare.</p>
            </details>

            {/* Operations */}
            <details>
              <summary>Do you offer 24/7 emergency service?</summary>
              <p>Yes. While our standard hours are 06:00 – 22:00 GST, our emergency line is staffed round-the-clock for spills, overflows, or floods. Call us anytime at +971 56 803 4488.</p>
            </details>

            <details>
              <summary>How quickly can I get a quote?</summary>
              <p>Submit a request via phone or email with your project details. We typically provide a formal, itemized quote within 2 business hours.</p>
            </details>

            {/* Technical Services */}
            <details>
              <summary>What types of waste do you collect?</summary>
              <p>We handle municipal solid waste, food waste, recyclables, clinical & bio-hazardous waste, hazardous chemicals, construction & demolition debris, and waste oils. All collections are logged in the Dubai Integrated Waste Management System (IWMS).</p>
            </details>

            <details>
              <summary>What is your process for Medical Waste?</summary>
              <p>We provide comprehensive services including waste segregation guidance, secure packaging, scheduled collection, and safe transport to licensed disposal facilities in full compliance with DHA regulations.</p>
            </details>

            <details>
              <summary>How often should I clean my water tank?</summary>
              <p>We recommend cleaning potable water tanks in residential and commercial buildings at least every 6 months to ensure water safety and hygiene.</p>
            </details>

            <details>
              <summary>Do you use eco-friendly cleaning products?</summary>
              <p>Yes, wherever possible we use biodegradable, food-grade detergents and closed-loop wash-water recovery systems to minimize environmental impact.</p>
            </details>

          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer id="contact">
        <div className="container">
          <div className="footer-grid">

            {/* Col 1 */}
            <div className="footer-col">
              <h3>CDS DUBAI</h3>
              <p style={{ marginBottom: '20px' }}>CDS Dubai (Conduit Drainage Solutions) is a leading provider of comprehensive waste management, medical waste disposal, and drainage solutions in the UAE.</p>
              <div className="social-icons">
                <a href="#"><i className="fab fa-facebook-f"></i></a>
                <a href="#"><i className="fab fa-instagram"></i></a>
                <a href="#"><i className="fab fa-linkedin-in"></i></a>
              </div>
            </div>

            {/* Col 2 */}
            <div className="footer-col">
              <h3>Our Services</h3>
              <div className="footer-links">
                <a href="#">Medical Waste Management</a>
                <a href="#">Wastewater Collection</a>
                <a href="#">Tank Cleaning</a>
                <a href="#">Grease Trap Cleaning</a>
                <a href="#">Hazardous Waste Disposal</a>
              </div>
            </div>

            {/* Col 3 */}
            <div className="footer-col">
              <h3>Contact Us</h3>
              <ul className="contact-list">
                <li>
                  <i className="fas fa-map-marker-alt"></i>
                  <div>Hela Adbulla Building, Shop 03,<br />Al Karama, Dubai, UAE<br />Makani: 28483 92677</div>
                </li>
                <li>
                  <i className="fas fa-phone-alt"></i>
                  <div>+971 56 803 4488</div>
                </li>
                <li>
                  <i className="fas fa-envelope"></i>
                  <div>info@dotless.ae</div>
                </li>
              </ul>
            </div>

          </div>

          <div className="copyright">
            <p>&copy; 2025 CDS Dubai (Conduit Drainage Solutions). All rights reserved.</p>
          </div>
        </div>
      </footer>
    </>
  );
}