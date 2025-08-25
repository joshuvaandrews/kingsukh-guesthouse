import React from "react";

const rooms = [
  {
    name: "Deluxe Room",
    image: "/images/Deluxe-room.jpg",
    description: "Spacious room with modern amenities and a cozy atmosphere.",
  },
  {
    name: "Double Room",
    image: "/images/double-room.jpg",
    description: "Comfortable double bed room ideal for couples or friends.",
  },
  {
    name: "Single Room",
    image: "/images/single-room.jpg",
    description: "Cozy single room perfect for solo travelers.",
  },
];

export default function Rooms() {
  return (
    <section id="rooms" className="py-5 bg-white">
      <div className="container text-center">
        <h2 className="mb-5 display-5 fw-bold">Our Rooms</h2>
        <div className="row g-4">
          {rooms.map((room, idx) => (
            <div key={idx} className="col-md-4">
              <div className="card shadow-sm">
                <img src={room.image} className="card-img-top" alt={room.name} />
                <div className="card-body text-center">
                  <h5 className="card-title">{room.name}</h5>
                  <p className="card-text text-secondary">{room.description}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
