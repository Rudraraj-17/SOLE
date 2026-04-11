import { Link } from "react-router-dom";
import "../../styles/home.css";
import { useEffect, useState } from "react";
function Home() {
  const [videoSrc, setVideoSrc] = useState("");
  useEffect(() => {
    // Select a random hero video on each load
    const videos = [
      "http://localhost:8000/uploads/CGI%20_%20Puma%20Suede%20Shoe%20Ad%20_%204K(4K_HD).webm",
      "http://localhost:8000/uploads/Nike%20Air%20Force%20One%20-%20Spec%20Spot%20-%20by%20Blackfox-Media%20(4k)(4K_HD).webm"
    ];
    const randomVideo = videos[Math.floor(Math.random() * videos.length)];
    setVideoSrc(randomVideo);

    const scrollElements = document.querySelectorAll(".scroll-element");

    const elementInView = (el, offset = 100) => {
      const elementTop = el.getBoundingClientRect().top;
      return (
        elementTop <=
        (window.innerHeight || document.documentElement.clientHeight) - offset
      );
    };

    const displayScrollElement = (el) => el.classList.add("show");
    const hideScrollElement = (el) => el.classList.remove("show");

    const handleScrollAnimation = () => {
      scrollElements.forEach((el) => {
        if (elementInView(el, 100)) displayScrollElement(el);
        else hideScrollElement(el);
      });
    };

    window.addEventListener("scroll", handleScrollAnimation);
    handleScrollAnimation();

    return () => window.removeEventListener("scroll", handleScrollAnimation);
  }, []);
  return (
    <main className="home">

      {/* Hero Section */}
      <section className="hero-section scroll-element">
        {videoSrc && (
          <video
            className="hero-video"
            autoPlay
            loop
            muted
            playsInline
          >
            <source src={videoSrc} type="video/webm" />
          </video>
        )}
        <h1 className="hero-logo">SOLE</h1>

        <h2 className="hero-title">
          OWN THE DROP.
          <br />
          DEFINE YOUR STYLE.
        </h2>

        <p className="hero-tagline">
          SOLE is a premium destination for limited‑edition footwear, bringing exclusive drops through collaborations with global icons like Nike and Adidas.
        </p>
      </section>

      {/* Limited Drop Section */}
      <section className="drop-section scroll-element">
        <div className="drop-content">
          <h2>Limited Drop</h2>
          <h3>Nike Air Force 1 Shadow</h3>
          <p>Exclusive release. Only few pairs available worldwide.</p>
          <button className="drop-btn">Explore Drop</button>
        </div>
      </section>

      {/* Featured Brands */}
      <section className="brands-section scroll-element">
        <h2>Featured Brands</h2>
        <div className="brands-strip">
          <span>Nike</span>
          <span>Adidas</span>
          <span>Puma</span>
          <span>New Balance</span>
          <span>Asics</span>
        </div>
      </section>

      {/* Trending Sneakers */}
      <section className="trending-section scroll-element">
        <h2>Trending Sneakers</h2>
        <div className="trending-grid">
          <div className="trend-card"><p>Air Force 1</p></div>
          <div className="trend-card"><p>Ultraboost</p></div>
          <div className="trend-card"><p>Puma RS‑X</p></div>
          <div className="trend-card"><p>Nike Dunk</p></div>
        </div>
      </section>

      {/* Why SOLE */}
      <section className="why-section scroll-element">
        <h2>Why SOLE</h2>
        <div className="why-grid">
          <div>Limited Edition Only</div>
          <div>Verified Authenticity</div>
          <div>Global Sneaker Network</div>
          <div>Fast Secure Delivery</div>
        </div>
      </section>

      {/* History Section */}
      <section className="history-section scroll-element">
        <div className="content">
          <h2>Our Story</h2>
          <p>
            SOLE was founded to create a premium culture around rare and limited‑edition sneakers. 
            Through strategic tie‑ups with leading global brands such as Nike, Adidas and other elite footwear innovators, 
            SOLE delivers exclusive collections that blend performance technology with luxury design. 
            Every release represents identity, ambition and a bold step forward for modern sneaker enthusiasts.
          </p>
        </div>
      </section>

      {/* Sales / Performance Section */}
      <section className="sales-section scroll-element">
        <div className="stats">
          <div className="stat-box">
            <h3>120K+</h3>
            <p>Pairs Sold</p>
          </div>

          <div className="stat-box">
            <h3>40+</h3>
            <p>Global Cities</p>
          </div>

          <div className="stat-box">
            <h3>5★</h3>
            <p>Average Rating</p>
          </div>

          <div className="stat-box">
            <h3>98%</h3>
            <p>Customer Satisfaction</p>
          </div>
        </div>
      </section>

      {/* Satisfied Customers Section */}
      <section className="customers-section scroll-element">
        <div className="content">
          <h2>Satisfied Customers</h2>
          <p>
            Thousands trust SOLE for everyday performance and premium comfort.
            From athletes to creators, our community continues to grow with
            shared ambition and forward motion.
          </p>
        </div>
      </section>

      {/* Newsletter Section */}
      <section className="newsletter-section scroll-element">
        <h2>Join Early Drop List</h2>
        <p>Get notified about upcoming limited releases.</p>
        <input placeholder="Enter your email" />
        <button>Subscribe</button>
      </section>

    </main>
  );
}

export default Home;