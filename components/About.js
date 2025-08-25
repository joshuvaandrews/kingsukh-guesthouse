import React from "react";

export default function About() {
  return (
    <section id="about" className="py-5 bg-light">
      <div className="container text-center">
        <h2 className="mb-4 display-5 fw-bold">About Us</h2>
        <p className="lead text-secondary">
          Nestled in the heart of Purulia, Kingsukh Guest House offers a perfect blend 
          of comfort and elegance. Enjoy our serene environment and modern amenities 
          for an unforgettable stay.
        </p>
        <img
          src="/images/about.jpg"
          alt="About Kingsukh Guest House"
          className="img-fluid rounded mt-4 shadow"
        />
      </div>
    </section>
  );
}
