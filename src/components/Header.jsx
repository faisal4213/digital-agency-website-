import React, { useState, useEffect } from 'react';

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { href: '#about', label: 'About' },
    { href: '#services', label: 'Services' },
    { href: '#portfolio', label: 'Portfolio' },
    { href: '#pricing', label: 'Pricing' },
    { href: '#contact', label: 'Contact' }
  ];

  const handleNavClick = () => {
    setMobileMenuOpen(false);
  };

  return (
    <>
      <style>{`
        @media (max-width: 768px) {
          header {
            padding: 0 16px !important;
          }
        }
        @media (max-width: 480px) {
          header {
            padding: 0 12px !important;
          }
        }
      `}</style>
      
      <header style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        zIndex: 1000,
        background: isScrolled ? 'rgba(17, 17, 19, 0.95)' : 'transparent',
        backdropFilter: isScrolled ? 'blur(12px)' : 'none',
        borderBottom: isScrolled ? '1px solid rgba(63, 63, 63, 0.3)' : '1px solid transparent',
        transition: 'all 0.3s ease',
        padding: '0 24px'
      }}>
        <div style={{
          maxWidth: '1200px',
          margin: '0 auto',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          height: '80px',
          width: '100%'
        }}>
          {/* Logo */}
          <div style={{
            fontSize: 'clamp(18px, 5vw, 24px)',
            fontWeight: 700,
            color: 'var(--text-primary)',
            whiteSpace: 'nowrap'
          }}>
            <span style={{ color: 'var(--accent-primary)' }}>Pulse</span>
            <span style={{ display: 'none' }}> </span>
            <span style={{ display: 'none' }}>Digital</span>
            <span style={{ 
              display: 'inline',
              marginLeft: '4px'
            }}>Digital</span>
          </div>

          {/* Desktop Navigation */}
          <nav style={{
            display: 'flex',
            gap: 'clamp(20px, 3vw, 40px)',
            alignItems: 'center',
            '@media (maxWidth: 768px)': {
              display: 'none'
            }
          }} className="desktop-nav">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                style={{
                  color: 'var(--text-primary)',
                  textDecoration: 'none',
                  cursor: 'pointer',
                  transition: 'color 0.2s ease',
                  fontSize: 'clamp(14px, 1.5vw, 16px)',
                  whiteSpace: 'nowrap'
                }}
                onMouseEnter={(e) => (e.target.style.color = 'var(--accent-primary)')}
                onMouseLeave={(e) => (e.target.style.color = 'var(--text-primary)')}
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            style={{
              display: 'none',
              background: 'none',
              border: 'none',
              color: 'var(--text-primary)',
              fontSize: '24px',
              cursor: 'pointer',
              padding: '8px',
              '@media (maxWidth: 768px)': {
                display: 'block'
              },
              zIndex: 1001
            }}
            className="mobile-menu-btn"
            aria-label="Toggle menu"
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <line x1="3" y1="6" x2="21" y2="6" />
              <line x1="3" y1="12" x2="21" y2="12" />
              <line x1="3" y1="18" x2="21" y2="18" />
            </svg>
          </button>
        </div>

        {/* Mobile Navigation */}
        {mobileMenuOpen && (
          <nav style={{
            display: 'flex',
            flexDirection: 'column',
            gap: '16px',
            padding: '16px 0',
            borderTop: '1px solid rgba(63, 63, 63, 0.3)',
            animation: 'slideDown 0.3s ease'
          }}>
            <style>{`
              @keyframes slideDown {
                from {
                  opacity: 0;
                  transform: translateY(-10px);
                }
                to {
                  opacity: 1;
                  transform: translateY(0);
                }
              }
            `}</style>
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={handleNavClick}
                style={{
                  color: 'var(--text-primary)',
                  textDecoration: 'none',
                  cursor: 'pointer',
                  transition: 'color 0.2s ease',
                  fontSize: '16px',
                  padding: '8px 0'
                }}
                onMouseEnter={(e) => (e.target.style.color = 'var(--accent-primary)')}
                onMouseLeave={(e) => (e.target.style.color = 'var(--text-primary)')}
              >
                {link.label}
              </a>
            ))}
          </nav>
        )}

        {/* Mobile Menu Styles */}
        <style>{`
          @media (max-width: 768px) {
            .desktop-nav {
              display: none !important;
            }
            .mobile-menu-btn {
              display: block !important;
            }
          }
        `}</style>
      </header>
    </>
  );
};

export default Header;