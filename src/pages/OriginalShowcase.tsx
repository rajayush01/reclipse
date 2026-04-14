import React, { useState } from 'react';
import { Play, Plus, Heart, Share2 } from 'lucide-react';

const OriginalsShowcase = () => {
  const [hoveredId, setHoveredId] = useState<number | null>(null);

  const [liked, setLiked] = useState<Record<number, boolean>>({});

  const albums = [
    {
      id: 1,
      title: "Midnight Dreams",
      artist: "Luna Eclipse",
      year: "2024",
      tracks: "12 tracks",
      color: "from-purple-600 to-pink-600",
      bgColor: "from-purple-100 to-pink-100",
      image: "https://images.unsplash.com/photo-1614613535308-eb5fbd3d2c17?w=400&h=400&fit=crop"
    },
    {
      id: 2,
      title: "Neon Horizons",
      artist: "The Synthwave Collective",
      year: "2024",
      tracks: "10 tracks",
      color: "from-cyan-500 to-blue-600",
      bgColor: "from-cyan-100 to-blue-100",
      image: "https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=400&h=400&fit=crop"
    },
    {
      id: 3,
      title: "Golden Hour",
      artist: "Autumn Rivers",
      year: "2024",
      tracks: "14 tracks",
      color: "from-amber-500 to-orange-600",
      bgColor: "from-amber-100 to-orange-100",
      image: "https://images.unsplash.com/photo-1459749411175-04bf5292ceea?w=400&h=400&fit=crop"
    },
    {
      id: 4,
      title: "Digital Echoes",
      artist: "Cyber Dreams",
      year: "2024",
      tracks: "11 tracks",
      color: "from-green-500 to-emerald-600",
      bgColor: "from-green-100 to-emerald-100",
      image: "https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=400&h=400&fit=crop"
    },
    {
      id: 5,
      title: "Velvet Nights",
      artist: "Jazz Nouveau",
      year: "2024",
      tracks: "9 tracks",
      color: "from-red-600 to-rose-600",
      bgColor: "from-red-100 to-rose-100",
      image: "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=400&h=400&fit=crop"
    },
    {
      id: 6,
      title: "Cosmic Voyage",
      artist: "Stellar Sounds",
      year: "2024",
      tracks: "13 tracks",
      color: "from-indigo-600 to-purple-700",
      bgColor: "from-indigo-100 to-purple-100",
      image: "https://images.unsplash.com/photo-1518609878373-06d740f60d8b?w=400&h=400&fit=crop"
    }
  ];

  const toggleLike = (id:number) => {
    setLiked(prev => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <div className="min-h-screen bg-[#e8dfd3] p-8 relative overflow-hidden">

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Header with Animation */}
        <div className="mb-16 text-center mt-16">
          <div className="inline-block mb-4 px-6 py-2 bg-white/60 backdrop-blur-sm rounded-full border border-stone-200/50 shadow-sm">
            <span className="text-sm text-stone-600 uppercase tracking-widest font-semibold">Exclusive Collection</span>
          </div>
          <h1 className="text-7xl font-bold text-stone-800 mb-4 tracking-tight animate-fade-in">
            Originals
          </h1>
          <p className="text-stone-600 text-lg max-w-2xl mx-auto">
            Handcrafted albums that define moments. Discover music that moves you.
          </p>
        </div>

        {/* Albums Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {albums.map((album, index) => (
            <div
              key={album.id}
              className="group relative animate-card-enter opacity-0"
              onMouseEnter={() => setHoveredId(album.id)}
              onMouseLeave={() => setHoveredId(null)}
              style={{ 
                animationDelay: `${index * 150}ms`,
                animationFillMode: 'forwards'
              }}
            >
              {/* Card Container */}
              <div className="relative overflow-hidden rounded-3xl bg-white shadow-md transition-all duration-700 hover:scale-[1.02] hover:shadow-2xl hover:-translate-y-2 hover:rotate-1">
                {/* Album Cover */}
                <div className="relative aspect-square overflow-hidden">
                  <img
                    src={album.image}
                    alt={album.title}
                    className="w-full h-full object-cover transition-all duration-1000 group-hover:scale-125 group-hover:rotate-3"
                  />
                  
                  {/* Top Action Buttons */}
                  <div className={`absolute top-4 right-4 flex gap-2 transition-all duration-500 ${hoveredId === album.id ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-4'}`}>
                    <button 
                      onClick={() => toggleLike(album.id)}
                      className={`backdrop-blur-md bg-white/90 rounded-full p-2.5 transition-all duration-300 hover:scale-110 shadow-lg ${liked[album.id] ? 'text-red-500' : 'text-stone-700'}`}
                    >
                      <Heart className={`w-5 h-5 ${liked[album.id] ? 'fill-red-500' : ''}`} />
                    </button>
                    <button className="backdrop-blur-md bg-white/90 rounded-full p-2.5 text-stone-700 transition-all duration-300 hover:scale-110 shadow-lg">
                      <Share2 className="w-5 h-5" />
                    </button>
                  </div>
                  
                  {/* Play Button Overlay */}
                  <div className={`absolute inset-0 flex items-center justify-center transition-all duration-500 ${hoveredId === album.id ? 'opacity-100' : 'opacity-0'}`}>
                    <button className="bg-white rounded-full p-5 transform transition-all duration-500 hover:scale-125 shadow-2xl hover:shadow-3xl group-hover:rotate-0 rotate-90">
                      <Play className="w-10 h-10 text-stone-800 fill-stone-800 translate-x-0.5" />
                    </button>
                  </div>
                </div>

                {/* Album Info */}
                <div className="p-6 relative">
                  {/* Decorative Line */}
                  <div className={`absolute top-0 left-6 right-6 h-0.5 bg-gradient-to-r ${album.color} opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />
                  
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex-1">
                      <h3 className="text-xl font-bold text-stone-800 mb-1.5 transition-all duration-300 group-hover:translate-x-1">
                        {album.title}
                      </h3>
                      <p className="text-stone-600 text-sm mb-1">{album.artist}</p>
                      <p className="text-stone-500 text-xs">{album.tracks}</p>
                    </div>
                    <button className="text-stone-500 hover:text-stone-800 transition-all duration-300 p-2 hover:bg-stone-100 rounded-full hover:rotate-90">
                      <Plus className="w-5 h-5" />
                    </button>
                  </div>
                  
                  <div className="flex items-center justify-between mt-5 pt-4 border-t border-stone-200">
                    <span className="text-xs text-stone-500 uppercase tracking-wider font-medium">
                      {album.year}
                    </span>
                    <span className={`text-xs font-semibold px-3 py-1 rounded-full bg-gradient-to-r ${album.color} text-white opacity-0 group-hover:opacity-100 transition-all duration-500 transform group-hover:translate-x-0 translate-x-4`}>
                      Original
                    </span>
                  </div>
                </div>

                {/* Animated Border Glow */}
                {/* <div className={`absolute -inset-0.5 rounded-3xl transition-opacity duration-700 pointer-events-none ${hoveredId === album.id ? 'opacity-100' : 'opacity-0'}`}>
                  <div className={`absolute inset-0 rounded-3xl bg-gradient-to-r ${album.color} opacity-20 blur-2xl animate-pulse`} />
                </div> */}
              </div>
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="mt-24 text-center">
          <button className="group relative px-10 py-5 bg-stone-800 rounded-full text-white font-semibold transition-all duration-500 hover:shadow-2xl hover:bg-stone-900 hover:scale-105 overflow-hidden">
            <span className="relative z-10 flex items-center gap-2">
              Explore More Originals
              <span className="inline-block transition-transform duration-500 group-hover:translate-x-2">→</span>
            </span>
            <div className="absolute inset-0 bg-gradient-to-r from-purple-600 to-pink-600 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
          </button>
        </div>
      </div>

      <style>{`
        @keyframes fade-in {
          from {
            opacity: 0;
            transform: translateY(-20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        @keyframes card-enter {
          0% {
            opacity: 0;
            transform: translateY(100px) scale(0.8) rotateX(45deg);
            filter: blur(10px);
          }
          60% {
            opacity: 1;
            transform: translateY(-10px) scale(1.05) rotateX(-5deg);
            filter: blur(0px);
          }
          80% {
            transform: translateY(5px) scale(0.98) rotateX(2deg);
          }
          100% {
            opacity: 1;
            transform: translateY(0) scale(1) rotateX(0deg);
            filter: blur(0px);
          }
        }
        
        .animate-fade-in {
          animation: fade-in 1s ease-out;
        }
        
        .animate-card-enter {
          animation: card-enter 1s cubic-bezier(0.34, 1.56, 0.64, 1);
        }
      `}</style>
    </div>
  );
};

export default OriginalsShowcase;