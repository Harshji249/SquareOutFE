import { Search, MapPin, Calendar } from "lucide-react";
import video from "../public/video.mov";
const Hero = () => {
  return (
    <div className="relative h-[600px] md:h-[700px] lg:h-[800px] mt-20">
      <div className="absolute inset-0 bg-gradient-to-r from-cyan-500 to-blue-600">
        <video
          src={video}
          autoPlay
          loop
          muted
          playsInline
          className="w-full h-full object-cover"
        />
      </div>

      <div className="relative h-full flex items-center justify-center">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl lg:text-7xl font-bold text-white mb-6 leading-tight">
            Explore the World <br className="hidden md:block" />
            <span className="text-yellow-400">Your Way</span>
          </h1>
          <p className="text-lg md:text-xl lg:text-2xl text-white/90 mb-12 max-w-3xl mx-auto">
            Discover amazing destinations, create unforgettable memories, and
            embark on the adventure of a lifetime
          </p>

          <div className="bg-white rounded-2xl shadow-2xl p-4 md:p-6 max-w-4xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="flex items-center space-x-3 p-3 border border-gray-200 rounded-lg focus-within:border-cyan-500 transition-colors">
                <MapPin className="w-5 h-5 text-gray-400" />
                <input
                  type="text"
                  placeholder="Where to?"
                  className="flex-1 outline-none text-gray-700 placeholder-gray-400"
                />
              </div>

              <div className="flex items-center space-x-3 p-3 border border-gray-200 rounded-lg focus-within:border-cyan-500 transition-colors">
                <Calendar className="w-5 h-5 text-gray-400" />
                <input
                  type="text"
                  placeholder="When?"
                  className="flex-1 outline-none text-gray-700 placeholder-gray-400"
                />
              </div>

              <button className="bg-cyan-500 text-white px-6 py-3 rounded-lg font-semibold hover:bg-cyan-600 transition-colors flex items-center justify-center space-x-2 shadow-lg">
                <Search className="w-5 h-5" />
                <span>Search Trips</span>
              </button>
            </div>
          </div>

          <div className="mt-12 flex flex-wrap justify-center gap-4">
            <div className="bg-white/20 backdrop-blur-sm text-white px-6 py-3 rounded-full font-medium">
              ⭐ 50,000+ Happy Travelers
            </div>
            <div className="bg-white/20 backdrop-blur-sm text-white px-6 py-3 rounded-full font-medium">
              🌍 100+ Destinations
            </div>
            <div className="bg-white/20 backdrop-blur-sm text-white px-6 py-3 rounded-full font-medium">
              ✈️ 500+ Tours
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Hero;
