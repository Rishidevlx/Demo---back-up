import { useState } from 'react';
import { ArrowLeft, CheckCircle2, CreditCard, Wallet, Banknote } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Checkout() {
  const [paymentMethod, setPaymentMethod] = useState('cod');
  
  // Dummy order summary
  const subtotal = 690;
  const tax = 34.5;
  const delivery = 40;
  const total = subtotal + tax + delivery;

  return (
    <div className="bg-slate-50 min-h-screen pt-24 pb-20 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="flex items-center justify-between mb-8">
          <Link to="/cart" className="inline-flex items-center text-gray-500 hover:text-red-500 font-bold transition-all hover:-translate-x-1">
            <ArrowLeft className="w-5 h-5 mr-2" /> Back to Cart
          </Link>
          <div className="flex items-center text-sm font-bold text-gray-400">
            <span className="text-red-500">Cart</span>
            <span className="mx-2">→</span>
            <span className="text-gray-900 border-b-2 border-red-500 pb-1">Checkout</span>
            <span className="mx-2">→</span>
            <span>Payment</span>
          </div>
        </div>

        <h1 className="text-4xl font-black text-gray-900 mb-8 tracking-tight">Secure Checkout</h1>

        <div className="grid lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-8">
            {/* Delivery Address Section */}
            <div className="bg-white rounded-[2rem] p-8 shadow-sm border border-gray-100/80">
              <h2 className="text-2xl font-black text-gray-900 mb-6">Delivery Details</h2>
              <form className="space-y-5" onSubmit={(e) => e.preventDefault()}>
                <div className="grid sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-sm font-bold text-gray-700 mb-2">First Name</label>
                    <input type="text" className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-red-500 focus:border-red-500 outline-none transition-all placeholder-gray-400 bg-gray-50/50" placeholder="John" />
                  </div>
                  <div>
                    <label className="block text-sm font-bold text-gray-700 mb-2">Last Name</label>
                    <input type="text" className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-red-500 focus:border-red-500 outline-none transition-all placeholder-gray-400 bg-gray-50/50" placeholder="Doe" />
                  </div>
                </div>
                
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-2">Phone Number</label>
                  <input type="tel" className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-red-500 focus:border-red-500 outline-none transition-all placeholder-gray-400 bg-gray-50/50" placeholder="+91 98765 43210" />
                </div>

                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-2">Delivery Address</label>
                  <input type="text" className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-red-500 focus:border-red-500 outline-none transition-all placeholder-gray-400 bg-gray-50/50 mb-4" placeholder="Street Address, Appt, Suite, etc." />
                  <div className="grid sm:grid-cols-2 gap-5">
                    <input type="text" className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-red-500 focus:border-red-500 outline-none transition-all placeholder-gray-400 bg-gray-50/50" placeholder="City" />
                    <input type="text" className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-red-500 focus:border-red-500 outline-none transition-all placeholder-gray-400 bg-gray-50/50" placeholder="Pincode" />
                  </div>
                </div>
              </form>
            </div>

            {/* Payment Method Section */}
            <div className="bg-white rounded-[2rem] p-8 shadow-sm border border-gray-100/80">
              <h2 className="text-2xl font-black text-gray-900 mb-6">Payment Method</h2>
              <div className="space-y-4">
                <label className={`block relative p-5 border-2 rounded-2xl cursor-pointer transition-all ${paymentMethod === 'cod' ? 'border-red-500 bg-red-50/30' : 'border-gray-200 hover:border-red-200 bg-white'}`}>
                  <input type="radio" name="payment" value="cod" className="absolute opacity-0" checked={paymentMethod === 'cod'} onChange={() => setPaymentMethod('cod')} />
                  <div className="flex items-center gap-4">
                    <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center ${paymentMethod === 'cod' ? 'border-red-500 bg-red-500' : 'border-gray-300'}`}>
                      {paymentMethod === 'cod' && <div className="w-2 h-2 rounded-full bg-white"></div>}
                    </div>
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-green-100 text-green-600 rounded-xl flex items-center justify-center"><Banknote className="w-5 h-5" /></div>
                      <div>
                        <h4 className="font-bold text-gray-900">Cash on Delivery</h4>
                        <p className="text-sm text-gray-500 font-medium">Pay via cash or UPI to the delivery executive directly</p>
                      </div>
                    </div>
                  </div>
                </label>

                <label className={`block relative p-5 border-2 rounded-2xl cursor-pointer transition-all ${paymentMethod === 'upi' ? 'border-red-500 bg-red-50/30' : 'border-gray-200 hover:border-red-200 bg-white'}`}>
                  <input type="radio" name="payment" value="upi" className="absolute opacity-0" checked={paymentMethod === 'upi'} onChange={() => setPaymentMethod('upi')} />
                  <div className="flex items-center gap-4">
                    <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center ${paymentMethod === 'upi' ? 'border-red-500 bg-red-500' : 'border-gray-300'}`}>
                      {paymentMethod === 'upi' && <div className="w-2 h-2 rounded-full bg-white"></div>}
                    </div>
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-blue-100 text-blue-600 rounded-xl flex items-center justify-center"><Wallet className="w-5 h-5" /></div>
                      <div>
                        <h4 className="font-bold text-gray-900">UPI Payments</h4>
                        <p className="text-sm text-gray-500 font-medium">Google Pay, PhonePe, Paytm, and more</p>
                      </div>
                    </div>
                  </div>
                </label>

                <label className={`block relative p-5 border-2 rounded-2xl cursor-pointer transition-all ${paymentMethod === 'card' ? 'border-red-500 bg-red-50/30' : 'border-gray-200 hover:border-red-200 bg-white'}`}>
                  <input type="radio" name="payment" value="card" className="absolute opacity-0" checked={paymentMethod === 'card'} onChange={() => setPaymentMethod('card')} />
                  <div className="flex items-center gap-4">
                    <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center ${paymentMethod === 'card' ? 'border-red-500 bg-red-500' : 'border-gray-300'}`}>
                      {paymentMethod === 'card' && <div className="w-2 h-2 rounded-full bg-white"></div>}
                    </div>
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-purple-100 text-purple-600 rounded-xl flex items-center justify-center"><CreditCard className="w-5 h-5" /></div>
                      <div>
                        <h4 className="font-bold text-gray-900">Credit / Debit Card</h4>
                        <p className="text-sm text-gray-500 font-medium">Visa, Mastercard, RuPay</p>
                      </div>
                    </div>
                  </div>
                </label>
              </div>
            </div>
          </div>

          <div className="lg:col-span-1">
            <div className="bg-white p-8 rounded-[2rem] shadow-xl shadow-red-500/5 border border-gray-100/50 sticky top-24">
               <h3 className="text-2xl font-black text-gray-900 mb-6">Final Order</h3>
               
               <div className="space-y-4 mb-6 pb-6 border-b border-gray-100">
                 {/* Mini order list items */}
                 <div className="flex justify-between items-center bg-gray-50 p-3 rounded-xl">
                   <div>
                     <p className="font-bold text-gray-900 text-sm">Signature Chicken Briyani</p>
                     <p className="text-xs text-gray-500 font-medium">Medium x 2</p>
                   </div>
                   <span className="font-bold text-gray-900 text-sm">₹540</span>
                 </div>
                 <div className="flex justify-between items-center bg-gray-50 p-3 rounded-xl">
                   <div>
                     <p className="font-bold text-gray-900 text-sm">Chicken 65 Side</p>
                     <p className="text-xs text-gray-500 font-medium">Regular x 1</p>
                   </div>
                   <span className="font-bold text-gray-900 text-sm">₹150</span>
                 </div>
               </div>
               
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
                   <span className="text-gray-900 font-bold">₹{delivery.toFixed(0)}</span>
                 </div>
               </div>
               
               <div className="bg-green-50 text-green-700 p-4 rounded-xl flex items-center gap-3 mb-6 font-bold border border-green-100">
                 <CheckCircle2 className="w-5 h-5" /> Code &quot;FREEDEL&quot; Applied
               </div>
               
               <div className="border-t border-gray-100 pt-6 mb-8">
                 <div className="flex justify-between items-end">
                   <span className="text-lg font-bold text-gray-900 mb-1">To Pay</span>
                   <span className="text-4xl font-black text-red-500">₹{total.toFixed(0)}</span>
                 </div>
               </div>
               
               <button className="w-full bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 text-white py-4 rounded-2xl font-black text-lg transition-transform shadow-[0_10px_20px_-10px_rgba(34,197,94,0.5)] transform hover:-translate-y-1">
                 Confirm Order
               </button>
               <p className="text-center text-xs text-gray-400 mt-4 font-medium flex items-center justify-center gap-1">
                 <CheckCircle2 className="w-3 h-3" /> 100% Safe and Secure Payments
               </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
