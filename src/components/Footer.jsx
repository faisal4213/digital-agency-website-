import React from 'react';
import { agencyInfo } from '../mockData';
import { Linkedin, Twitter, Instagram, Facebook, Mail, Phone } from 'lucide-react';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const footerLinks = {
    services: [
      { name: 'Digital Marketing', href: '#services' },
      { name: 'Social Media', href: '#services' },
      { name: 'Web Development', href: '#services' },
      { name: 'SEO Services', href: '#services' }
    ],
    company: [
      { name: 'About Us', href: '#about' },
      { name: 'Our Team', href: '#team' },
      { name: 'Portfolio', href: '#portfolio' },
      { name: 'Pricing', href: '#pricing' }
    ],
    resources: [
      { name: 'Blog', href: '#' },
      { name: 'Case Studies', href: '#portfolio' },
      { name: 'Contact', href: '#contact' },
      { name: 'Support', href: '#contact' }
    ]
  };

  return (
    <footer className="footer">
      <div className="footer-grid">
        <div>
          <div style={{
            fontSize: '28px',
            fontWeight: 700,
            marginBottom: '16px'
          }}>
            <span style={{ color: 'var(--accent-primary)' }}>Pulse</span> Digital
          </div>
          <p className="body-md" style={{
            marginBottom: '24px',
            maxWidth: '320px',
            color: 'var(--text-muted)'
          }}>
            {agencyInfo.tagline}
          </p>
          <div style={{ display: 'flex', gap: '12px', marginBottom: '32px' }}>
            <button className="footer-social-link">
              <Linkedin size={18} />
            </button>
            <button className="footer-social-link">
              <Twitter size={18} />
            </button>
            <button className="footer-social-link">
              <Instagram size={18} />
            </button>
            <button className="footer-social-link">
              <Facebook size={18} />
            </button>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            <div style={{
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              color: 'var(--text-muted)',
              fontSize: '14px'
            }}>
              <Mail size={16} />
              {agencyInfo.email}
            </div>
            <div style={{
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              color: 'var(--text-muted)',
              fontSize: '14px'
            }}>
              <Phone size={16} />
              {agencyInfo.phone}
            </div>
          </div>
        </div>

        <div>
          <h4 style={{
            fontSize: '16px',
            fontWeight: 600,
            marginBottom: '24px',
            color: 'var(--text-primary)'
          }}>
            Services
          </h4>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            {footerLinks.services.map((link) => (
              <a
                key={link.name}
                href={link.href}
                style={{
                  color: 'var(--text-muted)',
                  textDecoration: 'none',
                  fontSize: '14px',
                  transition: 'color 0.2s ease'
                }}
                onMouseEnter={(e) => e.target.style.color = 'var(--accent-primary)'}
                onMouseLeave={(e) => e.target.style.color = 'var(--text-muted)'}
              >
                {link.name}
              </a>
            ))}
          </div>
        </div>

        <div>
          <h4 style={{
            fontSize: '16px',
            fontWeight: 600,
            marginBottom: '24px',
            color: 'var(--text-primary)'
          }}>
            Company
          </h4>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            {footerLinks.company.map((link) => (
              <a
                key={link.name}
                href={link.href}
                style={{
                  color: 'var(--text-muted)',
                  textDecoration: 'none',
                  fontSize: '14px',
                  transition: 'color 0.2s ease'
                }}
                onMouseEnter={(e) => e.target.style.color = 'var(--accent-primary)'}
                onMouseLeave={(e) => e.target.style.color = 'var(--text-muted)'}
              >
                {link.name}
              </a>
            ))}
          </div>
        </div>

        <div>
          <h4 style={{
            fontSize: '16px',
            fontWeight: 600,
            marginBottom: '24px',
            color: 'var(--text-primary)'
          }}>
            Resources
          </h4>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            {footerLinks.resources.map((link) => (
              <a
                key={link.name}
                href={link.href}
                style={{
                  color: 'var(--text-muted)',
                  textDecoration: 'none',
                  fontSize: '14px',
                  transition: 'color 0.2s ease'
                }}
                onMouseEnter={(e) => e.target.style.color = 'var(--accent-primary)'}
                onMouseLeave={(e) => e.target.style.color = 'var(--text-muted)'}
              >
                {link.name}
              </a>
            ))}
          </div>
        </div>
      </div>

      <div style={{
        maxWidth: '1200px',
        margin: '64px auto 0',
        paddingTop: '32px',
        borderTop: '1px solid var(--border-subtle)',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        flexWrap: 'wrap',
        gap: '16px'
      }}>
        <div className="body-sm" style={{ color: 'var(--text-muted)' }}>
          © {currentYear} Pulse Digital Agency. All rights reserved.
        </div>
        <div style={{ display: 'flex', gap: '24px' }}>
          <a
            href="#"
            className="body-sm"
            style={{
              color: 'var(--text-muted)',
              textDecoration: 'none',
              transition: 'color 0.2s ease'
            }}
            onMouseEnter={(e) => e.target.style.color = 'var(--accent-primary)'}
            onMouseLeave={(e) => e.target.style.color = 'var(--text-muted)'}
          >
            Privacy Policy
          </a>
          <a
            href="#"
            className="body-sm"
            style={{
              color: 'var(--text-muted)',
              textDecoration: 'none',
              transition: 'color 0.2s ease'
            }}
            onMouseEnter={(e) => e.target.style.color = 'var(--accent-primary)'}
            onMouseLeave={(e) => e.target.style.color = 'var(--text-muted)'}
          >
            Terms of Service
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;