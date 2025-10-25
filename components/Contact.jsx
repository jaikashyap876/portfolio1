import React from "react";
import "bootstrap/dist/css/bootstrap.min.css"; // Import Bootstrap CSS

const Contact = () => {
  return (
    <div className="container d-flex justify-content-center align-items-center vh-100">
      <div className="card shadow-lg p-4 text-center" style={{ maxWidth: "400px", borderRadius: "10px" }}>
        <h2 className="card-title mb-4 text-primary">Contact Us</h2>
        <div className="card-body">
          
          {/* Phone */}
          <p className="card-text">
            <strong>📞 Phone:</strong> 
            <a href="tel:9667592187" className="text-dark text-decoration-none"> 9667592187</a>
          </p>

          {/* WhatsApp */}
          <p className="card-text">
            <strong>💬 WhatsApp:</strong> 
            <a href="https://wa.me/9667592187" className="text-dark text-decoration-none" target="_blank" rel="noopener noreferrer"> 9667592187</a>
          </p>

          {/* Instagram */}
          <p className="card-text">
            <strong>📷 Instagram:</strong> 
            <a href="https://instagram.com/jacki_profile" className="text-dark text-decoration-none" target="_blank" rel="noopener noreferrer"> @jacki_profile</a>
          </p>

          {/* Gmail */}
          <p className="card-text">
            <strong>📧 Email:</strong> 
            <a href="mailto:jaikashyap876@gmail.com" className="text-dark text-decoration-none"> jaikashyap876@gmail.com</a>
          </p>

          {/* <button className="btn btn-primary mt-3 w-100">Send Message</button> */}
        </div>
      </div>
    </div>
  );
};

export default Contact;
