import React from 'react';
import { portfolio } from '../mockData';
import { ArrowRight } from 'lucide-react';

const Portfolio = () => {
  return (
    <section id="portfolio" style={{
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
            Success Stories
          </h2>
          <p className="body-lg" style={{
            fontSize: 'clamp(16px, 2vw, 18px)'
          }}>
            Real results for real clients. See how we've helped businesses transform their digital presence
          </p>
        </div>

        <div className="card-grid" style={{
          gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
          gap: '32px'
        }}>
          {portfolio.map((project) => (
            <div key={project.id} className="feature-card hover-lift" style={{
              padding: 0,
              overflow: 'hidden'
            }}>
              <div style={{
                width: '100%',
                height: '240px',
                background: `linear-gradient(rgba(0,0,0,0.3), rgba(0,0,0,0.5)), url(${project.image}?w=600&h=400&fit=crop&q=80)`,
                backgroundSize: 'cover',
                backgroundPosition: 'center',
                position: 'relative'
              }}>
                <div style={{
                  position: 'absolute',
                  top: '16px',
                  right: '16px',
                  background: 'var(--accent-primary)',
                  color: 'var(--bg-primary)',
                  padding: '6px 12px',
                  borderRadius: '8px',
                  fontSize: '12px',
                  fontWeight: 600
                }}>
                  {project.category}
                </div>
              </div>
              
              <div style={{ padding: '32px' }}>
                <h3 className="h3" style={{ marginBottom: '12px' }}>
                  {project.title}
                </h3>
                
                <p className="body-md" style={{
                  marginBottom: '16px',
                  lineHeight: 1.7
                }}>
                  {project.description}
                </p>

                <div style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  paddingTop: '16px',
                  borderTop: '1px solid var(--border-subtle)'
                }}>
                  <span style={{
                    fontSize: '18px',
                    fontWeight: 600,
                    color: 'var(--accent-primary)'
                  }}>
                    {project.results}
                  </span>
                  <ArrowRight size={20} style={{ color: 'var(--text-muted)' }} />
                </div>
              </div>
            </div>
          ))}
        </div>

        <div style={{
          textAlign: 'center',
          marginTop: '64px'
        }}>
          <button className="btn-primary">
            View All Projects
          </button>
        </div>
      </div>
    </section>
  );
};

export default Portfolio;