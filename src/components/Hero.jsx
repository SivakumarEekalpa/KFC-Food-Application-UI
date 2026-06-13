import React from "react";
import swiggy from "../assets/swiggy.webp";
import zomato from "../assets/zomato.webp";
import kfc from "../assets/kfc_png.webp";

const Hero = () => {
  return (
    <section className="hero">
      <div className="left">

        <h1 className="title">
          TASTE THE <br />
          BEST KFC <br />
          CHICKEN.
        </h1>

        <p>
          Kentucky Fried Chicken (KFC), founded by Harland Sanders in 1930,
          is a globally recognized fast-food chain renowned for its signature
          fried chicken, seasoned with a secret blend of 11 herbs and spices.
          KFC has become one of the world's most iconic restaurant brands,
          known for its delicious chicken and unforgettable taste.
        </p>

        <div className="btns">
          <button className="common-btn">
            ORDER NOW
          </button>

          <button className="btn2">
            KFC CHICKEN
          </button>
        </div>

        <div className="social">
          <span className="social-1">
            Also Available On
          </span>

          <div className="social-icons">
            <img src={swiggy} alt="Swiggy" />
            <img src={zomato} alt="Zomato" />
          </div>
        </div>

      </div>

      <div className="right">
        <img src={kfc} alt="KFC Chicken Bucket" />
      </div>
    </section>
  );
};

export default Hero;