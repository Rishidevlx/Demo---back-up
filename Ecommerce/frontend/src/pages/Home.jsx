import { Link } from 'react-router-dom';
import { ArrowRight, Star } from 'lucide-react';

export default function Home() {
  const featuredItems = [
    { id: 1, name: 'Chicken Briyani', price: 180, rating: 4.8 },
    { id: 2, name: 'Mutton Briyani', price: 280, rating: 4.9 },
    { id: 3, name: 'Fish Briyani', price: 250, rating: 4.7 }
  ];

  return (
    <div className="w-full">
      {/* Hero Section */}
      <section className="pt-24 pb-16 px-4 bg-gradient-to-br from-white to-yellow-50">
        <div className="max-w-7xl mx-auto flex flex-col items-center text-center">
          <h1 className="text-5xl md:text-6xl font-extrabold text-gray-900 mb-6 leading-tight">
            Authentic Taste of <span className="text-red-500">Briyani</span>
          </h1>
          <p className="text-lg text-gray-600 mb-8 max-w-2xl">
            Experience the rich, aromatic flavors of our traditional briyani. Cooked with passion, using premium spices and served with love.
          </p>
          <div className="flex gap-4">
            <Link to="/recipe" className="px-8 py-3 bg-red-500 hover:bg-red-600 text-white font-medium rounded-full transition-all shadow-lg hover:shadow-xl flex items-center gap-2 transform hover:-translate-y-1">
              Explore Menu <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Featured Section */}
      <section className="py-16 px-4 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-800 mb-2">Our Signature Dishes</h2>
            <div className="w-24 h-1 bg-yellow-400 mx-auto rounded-full"></div>
          </div>
          
          <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-8">
            {featuredItems.map((item) => (
              <div key={item.id} className="rounded-2xl overflow-hidden shadow-md border border-gray-100 group cursor-pointer hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 bg-white">
                <div className="h-48 bg-gray-100 flex items-center justify-center relative overflow-hidden">
                  <span className="text-gray-400 text-sm">Image: {item.name}</span>
                  <div className="absolute inset-0 bg-yellow-500 opacity-0 group-hover:opacity-10 transition-opacity"></div>
                </div>
                <div className="p-6">
                  <div className="flex justify-between items-start mb-2">
                    <h3 className="text-xl font-bold text-gray-900">{item.name}</h3>
                    <div className="flex items-center text-yellow-500 bg-yellow-50 px-2 py-1 rounded-md">
                      <Star className="w-3.5 h-3.5 fill-current" />
                      <span className="ml-1 text-sm font-bold">{item.rating}</span>
                    </div>
                  </div>
                  <p className="text-gray-500 text-sm mb-5 leading-relaxed">A perfect blend of spices and tender meat, cooked slowly for the ultimate taste experience.</p>
                  <div className="flex justify-between items-center pt-4 border-t border-gray-100">
                    <span className="text-2xl font-bold text-red-500">₹{item.price}</span>
                    <button className="bg-white border-2 border-yellow-400 text-gray-800 hover:bg-yellow-400 px-4 py-2 rounded-lg font-bold transition-colors text-sm shadow-sm">
                      View Details
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
          
          <div className="text-center mt-12">
            <Link to="/recipe" className="inline-block px-6 py-3 border-2 border-red-500 text-red-500 hover:bg-red-50 font-bold rounded-lg transition-colors">
              View All Recipes
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
