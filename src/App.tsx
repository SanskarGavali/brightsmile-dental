import { useEffect, useState } from 'react';
import type { FormEvent } from 'react';
import {
  ArrowRight,
  CalendarDays,
  CheckCircle2,
  ChevronRight,
  Clock,
  Heart,
  MapPin,
  Menu,
  Phone,
  ShieldCheck,
  Smile,
  Sparkles,
  X,
} from 'lucide-react';
import {
  BrowserRouter,
  Link,
  NavLink,
  Route,
  Routes,
  useLocation,
} from 'react-router-dom';
import './App.css';

// Demo clinic details. Replace these with the real clinic's details before launch.
const clinic = {
  name: 'BrightSmile Dental',
  phone: '(512) 555-0148',
  phoneLink: '+15125550148',
  email: 'hello@brightsmile.example',
  address: 'Austin, Texas, USA',
  hours: 'Monday–Friday, 8:00 AM–5:00 PM',
};

const services = [
  {
    icon: Smile,
    title: 'General Dentistry',
    description:
      'Everyday dental care designed to help keep your smile healthy and strong.',
  },
  {
    icon: Sparkles,
    title: 'Teeth Whitening',
    description:
      'Professional whitening options for a brighter-looking smile.',
  },
  {
    icon: ShieldCheck,
    title: 'Dental Implants',
    description:
      'Explore modern tooth-replacement options with a personalised care plan.',
  },
  {
    icon: Heart,
    title: 'Cosmetic Dentistry',
    description:
      'Thoughtful treatments designed to help you feel confident about your smile.',
  },
  {
    icon: CheckCircle2,
    title: 'Preventive Care',
    description:
      'Routine exams and cleanings that support long-term oral health.',
  },
  {
    icon: Smile,
    title: 'Emergency Dentistry',
    description:
      'Information and guidance for urgent dental concerns.',
  },
];

function CustomCursor() {
  useEffect(() => {
    const finePointer = window.matchMedia('(pointer: fine)').matches;
    const reducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches;

    if (!finePointer || reducedMotion) return;

    const root = document.documentElement;

    const handleMouseMove = (event: MouseEvent) => {
      root.style.setProperty('--cursor-x', `${event.clientX}px`);
      root.style.setProperty('--cursor-y', `${event.clientY}px`);
      root.classList.add('custom-cursor-active');
    };

    const handleMouseDown = () => root.classList.add('cursor-click');
    const handleMouseUp = () => root.classList.remove('cursor-click');
    const handleWindowBlur = () => root.classList.remove('cursor-click');

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mousedown', handleMouseDown);
    window.addEventListener('mouseup', handleMouseUp);
    window.addEventListener('blur', handleWindowBlur);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mousedown', handleMouseDown);
      window.removeEventListener('mouseup', handleMouseUp);
      window.removeEventListener('blur', handleWindowBlur);
      root.classList.remove('custom-cursor-active', 'cursor-click');
    };
  }, []);

  return (
    <>
      <div className="custom-cursor-glow" aria-hidden="true" />
      <div className="custom-cursor-dot" aria-hidden="true" />
    </>
  );
}

function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [pathname]);

  return null;
}

function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="header">
      <div className="topbar">
        <div className="container topbar-inner">
          <span><MapPin size={14} /> Austin, Texas</span>
          <span><Clock size={14} /> Mon–Fri: 8:00 AM–5:00 PM</span>
          <a href={`tel:${clinic.phoneLink}`}><Phone size={14} /> {clinic.phone}</a>
        </div>
      </div>

      <div className="container nav-wrap">
        <Link to="/" className="brand" onClick={closeMenu}>
          <span className="brand-mark"><Smile size={25} /></span>
          <span>BrightSmile<span className="brand-light"> Dental</span></span>
        </Link>

        <button
          className="menu-toggle"
          type="button"
          onClick={() => setMenuOpen((current) => !current)}
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={menuOpen}
          aria-controls="primary-navigation"
        >
          {menuOpen ? <X /> : <Menu />}
        </button>

        <nav
          id="primary-navigation"
          className={menuOpen ? 'nav-links nav-open' : 'nav-links'}
          aria-label="Main navigation"
        >
          <NavLink to="/" end onClick={closeMenu}>Home</NavLink>
          <NavLink to="/about" onClick={closeMenu}>About</NavLink>
          <NavLink to="/services" onClick={closeMenu}>Services</NavLink>
          <NavLink to="/contact" onClick={closeMenu}>Contact</NavLink>
          <Link to="/contact" className="button button-primary nav-cta" onClick={closeMenu}>
            Book an Appointment <ArrowRight size={16} />
          </Link>
        </nav>
      </div>
    </header>
  );
}

