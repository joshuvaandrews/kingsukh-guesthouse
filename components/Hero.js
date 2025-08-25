import React from "react";

export default function Hero() {
  return (
    <section
      id="hero"
      className="d-flex align-items-center justify-content-center text-center text-white"
      style={{
        backgroundImage: "url('/images/hero.jpg')",
        backgroundSize: "cover",
        backgroundPosition: "center",
        height: "100vh",
        position: "relative"
      }}
    >
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          width: "100%",
          height: "100%",
          backgroundColor: "rgba(0,0,0,0.5)",
          zIndex: 1
        }}
      ></div>

      <div className="container position-relative" style={{ zIndex: 2 }}>
        <h1 className="display-3 fw-bold">Welcome to Kingsukh Guest House</h1>
        <p className="lead mb-4">
          Your comfort, our priority. Experience peace and luxury.
        </p>
        <a href="#booking" className="btn btn-primary btn-lg px-4 py-2 shadow">
          Book Now
        </a>
      </div>
    </section>
  );
}
