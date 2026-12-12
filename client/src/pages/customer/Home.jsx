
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
  MapPin,
  Zap,
  Star,
  FileCheck2
} from 'lucide-react';

export default function Home() {
  const services = [
    {
      icon: FileText,
      title: 'Document Printing',
      text: 'Print assignments, notes, forms and important documents.',
      color: 'blue'
    },
    {
      icon: Printer,
      title: 'B&W and Colour',
      text: 'Choose black and white or colour printing as required.',
      color: 'purple'
    },
    {
      icon: Settings,
      title: 'Custom Print Settings',
      text: 'Select paper size, copies, pages per sheet and more.',
      color: 'green'
    },
    {
      icon: Clock,
      title: 'Easy Order Tracking',
      text: 'Track your order using your unique order token.',
      color: 'orange'
    }
  ];

  const steps = [
    {
      icon: Upload,
      title: 'Upload Documents',
      text: 'Select and upload your PDF files.'
    },
    {
      icon: Settings,
      title: 'Choose Settings',
      text: 'Customize printing preferences for each file.'
    },
    {
      icon: CheckCircle,
      title: 'Get Your Token',
      text: 'Place your order and receive a unique token.'
    },
    {
      icon: Printer,
      title: 'Collect Prints',
      text: 'Visit the shop and collect your documents.'
    }
  ];

  return (
    <div className="home-page">
      <section className="hero" id="home">
        <div className="hero-content">
          <div className="hero-tag">
            <Zap size={16} />
            YOUR DIGITAL PRINTING PARTNER
          </div>

          <h1>
            Your Documents.
            <br />
            <span>Printed with Ease.</span>
          </h1>

          <p>
            Skip the waiting and WhatsApp hassle. Upload your documents
            online, choose your print settings, and collect your prints
            from your nearby Xerox centre.
          </p>

          <div className="hero-buttons">
            <Link to="/upload" className="primary-btn">
              Place an Order <ArrowRight size={18} />
            </Link>

            <a href="#how-it-works" className="secondary-btn">
              Explore How It Works
            </a>
          </div>

          <div className="hero-features">
            <span><CheckCircle size={17} /> Simple Upload</span>
            <span><CheckCircle size={17} /> Flexible Settings</span>
            <span><CheckCircle size={17} /> Easy Collection</span>
          </div>

          <div className="hero-trust">
            <div className="trust-icon">
              <ShieldCheck size={21} />
            </div>
            <div>
              <strong>Convenient. Simple. Reliable.</strong>
              <small>Your printing order, made easier.</small>
            </div>
          </div>
        </div>

        <div className="hero-visual">
          <div className="hero-glow" />

          <div className="printer-card">
            <div className="printer-card-heading">
              <div>
                <small>SMART XEROX</small>
                <strong>Print Dashboard</strong>
              </div>
              <span className="printer-live">
                <i /> Online
              </span>
            </div>

            <div className="printer-main">
              <div className="printer-circle">
                <Printer size={54} />
              </div>
              <h3>Ready to Print</h3>
              <p>Your documents are just a few clicks away.</p>
            </div>

            <div className="printer-document">
              <div className="printer-document-icon">
                <FileText size={23} />
              </div>
              <div>
                <strong>Assignment.pdf</strong>
                <small>PDF document</small>
              </div>
              <FileCheck2 className="document-check" size={20} />
            </div>

            <div className="printer-progress">
              <div>
                <span>Order experience</span>
                <strong>Easy</strong>
              </div>
              <div className="progress-track">
                <span />
              </div>
            </div>
          </div>

          <div className="floating-icon upload-float">
            <Upload size={24} />
          </div>

          <div className="floating-icon check-float">
            <ShieldCheck size={25} />
          </div>

          <div className="floating-note">
            <div className="floating-note-icon">
              <CheckCircle size={18} />
            </div>
            <div>
              <strong>Order ready!</strong>
              <small>Simple collection process</small>
            </div>
          </div>
        </div>
      </section>

      <section className="home-benefits">
        <div>
          <div className="benefit-icon"><Upload size={20} /></div>
          <span><strong>Upload Online</strong><small>No WhatsApp hassle</small></span>
        </div>
        <div>
          <div className="benefit-icon"><Settings size={20} /></div>
          <span><strong>Your Settings</strong><small>Choose how to print</small></span>
        </div>
        <div>
          <div className="benefit-icon"><FileCheck2 size={20} /></div>
          <span><strong>Unique Token</strong><small>Easy order identification</small></span>
        </div>
        <div>
          <div className="benefit-icon"><Printer size={20} /></div>
          <span><strong>Collect Prints</strong><small>At the Xerox centre</small></span>
        </div>
      </section>

      <section className="services-section" id="services">
        <div className="section-heading">
          <span className="section-tag">WHAT WE OFFER</span>
          <h2>Printing Made Simple</h2>
          <p>Everything you need for a smooth and convenient printing experience.</p>
        </div>

        <div className="service-grid">
          {services.map((service) => {
            const Icon = service.icon;

            return (
              <div className="service-card" key={service.title}>
                <div className={`service-icon ${service.color}`}>
                  <Icon size={25} />
                </div>
                <h3>{service.title}</h3>
                <p>{service.text}</p>
                <div className="service-card-line" />
              </div>
            );
          })}
        </div>
      </section>

      <section className="steps-section" id="how-it-works">
        <div className="section-heading">
          <span className="section-tag">FOUR EASY STEPS</span>
          <h2>How Smart Xerox Works</h2>
          <p>From document upload to print collection, the process is simple.</p>
        </div>

        <div className="steps-grid">
          {steps.map((step, index) => {
            const Icon = step.icon;

            return (
              <div className="step-card" key={step.title}>
                <div className="step-number">0{index + 1}</div>
                <div className="step-icon">
                  <Icon size={27} />
                </div>
                <h3>{step.title}</h3>
                <p>{step.text}</p>
              </div>
            );
          })}
        </div>

        <div className="steps-action">
          <Link to="/upload" className="primary-btn">
            Start Your Print Order <ArrowRight size={18} />
          </Link>
        </div>
      </section>

      <section className="home-cta">
        <div className="cta-icon">
          <Printer size={30} />
        </div>
        <div className="cta-content">
          <span>READY TO GET STARTED?</span>
          <h2>Your Prints Are Just a Click Away.</h2>
          <p>Upload your documents and place your print order online.</p>
        </div>
        <Link to="/upload" className="cta-button">
          Print Now <ArrowRight size={18} />
        </Link>
      </section>

      <section className="contact-section" id="contact">
        <div className="contact-intro">
          <span className="section-tag">WE'RE HERE TO HELP</span>
          <h2>Need Help With Your Print Order?</h2>
          <p>Have a question? Get in touch with our Xerox centre.</p>
        </div>

        <div className="contact-details">
          <p><Phone size={19} /> Contact number: Add shop number</p>
          <p><MapPin size={19} /> Shop address: Add shop address</p>
        </div>
      </section>

      <footer className="footer">
        <div className="footer-main">
          <div className="brand footer-brand">
            <span className="footer-brand-icon"><Printer size={23} /></span>
            <span>Smart<span className="brand-highlight">Xerox</span></span>
          </div>
          <p>Making everyday printing easier, one order at a time.</p>
        </div>

        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} Smart Xerox. All rights reserved.</span>
          <a href="#home">Back to top ↑</a>
        </div>
      </footer>
    </div>
  );
}
