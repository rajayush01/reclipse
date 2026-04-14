import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, Play } from 'lucide-react';

const FilmDetail = () => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentSlide, setCurrentSlide] = useState(0);

  const filmData = {
    title: "Reva & Zach",
    subtitle: "A Destination Wedding in Italy - May 2025",
    videoId: "dQw4w9WgXcQ",
    thumbnail: "https://images.unsplash.com/photo-1519741497674-611481863552?w=1200&h=800&fit=crop",
    description: "Reva and Zach's wedding film perfectly captures the beauty and emotion of their special day."
  };

  const relatedFilms = [
    {
      id: 1,
      image: "https://images.unsplash.com/photo-1591604466107-ec97de577aff?w=400&h=600&fit=crop",
      title: "Varun & Lavanya",
      subtitle: "A romantic lakeside ceremony in Italy"
    },
    {
      id: 2,
      image: "https://images.unsplash.com/photo-1606216794074-735e91aa2c92?w=400&h=600&fit=crop",
      title: "Sarah & Michael",
      subtitle: "A lakeside celebration in Italy"
    },
    {
      id: 3,
      image: "https://images.unsplash.com/photo-1522673607200-164d1b6ce486?w=400&h=600&fit=crop",
      title: "Emma & James",
      subtitle: "An intimate Italian celebration"
    }
  ];

  const handlePlayVideo = () => {
    setIsPlaying(true);
  };

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % relatedFilms.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + relatedFilms.length) % relatedFilms.length);
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-amber-50 to-stone-100">
      {/* Back Button */}
      {/* <button
        onClick={() => window.scrollTo(0, 0)}
        className="fixed top-8 left-8 z-50 bg-white/90 hover:bg-white rounded-full p-3 shadow-lg transition-all duration-300 hover:scale-110 group"
        aria-label="Back to films"
      >
        <ArrowLeft className="w-6 h-6 text-stone-800 group-hover:-translate-x-1 transition-transform" />
      </button> */}

      {/* Title Section */}
      <div className="text-center pt-24 pb-12 px-4">
        <h1 className="text-5xl md:text-7xl font-serif text-stone-800 mb-3 tracking-wide">
          {filmData.title}
        </h1>
        <p className="text-base md:text-lg text-stone-600 font-light tracking-widest">
          {filmData.subtitle}
        </p>
      </div>

      {/* VIDEO PLAYER SECTION - THIS SHOULD BE VISIBLE */}
      <div className="w-full px-4 md:px-8 lg:px-16 pb-16">
        <div className="max-w-5xl mx-auto">
          <div className="bg-stone-200 rounded-2xl overflow-hidden shadow-2xl">
            {!isPlaying ? (
              /* Thumbnail with Play Button */
              <div 
                className="relative w-full cursor-pointer group"
                style={{ paddingBottom: '56.25%' }}
                onClick={handlePlayVideo}
              >
                <img 
                  src={filmData.thumbnail}
                  alt={filmData.title}
                  className="absolute inset-0 w-full h-full object-cover"
                />
                
                {/* Dark Overlay */}
                <div className="absolute inset-0 bg-black/30 group-hover:bg-black/40 transition-colors" />
                
                {/* Play Button */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="relative">
                    <div className="absolute inset-0 bg-white rounded-full blur-2xl opacity-40 animate-pulse" />
                    <div className="relative bg-white rounded-full p-8 shadow-2xl group-hover:scale-110 transition-transform">
                      <Play className="w-12 h-12 text-amber-900" fill="currentColor" />
                    </div>
                  </div>
                </div>
              </div>
            ) : (
              /* YouTube Iframe */
              <div 
                className="relative w-full"
                style={{ paddingBottom: '56.25%' }}
              >
                <iframe
                  className="absolute inset-0 w-full h-full"
                  src={`https://www.youtube.com/embed/${filmData.videoId}?autoplay=1&rel=0&modestbranding=1`}
                  title="Wedding Film"
                  frameBorder="0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Description Section */}
      <div className="max-w-4xl mx-auto text-center px-4 pb-20">
        <p className="text-lg md:text-xl text-stone-700 leading-relaxed italic">
          {filmData.description}
        </p>
      </div>

      {/* You May Also Like Section */}
      <div className="py-20 px-4">
        <h2 className="text-4xl md:text-5xl font-serif text-center text-stone-800 mb-16 italic">
          You May Also Like
        </h2>
        
        {/* Carousel */}
        <div className="max-w-7xl mx-auto relative px-12">
          {/* Navigation Buttons */}
          <button
            onClick={prevSlide}
            className="absolute left-0 top-1/2 -translate-y-1/2 z-10 bg-white hover:bg-stone-50 rounded-full p-3 shadow-lg transition-all hover:scale-110"
            aria-label="Previous"
          >
            <ChevronLeft className="w-6 h-6 text-stone-800" />
          </button>
          
          <button
            onClick={nextSlide}
            className="absolute right-0 top-1/2 -translate-y-1/2 z-10 bg-white hover:bg-stone-50 rounded-full p-3 shadow-lg transition-all hover:scale-110"
            aria-label="Next"
          >
            <ChevronRight className="w-6 h-6 text-stone-800" />
          </button>

          {/* Slides */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {relatedFilms.map((film, index) => {
              const position = (index - currentSlide + relatedFilms.length) % relatedFilms.length;
              const isVisible = position < 3;
              
              return (
                <div
                  key={film.id}
                  className={`transition-opacity duration-500 ${
                    isVisible ? 'opacity-100' : 'opacity-0 hidden md:block'
                  }`}
                >
                  <div className="group cursor-pointer">
                    <div className="relative overflow-hidden rounded-lg shadow-xl mb-4" style={{ paddingBottom: '150%' }}>
                      <img
                        src={film.image}
                        alt={film.title}
                        className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                    </div>
                    
                    <div className="text-center">
                      <h3 className="text-xl font-serif text-stone-800 mb-2">
                        {film.title}
                      </h3>
                      <p className="text-sm text-stone-600 italic">
                        {film.subtitle}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* View All Button */}
        <div className="text-center mt-16">
          <button 
          onClick={() => window.location.href = '/films'}
            className="bg-stone-700 hover:bg-stone-800 text-white px-10 py-4 rounded tracking-widest text-sm transition-all hover:shadow-xl transform hover:-translate-y-1"
          >
            VIEW ALL FILMS
          </button>
        </div>
      </div>

      {/* Reclipse Branding */}
      {/* <div className="text-center py-12 border-t border-stone-200">
        <p className="text-2xl font-serif text-stone-800 tracking-wider">
          RECLIPSE
        </p>
      </div> */}
    </div>
  );
};

export default FilmDetail;