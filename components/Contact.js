import React from "react";

export default function Contact() {
  return (
    <section id="contact" className="py-5 bg-white">
      <div className="container text-center">
        <h2 className="mb-5 display-5 fw-bold">Contact Us</h2>
        <form className="row g-3 justify-content-center">
          <div className="col-md-6">
            <input
              type="text"
              className="form-control"
              placeholder="Your Name"
              required
            />
          </div>
          <div className="col-md-6">
            <input
              type="email"
              className="form-control"
              placeholder="Your Email"
              required
            />
          </div>
          <div className="col-12">
            <textarea
              className="form-control"
              placeholder="Your Message"
              rows="4"
              required
            ></textarea>
          </div>
          <div className="col-12">
            <button type="submit" className="btn btn-primary px-4 py-2">
              Send Message
            </button>
          </div>
        </form>
      </div>
    </section>
  );
}
