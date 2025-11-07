import { Plane, Users, Mountain, Palmtree, Train, Ship } from 'lucide-react';

const categories = [
  {
    id: 1,
    icon: Plane,
    title: 'International Tours',
    description: 'Explore exotic destinations around the globe',
    color: 'from-purple-500 to-pink-500',
    trips: '150+ trips',
  },
  {
    id: 2,
    icon: Users,
    title: 'Group Tours',
    description: 'Join fellow travelers on amazing adventures',
    color: 'from-cyan-500 to-blue-500',
    trips: '200+ trips',
  },
  {
    id: 3,
    icon: Mountain,
    title: 'Adventure Trips',
    description: 'Trek, camp, and explore the wilderness',
    color: 'from-green-500 to-teal-500',
    trips: '100+ trips',
  },
  {
    id: 4,
    icon: Palmtree,
    title: 'Beach Getaways',
    description: 'Relax on pristine beaches and coastal paradise',
    color: 'from-orange-500 to-yellow-500',
    trips: '80+ trips',
  },
  {
    id: 5,
    icon: Train,
    title: 'Weekend Escapes',
    description: 'Quick getaways for the perfect weekend',
    color: 'from-red-500 to-pink-500',
    trips: '120+ trips',
  },
  {
    id: 6,
    icon: Ship,
    title: 'Cruise Packages',
    description: 'Luxury cruise experiences on the high seas',
    color: 'from-indigo-500 to-purple-500',
    trips: '50+ trips',
  },
];

const TripCategories = () => {
  return (
    <section id="trips" className="py-16 md:py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12 md:mb-16">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
            Choose Your Adventure
          </h2>
          <p className="text-lg md:text-xl text-gray-600 max-w-2xl mx-auto">
            From solo trips to group adventures, find the perfect experience that matches your travel style
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {categories.map((category) => {
            const Icon = category.icon;
            return (
              <div
                key={category.id}
                className="group relative bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden cursor-pointer transform hover:-translate-y-2"
              >
                <div className={`absolute inset-0 bg-gradient-to-br ${category.color} opacity-0 group-hover:opacity-10 transition-opacity duration-300`}></div>

                <div className="p-8">
                  <div className={`w-16 h-16 rounded-xl bg-gradient-to-br ${category.color} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}>
                    <Icon className="w-8 h-8 text-white" />
                  </div>

                  <h3 className="text-xl md:text-2xl font-bold text-gray-900 mb-3">
                    {category.title}
                  </h3>

                  <p className="text-gray-600 mb-4 leading-relaxed">
                    {category.description}
                  </p>

                  <div className="flex items-center justify-between">
                    <span className="text-sm font-semibold text-cyan-600">
                      {category.trips}
                    </span>
                    <span className="text-cyan-600 group-hover:translate-x-2 transition-transform duration-300">
                      →
                    </span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        <div className="text-center mt-12">
          <button className="bg-cyan-500 text-white px-8 py-4 rounded-full font-semibold hover:bg-cyan-600 transition-colors shadow-lg hover:shadow-xl transform hover:scale-105 duration-300">
            View All Trip Categories
          </button>
        </div>
      </div>
    </section>
  );
};

export default TripCategories;
