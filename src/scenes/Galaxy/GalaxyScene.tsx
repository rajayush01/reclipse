import { useNavigate } from 'react-router-dom';
import { Galaxy } from './Galaxy';
import { useEffect } from 'react';

function GalaxyScene() {
  const navigate = useNavigate();

  useEffect(() => {
    const handleComplete = () => {
      navigate("/home");
    };

    window.addEventListener("galaxy-zoom-complete", handleComplete);

    return () => {
      window.removeEventListener("galaxy-zoom-complete", handleComplete);
    };
  }, [navigate]);

  return <Galaxy />;
}

export default GalaxyScene;