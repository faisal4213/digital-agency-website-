import React from 'react';
import { team } from '../mockData';
import { Linkedin, Twitter } from 'lucide-react';

const Team = () => {
  return (
    <section id="team" style={{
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
            Meet Our Team
          </h2>
          <p className="body-lg" style={{
            fontSize: 'clamp(16px, 2vw, 18px)'
          }}>
            Talented individuals passionate about delivering exceptional digital experiences
          </p>
        </div>

        <div className="card-grid" style={{
          gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
          gap: '32px'
        }}>
          {team.map((member) => (
            <div key={member.id} className="feature-card hover-lift" style={{
              padding: 0,
              overflow: 'hidden',
              textAlign: 'center'
            }}>
              <div style={{
                width: '100%',
                height: '320px',
                background: `url(${member.image}?w=400&h=500&fit=crop&q=80)`,
                backgroundSize: 'cover',
                backgroundPosition: 'center',
                position: 'relative'
              }} />
              
              <div style={{ padding: '32px' }}>
                <h3 className="h3" style={{ marginBottom: '8px' }}>
                  {member.name}
                </h3>
                
                <div style={{
                  color: 'var(--accent-primary)',
                  fontSize: '14px',
                  fontWeight: 600,
                  marginBottom: '12px'
                }}>
                  {member.role}
                </div>
                
                <p className="body-sm" style={{
                  marginBottom: '24px',
                  color: 'var(--text-muted)'
                }}>
                  {member.bio}
                </p>

                <div style={{
                  display: 'flex',
                  gap: '12px',
                  justifyContent: 'center'
                }}>
                  <button className="footer-social-link">
                    <Linkedin size={18} />
                  </button>
                  <button className="footer-social-link">
                    <Twitter size={18} />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Team;