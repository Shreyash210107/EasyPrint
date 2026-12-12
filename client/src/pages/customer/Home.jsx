
import { Link } from 'react-router-dom';
import {
  Printer,
  FileText,
  Upload,
  Settings,
  Clock,
  ShieldCheck,
  ArrowRight,
  CheckCircle,
  Phone,
  MapPin
} from 'lucide-react';

export default function Home() {
  return (
    <div className="home-page">
      <section className="hero" id="home">
        <div className="hero-content">
          <div className="hero-tag">
            <Printer size={16} />
            Your Digital Xerox Partner
          </div>

          <h1>
            Print Smarter.
            <br />
            <span>Save Your Time.</span>
          </h1>

          <p>
            Upload your documents online, choose your printing
            preferences, and collect your prints from our Xerox centre.
            Simple, quick and convenient!
          </p>

          <div className="hero-buttons">
            <Link to="/upload" className="primary-btn">
              Start Printing <ArrowRight size={18} />
            </Link>
            <a href="#how-it-works" className="secondary-btn">
              How It Works
            </a>
          </div>

          <div className="hero-features">
            <span><CheckCircle size={16} /> Easy Upload</span>
            <span><CheckCircle size={16} /> Custom Settings</span>
            <span><CheckCircle size={16} /> Quick Collection</span>
          </div>
        </div>

        <div className="hero-visual">
          <div className="printer-card">
            <div className="printer-top">
              <Printer size={65} />
              <span className="printer-status">Ready to Print</span>
            </div>
            <div className="paper paper-one">
              <FileText size={38} />
              <span>Document.pdf</span>
            </div>
            <div className="paper paper-two">
              <FileText size={38} />
              <span>Assignment.pdf</span>
            </div>
            <div className="printer-bottom">
              <div />
            </div>
          </div>
          <div className="floating-icon upload-float">
            <Upload size={24} />
          </div>
          <div className="floating-icon check-float">
            <ShieldCheck size={24} />
          </div>
        </div>
      </section>

      <section className="services-section" id="services">
        <div className="section-heading">
          <span className="section-tag">OUR SERVICES</span>
          <h2>Everything You Need to Print</h2>
          <p>Convenient printing services for your everyday needs.</p>
        </div>

        <div className="service-grid">
          <div className="service-card">
            <div className="service-icon blue"><FileText /></div>
            <h3>Document Printing</h3>
            <p>Print assignments, notes, forms and important documents.</p>
          </div>

          <div className="service-card">
            <div className="service-icon purple"><Printer /></div>
            <h3>Black & White / Colour</h3>
            <p>Choose black and white or colour printing as required.</p>
          </div>

          <div className="service-card">
            <div className="service-icon green"><Settings /></div>
            <h3>Custom Print Settings</h3>
            <p>Select paper size, copies, pages per sheet and more.</p>
          </div>

          <div className="service-card">
            <div className="service-icon orange"><Clock /></div>
            <h3>Easy Order Tracking</h3>
            <p>Track your order using your unique order token.</p>
          </div>
        </div>
      </section>

      <section className="steps-section" id="how-it-works">
        <div className="section-heading">
          <span className="section-tag">SIMPLE PROCESS</span>
          <h2>How Smart Xerox Works</h2>
          <p>Get your documents printed in four easy steps.</p>
        </div>

        <div className="steps-grid">
          {[
            { icon: Upload, title: 'Upload Documents', text: 'Select and upload your PDF files.' },
            { icon: Settings, title: 'Choose Settings', text: 'Customize printing preferences for each file.' },
            { icon: CheckCircle, title: 'Get Your Token', text: 'Place your order and receive a unique token.' },
            { icon: Printer, title: 'Collect Prints', text: 'Visit the shop and collect your documents.' }
          ].map((step, index) => (
            <div className="step-card" key={step.title}>
              <div className="step-number">0{index + 1}</div>
              <div className="step-icon"><step.icon size={28} /></div>
              <h3>{step.title}</h3>
              <p>{step.text}</p>
            </div>
          ))}
        </div>

        <div className="steps-action">
          <Link to="/upload" className="primary-btn">
            Start Your Print Order <ArrowRight size={18} />
          </Link>
        </div>
      </section>

      <section className="contact-section" id="contact">
        <div>
          <span className="section-tag">GET IN TOUCH</span>
          <h2>Need Help With Your Print Order?</h2>
          <p>Contact our Xerox centre for assistance.</p>
        </div>
        <div className="contact-details">
          <p><Phone size={18} /> Contact number: Add shop number</p>
          <p><MapPin size={18} /> Shop address: Add shop address</p>
        </div>
      </section>

      <footer className="footer">
        <div className="brand footer-brand">
          <Printer size={22} />
          <span>Smart<span className="brand-highlight">Xerox</span></span>
        </div>
        <p>© {new Date().getFullYear()} Smart Xerox. All rights reserved.</p>
      </footer>
    </div>
  );
}
