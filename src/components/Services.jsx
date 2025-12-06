import '../styles/services.css';

const SERVICES = [
  {
    title: 'Tax Filing & Planning',
    description:
      'Accurate and timely filing for individuals and businesses with tax-saving strategies.',
  },
  {
    title: 'GST Registration & Returns',
    description:
      'Complete assistance with GST registration, monthly/quarterly returns and compliance.',
  },
  {
    title: 'Bookkeeping & Accounting',
    description:
      'Maintain proper books of accounts and financial statements for your business.',
  },
  {
    title: 'Payroll Management',
    description:
      'Salary processing, TDS, PF and other statutory compliance support.',
  },
];

function Services() {
  return (
    <div className="section section-light">
      <h2>Our Services</h2>
      <div className="cards">
        {SERVICES.map((service) => (
          <div key={service.title} className="card">
            <h3>{service.title}</h3>
            <p>{service.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Services;
