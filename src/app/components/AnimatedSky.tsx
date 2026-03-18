import { useEffect, useState, useMemo, useRef } from 'react';

export function AnimatedSky() {
  const [scrollProgress, setScrollProgress] = useState(0);
  const rafRef = useRef<number>();

  useEffect(() => {
    const handleScroll = () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      rafRef.current = requestAnimationFrame(() => {
        const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
        const progress = window.scrollY / totalHeight;
        setScrollProgress(Math.min(progress, 1));
      });
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => {
      window.removeEventListener('scroll', handleScroll);
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, []);

  // Calculate sun position (starts low, rises to top)
  const sunBottom = 10 + scrollProgress * 70; // Moves from 10% to 80% from bottom
  
  // Helper function to interpolate between hex colors
  const interpolateColor = (color1: string, color2: string, factor: number) => {
    const c1 = parseInt(color1.slice(1), 16);
    const c2 = parseInt(color2.slice(1), 16);
    
    const r1 = (c1 >> 16) & 0xff;
    const g1 = (c1 >> 8) & 0xff;
    const b1 = c1 & 0xff;
    
    const r2 = (c2 >> 16) & 0xff;
    const g2 = (c2 >> 8) & 0xff;
    const b2 = c2 & 0xff;
    
    const r = Math.round(r1 + (r2 - r1) * factor);
    const g = Math.round(g1 + (g2 - g1) * factor);
    const b = Math.round(b1 + (b2 - b1) * factor);
    
    return `#${((r << 16) | (g << 8) | b).toString(16).padStart(6, '0')}`;
  };

  // Smooth, gradual color interpolation
  const getSkyColors = () => {
    // Create smooth transitions through multiple color stops
    const stops = [
      { pos: 0, colors: ['#0f172a', '#1e293b', '#334155'] },      // Deep night blue
      { pos: 0.2, colors: ['#1e3a8a', '#2563eb', '#3b82f6'] },    // Dark blue
      { pos: 0.4, colors: ['#1d4ed8', '#60a5fa', '#93c5fd'] },    // Medium blue
      { pos: 0.55, colors: ['#3b82f6', '#fb923c', '#fde047'] },   // Blue to orange (sunrise)
      { pos: 0.7, colors: ['#f59e0b', '#fb923c', '#fde68a'] },    // Orange/yellow
      { pos: 0.85, colors: ['#ea580c', '#f97316', '#fb923c'] },   // Deep orange
      { pos: 1, colors: ['#dc2626', '#f97316', '#c084fc'] },      // Red/purple sunset
    ];

    // Find the two stops to interpolate between
    let lowerStop = stops[0];
    let upperStop = stops[1];
    
    for (let i = 0; i < stops.length - 1; i++) {
      if (scrollProgress >= stops[i].pos && scrollProgress <= stops[i + 1].pos) {
        lowerStop = stops[i];
        upperStop = stops[i + 1];
        break;
      }
    }

    // Calculate interpolation factor between the two stops
    const range = upperStop.pos - lowerStop.pos;
    const factor = range > 0 ? (scrollProgress - lowerStop.pos) / range : 0;

    // Smoothly interpolate between the color stops
    const topColor = interpolateColor(lowerStop.colors[0], upperStop.colors[0], factor);
    const middleColor = interpolateColor(lowerStop.colors[1], upperStop.colors[1], factor);
    const bottomColor = interpolateColor(lowerStop.colors[2], upperStop.colors[2], factor);

    return {
      top: topColor,
      middle: middleColor,
      bottom: bottomColor,
    };
  };

  const skyColors = getSkyColors();

  // Sun color changes - more realistic yellow to orange
  const getSunGradient = () => {
    if (scrollProgress < 0.3) {
      return 'from-yellow-100 via-yellow-200 to-yellow-300';
    } else if (scrollProgress < 0.5) {
      return 'from-yellow-200 via-yellow-300 to-orange-300';
    } else if (scrollProgress < 0.7) {
      return 'from-yellow-300 via-orange-300 to-orange-400';
    } else {
      return 'from-orange-300 via-orange-400 to-red-400';
    }
  };

  // Sun core glow
  const getSunCoreGlow = () => {
    if (scrollProgress < 0.3) {
      return 'from-white via-yellow-100 to-yellow-200';
    } else if (scrollProgress < 0.6) {
      return 'from-yellow-50 via-yellow-200 to-orange-200';
    } else {
      return 'from-yellow-100 via-orange-200 to-orange-300';
    }
  };

  // Generate stable star field using seeded pseudo-random numbers
  const stars = useMemo(() => {
    const rand = (seed: number) => {
      const x = Math.sin(seed * 127.1 + 311.7) * 43758.5453;
      return x - Math.floor(x);
    };

    return Array.from({ length: 220 }, (_, i) => {
      const r = (offset: number) => rand(i * 17 + offset);

      // Size distribution: power-law weighted toward tiny stars
      const sizeRoll = r(0);
      let size: number, glowPx: number, animType: string;
      if (sizeRoll < 0.52) {
        // Faint background stars — no real twinkle
        size = 0.6 + r(1) * 0.5;
        glowPx = 0;
        animType = 'twinkle-faint';
      } else if (sizeRoll < 0.80) {
        // Average stars — gentle twinkle
        size = 1.0 + r(1) * 0.7;
        glowPx = 1.5;
        animType = 'twinkle-soft';
      } else if (sizeRoll < 0.94) {
        // Brighter stars — moderate twinkle with slight scintillation
        size = 1.8 + r(1) * 0.8;
        glowPx = 3;
        animType = 'twinkle-medium';
      } else {
        // Prominent stars — slow deep twinkle with noticeable glow
        size = 2.8 + r(1) * 1.4;
        glowPx = 6;
        animType = 'twinkle-bright';
      }

      // Stellar color temperature variation
      const colorRoll = r(2);
      let color: string, glowColor: string;
      if (colorRoll < 0.50) {
        color = '#ffffff';       glowColor = '255,255,255';  // white
      } else if (colorRoll < 0.68) {
        color = '#c8dcff';       glowColor = '180,210,255';  // blue-white (type A/B)
      } else if (colorRoll < 0.82) {
        color = '#fff8e8';       glowColor = '255,245,210';  // warm white (type F/G)
      } else if (colorRoll < 0.92) {
        color = '#ffddb0';       glowColor = '255,200,140';  // orange (type K)
      } else {
        color = '#e8eaff';       glowColor = '200,210,255';  // pale blue-violet
      }

      // Natural-looking scatter: separate seeds for x and y
      const x = r(6) * 100;
      const y = r(7) * 72;

      // Duration varies widely so stars don't sync up
      const duration = 1.8 + r(4) * 6.0;
      const delay    = r(5) * 12.0;

      return { x, y, size, color, glowColor, glowPx, animType, duration, delay };
    });
  }, []);

  return (
    <div className="fixed inset-0 -z-10 overflow-hidden">
      {/* Sky gradient background with smooth transitions */}
      <div
        className="absolute inset-0 transition-all duration-500 ease-out"
        style={{
          background: `linear-gradient(to bottom, ${skyColors.top}, ${skyColors.middle}, ${skyColors.bottom})`,
        }}
      />

      {/* Stars — fade out as sun rises */}
      <div
        className="absolute inset-0"
        style={{ opacity: Math.max(0, 1 - scrollProgress * 2.5), transition: 'opacity 1s' }}
      >
        {stars.map((star, i) => (
          <div
            key={i}
            className="absolute rounded-full"
            style={{
              left: `${star.x}%`,
              top: `${star.y}%`,
              width: `${star.size}px`,
              height: `${star.size}px`,
              backgroundColor: star.color,
              boxShadow: star.glowPx > 0
                ? `0 0 ${star.glowPx}px rgba(${star.glowColor},0.9), 0 0 ${star.glowPx * 2.5}px rgba(${star.glowColor},0.35)`
                : 'none',
              animation: `${star.animType} ${star.duration}s ease-in-out infinite`,
              animationDelay: `${star.delay}s`,
            }}
          />
        ))}
      </div>

      {/* Clouds */}
      <div className="absolute inset-0 transition-opacity duration-1000" style={{ opacity: 0.4 + scrollProgress * 0.3 }}>
        {[...Array(8)].map((_, i) => {
          const xPos = -10 + (i * 15) % 120;
          const yPos = 15 + (i * 7) % 50;
          const width = 200 + (i * 30) % 250;
          const height = 70 + (i * 15) % 100;
          
          return (
            <div
              key={i}
              className="absolute bg-white/20 rounded-full blur-2xl transition-all duration-1000"
              style={{
                width: `${width}px`,
                height: `${height}px`,
                left: `${xPos}%`,
                top: `${yPos}%`,
                transform: `translateX(${scrollProgress * 50 - 25}px)`,
              }}
            />
          );
        })}
      </div>

      {/* The Sun - More Realistic */}
      <div
        className="absolute left-1/2 transform -translate-x-1/2"
        style={{ bottom: `${sunBottom}%` }}
      >
        {/* Outer glow - largest radius */}
        <div
          className={`absolute inset-0 rounded-full bg-gradient-radial from-yellow-200/40 via-orange-200/20 to-transparent blur-3xl`}
          style={{ 
            width: '400px',
            height: '400px',
            left: '50%',
            top: '50%',
            transform: 'translate(-50%, -50%)',
            opacity: 0.6 + scrollProgress * 0.3,
          }}
        />
        
        {/* Mid glow */}
        <div
          className={`absolute inset-0 rounded-full bg-gradient-radial from-yellow-100/60 via-orange-100/30 to-transparent blur-2xl`}
          style={{ 
            width: '280px',
            height: '280px',
            left: '50%',
            top: '50%',
            transform: 'translate(-50%, -50%)',
            opacity: 0.7 + scrollProgress * 0.2,
          }}
        />

        {/* Inner glow */}
        <div
          className={`absolute inset-0 rounded-full bg-gradient-to-br ${getSunGradient()} blur-xl`}
          style={{ 
            width: '180px',
            height: '180px',
            left: '50%',
            top: '50%',
            transform: 'translate(-50%, -50%)',
            opacity: 0.8,
          }}
        />
        
        {/* Sun core */}
        <div
          className="relative rounded-full shadow-2xl"
          style={{ 
            width: '140px',
            height: '140px',
          }}
        >
          {/* Core gradient */}
          <div className={`absolute inset-0 rounded-full bg-gradient-to-br ${getSunCoreGlow()}`} />
          
          {/* Bright center */}
          <div 
            className="absolute inset-0 rounded-full bg-gradient-radial from-white/90 via-yellow-50/50 to-transparent"
            style={{
              width: '60%',
              height: '60%',
              left: '20%',
              top: '20%',
            }}
          />

          {/* Sun rays */}
          {[...Array(16)].map((_, i) => (
            <div
              key={i}
              className="absolute top-1/2 left-1/2 origin-center"
              style={{
                width: '3px',
                height: `${120 + (i % 3) * 20}px`,
                background: `linear-gradient(to top, transparent, ${
                  scrollProgress < 0.5 ? 'rgba(254, 243, 199, 0.6)' : 'rgba(253, 186, 116, 0.6)'
                }, transparent)`,
                transform: `translate(-50%, -50%) rotate(${i * 22.5}deg)`,
                opacity: 0.5 + scrollProgress * 0.3,
                filter: 'blur(2px)',
              }}
            />
          ))}
        </div>
      </div>

      {/* Light beams from sun */}
      <div
        className="absolute left-1/2 transform -translate-x-1/2 pointer-events-none"
        style={{ 
          bottom: `${sunBottom}%`,
          opacity: 0.3 + scrollProgress * 0.4,
        }}
      >
        {[...Array(8)].map((_, i) => (
          <div
            key={i}
            className="absolute"
            style={{
              width: '2px',
              height: '600px',
              background: `linear-gradient(to bottom, ${
                scrollProgress < 0.5 
                  ? 'rgba(254, 240, 138, 0.4)' 
                  : 'rgba(251, 146, 60, 0.4)'
              }, transparent)`,
              transform: `translate(-50%, -100%) rotate(${i * 45 - 90}deg)`,
              transformOrigin: 'bottom center',
              left: '50%',
              top: '0',
              filter: 'blur(8px)',
            }}
          />
        ))}
      </div>

      {/* Horizon glow */}
      <div 
        className="absolute bottom-0 left-0 right-0 h-1/3 transition-all duration-1000"
        style={{ 
          background: `linear-gradient(to bottom, transparent, ${
            scrollProgress < 0.3 ? 'rgba(147, 197, 253, 0.2)' :
            scrollProgress < 0.6 ? 'rgba(251, 191, 36, 0.25)' :
            'rgba(251, 146, 60, 0.3)'
          })`,
          opacity: scrollProgress * 0.6,
        }}
      />

      {/* CSS for star twinkle animations */}
      <style>{`
        /* Faint background stars — barely perceptible flicker */
        @keyframes twinkle-faint {
          0%, 100% { opacity: 0.25; }
          50%       { opacity: 0.55; }
        }

        /* Average stars — gentle, smooth pulse */
        @keyframes twinkle-soft {
          0%, 100% { opacity: 0.55; transform: scale(1);    }
          45%       { opacity: 0.20; transform: scale(0.95); }
          70%       { opacity: 0.90; transform: scale(1.08); }
        }

        /* Brighter stars — visible scintillation */
        @keyframes twinkle-medium {
          0%,  100% { opacity: 0.75; transform: scale(1);    }
          20%        { opacity: 1.00; transform: scale(1.12); }
          50%        { opacity: 0.30; transform: scale(0.88); }
          80%        { opacity: 0.95; transform: scale(1.05); }
        }

        /* Prominent stars — deep, slow shimmer with brief brightening */
        @keyframes twinkle-bright {
          0%,  100% { opacity: 0.85; transform: scale(1);    filter: blur(0px);    }
          15%        { opacity: 1.00; transform: scale(1.18); filter: blur(0.3px);  }
          40%        { opacity: 0.35; transform: scale(0.82); filter: blur(0.5px);  }
          65%        { opacity: 0.90; transform: scale(1.10); filter: blur(0px);    }
          85%        { opacity: 0.60; transform: scale(0.92); filter: blur(0.2px);  }
        }
      `}</style>
    </div>
  );
}