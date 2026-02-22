import React from 'react';
import { agencyInfo, stats } from '../mockData';
import { Zap, Target, Award, Users } from 'lucide-react';

const About = () => {
  const icons = [Zap, Target, Award, Users];

  return (
    <section id="about" style={{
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
            Who We Are
          </h2>
          <p className="body-lg" style={{
            fontSize: 'clamp(16px, 2vw, 18px)',
            lineHeight: 1.8
          }}>
            {agencyInfo.description} With over a decade of experience, we've helped 200+ brands 
            achieve remarkable digital growth through data-driven strategies and creative excellence.
          </p>
        </div>

        <div className="card-grid" style={{
          gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
          gap: '32px',
          marginBottom: '80px'
        }}>
          {stats.map((stat, index) => {
            const Icon = icons[index];
            return (
              <div key={index} className="feature-card" style={{
                textAlign: 'center',
                padding: '48px 24px'
              }}>
                <div style={{
                  width: '64px',
                  height: '64px',
                  background: 'var(--accent-bg)',
                  borderRadius: '16px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  margin: '0 auto 24px',
                  color: 'var(--accent-primary)'
                }}>
                  <Icon size={32} />
                </div>
                <div style={{
                  fontSize: '40px',
                  fontWeight: 700,
                  color: 'var(--accent-primary)',
                  marginBottom: '8px'
                }}>
                  {stat.value}
                </div>
                <div style={{
                  fontSize: '16px',
                  color: 'var(--text-muted)',
                  fontWeight: 500
                }}>
                  {stat.label}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default About;