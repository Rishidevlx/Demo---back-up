import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import axios from 'axios';
import { Star, ArrowLeft, ShoppingBag, Plus, Minus, Info } from 'lucide-react';

export default function ProductDetails() {
  const { id } = useParams();
  const [selectedSize, setSelectedSize] = useState('Medium');
  const [quantity, setQuantity] = useState(1);
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProductDetails = async () => {
      try {
        const { data } = await axios.get(`http://localhost:5000/api/products/${id}`);
        // Add dynamic sizes for UI presentation
        setProduct({
          ...data,
          sizes: [
            { name: 'Small', multiplier: 1, label: 'Serves 1' },
            { name: 'Medium', multiplier: 1.5, label: 'Serves 1-2' },
            { name: 'Large', multiplier: 2.2, label: 'Serves 2-3' }
          ]
        });
      } catch (error) {
        console.error("Failed to fetch product:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchProductDetails();
  }, [id]);

  if (loading) return <div className="min-h-screen pt-32 text-center font-bold text-xl text-gray-500 animate-pulse">Loading Product Details...</div>;
  if (!product) return <div className="min-h-screen pt-32 text-center font-bold text-xl text-red-500">Product Not Found</div>;
  
  const selectedSizeInfo = product.sizes.find(s => s.name === selectedSize);
  const currentPrice = (product.basePrice * selectedSizeInfo.multiplier).toFixed(0);
  const totalPrice = (currentPrice * quantity).toFixed(0);

  // Fake reviews deleted as requested
  const reviews = [];

  return (
    <div className="bg-slate-50 min-h-screen pt-24 pb-20 px-4">
      <div className="max-w-6xl mx-auto">
        <Link to="/recipe" className="inline-flex items-center text-gray-500 hover:text-red-500 mb-6 font-bold transition-all hover:-translate-x-1">
          <ArrowLeft className="w-5 h-5 mr-2" /> Back to Menu
        </Link>

        {/* Product Viewer */}
        <div className="bg-white rounded-[2rem] shadow-xl shadow-red-500/5 overflow-hidden mb-12 border border-gray-100/50 relative">
          <div className="grid lg:grid-cols-2">
            
            {/* Image Side */}
            <div className="bg-gradient-to-br from-yellow-50 via-white to-red-50 h-80 lg:h-auto flex items-center justify-center relative border-b lg:border-b-0 lg:border-r border-gray-100 p-8">
              {/* Artistic Background Shape */}
              <div className="absolute inset-0 overflow-hidden">
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-yellow-400/20 rounded-full blur-3xl"></div>
                <div className="absolute top-1/2 left-1/4 -translate-y-1/2 w-48 h-48 bg-red-400/10 rounded-full blur-2xl"></div>
              </div>
              
              <div className="relative z-10 text-center">
                 <div className="w-56 h-56 mx-auto bg-white/60 backdrop-blur-md rounded-full shadow-[0_20px_50px_-12px_rgba(0,0,0,0.1)] border border-white/80 flex items-center justify-center p-6">
                    <span className="text-gray-400 font-extrabold tracking-widest text-sm uppercase text-center leading-relaxed">
                      {product.name}<br/>Image
                    </span>
                 </div>
              </div>
            </div>
            
            {/* Details Side */}
            <div className="p-6 sm:p-10 lg:p-12 flex flex-col justify-center">
              <div className="flex items-center justify-between mb-4 flex-wrap gap-4">
                <span className="bg-red-50 text-red-600 px-4 py-1.5 rounded-full text-xs font-black tracking-widest uppercase border border-red-100 shadow-sm">
                  {product.category}
                </span>
                
                <div className="flex items-center text-yellow-500 bg-yellow-50 px-3 py-1.5 rounded-full border border-yellow-100/50">
                  <Star className="w-4 h-4 fill-current" />
                  <span className="ml-1.5 font-bold text-gray-900">{product.rating}</span>
                  <span className="text-gray-500 text-xs ml-2 font-medium">({product.reviewsCount} reviews)</span>
                </div>
              </div>
              
              <h1 className="text-3xl lg:text-5xl font-black text-gray-900 mb-4 leading-tight tracking-tight">
                {product.name}
              </h1>
              
              <p className="text-gray-500 text-lg leading-relaxed mb-8 font-medium">
                {product.description}
              </p>
              
              {/* Size Selector */}
              <div className="mb-8 p-6 bg-gray-50/80 rounded-3xl border border-gray-100">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-sm font-black text-gray-900 uppercase tracking-widest">Portion Size</h3>
                  <span className="text-xs font-bold text-gray-400 bg-gray-200/50 px-2 py-1 rounded flex items-center gap-1"><Info className="w-3 h-3"/> {selectedSizeInfo.label}</span>
                </div>
                <div className="grid grid-cols-3 gap-3">
                  {product.sizes.map((size) => (
                    <button
                      key={size.name}
                      onClick={() => setSelectedSize(size.name)}
                      className={`py-3 px-2 rounded-2xl border-2 font-bold transition-all duration-300 ${
                        selectedSize === size.name
                          ? 'border-red-500 bg-white text-red-500 shadow-md transform scale-105'
                          : 'border-transparent bg-white text-gray-500 hover:border-gray-200 shadow-sm'
                      }`}
                    >
                      {size.name}
                    </button>
                  ))}
                </div>
              </div>

              {/* Price & Add to Cart */}
              <div className="flex flex-col sm:flex-row items-center gap-6 mt-auto">
                {/* Quantity */}
                <div className="bg-gray-100/80 p-1.5 rounded-2xl flex items-center w-full sm:w-auto self-start sm:self-auto border border-gray-200/50">
                  <button onClick={() => setQuantity(Math.max(1, quantity - 1))} className="w-12 h-12 flex items-center justify-center bg-white rounded-xl shadow-sm hover:text-red-500 transition-colors text-gray-600">
                    <Minus className="w-5 h-5"/>
                  </button>
                  <span className="w-12 text-center font-black text-xl text-gray-900">{quantity}</span>
                  <button onClick={() => setQuantity(quantity + 1)} className="w-12 h-12 flex items-center justify-center bg-white rounded-xl shadow-sm hover:text-green-500 transition-colors text-gray-600">
                    <Plus className="w-5 h-5"/>
                  </button>
                </div>

                <div className="w-full sm:w-auto flex-grow">
                  <button className="w-full bg-gradient-to-r from-red-500 to-red-600 hover:from-red-600 hover:to-red-700 text-white px-8 py-4 rounded-2xl font-black text-lg transition-all shadow-[0_10px_20px_-10px_rgba(239,68,68,0.5)] hover:shadow-[0_10px_20px_-10px_rgba(239,68,68,0.7)] flex items-center justify-center gap-3 transform hover:-translate-y-1">
                    <ShoppingBag className="w-6 h-6" />
                    <span>Add to Order - ₹{totalPrice}</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Review Section */}
        <div className="bg-white rounded-[2rem] shadow-xl shadow-yellow-500/5 border border-gray-100/50 p-8 lg:p-12 mb-8">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-8 gap-4">
            <div>
              <h2 className="text-3xl font-black text-gray-900 tracking-tight">Customer Reviews</h2>
            </div>
            <button className="bg-yellow-400 hover:bg-yellow-500 text-gray-900 font-extrabold px-6 py-3 rounded-xl transition-all shadow-md hover:shadow-lg transform hover:-translate-y-0.5">
              Write a Review
            </button>
          </div>
          
          <div className="mt-8 text-center bg-gray-50/50 rounded-3xl py-16 border-2 border-dashed border-gray-200">
             <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center mx-auto mb-4 shadow-sm border border-gray-100">
               <Star className="w-8 h-8 text-gray-300" />
             </div>
             <h3 className="text-xl font-bold text-gray-900 mb-2">No Reviews Yet</h3>
             <p className="text-gray-500 font-medium">Be the first one to review {product.name}!</p>
          </div>
        </div>
      </div>
    </div>
  );
}
