import { useState } from 'react';
import axios from 'axios';

export default function LoginSignup() {
  const [isLogin, setIsLogin] = useState(true);
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const endpoint = isLogin ? '/api/auth/login' : '/api/auth/register';
      const payload = isLogin ? { email, password } : { fullName, email, password };
      const { data } = await axios.post(`http://localhost:5000${endpoint}`, payload);
      alert('Success! Token: ' + data.token);
    } catch (error) {
      alert(error.response?.data?.message || 'Authentication error');
    }
  };

  return (
    <div className="pt-24 pb-16 px-4 min-h-screen flex items-center justify-center bg-gradient-to-br from-red-50 via-white to-yellow-50">
      <div className="max-w-md w-full bg-white rounded-3xl shadow-2xl overflow-hidden border border-gray-100">
        <div className="flex bg-gray-50 border-b border-gray-100">
          <button 
            className={`flex-1 py-4 text-center font-bold tracking-wide transition-colors ${
              isLogin 
                ? 'bg-white text-red-500 border-t-4 border-t-red-500 shadow-sm' 
                : 'text-gray-400 hover:text-gray-700 border-t-4 border-t-transparent'
            }`}
            onClick={() => setIsLogin(true)}
          >
            LOGIN
          </button>
          <button 
            className={`flex-1 py-4 text-center font-bold tracking-wide transition-colors ${
              !isLogin 
                ? 'bg-white text-red-500 border-t-4 border-t-red-500 shadow-sm' 
                : 'text-gray-400 hover:text-gray-700 border-t-4 border-t-transparent'
            }`}
            onClick={() => setIsLogin(false)}
          >
            SIGN UP
          </button>
        </div>

        <div className="p-8 sm:p-10">
          <h2 className="text-3xl font-extrabold text-gray-900 mb-2 text-center">
            {isLogin ? 'Welcome Back!' : 'Create Account'}
          </h2>
          <p className="text-gray-500 text-center mb-8 font-medium">
            {isLogin ? 'Login to order your favorite briyani.' : 'Sign up to get started with deliciousness.'}
          </p>

          <form className="space-y-5" onSubmit={handleSubmit}>
            {!isLogin && (
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-1">Full Name</label>
                <input type="text" value={fullName} onChange={e => setFullName(e.target.value)} required className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-yellow-400 focus:border-yellow-400 outline-none transition-all placeholder-gray-400" placeholder="John Doe" />
              </div>
            )}
            <div>
              <label className="block text-sm font-bold text-gray-700 mb-1">Email Address</label>
              <input type="email" value={email} onChange={e => setEmail(e.target.value)} required className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-yellow-400 focus:border-yellow-400 outline-none transition-all placeholder-gray-400" placeholder="you@example.com" />
            </div>
            <div>
              <div className="flex justify-between items-center mb-1">
                <label className="block text-sm font-bold text-gray-700">Password</label>
                {isLogin && <a href="#" className="text-xs font-bold text-red-500 hover:text-red-600 transition-colors">Forgot password?</a>}
              </div>
              <input type="password" value={password} onChange={e => setPassword(e.target.value)} required className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-yellow-400 focus:border-yellow-400 outline-none transition-all placeholder-gray-400" placeholder="••••••••" />
            </div>
            
            <button type="submit" className="w-full bg-yellow-400 hover:bg-yellow-500 text-gray-900 font-extrabold text-lg py-4 rounded-xl transition-all shadow-md hover:shadow-lg transform hover:-translate-y-0.5 mt-6">
              {isLogin ? 'Log In' : 'Sign Up'}
            </button>
          </form>
          
          <div className="mt-8 text-center text-sm text-gray-500 font-medium">
            {isLogin ? "Don't have an account? " : "Already have an account? "}
            <button onClick={() => setIsLogin(!isLogin)} className="text-red-500 font-bold hover:underline">
              {isLogin ? 'Sign up' : 'Log in'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
