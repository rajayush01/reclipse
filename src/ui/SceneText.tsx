import { useEffect, useRef, useState } from 'react';
import { useMobile } from '../contexts/MobileContext';
import { useSceneStore } from '../core/SceneManager';
import { SCENE_MANAGER } from '../config/config';
import logo from "@/assets/ReclipseLogo.png"

function SceneLogoComponent() {
  const { currentScene, sceneZoomed } = useSceneStore();
  const containerRef = useRef<HTMLDivElement>(null);
  const { isMobile } = useMobile();

  // calculate responsive logo size
  const logoHeight = isMobile ? '150px' : '170px';
  const topPosition = isMobile ? '20px' : '30px';

  // determine if logo should be shown based on current scene
  const shouldShowLogo = () => {
    // hide logo on last scene when zoomed in
    if (SCENE_MANAGER.SCENE_ORDER.indexOf(currentScene) === SCENE_MANAGER.SCENE_ORDER.length - 1 && sceneZoomed === 'in') {
      return false;
    }

    // show logo on galaxy scene and other scenes you want
    switch (currentScene) {
      case 'galaxy':
        return true;
      // case 'solarSystemApproach':
      //   return true;
      // case 'solarSystemRotation':
      //   return true;
      // case 'earthApproach':
      //   return true;
      // case 'earth':
      //   return true;
      // case 'continent':
      //   return true;
      // case 'city':
      //   return true;
      // case 'district':
      //   return true;
      // case 'room':
      //   return true;
      default:
        return false;
    }
  };

  const [showLogo, setShowLogo] = useState<boolean>(shouldShowLogo());

  useEffect(() => {
    const logoVisible = shouldShowLogo();
    setShowLogo(logoVisible);
  }, [currentScene, sceneZoomed]);

  if (!showLogo) return null;

  return (
    <div
      ref={containerRef}
      style={{
        position: 'fixed',
        top: topPosition,
        left: '50%',
        transform: 'translateX(-50%)',
        textAlign: 'center',
        pointerEvents: 'none',
        zIndex: 100,
        opacity: 1,
        transition: 'opacity 0.3s ease',
        padding: isMobile ? '0 15px' : '0',
      }}
    >
      <img 
        src={logo} 
        alt="Logo" 
        style={{
          height: logoHeight,
          width: 'auto',
          display: 'block',
        }}
      />
    </div>
  );
}

export default SceneLogoComponent;