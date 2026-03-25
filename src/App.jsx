import React from "react";
import hero from "./assets/images/illustration-hero.svg";
import icon from "./assets/images/icon-music.svg";
import "./App.css";

const App = () => {
  return (
    <main className="main-container">
      <article className="container">
        <section className="hero">
          <img src={hero} alt="hero image" />
        </section>

        <section className="order">
          <h1>Order Summary</h1>
          <p>
            You can now listen to millions of songs, audiobooks, and podcasts on
            any device anywhere you like!
          </p>
        </section>

        <section className="plan">
          <img src={icon} alt="music icon" />
          <div className="col">
            <p className="annual">Annual Plan</p>
            <p className="price">$59.99/year</p>
          </div>
          <button className="change">Change</button>
        </section>

        <section className="pay">
          <button className="proceed">Proceed to Payment</button>
          <button className="cancel">Cancel Order</button>
        </section>
      </article>
      <footer>
        <p className="attribution">
          Challenge by{" "}
          <a href="https://www.frontendmentor.io?ref=challenge" target="_blank">
            Frontend Mentor
          </a>
          . Coded by{" "}
          <a href="https://www.frontendmentor.io/profile/AyoubSasi20">Ayoub</a>.
        </p>
      </footer>
    </main>
  );
};

export default App;
