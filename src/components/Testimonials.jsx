import React from 'react';
import { testimonials } from '../mockData';
import { Star, Quote } from 'lucide-react';

const Testimonials = () => {
  return (
    <section id="testimonials" style={{
      padding: '120px 24px',
      background: 'var(--bg-primary)'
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
            Client Testimonials
          </h2>
          <p className="body-lg" style={{
            fontSize: 'clamp(16px, 2vw, 18px)'
          }}>
            Don't just take our word for it - hear what our clients have to say
          </p>
        </div>

        <div className="card-grid-3">
          {testimonials.map((testimonial) => (
            <div key={testimonial.id} className="feature-card" style={{
              display: 'flex',
              flexDirection: 'column'
            }}>
              <div style={{
                color: 'var(--accent-primary)',
                marginBottom: '24px'
              }}>
                <Quote size={40} />
              </div>

              <div style={{
                display: 'flex',
                gap: '4px',
                marginBottom: '24px'
              }}>
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star 
                    key={i} 
                    size={20} 
                    fill="var(--accent-primary)" 
                    color="var(--accent-primary)"
                  />
                ))}
              </div>

              <p className="body-md" style={{
                marginBottom: '32px',
                lineHeight: 1.8,
                flex: 1
              }}>
                "{testimonial.content}"
              </p>

              <div style={{
                display: 'flex',
                alignItems: 'center',
                gap: '16px',
                paddingTop: '24px',
                borderTop: '1px solid var(--border-subtle)'
              }}>
                <div style={{
                  width: '56px',
                  height: '56px',
                  borderRadius: '50%',
                  background: `url(${testimonial.image}?w=100&h=100&fit=crop&q=80)`,
                  backgroundSize: 'cover',
                  backgroundPosition: 'center',
                  flexShrink: 0
                }} />
                <div>
                  <div style={{
                    fontWeight: 600,
                    color: 'var(--text-primary)',
                    marginBottom: '4px'
                  }}>
                    {testimonial.name}
                  </div>
                  <div className="body-sm" style={{
                    color: 'var(--text-muted)'
                  }}>
                    {testimonial.role}, {testimonial.company}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;