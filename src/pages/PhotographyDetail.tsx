// src/pages/PhotographyDetail.tsx
import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';

interface PhotographyDetailProps {
  couple: string;
  tagline: string;
  description: string;
  images: string[];
}

// Photo data - you can move this to a separate file
const photoData: Record<string, PhotographyDetailProps> = {
  '1': {
    couple: "SAHEBA & DEV",
    tagline: "Under the Same Sky",
    description: "Wedding Planning & Decor: Wedding Unplugged\nOutfit: Faran Mansoor, Zeehan Ahmed, Rajdeep Ranawat, Pranay Singh\nStyling: Clad by Tanya Vohra\nArtwork: Gray Cell Designs\nLocation: Taj Falaknuma Palace, Hyderabad",
    images: [
      "https://images.unsplash.com/photo-1519741497674-611481863552?w=1200&q=80",
      "https://images.unsplash.com/photo-1606800052052-a08af7148866?w=1200&q=80",
      "https://images.unsplash.com/photo-1583939003579-730e3918a45a?w=1200&q=80",
      "https://images.unsplash.com/photo-1591604466107-ec97de577aff?w=1200&q=80",
      "https://images.unsplash.com/photo-1587271636175-90d58cdad458?w=1200&q=80",
      "https://images.unsplash.com/photo-1519225421980-715cb0215aed?w=1200&q=80"
    ]
  },
  '2': {
    couple: "PRIYA & RAHUL",
    tagline: "A Royal Affair",
    description: "Wedding Planning & Decor: Elegant Events\nOutfit: Sabyasachi, Manish Malhotra\nStyling: Studio by TLC\nArtwork: The Wedding Script\nLocation: Umaid Bhawan Palace, Jodhpur",
    images: [
      "https://images.unsplash.com/photo-1525258350-b60f2c00b93f?w=1200&q=80",
      "https://images.unsplash.com/photo-1519741497674-611481863552?w=1200&q=80",
      "https://images.unsplash.com/photo-1606800052052-a08af7148866?w=1200&q=80",
      "https://images.unsplash.com/photo-1583939003579-730e3918a45a?w=1200&q=80",
      "https://images.unsplash.com/photo-1591604466107-ec97de577aff?w=1200&q=80",
      "https://images.unsplash.com/photo-1519225421980-715cb0215aed?w=1200&q=80"
    ]
  },
  '3': {
    couple: "ANANYA & VIKRAM",
    tagline: "Love in Paradise",
    description: "Wedding Planning & Decor: Blissful Weddings\nOutfit: Anita Dongre, Rohit Bal\nStyling: Namrata Soni Makeup\nArtwork: Studio 19 Designs\nLocation: Taj Exotica, Goa",
    images: [
      "https://images.unsplash.com/photo-1591604466107-ec97de577aff?w=1200&q=80",
      "https://images.unsplash.com/photo-1587271636175-90d58cdad458?w=1200&q=80",
      "https://images.unsplash.com/photo-1519741497674-611481863552?w=1200&q=80",
      "https://images.unsplash.com/photo-1606800052052-a08af7148866?w=1200&q=80",
      "https://images.unsplash.com/photo-1583939003579-730e3918a45a?w=1200&q=80",
      "https://images.unsplash.com/photo-1519225421980-715cb0215aed?w=1200&q=80"
    ]
  }
};

const PhotographyDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  
  const photo = id ? photoData[id] : null;
  
  if (!photo) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-[#F5F1ED] to-[#E9DFD3] flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-4xl font-serif text-gray-800 mb-4">Pictures Not Found</h1>
          <button 
            onClick={() => navigate('/photography')}
            className="px-6 py-3 bg-gray-800 text-white rounded-lg hover:bg-gray-700 transition-colors"
          >
            Back to Gallery
          </button>
        </div>
      </div>
    );
  }
  
  const { couple, tagline, description, images } = photo;
  const descriptionLines = description.split('\n');

 return (
    <div className="min-h-screen w-full bg-[#E8E4DF]">
      {/* Hero Image with Overlay Text */}
      <div className="relative px-8 md:px-16 lg:px-24 pt-40">
        <div className="max-w-6xl mx-auto">
          <div className="relative w-full aspect-[21/9] overflow-hidden">
            <img 
              src={images[0]} 
              alt="hero"
              className="w-full h-full object-cover grayscale"
              loading="eager"
            />
            <div className="absolute inset-0 bg-black/20"></div>
            
            <div className="absolute top-8 left-8 md:top-12 md:left-12">
              <h1 className="text-4xl md:text-5xl font-serif text-white tracking-wider" style={{ fontFamily: 'serif' }}>
                {couple}
              </h1>
            </div>
          </div>
        </div>
      </div>

      {/* Couple Name and Date */}
      <div className="text-center py-16 px-6">
        <h2 className="text-3xl md:text-4xl font-serif text-gray-800 mb-4 tracking-wide" style={{ fontFamily: 'serif' }}>
          {couple}
        </h2>
        <p className="text-gray-600 text-sm tracking-widest">October 13, 2022</p>
      </div>

      {/* Credits Section */}
      <div className="py-8 px-6 md:px-12">
        <div className="max-w-2xl mx-auto text-center space-y-2">
          {descriptionLines.map((line, idx) => (
            <p key={idx} className="text-sm text-gray-700 leading-relaxed" style={{ fontFamily: 'serif' }}>
              {line}
            </p>
          ))}
        </div>
      </div>

      {/* Three Image Grid */}
      <div className=" px-8 md:px-16 lg:px-24">
        <div className="max-w-4xl mx-auto bg-stone-600 p-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="aspect-[3/4] overflow-hidden">
              <img 
                src={images[1]} 
                alt="detail"
                className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700"
                loading="lazy"
              />
            </div>
            <div className="aspect-[3/4] overflow-hidden">
              <img 
                src={images[2]} 
                alt="portrait"
                className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700"
                loading="lazy"
              />
            </div>
            <div className="aspect-[3/4] overflow-hidden">
              <img 
                src={images[3]} 
                alt="fashion"
                className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700"
                loading="lazy"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Two Wide Images */}
      <div className="px-8 md:px-16 lg:px-24 space-y-6">
        <div className="max-w-4xl mx-auto">
          <div className="w-full aspect-[16/9] overflow-hidden">
            <img 
              src={images[4]} 
              alt="ceremony"
              className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700"
              loading="lazy"
            />
          </div>
        </div>
      </div>

      <div className="px-8 md:px-16 lg:px-24 ">
        <div className="max-w-4xl mx-auto">
          <div className="w-full aspect-[16/9] overflow-hidden">
            <img 
              src={images[5]} 
              alt="celebration"
              className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700"
              loading="lazy"
            />
          </div>
        </div>
      </div>

      {/* Bottom spacing */}
      <div className="h-24"></div>
    </div>
  );
};

export default PhotographyDetail;