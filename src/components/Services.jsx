import React from 'react';
import { services } from '../mockData';
import { TrendingUp, Users, Code, Check } from 'lucide-react';

const Services = () => {
  const iconMap = {
    TrendingUp,
    Users,
    Code
  };

  return (
    <section id="services" style={{
      padding: '120px 24px',
      background: 'var(--bg-secondary)'
    }}>
      <div className="container">
        <div style={{
          maxWidth: '800px',
          margin: '0 auto',
          textAlign: 'center',
          marginBottom: '80px'
        }}>
          <h2 className="display-md" style={{
            marginBottom: '24px',
            fontSize: 'clamp(32px, 5vw, 48px)'
          }}>
            Our Services
          </h2>
          <p className="body-lg" style={{
            fontSize: 'clamp(16px, 2vw, 18px)'
          }}>
            Comprehensive digital solutions tailored to elevate your brand and drive measurable results
          </p>
        </div>

        <div className="card-grid-3">
          {services.map((service) => {
            const Icon = iconMap[service.icon];
            return (
              <div key={service.id} className="feature-card hover-lift">
                <div style={{
                  width: '72px',
                  height: '72px',
                  background: 'var(--accent-bg)',
                  borderRadius: '16px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  marginBottom: '24px',
                  color: 'var(--accent-primary)'
                }}>
                  <Icon size={36} />
                </div>
                
                <h3 className="h2" style={{ marginBottom: '16px' }}>
                  {service.title}
                </h3>
                
                <p className="body-md" style={{
                  marginBottom: '24px',
                  lineHeight: 1.7
                }}>
                  {service.description}
                </p>

                <div style={{ marginTop: 'auto' }}>
                  {service.features.map((feature, idx) => (
                    <div key={idx} style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '12px',
                      marginBottom: '12px'
                    }}>
                      <div style={{
                        width: '20px',
                        height: '20px',
                        borderRadius: '50%',
                        background: 'var(--accent-bg)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        flexShrink: 0
                      }}>
                        <Check size={12} color="var(--accent-primary)" strokeWidth={3} />
                      </div>
                      <span className="body-sm" style={{ color: 'var(--text-secondary)' }}>
                        {feature}
                      </span>
                    </div>
                  ))}
                </div>

                <button className="btn-primary" style={{
                  marginTop: '32px',
                  width: '100%'
                }}>
                  Learn More
                </button>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Services;