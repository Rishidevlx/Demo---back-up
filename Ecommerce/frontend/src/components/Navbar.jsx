import { Link } from 'react-router-dom';
import { Home, Info, Utensils, Phone, User, ShoppingCart } from 'lucide-react';

export default function Navbar() {
  return (
    <nav className="fixed top-0 left-0 right-0 bg-white shadow-sm z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex-shrink-0 flex items-center">
            <Link to="/" className="text-2xl font-bold text-red-500 flex items-center gap-2">
              <Utensils className="h-6 w-6 text-yellow-500" />
              Aasife Briyani
            </Link>
          </div>
          <div className="hidden sm:flex space-x-8">
            <Link to="/" className="text-gray-700 hover:text-red-500 flex items-center gap-1 font-medium transition-colors"><Home className="w-4 h-4" /> Home</Link>
            <Link to="/about" className="text-gray-700 hover:text-red-500 flex items-center gap-1 font-medium transition-colors"><Info className="w-4 h-4" /> About</Link>
            <Link to="/recipe" className="text-gray-700 hover:text-red-500 flex items-center gap-1 font-medium transition-colors"><Utensils className="w-4 h-4" /> Recipe</Link>
            <Link to="/contact" className="text-gray-700 hover:text-red-500 flex items-center gap-1 font-medium transition-colors"><Phone className="w-4 h-4" /> Contact</Link>
            <Link to="/cart" className="text-gray-700 hover:text-red-500 flex items-center gap-1 font-medium transition-colors"><ShoppingCart className="w-4 h-4" /> Cart</Link>
            <Link to="/auth" className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-md transition-colors flex items-center gap-1 font-medium"><User className="w-4 h-4" /> Login</Link>
          </div>
        </div>
      </div>
    </nav>
  );
}
