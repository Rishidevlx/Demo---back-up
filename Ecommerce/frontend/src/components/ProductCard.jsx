import { Star } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function ProductCard({ product }) {
  return (
    <Link to={`/recipe/${product.id}`} className="block group h-full">
      <div className="rounded-2xl overflow-hidden shadow-sm hover:shadow-xl border border-gray-100 transition-all duration-300 transform group-hover:-translate-y-1 bg-white h-full flex flex-col">
        <div className="h-48 bg-gray-100 flex items-center justify-center relative overflow-hidden">
          {product.image ? (
            <img src={product.image} alt={product.name} className="w-full h-full object-cover" />
          ) : (
            <div className="text-gray-400 font-medium text-sm px-4 text-center">
              {product.name} Image
            </div>
          )}
          <div className="absolute inset-0 bg-yellow-400 opacity-0 group-hover:opacity-10 transition-opacity"></div>
          <div className="absolute top-3 right-3 bg-white px-2 py-1 rounded-md shadow-sm flex items-center text-yellow-500">
            <Star className="w-3.5 h-3.5 fill-current" />
            <span className="ml-1 text-xs font-bold text-gray-800">{product.rating || "4.5"}</span>
          </div>
        </div>
        <div className="p-5 flex flex-col flex-grow">
          <h3 className="text-lg font-bold text-gray-900 group-hover:text-red-500 transition-colors mb-2 line-clamp-1">{product.name}</h3>
          <p className="text-gray-500 text-sm mb-4 leading-relaxed line-clamp-2 flex-grow">{product.description}</p>
          <div className="flex justify-between items-end pt-4 border-t border-gray-100 mt-auto">
            <div>
              <p className="text-[10px] uppercase tracking-wider text-gray-400 mb-0.5 font-semibold">Starts from</p>
              <span className="text-xl font-extrabold text-red-500">₹{product.price}</span>
            </div>
            <button className="bg-yellow-400 hover:bg-yellow-500 text-gray-900 px-4 py-2 rounded-lg font-bold transition-colors text-sm shadow-sm">
              Add +
            </button>
          </div>
        </div>
      </div>
    </Link>
  );
}