function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-grid">
        <div>
          <Link to="/" className="brand footer-brand">
            <span className="brand-mark"><Smile size={24} /></span>
            <span>BrightSmile<span className="brand-light"> Dental</span></span>
          </Link>
          <p>Thoughtful dental care for brighter, healthier smiles.</p>
          <div className="socials" aria-label="Social media placeholders">
            <span aria-label="Instagram">IG</span>
            <span aria-label="Facebook">f</span>
          </div>
        </div>

        <div>
          <h4>Explore</h4>
          <Link to="/">Home</Link>
          <Link to="/about">About Us</Link>
          <Link to="/services">Our Services</Link>
          <Link to="/contact">Contact</Link>
        </div>

        <div>
          <h4>Get in touch</h4>
          <p><MapPin size={16} /> {clinic.address}</p>
          <p><Phone size={16} /> <a href={`tel:${clinic.phoneLink}`}>{clinic.phone}</a></p>
          <p><Clock size={16} /> Mon–Fri, 8 AM–5 PM</p>
        </div>
      </div>

      <div className="footer-bottom">
        <div className="container footer-bottom-inner">
          <span>© {new Date().getFullYear()} {clinic.name}. Concept website.</span>
          <span>Website concept by <strong>NYTEREA</strong></span>
        </div>
      </div>
    </footer>
  );
}

function SectionHeading({
  eyebrow,
  title,
  text,
}: {
  eyebrow: string;
  title: string;
  text?: string;
}) {
  return (
    <div className="section-heading">
      <span className="eyebrow">{eyebrow}</span>
      <h2>{title}</h2>
      {text ? <p>{text}</p> : null}
    </div>
  );
}

function PageHero({
  eyebrow,
  title,
  text,
}: {
  eyebrow: string;
  title: string;
  text: string;
}) {
  return (
    <section className="page-hero">
      <div className="container">
        <span className="eyebrow">{eyebrow}</span>
        <h1>{title}</h1>
        <p>{text}</p>
      </div>
    </section>
  );
}

function ServiceCard({ service }: { service: (typeof services)[number] }) {
  const Icon = service.icon;

  return (
    <article className="service-card">
      <span className="service-icon"><Icon size={25} /></span>
      <h3>{service.title}</h3>
      <p>{service.description}</p>
      <Link to="/contact" className="text-link">
        Ask about this service <ChevronRight size={16} />
      </Link>
    </article>
  );
}

