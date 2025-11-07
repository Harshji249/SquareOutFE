import {
  Shield,
  Award,
  HeadphonesIcon,
  Wallet,
  Users,
  MapPin,
} from "lucide-react";

const features = [
  {
    id: 1,
    icon: Shield,
    title: "Safe & Secure",
    description:
      "Travel with confidence knowing your safety is our top priority",
    color: "text-cyan-500",
    bgColor: "bg-cyan-50",
  },
  {
    id: 2,
    icon: Award,
    title: "Best Price Guarantee",
    description: "Get the best deals on trips with our price match guarantee",
    color: "text-yellow-500",
    bgColor: "bg-yellow-50",
  },
  {
    id: 3,
    icon: HeadphonesIcon,
    title: "24/7 Support",
    description: "Round-the-clock customer support for all your travel needs",
    color: "text-green-500",
    bgColor: "bg-green-50",
  },
  {
    id: 4,
    icon: Wallet,
    title: "Easy Booking",
    description:
      "Simple and secure booking process with flexible payment options",
    color: "text-blue-500",
    bgColor: "bg-blue-50",
  },
  {
    id: 5,
    icon: Users,
    title: "Expert Guides",
    description:
      "Travel with experienced guides who know destinations inside out",
    color: "text-purple-500",
    bgColor: "bg-purple-50",
  },
  {
    id: 6,
    icon: MapPin,
    title: "Handpicked Locations",
    description: "Carefully curated destinations for unforgettable experiences",
    color: "text-red-500",
    bgColor: "bg-red-50",
  },
];

const WhyChooseUs = () => {
  return (
    <section
      id="about"
      className="py-16 md:py-24 bg-gradient-to-br from-gray-50 to-white"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12 md:mb-16">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
            Why Choose SquareOut?
          </h2>
          <p className="text-lg md:text-xl text-gray-600 max-w-2xl mx-auto">
            We're committed to making your travel dreams come true with
            exceptional service and unforgettable experiences
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-10">
          {features.map((feature) => {
            const Icon = feature.icon;
            return (
              <div
                key={feature.id}
                className="group bg-white rounded-2xl p-8 shadow-md hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2"
              >
                <div
                  className={`w-16 h-16 rounded-xl ${feature.bgColor} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}
                >
                  <Icon className={`w-8 h-8 ${feature.color}`} />
                </div>

                <h3 className="text-xl md:text-2xl font-bold text-gray-900 mb-3">
                  {feature.title}
                </h3>

                <p className="text-gray-600 leading-relaxed">
                  {feature.description}
                </p>
              </div>
            );
          })}
        </div>

        <div className="mt-16 bg-gradient-to-r from-cyan-500 to-blue-600 rounded-3xl p-8 md:p-12 text-center text-white">
          <h3 className="text-2xl md:text-3xl lg:text-4xl font-bold mb-4">
            Ready to Start Your Adventure?
          </h3>
          <p className="text-lg md:text-xl mb-8 opacity-90 max-w-2xl mx-auto">
            Join thousands of happy travelers who have made their dream trips a
            reality with SquareOut
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <button className="bg-yellow-400 text-gray-900 px-8 py-4 rounded-full font-semibold hover:bg-yellow-500 transition-colors shadow-lg hover:shadow-xl transform hover:scale-105 duration-300">
              Browse All Trips
            </button>
            <button className="bg-white text-cyan-600 px-8 py-4 rounded-full font-semibold hover:bg-gray-100 transition-colors shadow-lg hover:shadow-xl transform hover:scale-105 duration-300">
              Contact Us
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
