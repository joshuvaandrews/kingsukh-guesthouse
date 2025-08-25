import { useState } from "react";

export default function Booking() {
  const [showModal, setShowModal] = useState(false);

  const handleBooking = () => {
    setShowModal(true);
  };

  return (
    <section id="booking" className="py-5 bg-light">
      <div className="container text-center">
        <h2 className="mb-5 display-5 fw-bold">Book Your Stay</h2>
        <form className="row g-3 justify-content-center">
          <div className="col-md-4">
            <input
              type="text"
              className="form-control"
              placeholder="Full Name"
              required
            />
          </div>
          <div className="col-md-4">
            <input
              type="email"
              className="form-control"
              placeholder="Email"
              required
            />
          </div>
          <div className="col-md-4">
            <input
              type="date"
              className="form-control"
              placeholder="Check-in Date"
              required
            />
          </div>
          <div className="col-md-4">
            <input
              type="date"
              className="form-control"
              placeholder="Check-out Date"
              required
            />
          </div>
          <div className="col-md-4">
            <select className="form-select" required>
              <option value="">Room Type</option>
              <option value="single">Single Room</option>
              <option value="double">Double Room</option>
              <option value="deluxe">Deluxe Room</option>
            </select>
          </div>
          <div className="col-12">
            <button
              type="button"
              className="btn btn-primary px-5 py-2"
              onClick={handleBooking}
            >
              Book Now
            </button>
          </div>
        </form>
      </div>

      {showModal && (
        <div className="fixed top-0 left-0 w-full h-full flex items-center justify-center z-50 bg-black bg-opacity-50">
          <div className="bg-white p-10 rounded-2xl shadow-xl text-center max-w-md mx-4">
            <h2 className="text-3xl font-extrabold mb-4 text-green-600">
              Booking Successful!
            </h2>
            <p className="mb-6 text-gray-700">
              Thank you for booking at Kingsukh Guest House. We look forward to your stay!
            </p>
            <button
              className="btn btn-success px-6 py-2 text-white hover:bg-green-700 transition"
              onClick={() => setShowModal(false)}
            >
              Close
            </button>
          </div>
        </div>
      )}
    </section>
  );
}