function Home() {
  return (
    <>
      <section className="hero">
        <div className="container hero-grid">
          <div className="hero-copy">
            <span className="eyebrow"><span className="eyebrow-dot" /> A little care goes a long way</span>
            <h1>A healthier smile starts <em>right here.</em></h1>
            <p className="hero-text">
              Comfortable, thoughtful dental care for you and your family.
              Because every smile deserves to feel its best.
            </p>
            <div className="hero-actions">
              <Link to="/contact" className="button button-primary">Schedule a Visit <ArrowRight size={17} /></Link>
              <Link to="/services" className="button button-outline">Explore Services</Link>
            </div>
            <div className="hero-note">
              <span className="note-icon"><Heart size={17} /></span>
              <span>Friendly care. Clear guidance. Healthier smiles.</span>
            </div>
          </div>

          <div className="hero-visual">
            <img
              src="https://images.unsplash.com/photo-1606811971618-4486d14f3f99?auto=format&fit=crop&w=1100&q=85"
              alt="Modern dental clinic treatment room"
            />
            <div className="floating-card">
              <span className="floating-icon"><Smile size={22} /></span>
              <div><strong>Your smile matters</strong><small>Care that puts you first</small></div>
            </div>
            <div className="hero-shape" />
          </div>
        </div>
      </section>

      <section className="trust-strip">
        <div className="container trust-grid">
          <div><ShieldCheck /><span><strong>Patient-first care</strong><small>Your comfort comes first</small></span></div>
          <div><Heart /><span><strong>Personal attention</strong><small>Care tailored to you</small></span></div>
          <div><Sparkles /><span><strong>Modern approach</strong><small>Thoughtful dental solutions</small></span></div>
        </div>
      </section>

      <section className="section container">
        <SectionHeading
          eyebrow="What we offer"
          title="Care for every kind of smile"
          text="From routine checkups to smile-enhancing treatments, find the care that fits your needs."
        />
        <div className="service-grid">
          {services.slice(0, 3).map((service) => <ServiceCard key={service.title} service={service} />)}
        </div>
        <div className="center-action">
          <Link to="/services" className="button button-outline">View All Services <ArrowRight size={16} /></Link>
        </div>
      </section>

      <section className="about-band">
        <div className="container about-band-grid">
          <div className="about-image">
            <img
              src="https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&w=1000&q=85"
              alt="Bright, welcoming dental clinic interior"
              loading="lazy"
            />
          </div>
          <div className="about-band-copy">
            <span className="eyebrow">A better dental experience</span>
            <h2>Care that feels a little more <em>personal.</em></h2>
            <p>
              We believe a great dental visit begins with listening. Our approach
              is built around clear communication, a welcoming environment and care
              that respects your needs.
            </p>
            <Link to="/about" className="button button-primary">Get to Know Us <ArrowRight size={16} /></Link>
          </div>
        </div>
      </section>

      <section className="cta-section container">
        <div>
          <span className="eyebrow">Your next step starts here</span>
          <h2>Ready to make room for a healthier smile?</h2>
          <p>Get in touch with our team to discuss your dental care needs.</p>
        </div>
        <Link to="/contact" className="button button-light">Request an Appointment <ArrowRight size={16} /></Link>
      </section>
    </>
  );
}

function About() {
  return (
    <>
      <PageHero
        eyebrow="Get to know us"
        title="A dental experience built around you."
        text="We want every patient to feel heard, comfortable and confident about their care."
      />
      <section className="section container about-page-grid">
        <div className="about-page-image">
          <img
            src="https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&w=1100&q=85"
            alt="Welcoming modern dental clinic"
            loading="lazy"
          />
        </div>
        <div>
          <span className="eyebrow">Our philosophy</span>
          <h2>Good care begins with a good conversation.</h2>
          <p>
            At BrightSmile Dental, our concept is simple: listen carefully,
            explain clearly and make each visit as comfortable as possible.
          </p>
          <p>
            We believe patients should understand their options and feel
            supported when making decisions about their oral health.
          </p>
          <div className="value-list">
            <div><CheckCircle2 /> Clear explanations and guidance</div>
            <div><CheckCircle2 /> A welcoming, respectful environment</div>
            <div><CheckCircle2 /> Care plans shaped around individual needs</div>
          </div>
        </div>
      </section>
      <section className="soft-section">
        <div className="container">
          <SectionHeading eyebrow="What matters to us" title="The values behind every visit" />
          <div className="service-grid">
            <article className="service-card"><span className="service-icon"><Heart /></span><h3>Compassion</h3><p>We treat every person with patience, kindness and respect.</p></article>
            <article className="service-card"><span className="service-icon"><ShieldCheck /></span><h3>Trust</h3><p>We believe in honest conversations and clear treatment information.</p></article>
            <article className="service-card"><span className="service-icon"><Sparkles /></span><h3>Comfort</h3><p>We aim to create a calm environment where patients feel at ease.</p></article>
          </div>
        </div>
      </section>
      <section className="cta-section container">
        <div><span className="eyebrow">We'd love to meet you</span><h2>Let's talk about your smile.</h2></div>
        <Link to="/contact" className="button button-light">Contact Our Team <ArrowRight size={16} /></Link>
      </section>
    </>
  );
}

function Services() {
  return (
    <>
      <PageHero
        eyebrow="Our services"
        title="Thoughtful care for every smile."
        text="Explore a range of dental services designed around prevention, comfort and confidence."
      />
      <section className="section container">
        <div className="service-grid service-grid-full">
          {services.map((service) => <ServiceCard key={service.title} service={service} />)}
        </div>
        <div className="info-banner">
          <div>
            <CalendarDays size={28} />
            <div><h3>Not sure what you need?</h3><p>Reach out and tell us what's on your mind. We'll help you understand the next step.</p></div>
          </div>
          <Link to="/contact" className="button button-primary">Talk to Our Team <ArrowRight size={16} /></Link>
        </div>
      </section>
    </>
  );
}

