import { Canvas } from "@react-three/fiber";
import { Preload } from "@react-three/drei";
import { Suspense } from "react";
import SceneTextComponent from "@/ui/SceneText";
import { MobileProvider, useMobile } from "@/contexts/MobileContext";
import { useSceneStore } from "@/core/SceneManager";
import { AssetManager } from "@/core/AssetManager";
import { GLOBAL } from "@/config/config";
import NavigationHint from "@/ui/NavigationHint";
import LoadingScreen from "@/ui/LoadingScreen";
import WebGLWarning from "@/ui/WebGLWarning";
import { useWebGL2Enabled } from "@/hooks/useWebGL2Support";
import { NoToneMapping } from "three";
import "./Land.css";

// scenes
import GalaxyScene from "@/scenes/Galaxy/GalaxyScene";
import ErrorBoundary from "@/ui/ErrorBoundary";
// import ReclipseEntry from "@/scenes/Reclipse/ReclipseEntry";
// import Home from "./Home";

function AppContent() {
  const { currentScene, loadingProgress } = useSceneStore();

  const { isMobile } = useMobile();
  const isWebGL2Enabled = useWebGL2Enabled();

  // show nothing while checking WebGL enabled
  if (isWebGL2Enabled === null) {
    return null;
  }

  // if WebGL is not enabled, show the warning
  if (isWebGL2Enabled === false) {
    return <WebGLWarning />;
  }

  return (
    <>
      <Canvas
        camera={{
          position: isMobile
            ? GLOBAL.INITIAL_CAMERA_MOBILE_POS
            : GLOBAL.INITIAL_CAMERA_DESKTOP_POS,
          fov: isMobile
            ? GLOBAL.INITIAL_CAMERA_MOBILE_FOV
            : GLOBAL.INITIAL_CAMERA_DESKTOP_FOV,
        }}
        style={{ background: "black" }}
        dpr={window.devicePixelRatio}
        gl={{
          antialias: true,
          toneMapping: NoToneMapping,
          toneMappingExposure: GLOBAL.TONE_MAPPING_EXPOSURE,
          powerPreference: "high-performance",
        }}
      >
        {/* assets preloader & scene precompiler */}
        <AssetManager />

        {/* loading screen */}
        {loadingProgress != null && loadingProgress < 100 && <LoadingScreen />}

        {/* scenes */}
        <Suspense fallback={<LoadingScreen />}>
          <>{currentScene === "galaxy" && <GalaxyScene />}</>
        </Suspense>

        <Preload all />
      </Canvas>

      {/* UI */}
      {loadingProgress >= 100 && (
        <>
          {/* yeah, it was supposed to be horizontal on mobile, but I changed my mind */}
          {/* <MobileOrientationWarning /> */}
          <NavigationHint />
          {/* <ZoomProgressIndicator /> */}
          <SceneTextComponent />
          {/* <ReclipseEntry /> */}
          {/* <GitHubLink /> */}
        </>
      )}
    </>
  );
}

function Land() {
  return (
    <>
      <ErrorBoundary>
        <MobileProvider>
          <AppContent />
        </MobileProvider>
      </ErrorBoundary>
    </>
  );
}

export default Land;
