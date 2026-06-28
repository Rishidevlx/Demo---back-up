import { Trash2, Plus, Minus, ShoppingBag, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useState } from 'react';
import ProductCard from '../components/ProductCard';

export default function Cart() {
  // Interactive cart items state
  const [cartItems, setCartItems] = useState([
    { id: 1, name: 'Signature Chicken Briyani', size: 'Medium', price: 270, quantity: 2, image: null },
    { id: 2, name: 'Chicken 65 Side', size: 'Regular', price: 150, quantity: 1, image: null }
  ]);

  const updateQuantity = (id, delta) => {
    setCartItems(cartItems.map(item => {
      if (item.id === id) {
        return { ...item, quantity: Math.max(1, item.quantity + delta) };
      }
      return item;
    }));
  };

  const removeItem = (id) => {
    setCartItems(cartItems.filter(item => item.id !== id));
  };

  const subtotal = cartItems.reduce((acc, item) => acc + (item.price * item.quantity), 0);
  const tax = subtotal * 0.05; // 5% GST
  const total = subtotal + tax + 40; // 40 Delivery

  const relatedFoods = [
    { id: 6, name: 'Bread Halwa', price: 80, rating: 4.9, description: 'Sweet traditional desert dessert perfectly satisfying your cravings.', category: 'Dessert' },
    { id: 7, name: 'Brinjal Curry (Ennai Kathirikai)', price: 120, rating: 4.8, description: 'Perfect tangy side dish that compliments briyani beautifully.', category: 'Side' },
  ];

  const lastOrdered = [
    { id: 5, name: 'Mutton Chukka', price: 320, rating: 4.8, description: 'Spicy Chettinad style mutton chukka infused with rich spices.', category: 'Side' },
    { id: 8, name: 'Tandoori Chicken', price: 250, rating: 4.7, description: 'Classic smoky tandoori chicken grilled to perfection.', category: 'Side' },
  ];

  return (
    <div className="bg-slate-50 min-h-screen pt-24 pb-20 px-4">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-4xl font-black text-gray-900 mb-8 tracking-tight">Your Cart</h1>
        
        <div className="grid lg:grid-cols-3 gap-8 mb-16">
          {/* Cart Items List */}
          <div className="lg:col-span-2 space-y-6">
            {cartItems.map((item) => (
              <div key={item.id} className="bg-white p-6 rounded-[2rem] shadow-sm border border-gray-100 flex flex-col sm:flex-row items-center gap-6 relative group hover:shadow-md transition-shadow">
                 <div className="w-24 h-24 bg-gradient-to-br from-gray-50 to-gray-100 rounded-2xl flex items-center justify-center flex-shrink-0 border border-gray-100/50">
                    <span className="text-[10px] uppercase tracking-wider text-gray-400 font-bold p-2 text-center leading-tight">{item.name} Image</span>
                 </div>
                 <div className="flex-grow text-center sm:text-left">
                    <h3 className="text-xl font-bold text-gray-900 mb-1">{item.name}</h3>
                    <p className="text-gray-500 font-medium mb-4 text-sm bg-gray-50 inline-block px-2 py-0.5 rounded-md">Size: {item.size}</p>
                    <div className="flex items-center justify-center sm:justify-start gap-4">
                      <span className="text-2xl font-black text-red-500">₹{item.price * item.quantity}</span>
                      <div className="bg-gray-50 p-1.5 rounded-xl flex items-center border border-gray-200/60 sm:ml-6">
                        <button onClick={() => updateQuantity(item.id, -1)} className="w-8 h-8 flex items-center justify-center text-gray-500 hover:text-red-500 transition-colors bg-white rounded-lg shadow-sm"><Minus className="w-4 h-4"/></button>
                        <span className="w-8 text-center font-bold text-gray-900">{item.quantity}</span>
                        <button onClick={() => updateQuantity(item.id, 1)} className="w-8 h-8 flex items-center justify-center text-gray-500 hover:text-green-500 transition-colors bg-white rounded-lg shadow-sm"><Plus className="w-4 h-4"/></button>
                      </div>
                    </div>
                 </div>
                 <button onClick={() => removeItem(item.id)} className="absolute top-4 right-4 sm:relative sm:top-0 sm:right-0 w-10 h-10 flex items-center justify-center text-gray-400 hover:text-red-500 transition-colors bg-gray-50 rounded-full hover:bg-red-50">
                    <Trash2 className="w-4 h-4" />
                 </button>
              </div>
            ))}
          </div>

          {/* Cart Summary */}
          <div className="lg:col-span-1">
            <div className="bg-white p-8 rounded-[2rem] shadow-xl shadow-red-500/5 border border-gray-100/50 sticky top-24">
               <h3 className="text-2xl font-black text-gray-900 mb-6">Order Summary</h3>
               
               <div className="space-y-4 text-gray-600 font-medium mb-6">
                 <div className="flex justify-between">
                   <span>Subtotal</span>
                   <span className="text-gray-900 font-bold">₹{subtotal.toFixed(0)}</span>
                 </div>
                 <div className="flex justify-between">
                   <span>Taxes & GST (5%)</span>
                   <span className="text-gray-900 font-bold">₹{tax.toFixed(0)}</span>
                 </div>
                 <div className="flex justify-between">
                   <span>Delivery Fee</span>
                   <span className="text-gray-900 font-bold">₹40</span>
                 </div>
               </div>
               
               <div className="border-t border-gray-100 pt-6 mb-8">
                 <div className="flex justify-between items-end">
                   <span className="text-lg font-bold text-gray-900 mb-1">Total</span>
                   <span className="text-4xl font-black text-red-500">₹{total.toFixed(0)}</span>
                 </div>
               </div>
               
               <Link to="/checkout" className="w-full bg-gradient-to-r from-red-500 to-red-600 hover:from-red-600 hover:to-red-700 text-white py-4 rounded-2xl font-black text-lg transition-transform shadow-[0_10px_20px_-10px_rgba(239,68,68,0.5)] transform hover:-translate-y-1 flex justify-center items-center gap-2">
                 Proceed to Checkout <ArrowRight className="w-5 h-5" />
               </Link>
            </div>
          </div>
        </div>

        {/* Recommendations Section */}
        <div className="space-y-12">
          <div>
            <div className="flex items-center gap-3 mb-8">
              <div className="bg-yellow-100 text-yellow-600 p-2.5 rounded-xl"><ShoppingBag className="w-6 h-6" /></div>
              <h2 className="text-2xl font-black text-gray-900">Frequently Ordered Together</h2>
            </div>
            <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
              {relatedFoods.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          </div>

          <div>
            <div className="flex items-center gap-3 mb-8">
              <div className="bg-green-100 text-green-600 p-2.5 rounded-xl"><Plus className="w-6 h-6" /></div>
              <h2 className="text-2xl font-black text-gray-900">Your Last Orders</h2>
            </div>
            <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
              {lastOrdered.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
