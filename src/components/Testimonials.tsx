import { Star, Quote } from "lucide-react";

const testimonials = [
  {
    id: 1,
    name: "Priya Sharma",
    location: "Mumbai, India",
    rating: 5,
    image:
      "https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=200",
    text: "My Ladakh trip with Square out was absolutely incredible! The entire journey was well-organized, and the landscapes were breathtaking. Our guide was knowledgeable and friendly. Highly recommend!",
    trip: "Leh Ladakh Adventure",
  },
  {
    id: 2,
    name: "Rahul Verma",
    location: "Delhi, India",
    rating: 5,
    image:
      "https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?auto=compress&cs=tinysrgb&w=200",
    text: "Square Out made my first international trip to Bali so smooth and memorable. Everything from the itinerary to accommodations was perfect. Made amazing friends on this group tour!",
    trip: "Bali Bliss Package",
  },
  {
    id: 3,
    name: "Ananya Desai",
    location: "Bangalore, India",
    rating: 5,
    image:
      "https://images.pexels.com/photos/415829/pexels-photo-415829.jpeg?auto=compress&cs=tinysrgb&w=200",
    text: "The Goa trip was fantastic! Perfect blend of adventure and relaxation. The team was super supportive and ensured we had the best experience. Value for money was excellent!",
    trip: "Goa Beach Escape",
  },
  {
    id: 4,
    name: "Vikram Singh",
    location: "Jaipur, India",
    rating: 5,
    image:
      "https://images.pexels.com/photos/1222271/pexels-photo-1222271.jpeg?auto=compress&cs=tinysrgb&w=200",
    text: "Manali trek was challenging but absolutely worth it! SquareOut took care of every detail. The accommodations were comfortable, and the group vibe was amazing. Already planning my next trip!",
    trip: "Manali Adventure Trek",
  },
  {
    id: 5,
    name: "Sneha Patel",
    location: "Ahmedabad, India",
    rating: 5,
    image:
      "https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=200",
    text: "Dubai trip exceeded all expectations! From the Burj Khalifa to the desert safari, everything was perfectly planned. The 24/7 support made us feel secure throughout the journey.",
    trip: "Dubai Deluxe Tour",
  },
  {
    id: 6,
    name: "Arjun Mehta",
    location: "Pune, India",
    rating: 5,
    image:
      "https://images.pexels.com/photos/1024311/pexels-photo-1024311.jpeg?auto=compress&cs=tinysrgb&w=200",
    text: "Spiti Valley trip was a dream come true! The remote beauty, ancient monasteries, and starlit nights were magical. SquareOut made this difficult journey comfortable and unforgettable.",
    trip: "Spiti Valley Expedition",
  },
];

const Testimonials = () => {
  return (
    <section id="testimonials" className="py-16 md:py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12 md:mb-16">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
            What Our Travelers Say
          </h2>
          <p className="text-lg md:text-xl text-gray-600 max-w-2xl mx-auto">
            Real experiences from real travelers who explored the world with
            SquareOut
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {testimonials.map((testimonial) => (
            <div
              key={testimonial.id}
              className="bg-white rounded-2xl p-6 md:p-8 shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2"
            >
              <div className="flex items-center justify-between mb-4">
                <Quote className="w-10 h-10 text-cyan-500 opacity-50" />
                <div className="flex space-x-1">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star
                      key={i}
                      className="w-4 h-4 fill-yellow-400 text-yellow-400"
                    />
                  ))}
                </div>
              </div>

              <p className="text-gray-700 leading-relaxed mb-6">
                "{testimonial.text}"
              </p>

              <div className="pt-6 border-t border-gray-200">
                <div className="flex items-center space-x-4">
                  <img
                    src={testimonial.image}
                    alt={testimonial.name}
                    className="w-12 h-12 rounded-full object-cover"
                  />
                  <div>
                    <h4 className="font-bold text-gray-900">
                      {testimonial.name}
                    </h4>
                    <p className="text-sm text-gray-500">
                      {testimonial.location}
                    </p>
                  </div>
                </div>
                <div className="mt-3">
                  <span className="text-sm font-medium text-cyan-600">
                    {testimonial.trip}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <div className="inline-flex items-center space-x-2 bg-cyan-50 px-6 py-3 rounded-full">
            <Star className="w-5 h-5 fill-yellow-400 text-yellow-400" />
            <span className="font-semibold text-gray-900">4.9/5</span>
            <span className="text-gray-600">from 15,000+ reviews</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
