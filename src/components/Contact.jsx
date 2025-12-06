import { useState } from 'react';
import '../styles/contact.css';


function Contact() {
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    message: '',
  });

  const handleChange = (e) => {
    setForm((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Contact form submitted:', form);
    alert('Thank you! We will contact you shortly.');
    setForm({ name: '', email: '', phone: '', message: '' });
  };

  return (
    <div className="section section-light">
      <h2>Contact Us</h2>
      <div className="contact-wrapper">
        <form className="contact-form" onSubmit={handleSubmit}>
          <label>
            Name
            <input
              name="name"
              value={form.name}
              onChange={handleChange}
              required
            />
          </label>
          <label>
            Email
            <input
              type="email"
              name="email"
              value={form.email}
              onChange={handleChange}
              required
            />
          </label>
          <label>
            Phone
            <input
              name="phone"
              value={form.phone}
              onChange={handleChange}
            />
          </label>
          <label>
            Message
            <textarea
              name="message"
              rows={4}
              value={form.message}
              onChange={handleChange}
              required
            />
          </label>
          <button type="submit" className="btn-primary">
            Send Message
          </button>
        </form>

        <div className="contact-info">
          <h3>Office Details</h3>
          <p>Josephs Associate</p>
          <p>Pulpally, Kerala (update with exact address)</p>
          <p>Phone: +91-XXXXXXXXXX</p>
          <p>Email: info@josephsassociate.com</p>
          <a
            href="https://maps.google.com"
            target="_blank"
            rel="noreferrer"
          >
            View on Google Maps
          </a>
        </div>
      </div>
    </div>
  );
}

export default Contact;
