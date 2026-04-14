import React from 'react';

const EternalMoments = () => {
  const films = [
    { image: 'https://images.unsplash.com/photo-1519741497674-611481863552?w=800', title: 'Rochelle & Devsi', location: 'Mumbai' },
    { image: 'https://images.unsplash.com/photo-1606800052052-a08af7148866?w=800', title: 'A Soulful Memoir', location: 'Bangalore' },
    { image: 'https://images.unsplash.com/photo-1583939003579-730e3918a45a?w=800', title: 'Love in Kashmir', location: 'Srinagar' }
  ];

  return (
    <div className="py-24 px-6 bg-[#E9DFD3] min-h-screen">
      <div className="max-w-[1400px] mx-auto">
        <div className="mb-20 relative">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-px h-16 bg-gray-400/30"></div>
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-extralight text-gray-800 mb-8 tracking-[0.3em] text-center italic">
            Eternal Moments
          </h1>
          <div className="flex items-center justify-center gap-4 mb-6">
            <div className="w-12 h-px bg-gray-400"></div>
            <span className="text-gray-500 text-xs tracking-[0.3em]">✦</span>
            <div className="w-12 h-px bg-gray-400"></div>
          </div>
          <p className="text-gray-600 text-xs md:text-sm tracking-[0.25em] uppercase font-light max-w-2xl mx-auto text-center leading-relaxed">
            Handcrafted films preserving your story<br/>with honesty and purity
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 lg:gap-16 mb-20">
          {films.map((film, index) => (
            <div key={index} className="group cursor-pointer relative">
              <div className="relative overflow-hidden aspect-[3/4] mb-8 shadow-xl">
                <img 
                  src={film.image} 
                  alt={film.title} 
                  className="w-full h-full object-cover transition-all duration-700 group-hover:scale-110 grayscale group-hover:grayscale-0" 
                />
                <div className="absolute inset-0 border-2 border-white/0 group-hover:border-white/40 transition-all duration-500 m-4"></div>
                <div className="absolute bottom-0 left-0 right-0 h-1/3 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              </div>
              <div className="text-center space-y-3">
                <div className="h-px w-8 bg-gray-400 mx-auto mb-4"></div>
                <h3 className="text-gray-800 text-base md:text-lg font-light tracking-[0.2em] italic">{film.title}</h3>
                <p className="text-gray-500 text-[10px] tracking-[0.3em] uppercase font-light">{film.location}</p>
              </div>
              <div className="absolute -top-3 -right-3 w-6 h-6 border-t-2 border-r-2 border-gray-300/40 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              <div className="absolute -bottom-3 -left-3 w-6 h-6 border-b-2 border-l-2 border-gray-300/40 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
            </div>
          ))}
        </div>

        <div className="text-center relative">
          <div className="inline-block relative">
            <button className="relative bg-white text-gray-800 px-12 py-4 font-light tracking-[0.25em] text-xs uppercase hover:bg-gray-100 transition-all duration-500 shadow-lg group overflow-hidden">
              <span className="relative z-10">Watch More Films</span>
              <div className="absolute inset-0 border border-gray-300"></div>
              <div className="absolute bottom-0 left-0 right-0 h-0 bg-gray-800 group-hover:h-full transition-all duration-500"></div>
              <span className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-500 text-white z-20 tracking-[0.25em]">Watch More Films</span>
            </button>
            <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-1/2 h-px bg-gradient-to-r from-transparent via-gray-400 to-transparent"></div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EternalMoments;