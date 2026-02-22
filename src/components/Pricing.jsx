import React from 'react';
import { pricingPlans } from '../mockData';
import { Check } from 'lucide-react';

const Pricing = () => {
  return (
    <section id="contact" style={{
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
            Transparent Pricing
          </h2>
          <p className="body-lg" style={{
            fontSize: 'clamp(16px, 2vw, 18px)'
          }}>
            Choose the perfect plan for your business needs. All plans include our core services
          </p>
        </div>

        <div className="card-grid-3">
          {pricingPlans.map((plan) => (
            <div 
              key={plan.id} 
              className="feature-card hover-lift" 
              style={{
                position: 'relative',
                border: plan.popular ? '2px solid var(--accent-primary)' : '1px solid var(--border-subtle)',
                display: 'flex',
                flexDirection: 'column'
              }}
            >
              {plan.popular && (
                <div style={{
                  position: 'absolute',
                  top: '-12px',
                  left: '50%',
                  transform: 'translateX(-50%)',
                  background: 'var(--accent-primary)',
                  color: 'var(--bg-primary)',
                  padding: '6px 20px',
                  borderRadius: '20px',
                  fontSize: '12px',
                  fontWeight: 700,
                  textTransform: 'uppercase',
                  letterSpacing: '0.5px'
                }}>
                  Most Popular
                </div>
              )}

              <div style={{ marginBottom: '24px' }}>
                <h3 className="h2" style={{ marginBottom: '8px' }}>
                  {plan.name}
                </h3>
                <p className="body-sm" style={{ color: 'var(--text-muted)' }}>
                  {plan.description}
                </p>
              </div>

              <div style={{ marginBottom: '32px' }}>
                <div style={{
                  display: 'flex',
                  alignItems: 'baseline',
                  gap: '8px'
                }}>
                  <span style={{
                    fontSize: '48px',
                    fontWeight: 700,
                    color: 'var(--accent-primary)',
                    lineHeight: 1
                  }}>
                    {plan.price === 'Custom' ? plan.price : `$${plan.price}`}
                  </span>
                  {plan.price !== 'Custom' && (
                    <span className="body-sm" style={{ color: 'var(--text-muted)' }}>
                      /{plan.period}
                    </span>
                  )}
                </div>
              </div>

              <div style={{ flex: 1, marginBottom: '32px' }}>
                {plan.features.map((feature, idx) => (
                  <div key={idx} style={{
                    display: 'flex',
                    alignItems: 'flex-start',
                    gap: '12px',
                    marginBottom: '16px'
                  }}>
                    <div style={{
                      width: '24px',
                      height: '24px',
                      borderRadius: '50%',
                      background: 'var(--accent-bg)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      flexShrink: 0,
                      marginTop: '2px'
                    }}>
                      <Check size={14} color="var(--accent-primary)" strokeWidth={3} />
                    </div>
                    <span className="body-md">
                      {feature}
                    </span>
                  </div>
                ))}
              </div>

              <button className={plan.popular ? "btn-primary" : "btn-secondary"} style={{
                width: '100%'
              }}>
                {plan.price === 'Custom' ? 'Contact Us' : 'Get Started'}
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Pricing;