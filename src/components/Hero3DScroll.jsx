import React, { useEffect, useRef, useState } from 'react';

const Hero3DScroll = () => {
  const containerRef = useRef(null);
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      if (!containerRef.current) return;
      
      const scrollTop = window.scrollY;
      const maxScroll = containerRef.current.offsetHeight - window.innerHeight;
      const progress = Math.min(scrollTop / maxScroll, 1);
      setScrollProgress(progress);
    };

    window.addEventListener('scroll', handleScroll);
    handleScroll();

    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Calculate transforms based on scroll
  const centerSphereScale = 1 + scrollProgress * 2;
  const centerSphereRotate = scrollProgress * 360;
  
  const ring1Rotate = scrollProgress * 360;
  const ring2Rotate = scrollProgress * -270;
  const ring3Rotate = scrollProgress * 180;
  
  const device1TranslateY = Math.sin(scrollProgress * Math.PI) * 100;
  const device2TranslateY = Math.cos(scrollProgress * Math.PI) * 100;
  
  const particleOpacity = 0.3 + scrollProgress * 0.7;

  return (
    <div 
      ref={containerRef} 
      style={{ height: '300vh', position: 'relative' }}
    >
      <div style={{ 
        position: 'sticky', 
        top: 0, 
        height: '100vh',
        overflow: 'hidden',
        background: 'linear-gradient(180deg, rgba(17, 17, 19, 1) 0%, rgba(26, 28, 30, 1) 100%)',
        perspective: '1000px'
      }}>
        {/* 3D Scene Container */}
        <div style={{
          position: 'absolute',
          top: '50%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
          width: '100%',
          height: '100%',
          transformStyle: 'preserve-3d'
        }}>
          {/* Animated Rings */}
          <div style={{
            position: 'absolute',
            top: '50%',
            left: '50%',
            transform: `translate(-50%, -50%) rotateX(${ring1Rotate}deg) rotateY(${ring1Rotate}deg) scale(${1 + scrollProgress})`,
            transformStyle: 'preserve-3d',
            transition: 'transform 0.1s linear'
          }}>
            <div style={{
              width: '400px',
              height: '400px',
              border: '3px solid rgba(218, 255, 1, 0.6)',
              borderRadius: '50%',
              boxShadow: '0 0 40px rgba(218, 255, 1, 0.4), inset 0 0 40px rgba(218, 255, 1, 0.2)'
            }} />
          </div>

          <div style={{
            position: 'absolute',
            top: '50%',
            left: '50%',
            transform: `translate(-50%, -50%) rotateX(${ring2Rotate}deg) rotateZ(${ring2Rotate}deg) scale(${1 + scrollProgress * 0.8})`,
            transformStyle: 'preserve-3d',
            transition: 'transform 0.1s linear'
          }}>
            <div style={{
              width: '350px',
              height: '350px',
              border: '2px solid rgba(218, 255, 1, 0.4)',
              borderRadius: '50%',
              boxShadow: '0 0 30px rgba(218, 255, 1, 0.3)'
            }} />
          </div>

          <div style={{
            position: 'absolute',
            top: '50%',
            left: '50%',
            transform: `translate(-50%, -50%) rotateY(${ring3Rotate}deg) rotateZ(${ring3Rotate * 0.5}deg) scale(${1 + scrollProgress * 0.6})`,
            transformStyle: 'preserve-3d',
            transition: 'transform 0.1s linear'
          }}>
            <div style={{
              width: '300px',
              height: '300px',
              border: '2px solid rgba(218, 255, 1, 0.3)',
              borderRadius: '50%',
              boxShadow: '0 0 20px rgba(218, 255, 1, 0.2)'
            }} />
          </div>

          {/* Center Sphere */}
          <div style={{
            position: 'absolute',
            top: '50%',
            left: '50%',
            transform: `translate(-50%, -50%) rotateY(${centerSphereRotate}deg) rotateX(${centerSphereRotate * 0.5}deg) scale(${centerSphereScale})`,
            width: '120px',
            height: '120px',
            background: 'radial-gradient(circle at 30% 30%, rgba(218, 255, 1, 0.8), rgba(26, 28, 30, 0.9))',
            borderRadius: '50%',
            boxShadow: `0 0 60px rgba(218, 255, 1, ${0.3 + scrollProgress * 0.5}), inset 0 0 40px rgba(218, 255, 1, 0.3)`,
            border: '2px solid rgba(218, 255, 1, 0.6)',
            transition: 'transform 0.1s linear'
          }}>
            <div style={{
              position: 'absolute',
              top: '50%',
              left: '50%',
              transform: 'translate(-50%, -50%)',
              width: '80%',
              height: '80%',
              background: 'radial-gradient(circle at 40% 40%, rgba(255, 255, 255, 0.3), transparent)',
              borderRadius: '50%'
            }} />
          </div>

          {/* Floating Devices */}
          <div style={{
            position: 'absolute',
            top: `${30 + device1TranslateY}px`,
            left: '20%',
            transform: `rotateY(${scrollProgress * 180}deg) rotateX(${scrollProgress * 90}deg) translateZ(${scrollProgress * 100}px)`,
            transformStyle: 'preserve-3d',
            transition: 'transform 0.1s linear'
          }}>
            <div style={{
              width: '160px',
              height: '120px',
              background: 'linear-gradient(135deg, rgba(26, 28, 30, 0.9), rgba(38, 40, 42, 0.9))',
              borderRadius: '12px',
              border: '2px solid rgba(218, 255, 1, 0.3)',
              boxShadow: '0 10px 40px rgba(0, 0, 0, 0.5)',
              position: 'relative',
              overflow: 'hidden'
            }}>
              <div style={{
                position: 'absolute',
                top: '10px',
                left: '10px',
                right: '10px',
                bottom: '10px',
                background: `linear-gradient(135deg, rgba(218, 255, 1, ${0.1 + scrollProgress * 0.3}), rgba(218, 255, 1, ${0.05 + scrollProgress * 0.15}))`,
                borderRadius: '6px',
                boxShadow: 'inset 0 0 20px rgba(218, 255, 1, 0.2)'
              }} />
            </div>
          </div>

          <div style={{
            position: 'absolute',
            top: `${60 + device2TranslateY}px`,
            right: '20%',
            transform: `rotateY(${scrollProgress * -180}deg) rotateX(${scrollProgress * -90}deg) translateZ(${scrollProgress * 80}px)`,
            transformStyle: 'preserve-3d',
            transition: 'transform 0.1s linear'
          }}>
            <div style={{
              width: '140px',
              height: '100px',
              background: 'linear-gradient(135deg, rgba(26, 28, 30, 0.9), rgba(38, 40, 42, 0.9))',
              borderRadius: '12px',
              border: '2px solid rgba(218, 255, 1, 0.3)',
              boxShadow: '0 10px 40px rgba(0, 0, 0, 0.5)',
              position: 'relative',
              overflow: 'hidden'
            }}>
              <div style={{
                position: 'absolute',
                top: '10px',
                left: '10px',
                right: '10px',
                bottom: '10px',
                background: `linear-gradient(135deg, rgba(218, 255, 1, ${0.1 + scrollProgress * 0.3}), rgba(218, 255, 1, ${0.05 + scrollProgress * 0.15}))`,
                borderRadius: '6px',
                boxShadow: 'inset 0 0 20px rgba(218, 255, 1, 0.2)'
              }} />
            </div>
          </div>

          {/* Floating Social Icons */}
          {[0, 1, 2, 3].map((index) => {
            const angle = (index / 4) * Math.PI * 2;
            const radius = 250 + scrollProgress * 100;
            const x = Math.cos(angle + scrollProgress * Math.PI * 2) * radius;
            const y = Math.sin(angle + scrollProgress * Math.PI * 2) * radius;
            
            return (
              <div
                key={index}
                style={{
                  position: 'absolute',
                  top: '50%',
                  left: '50%',
                  transform: `translate(calc(-50% + ${x}px), calc(-50% + ${y}px)) scale(${0.5 + scrollProgress * 0.5})`,
                  width: '40px',
                  height: '40px',
                  background: 'radial-gradient(circle, rgba(218, 255, 1, 0.8), rgba(218, 255, 1, 0.3))',
                  borderRadius: '50%',
                  boxShadow: `0 0 30px rgba(218, 255, 1, ${particleOpacity})`,
                  transition: 'transform 0.1s linear'
                }}
              />
            );
          })}

          {/* Particle Grid */}
          {Array.from({ length: 30 }).map((_, index) => {
            const x = (index % 6) * 120 - 300;
            const y = Math.floor(index / 6) * 120 - 300;
            const delay = index * 0.1;
            const floatDistance = Math.sin((scrollProgress * Math.PI * 2) + delay) * 20;
            
            return (
              <div
                key={`particle-${index}`}
                style={{
                  position: 'absolute',
                  top: '50%',
                  left: '50%',
                  transform: `translate(calc(-50% + ${x}px), calc(-50% + ${y + floatDistance}px)) scale(${scrollProgress})`,
                  width: '4px',
                  height: '4px',
                  background: `rgba(218, 255, 1, ${particleOpacity * 0.5})`,
                  borderRadius: '50%',
                  boxShadow: `0 0 10px rgba(218, 255, 1, ${particleOpacity * 0.5})`,
                  opacity: scrollProgress,
                  transition: 'transform 0.1s linear, opacity 0.3s ease'
                }}
              />
            );
          })}
        </div>

        {/* Text Overlay */}
        <div style={{
          position: 'absolute',
          top: '50%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
          textAlign: 'center',
          zIndex: 10,
          color: 'white',
          width: '90%',
          maxWidth: '1000px',
          pointerEvents: 'none'
        }}>
          <h1 className="display-lg" style={{
            fontSize: 'clamp(36px, 6vw, 60px)',
            fontWeight: 700,
            marginBottom: '24px',
            textShadow: '0 4px 20px rgba(0, 0, 0, 0.8)',
            letterSpacing: '-0.02em',
            opacity: 1 - scrollProgress * 0.5
          }}>
            Amplifying Your Digital Presence
          </h1>
          <p className="body-lg" style={{
            fontSize: 'clamp(16px, 2vw, 20px)',
            marginBottom: '40px',
            textShadow: '0 2px 10px rgba(0, 0, 0, 0.8)',
            color: 'rgba(255, 255, 255, 0.9)',
            opacity: 1 - scrollProgress * 0.7
          }}>
            Transform your brand with innovative digital marketing, social media, and web development
          </p>
          <div style={{ 
            display: 'flex', 
            gap: '16px', 
            justifyContent: 'center', 
            flexWrap: 'wrap',
            opacity: 1 - scrollProgress * 0.8,
            pointerEvents: 'auto'
          }}>
            <button className="btn-primary">
              Get Started
            </button>
            <button className="btn-secondary">
              View Our Work
            </button>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div style={{
          position: 'absolute',
          bottom: '40px',
          left: '50%',
          transform: 'translateX(-50%)',
          opacity: 1 - scrollProgress * 2,
          transition: 'opacity 0.3s ease'
        }}>
          <div style={{
            width: '2px',
            height: '40px',
            background: 'linear-gradient(to bottom, transparent, var(--accent-primary))',
            margin: '0 auto',
            animation: 'scroll-indicator 2s ease-in-out infinite'
          }} />
          <style>{`
            @keyframes scroll-indicator {
              0%, 100% { transform: translateY(0); opacity: 0.3; }
              50% { transform: translateY(10px); opacity: 1; }
            }
          `}</style>
        </div>
      </div>
    </div>
  );
};

export default Hero3DScroll;