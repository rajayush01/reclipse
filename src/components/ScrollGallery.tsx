import React, { useState, useRef, useEffect, useCallback } from 'react';

const ScrollGallery = () => {
  const scrollContainerRef = useRef<HTMLDivElement | null>(null);
const autoScrollRef = useRef<ReturnType<typeof setInterval> | null>(null);
  
  const [isDragging, setIsDragging] = useState(false);
  const [startX, setStartX] = useState(0);
  const [scrollLeft, setScrollLeft] = useState(0);

  const images = [
    {
      id: 1,
      src: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=800',
      alt: 'Minimalist Portrait',
      size: 'large'
    },
    {
      id: 2,
      src: 'https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?w=800',
      alt: 'Avant Garde Fashion',
      size: 'small'
    },
    {
      id: 3,
      src: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=800',
      alt: 'Contemporary Style',
      size: 'large'
    },
    {
      id: 4,
      src: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=800',
      alt: 'Fashion Portrait',
      size: 'small'
    },
    {
      id: 5,
      src: 'https://images.unsplash.com/photo-1488716820095-cbe80883c496?w=800',
      alt: 'Elegant Fashion',
      size: 'large'
    },
    {
      id: 6,
      src: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=800',
      alt: 'Modern Style',
      size: 'small'
    },
    {
      id: 7,
      src: 'https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=800',
      alt: 'Artistic Fashion',
      size: 'large'
    },
    {
      id: 8,
      src: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800',
      alt: 'Bold Statement',
      size: 'small'
    },
    {
      id: 9,
      src: 'https://images.unsplash.com/photo-1502823403499-6ccfcf4fb453?w=800',
      alt: 'High Fashion',
      size: 'large'
    },
    {
      id: 10,
      src: 'https://images.unsplash.com/photo-1499952127939-9bbf5af6c51c?w=800',
      alt: 'Street Fashion',
      size: 'small'
    },
    {
      id: 11,
      src: 'https://images.unsplash.com/photo-1521119989659-a83eee488004?w=800',
      alt: 'Urban Style',
      size: 'large'
    },
    {
      id: 12,
      src: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=800',
      alt: 'Fashion Forward',
      size: 'small'
    },
    {
      id: 13,
      src: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=800',
      alt: 'Chic Portrait',
      size: 'large'
    },
    {
      id: 14,
      src: 'https://images.unsplash.com/photo-1489424731084-a5d8b219a5bb?w=800',
      alt: 'Trendy Fashion',
      size: 'small'
    },
    {
      id: 15,
      src: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=800',
      alt: 'Fashion Innovation',
      size: 'large'
    }
  ];

  const autoScroll = useCallback(() => {
  const container = scrollContainerRef.current;
  if (!container) return;

  const { scrollLeft, scrollWidth, clientWidth } = container;

  const halfScrollWidth = scrollWidth / 2;

  if (scrollLeft >= halfScrollWidth) {
    container.scrollLeft = 0;
  } else {
    container.scrollLeft = scrollLeft + 1;
  }
}, []);

  const handleMouseDown = (e: React.MouseEvent<HTMLDivElement>) => {
  const container = scrollContainerRef.current;
  if (!container) return;

  setIsDragging(true);
  setStartX(e.pageX - container.offsetLeft);
  setScrollLeft(container.scrollLeft);
  container.style.cursor = 'grabbing';
};

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
  const container = scrollContainerRef.current;
  if (!container || !isDragging) return;

  e.preventDefault();

  const x = e.pageX - container.offsetLeft;
  const walk = (x - startX) * 1.5;

  container.scrollLeft = scrollLeft - walk;
};

  const handleMouseUp = () => {
  const container = scrollContainerRef.current;
  if (!container) return;

  setIsDragging(false);
  container.style.cursor = 'grab';
};

  useEffect(() => {
    autoScrollRef.current = setInterval(autoScroll, 12);

    return () => {
      if (autoScrollRef.current) {
        clearInterval(autoScrollRef.current);
      }
    };
  }, [autoScroll]);

  return (
    <div className="relative w-full flex items-center bg-[#E9DFD3] overflow-hidden">
      <div className="absolute left-0 top-0 bottom-0 w-32 bg-gradient-to-r from-[#E9DFD3] to-transparent z-10 pointer-events-none"></div>
      <div className="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-[#E9DFD3] to-transparent z-10 pointer-events-none"></div>
      
      <div className="relative w-full">
        <div
          ref={scrollContainerRef}
          className="flex items-center gap-8 overflow-x-auto scrollbar-hide cursor-grab select-none px-20 py-16"
          style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
          onMouseDown={handleMouseDown}
          onMouseMove={handleMouseMove}
          onMouseUp={handleMouseUp}
          onMouseLeave={handleMouseUp}
        >
          {[...images, ...images].map((image, index) => {
            const isLarge = image.size === 'large';
            
            return (
              <div
                key={`${image.id}-${Math.floor(index / images.length)}`}
                className="relative flex-shrink-0 group"
              >
                <div className={`relative overflow-hidden bg-white shadow-2xl transition-all duration-700 ${
                  isLarge 
                    ? 'w-80 h-[500px]' 
                    : 'w-64 h-[380px] -mt-[118px]'
                }`}>
                  <img
                    src={image.src}
                    alt={image.alt}
                    className="w-full h-full object-cover transition-all duration-1000 group-hover:scale-110 grayscale-[0.15] group-hover:grayscale-0"
                    draggable={false}
                  />
                  
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/0 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-500"></div>
                  
                  <div className="absolute inset-0 border-4 border-white/0 group-hover:border-white/30 m-6 transition-all duration-700 pointer-events-none"></div>
                  
                  <div className="absolute bottom-0 left-0 right-0 p-8 translate-y-full group-hover:translate-y-0 transition-transform duration-500">
                    <div className="bg-white/95 backdrop-blur-md px-6 py-4 shadow-xl">
                      <p className="text-gray-800 text-sm font-light tracking-[0.2em] uppercase">
                        {image.alt}
                      </p>
                      <div className="w-12 h-px bg-gray-400 mt-3"></div>
                    </div>
                  </div>
                  
                  <div className="absolute top-4 right-4 w-8 h-8 border-t-2 border-r-2 border-white/0 group-hover:border-white/60 transition-all duration-500"></div>
                  <div className="absolute bottom-4 left-4 w-8 h-8 border-b-2 border-l-2 border-white/0 group-hover:border-white/60 transition-all duration-500"></div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <style>{`
        .scrollbar-hide {
          -webkit-scrollbar: none;
        }
        .scrollbar-hide::-webkit-scrollbar {
          display: none;
        }
      `}</style>
    </div>
  );
};

export default ScrollGallery;