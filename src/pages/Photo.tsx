import React from 'react';
import img1 from "../assets/img1.webp";
import img2 from "../assets/img2.webp";
import img3 from "../assets/img3.webp";
import img4 from "../assets/img4.webp";
import "@/fonts.css";
import { useNavigate } from 'react-router-dom';

export default function WeddingPhotography() {
  const navigate=useNavigate();
  const handleclick = () => {
    navigate('/photography/1');
  }
  return (
    <div className="min-h-screen bg-[#e8dfd3] py-12 px-12">
      <div className="mx-auto max-w-full">
        {/* Header */}
        <div className="bg-[#e8dfd3] py-12 text-center">
          <h1 className="text-[120px] cinzel-font text-[#9d9182] tracking-widest">
            PHOTOGRAPHY
          </h1>
        </div>

        <div className='space-y-12'>
        {/* First Story Section */}
        <div onClick={handleclick} className="p-8 bg-white rounded-2xl shadow-lg cursor-pointer hover:shadow-2xl transition-shadow duration-300">
          <h2 className="text-5xl cormorant-sc-semibold mb-2 text-black">SAHEBA & DEV</h2>
          <p className="text-sm text-gray-600 mb-4">May 2, 2025</p>
          <p className="text-lg italic mb-2 text-black bellefair-regular font-black">"Under the Same Sky, By the Same Sea."</p>
          <p className="text-xl text-gray-700 leading-relaxed mb-6 bellefair-regular">
            There was something about this day, the way the ocean stretched endlessly behind 
            them, the way the breeze carried the scent of flowers, the way time seemed to slow 
            as they stood together. Wrapped in emotions, they held each other close, promising 
            a lifetime of love with every glance, every touch. It wasn't just a wedding; it was a 
            feeling, of home, of belonging, of knowing that no matter where life takes them, 
            they'll always find their way back to each other.
          </p>

          {/* First Grid of Images */}
          <div className=' flex flex-col mx-auto'>
          <div className="grid grid-cols-4 gap-3 mb-3">
            <div className="aspect-square rounded overflow-hidden">
                <img src={img1} alt="img" className="w-full h-full object-cover" />
            </div>
            <div className="aspect-square rounded overflow-hidden">
                <img src={img2} alt="img" className="w-full h-full object-cover" />
            </div>
            <div className="aspect-square rounded overflow-hidden">
                <img src={img3} alt="img" className="w-full h-full object-cover" />
            </div>
            <div className="aspect-square rounded overflow-hidden">
                <img src={img4} alt="img" className="w-full h-full object-cover" />
            </div>
          </div>
          <div className="grid grid-cols-4 gap-3">
            <div className="aspect-square rounded overflow-hidden">
                <img src={img1} alt="img" className="w-full h-full object-cover" />
            </div>
            <div className="aspect-square rounded overflow-hidden">
                <img src={img2} alt="img" className="w-full h-full object-cover" />
            </div>
            <div className="aspect-square rounded overflow-hidden">
                <img src={img3} alt="img" className="w-full h-full object-cover" />
            </div>
            <div className="aspect-square rounded overflow-hidden">
                <img src={img4} alt="img" className="w-full h-full object-cover" />
            </div>
          </div>
          </div>
        </div>

        <div onClick={handleclick} className="p-8 bg-white rounded-2xl shadow-lg cursor-pointer hover:shadow-2xl transition-shadow duration-300">
          <h2 className="text-4xl cormorant-sc-semibold mb-2 text-black">SAHEBA & DEV</h2>
          <p className="text-sm text-gray-600 mb-4">May 2, 2025</p>
          <p className="text-lg italic mb-2 text-black bellefair-regular font-black">"Under the Same Sky, By the Same Sea."</p>
          <p className="text-xl text-gray-700 leading-relaxed mb-6 bellefair-regular">
            There was something about this day, the way the ocean stretched endlessly behind 
            them, the way the breeze carried the scent of flowers, the way time seemed to slow 
            as they stood together. Wrapped in emotions, they held each other close, promising 
            a lifetime of love with every glance, every touch. It wasn't just a wedding; it was a 
            feeling, of home, of belonging, of knowing that no matter where life takes them, 
            they'll always find their way back to each other.
          </p>

          {/* First Grid of Images */}
          <div className='max-w-7xl flex flex-col mx-auto'>
          <div className="grid grid-cols-4 gap-3 mb-3">
            <div className="aspect-square rounded overflow-hidden">
                <img src={img1} alt="img" className="w-full h-full object-cover" />
            </div>
            <div className="aspect-square rounded overflow-hidden">
                <img src={img2} alt="img" className="w-full h-full object-cover" />
            </div>
            <div className="aspect-square rounded overflow-hidden">
                <img src={img3} alt="img" className="w-full h-full object-cover" />
            </div>
            <div className="aspect-square rounded overflow-hidden">
                <img src={img4} alt="img" className="w-full h-full object-cover" />
            </div>
          </div>
          <div className="grid grid-cols-4 gap-3">
            <div className="aspect-square rounded overflow-hidden">
                <img src={img1} alt="img" className="w-full h-full object-cover" />
            </div>
            <div className="aspect-square rounded overflow-hidden">
                <img src={img2} alt="img" className="w-full h-full object-cover" />
            </div>
            <div className="aspect-square rounded overflow-hidden">
                <img src={img3} alt="img" className="w-full h-full object-cover" />
            </div>
            <div className="aspect-square rounded overflow-hidden">
                <img src={img4} alt="img" className="w-full h-full object-cover" />
            </div>
          </div>
          </div>
        </div>

        {/* Third Story Section */}
        <div onClick={handleclick} className="p-8 bg-white rounded-2xl shadow-lg cursor-pointer hover:shadow-2xl transition-shadow duration-300">
          <h2 className="text-4xl cormorant-sc-semibold mb-2 text-black">SAHEBA & DEV</h2>
          <p className="text-sm text-gray-600 mb-4">May 2, 2025</p>
          <p className="text-lg italic mb-2 text-black bellefair-regular font-black">"Under the Same Sky, By the Same Sea."</p>
          <p className="text-xl text-gray-700 leading-relaxed mb-6 bellefair-regular">
            There was something about this day, the way the ocean stretched endlessly behind 
            them, the way the breeze carried the scent of flowers, the way time seemed to slow 
            as they stood together. Wrapped in emotions, they held each other close, promising 
            a lifetime of love with every glance, every touch. It wasn't just a wedding; it was a 
            feeling, of home, of belonging, of knowing that no matter where life takes them, 
            they'll always find their way back to each other.
          </p>

          {/* First Grid of Images */}
          <div className='max-w-7xl flex flex-col mx-auto'>
          <div className="grid grid-cols-4 gap-3 mb-3">
            <div className="aspect-square rounded overflow-hidden">
                <img src={img1} alt="img" className="w-full h-full object-cover" />
            </div>
            <div className="aspect-square rounded overflow-hidden">
                <img src={img2} alt="img" className="w-full h-full object-cover" />
            </div>
            <div className="aspect-square rounded overflow-hidden">
                <img src={img3} alt="img" className="w-full h-full object-cover" />
            </div>
            <div className="aspect-square rounded overflow-hidden">
                <img src={img4} alt="img" className="w-full h-full object-cover" />
            </div>
          </div>
          <div className="grid grid-cols-4 gap-3">
            <div className="aspect-square rounded overflow-hidden">
                <img src={img1} alt="img" className="w-full h-full object-cover" />
            </div>
            <div className="aspect-square rounded overflow-hidden">
                <img src={img2} alt="img" className="w-full h-full object-cover" />
            </div>
            <div className="aspect-square rounded overflow-hidden">
                <img src={img3} alt="img" className="w-full h-full object-cover" />
            </div>
            <div className="aspect-square rounded overflow-hidden">
                <img src={img4} alt="img" className="w-full h-full object-cover" />
            </div>
          </div>
          </div>
        </div>
        
        </div>
      </div>
    </div>
  );
}