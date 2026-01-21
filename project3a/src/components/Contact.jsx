import { Link } from "react-router-dom";
import "../components/styles.css";

const Contact = () => {
  return (
    <div className="contact-page">
      {/* Navbar */}
      <div className="head">
        <Link to="/">Main</Link>
        <Link to="/home">Home</Link>
        <Link to="/about">About</Link>
        <Link to="/contact" className="active">Contact</Link>
      </div>

      {/* Contact Card */}
      <div className="contact-container">
        <h1>Get in Touch 📩</h1>
        <p>
          Have questions or feedback?  
          We’d love to hear from you!
        </p>

        <form className="contact-form">
          <input type="text" placeholder="👤 Your Name" required />
          <input type="email" placeholder="📧 Your Email" required />
          <textarea placeholder="💬 Your Message" rows="5" required />
          <button type="submit">Send Message 🚀</button>
        </form>
      </div>
    </div>
  );
};

export default Contact;