function Contact() {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitted(true);
  }

  return (
    <>
      <PageHero
        eyebrow="Get in touch"
        title="Let's make your next visit easy."
        text="Have a question or want to request an appointment? Send us a message."
      />
      <section className="section container contact-grid">
        <div className="contact-details">
          <span className="eyebrow">Contact information</span>
          <h2>We're here to help.</h2>
          <p>Reach out to our team. This concept uses fictional clinic details and a front-end-only form.</p>
          <div className="contact-item"><span><Phone /></span><div><small>Call us</small><strong><a href={`tel:${clinic.phoneLink}`}>{clinic.phone}</a></strong></div></div>
          <div className="contact-item"><span><MapPin /></span><div><small>Visit us</small><strong>{clinic.address}</strong></div></div>
          <div className="contact-item"><span><Clock /></span><div><small>Office hours</small><strong>{clinic.hours}</strong></div></div>
          <div className="map-placeholder">
            <MapPin size={30} />
            <strong>Austin, Texas</strong>
            <small>Fictional clinic location for this concept</small>
          </div>
        </div>

        <form className="contact-form" onSubmit={handleSubmit}>
          <h3>Request an appointment</h3>
          <p>Fill out the form to preview the appointment-request experience.</p>
          {submitted ? (
            <div className="success-message" role="status" aria-live="polite">
              <CheckCircle2 size={34} />
              <h3>Thank you!</h3>
              <p>This demo form worked locally. No message was sent and no appointment was booked.</p>
              <button type="button" className="button button-outline" onClick={() => setSubmitted(false)}>
                Send another request
              </button>
            </div>
          ) : (
            <>
              <label>Full name<input required name="name" autoComplete="name" placeholder="Your name" /></label>
              <label>Email address<input required type="email" name="email" autoComplete="email" placeholder="you@example.com" /></label>
              <label>Phone number<input name="phone" type="tel" autoComplete="tel" placeholder="(555) 000-0000" /></label>
              <label>
                What can we help with?
                <select name="reason" defaultValue="">
                  <option value="" disabled>Select a service</option>
                  {services.map((service) => <option key={service.title} value={service.title}>{service.title}</option>)}
                  <option value="General question">General question</option>
                </select>
              </label>
              <label>Message<textarea name="message" rows={4} placeholder="Tell us a little about what you need..." /></label>
              <button className="button button-primary form-submit" type="submit">Send Request <ArrowRight size={16} /></button>
              <small className="form-note">Concept demo only. Form submissions are not transmitted or stored.</small>
            </>
          )}
        </form>
      </section>
    </>
  );
}

function NotFound() {
  return (
    <section className="page-hero">
      <div className="container">
        <span className="eyebrow">404 · Page not found</span>
        <h1>Let's get you back on track.</h1>
        <p>The page you're looking for doesn't exist or may have moved.</p>
        <Link to="/" className="button button-primary">Back to Home <ArrowRight size={16} /></Link>
      </div>
    </section>
  );
}

function AppContent() {
  const { pathname } = useLocation();

  // Add real scroll-triggered reveals after each route renders.
  useEffect(() => {
    const revealTargets = document.querySelectorAll<HTMLElement>(
      '.section-heading, .service-card, .trust-grid > div, .about-band-grid > *, .about-page-grid > *, .value-list > div, .info-banner, .contact-details > *, .contact-form, .cta-section > *, .page-hero .container > *',
    );

    if (!('IntersectionObserver' in window)) {
      revealTargets.forEach((element) => element.classList.add('is-visible'));
      return;
    }

    const observer = new IntersectionObserver(
      (entries, currentObserver) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            currentObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -45px 0px' },
    );

    revealTargets.forEach((element, index) => {
      element.classList.add('reveal-on-scroll');
      element.style.setProperty('--reveal-delay', `${(index % 4) * 90}ms`);
      observer.observe(element);
    });

    return () => observer.disconnect();
  }, [pathname]);

  return (
    <>
      <CustomCursor />
      <ScrollToTop />
      <Header />
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/services" element={<Services />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
      <div className="nyterea-credit">Concept website crafted by <strong>NYTEREA</strong></div>
    </>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AppContent />
    </BrowserRouter>
  );
}
