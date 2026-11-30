import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation, Link } from 'react-router-dom';
import styles from './NavbarRedesigned.module.css';
import siteConfig from '../../data/global/site-config.json';

interface FormData {
  name: string;
  email: string;
  phone: string;
  company: string;
  projectDetails: string;
  budget: string;
  timeline: string;
  services: string;
}

const NavbarRedesigned: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [logoFirst, logoSecond] = (siteConfig.meta.shortName || 'CEC Nepal').split(' ');
  const [scrolled, setScrolled] = useState<boolean>(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState<boolean>(false);
  const [showBookingForm, setShowBookingForm] = useState<boolean>(false);
  const [showUpdatesDropdown, setShowUpdatesDropdown] = useState<boolean>(false);
  const [pendingSection, setPendingSection] = useState<string | null>(null);
  const [formData, setFormData] = useState<FormData>({
    name: '',
    email: '',
    phone: '',
    company: '',
    projectDetails: '',
    budget: '',
    timeline: '',
    services: ''
  });

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (location.pathname === '/' && pendingSection) {
      const timer = setTimeout(() => {
        const element = document.getElementById(pendingSection);
        if (element) {
          window.scrollTo({
            top: element.offsetTop - 200,
            behavior: 'smooth'
          });
        }
        setPendingSection(null);
      }, 300);
      return () => clearTimeout(timer);
    }
  }, [location.pathname, pendingSection]);

  const scrollToSection = (id: string) => {
    setMobileMenuOpen(false);
    setShowUpdatesDropdown(false);
    if (location.pathname !== '/') {
      setPendingSection(id);
      navigate('/');
    } else {
      const element = document.getElementById(id);
      if (element) {
        window.scrollTo({
          top: element.offsetTop - 200,
          behavior: 'smooth'
        });
      }
    }
  };

  const handleFormChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleFormSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
    setFormData({
      name: '',
      email: '',
      phone: '',
      company: '',
      projectDetails: '',
      budget: '',
      timeline: '',
      services: ''
    });
    setShowBookingForm(false);
    alert('Thank you! We will contact you soon.');
  };

  return (
    <>
      {/* Top Utility Bar */}
      <div className={styles.topBar}>
        <div className={styles.topContainer}>
          <div className={styles.taglineSection}>
            <i className="fas fa-leaf"></i>
            <p className={styles.tagline}>{siteConfig.meta.tagline}</p>
          </div>
        </div>
      </div>

      {/* Main Navigation Bar */}
      <nav className={`${styles.navbar} ${scrolled ? styles.scrolled : ''} ${mobileMenuOpen ? styles.mobileOpen : ''}`}>
        <div className={styles.container}>
          {/* Logo */}
          <div className={styles.logoSection}>
            <button
              className={styles.logo}
              onClick={() => {
                navigate('/');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              aria-label={`${siteConfig.meta.shortName} Home`}
            >
              <img src={siteConfig.assets.logoUrl} alt={siteConfig.assets.logoAlt} className={styles.logoImage} />
              <span className={styles.logoText}>
                {logoFirst}<span className={styles.logoHighlight}>{logoSecond}</span>
              </span>
            </button>
          </div>

          {/* Center Navigation Links */}
          <div className={`${styles.navCenter} ${mobileMenuOpen ? styles.active : ''}`}>
            <button 
              className={styles.navLink}
              onClick={() => scrollToSection('about')}
            >
              About
            </button>
            <button 
              className={styles.navLink}
              onClick={() => scrollToSection('services')}
            >
              Services
            </button>
            <button 
              className={styles.navLink}
              onClick={() => scrollToSection('projects')}
            >
              Projects
            </button>
            <Link 
              to="/team"
              className={styles.navLink}
              onClick={() => {
                setMobileMenuOpen(false);
                setShowUpdatesDropdown(false);
              }}
            >
              Team
            </Link>
            <Link 
              to="/careers"
              className={styles.navLink}
              onClick={() => {
                setMobileMenuOpen(false);
                setShowUpdatesDropdown(false);
              }}
            >
              Careers
            </Link>
            <Link 
              to="/news"
              className={styles.navLink}
              onClick={() => {
                setMobileMenuOpen(false);
                setShowUpdatesDropdown(false);
              }}
            >
              News
            </Link>

            {/* Updates Dropdown */}
            <div 
              className={styles.dropdownContainer}
              onMouseEnter={() => {
                if (window.innerWidth > 768) setShowUpdatesDropdown(true);
              }}
              onMouseLeave={() => {
                if (window.innerWidth > 768) setShowUpdatesDropdown(false);
              }}
            >
              <button 
                className={styles.navLink} 
                onClick={(e) => {
                  e.preventDefault();
                  setShowUpdatesDropdown(!showUpdatesDropdown);
                }}
              >
                Updates
                <i className={`fas fa-chevron-down ${styles.dropdownIcon} ${showUpdatesDropdown ? styles.rotateIcon : ''}`}></i>
              </button>
              <div className={`${styles.dropdownMenu} ${showUpdatesDropdown ? styles.visible : ''}`}>
                <Link 
                  to="/gallery" 
                  className={styles.dropdownItem}
                  onClick={() => {
                    setMobileMenuOpen(false);
                    setShowUpdatesDropdown(false);
                  }}
                >
                  <i className="fas fa-image"></i>
                  <span>Gallery</span>
                </Link>
                <Link 
                  to="/downloads" 
                  className={styles.dropdownItem}
                  onClick={() => {
                    setMobileMenuOpen(false);
                    setShowUpdatesDropdown(false);
                  }}
                >
                  <i className="fas fa-download"></i>
                  <span>Downloads</span>
                </Link>
              </div>
            </div>

            <button 
              className={styles.navLink}
              onClick={() => scrollToSection('contact')}
            >
              Contact
            </button>

            {/* Mobile-only CTA Button inside menu */}
            <button 
              className={styles.mobileRegisterBtn}
              onClick={() => scrollToSection('contact')}
            >
              Contact Us
              <i className="fas fa-arrow-right"></i>
            </button>
          </div>

          {/* Right CTA */}
          <button 
            className={styles.registerBtn}
            onClick={() => scrollToSection('contact')}
          >
            Contact Us
            <i className="fas fa-arrow-right"></i>
          </button>

          {/* Mobile Hamburger Menu */}
          <button
            className={`${styles.hamburger} ${mobileMenuOpen ? styles.active : ''}`}
            onClick={() => {
              setMobileMenuOpen(!mobileMenuOpen);
              if (mobileMenuOpen) {
                setShowUpdatesDropdown(false); // Reset dropdown when closing menu
              }
            }}
            aria-label="Toggle menu"
          >
            <span className={styles.hamburgerLine}></span>
            <span className={styles.hamburgerLine}></span>
            <span className={styles.hamburgerLine}></span>
          </button>
        </div>
      </nav>

      {/* Booking Form Modal */}
      {showBookingForm && (
        <div 
          className={styles.modalOverlay} 
          onClick={() => setShowBookingForm(false)}
        >
          <div 
            className={styles.modalContent} 
            onClick={(e) => e.stopPropagation()}
          >
            <button 
              className={styles.closeBtn} 
              onClick={() => setShowBookingForm(false)}
              aria-label="Close form"
            >
              <i className="fas fa-times"></i>
            </button>
            
            <div className={styles.modalHeader}>
              <h2>Book Your Free Consultation</h2>
              <p>Tell us about your project and we'll get back to you within 24 hours</p>
            </div>

            <form onSubmit={handleFormSubmit} className={styles.form}>
              <input
                type="text"
                name="name"
                placeholder="Full Name"
                required
                value={formData.name}
                onChange={handleFormChange}
              />
              <input
                type="email"
                name="email"
                placeholder="Email Address"
                required
                value={formData.email}
                onChange={handleFormChange}
              />

              <input
                type="tel"
                name="phone"
                placeholder="Phone Number"
                required
                value={formData.phone}
                onChange={handleFormChange}
              />
              <input
                type="text"
                name="company"
                placeholder="Company/Organization"
                value={formData.company}
                onChange={handleFormChange}
              />

              <textarea
                name="projectDetails"
                placeholder="Tell us about your project..."
                rows={4}
                required
                value={formData.projectDetails}
                onChange={handleFormChange}
              ></textarea>

              <select
                name="budget"
                value={formData.budget}
                onChange={handleFormChange}
              >
                <option value="">Select Budget Range</option>
                <option value="under-10k">Under $10K</option>
                <option value="10k-50k">$10K - $50K</option>
                <option value="50k-100k">$50K - $100K</option>
                <option value="above-100k">Above $100K</option>
              </select>

              <select
                name="timeline"
                value={formData.timeline}
                onChange={handleFormChange}
              >
                <option value="">Project Timeline</option>
                <option value="urgent">Urgent (1-3 months)</option>
                <option value="3-6months">3-6 months</option>
                <option value="6-12months">6-12 months</option>
                <option value="flexible">Flexible</option>
              </select>

              <select
                name="services"
                value={formData.services}
                onChange={handleFormChange}
              >
                <option value="">Services Interested In</option>
                <option value="hydropower">Hydropower</option>
                <option value="solar">Solar Energy</option>
                <option value="wind">Wind Energy</option>
                <option value="infrastructure">Infrastructure</option>
                <option value="environment">Environment</option>
                <option value="consulting">Consulting</option>
              </select>

              <button type="submit" className={styles.submitBtn}>
                Schedule Free Consultation
                <i className="fas fa-arrow-right"></i>
              </button>
            </form>
          </div>
        </div>
      )}
    </>
  );
};

export default NavbarRedesigned;
