import React from 'react';

const LoveStories = () => {
  const stories = [
    {
      image: "https://images.unsplash.com/photo-1519741497674-611481863552?w=800&q=80",
      names: "TRISHA X NIHAM",
      location: "HYDERABAD"
    },
    {
      image: "https://images.unsplash.com/photo-1465495976277-4387d4b0b4c6?w=800&q=80",
      names: "ASHNA X BRETT",
      location: "HYDERABAD"
    },
    {
      image: "https://images.unsplash.com/photo-1606800052052-a08af7148866?w=800&q=80",
      names: "PIYA X CYRUS",
      location: "COORG"
    }
  ];

  return (
    <div className="py-20 px-4 bg-[#E9DFD3]">
      <div className="max-w-7xl mx-auto">
        {/* Header Section */}
        <div className="text-center mb-20 relative">
          <div className="inline-block relative">
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-extralight text-gray-800 mb-4 tracking-wider italic">
              Real Love Stories
            </h1>
            <div className="h-px w-24 bg-gray-400 mx-auto mt-6"></div>
          </div>
          <p className="text-gray-600 text-base md:text-lg font-light max-w-2xl mx-auto mt-8 leading-relaxed">
            Like a river flows surely to the sea, so it goes some things are meant to be.
          </p>
        </div>

        {/* Stories Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-8">
          {stories.map((story, index) => (
            <div key={index} className="group cursor-pointer">
              <div className="relative overflow-hidden aspect-[3/4] mb-6 shadow-lg">
                <img
                  src={story.image}
                  alt={`${story.names} wedding`}
                  className="w-full h-full object-cover transition-all duration-700 group-hover:scale-110 group-hover:brightness-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                
                {/* Overlay Text on Hover */}
                <div className="absolute bottom-0 left-0 right-0 p-6 transform translate-y-full group-hover:translate-y-0 transition-transform duration-500">
                  <div className="text-white">
                    <h3 className="text-lg font-light tracking-widest mb-1">
                      {story.names}
                    </h3>
                    <p className="text-sm tracking-wider opacity-90">
                      {story.location}
                    </p>
                  </div>
                </div>
              </div>
              
              <div className="text-center space-y-2 group-hover:opacity-0 transition-opacity duration-300">
                <h3 className="text-gray-700 text-base font-light tracking-widest">
                  {story.names}
                </h3>
                <div className="flex items-center justify-center gap-2">
                  <div className="h-px w-8 bg-gray-400"></div>
                  <p className="text-gray-500 text-xs tracking-widest uppercase">
                    {story.location}
                  </p>
                  <div className="h-px w-8 bg-gray-400"></div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* View More Button */}
        <div className="text-center mt-16">
          <button className="group relative bg-transparent text-gray-800 px-12 py-4 font-light tracking-widest uppercase border-2 border-gray-800 overflow-hidden transition-all duration-300 hover:text-white">
            <span className="relative z-10">View More Stories</span>
            <div className="absolute inset-0 bg-gray-800 transform -translate-x-full group-hover:translate-x-0 transition-transform duration-300"></div>
          </button>
        </div>
      </div>
    </div>
  );
};

export default LoveStories;