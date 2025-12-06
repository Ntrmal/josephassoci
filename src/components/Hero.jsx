import { Link } from 'react-router-dom';

function Hero() {
  return (
    <div className="hero">
      <div className="hero-content">
        <h1>Professional Accounting & Tax Services</h1>
        <p>
          Josephs Associate provides reliable accounting, tax filing, GST, and
          compliance solutions for individuals and businesses.
        </p>
        <Link to="/contact" className="btn-primary">
          Book a Consultation
        </Link>
      </div>
    </div>
  );
}

export default Hero;
