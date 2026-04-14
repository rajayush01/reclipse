import { useEffect, useState } from 'react';

function ReclipseEntry() {
  const [showOverlay, setShowOverlay] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    console.log('ReclipseEntry component mounted');
    
    // Listen for zoom progress updates
    const handleZoomProgress = (event: any) => {
      const zoomProgress = event.detail?.progress || 0;
      console.log('Zoom progress:', zoomProgress);
      setProgress(zoomProgress);
      
      // Show overlay when zoom progress is above 70%
      if (zoomProgress > 0.7) {
        setShowOverlay(true);
      } else {
        setShowOverlay(false);
      }
    };

    window.addEventListener('zoom-progress-update', handleZoomProgress);
    
    return () => {
      window.removeEventListener('zoom-progress-update', handleZoomProgress);
    };
  }, []);

  useEffect(() => {
    console.log('Show overlay:', showOverlay, 'Progress:', progress);
  }, [showOverlay, progress]);

  const handleEnterClick = () => {
    console.log('Enter Reclipse clicked');
    // Navigate to Reclipse website or trigger action
    window.open('/home', '_self');
    // Or you can add custom logic here
  };

  // Calculate opacity based on progress (fade in from 70% to 100%)
  const opacity = progress > 0.7 ? Math.min((progress - 0.7) / 0.3, 1) : 0;

  return (
    <div
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        pointerEvents: showOverlay ? 'auto' : 'none',
        zIndex: 200,
        opacity: opacity,
        transition: 'opacity 0.3s ease-out',
      }}
    >
      {/* Dark overlay background */}
      <div
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          background: 'radial-gradient(circle, rgba(0,0,0,0.6) 0%, rgba(0,0,0,0.85) 100%)',
          pointerEvents: 'none',
          backdropFilter: 'blur(0px)', // No blur to keep stars visible
        }}
      />

      {/* Content */}
      <div
        style={{
          position: 'relative',
          textAlign: 'center',
          zIndex: 1,
          padding: '20px',
        }}
      >
        {/* Main heading */}
        <h1
          style={{
            fontFamily: 'Tektur-Medium, monospace',
            fontSize: 'clamp(32px, 6vw, 64px)',
            color: '#ffffff',
            marginBottom: '16px',
            textShadow: '0 0 20px rgba(99, 102, 241, 0.5)',
            animation: 'fadeInScale 1s ease-out',
          }}
        >
          Entering the Realm of
        </h1>

        {/* Reclipse text with glow effect */}
        <h2
          style={{
            fontFamily: 'Tektur-Medium, monospace',
            fontSize: 'clamp(48px, 10vw, 96px)',
            background: 'linear-gradient(135deg, #6366f1 0%, #8b5cf6 50%, #ec4899 100%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text',
            marginBottom: '40px',
            filter: 'drop-shadow(0 0 40px rgba(139, 92, 246, 0.8))',
            animation: 'fadeInScale 1s ease-out 0.2s backwards',
          }}
        >
          RECLIPSE
        </h2>

        {/* Enter button */}
        <button
          onClick={handleEnterClick}
          style={{
            fontFamily: 'Tektur-Regular, monospace',
            fontSize: 'clamp(18px, 2.5vw, 24px)',
            padding: '16px 48px',
            background: 'linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%)',
            color: '#ffffff',
            border: '2px solid rgba(255, 255, 255, 0.3)',
            borderRadius: '50px',
            cursor: 'pointer',
            transition: 'all 0.3s ease',
            boxShadow: '0 0 30px rgba(139, 92, 246, 0.6)',
            animation: 'fadeInScale 1s ease-out 0.4s backwards, pulse 2s ease-in-out infinite',
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.transform = 'scale(1.1)';
            e.currentTarget.style.boxShadow = '0 0 50px rgba(139, 92, 246, 1)';
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.transform = 'scale(1)';
            e.currentTarget.style.boxShadow = '0 0 30px rgba(139, 92, 246, 0.6)';
          }}
        >
          Enter Reclipse
        </button>

        {/* Subtitle */}
        <p
          style={{
            fontFamily: 'Tektur-Regular, monospace',
            fontSize: 'clamp(14px, 2vw, 18px)',
            color: 'rgba(255, 255, 255, 0.6)',
            marginTop: '24px',
            animation: 'fadeIn 1s ease-out 0.6s backwards',
          }}
        >
          Continue scrolling to explore the cosmos
        </p>
      </div>

      {/* Inline keyframe animations */}
      <style>{`
        @keyframes fadeInScale {
          from {
            opacity: 0;
            transform: scale(0.8);
          }
          to {
            opacity: 1;
            transform: scale(1);
          }
        }

        @keyframes fadeIn {
          from {
            opacity: 0;
          }
          to {
            opacity: 1;
          }
        }

        @keyframes pulse {
          0%, 100% {
            box-shadow: 0 0 30px rgba(139, 92, 246, 0.6);
          }
          50% {
            box-shadow: 0 0 50px rgba(139, 92, 246, 0.9);
          }
        }
      `}</style>
      
      {/* Debug info - remove after testing */}
      <div style={{
        position: 'fixed',
        top: '10px',
        right: '10px',
        background: 'rgba(0,0,0,0.8)',
        color: 'white',
        padding: '10px',
        fontSize: '12px',
        zIndex: 300,
        fontFamily: 'monospace'
      }}>
        Progress: {(progress * 100).toFixed(1)}%<br/>
        Show: {showOverlay ? 'Yes' : 'No'}<br/>
        Opacity: {opacity.toFixed(2)}
      </div>
    </div>
  );
}

export default ReclipseEntry;