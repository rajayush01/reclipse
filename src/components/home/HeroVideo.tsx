import React, { useEffect, useRef } from "react";

interface HeroVideoProps {
  isDark?: boolean;
}

const HeroVideo = ({ isDark = false }: HeroVideoProps) => {
  const videoRef = useRef<HTMLVideoElement | null>(null);

   useEffect(() => {
    const v = videoRef.current;
    if (!v) return;

    try {
      v.currentTime = 0;
      const playPromise = v.play();

      if (playPromise) {
        playPromise.catch(() => {});
      }
    } catch {}
  }, []);

  return (
    <section className="relative w-full h-[100vh] overflow-hidden">
      {/* Background video */}
      <video
        ref={videoRef}
        autoPlay
        muted
        loop
        playsInline
        preload="metadata"
        poster={new URL("../../assets/img1.webp", import.meta.url).href}
        className="absolute inset-0 w-full h-full object-cover"
      >
        <source
          src={new URL("../../assets/hero.mp4", import.meta.url).href}
          type="video/mp4"
        />
      </video>

      {/* Overlay for readability */}
      <div
        className={
          (isDark
            ? "from-black/50 to-black/30"
            : "from-black/40 to-transparent") +
          " absolute inset-0 bg-gradient-to-b"
        }
      />

      {/* Content */}
      <div className="relative z-10 h-full flex items-center justify-center px-6">
        <div className="max-w-5xl mx-auto text-center">
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-light tracking-wide text-white mb-6">
            Stories in frames. Emotions in motion.
          </h1>
          {/* <h1 className="text-5xl md:text-7xl lg:text-8xl font-light tracking-wide text-white mb-6">Crafting Tomorrow's Nostalgia</h1> */}

          <p className="text-lg md:text-2xl text-white/90"></p>
        </div>
      </div>
    </section>
  );
};

export default HeroVideo;
