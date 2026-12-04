import React from "react";
import "./Hero.css";

function Hero() {
  return (
    <section className="hero" id="home">

      <div className="hero-content">

        <span className="tag">
          📍 Explore • Experience • Remember
        </span>

        <h1>
          Discover the
          <br />
          <span>World</span> with Us
        </h1>

        <p>
          From serene beaches to majestic mountains,
          <br />
          let's find your next adventure.
        </p>

        <div className="searchbar">

          <input
            type="text"
            placeholder="🔍 Search destinations..."
          />

          <select>
            <option>All Categories</option>
            <option>Beaches</option>
            <option>Mountains</option>
            <option>Heritage</option>
            <option>Adventure</option>
          </select>

          <button>➜</button>

        </div>

      </div>

      <div className="feature-card">

        <img
          src="https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?w=300"
          alt="Kerala backwaters"
        />

        <div>
          <h3>Explore Kerala</h3>
          <p>Watch the journey →</p>
        </div>

      </div>

    </section>
  );
}

export default Hero;
