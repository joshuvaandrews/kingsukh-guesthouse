import React from "react";

const images = [
  "/images/gallery1.jpg",
  "/images/gallery2.jpg",
  "/images/gallery3.jpg",
  "/images/gallery4.jpg",
];

export default function Gallery() {
  return (
    <section id="gallery" className="py-5 bg-white">
      <div className="container text-center">
        <h2 className="mb-5 display-5 fw-bold">Gallery</h2>
        <div className="row g-4">
          {images.map((img, idx) => (
            <div className="col-md-3" key={idx}>
              <div className="card shadow-sm">
                <img src={img} className="card-img-top gallery-img" alt={`Gallery ${idx + 1}`} />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
