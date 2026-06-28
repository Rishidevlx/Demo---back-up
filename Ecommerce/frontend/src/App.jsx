import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Recipe from './pages/Recipe';
import About from './pages/About';
import ContactUs from './pages/ContactUs';
import LoginSignup from './pages/LoginSignup';
import ProductDetails from './pages/ProductDetails';
import Cart from './pages/Cart';
import Checkout from './pages/Checkout';

function App() {
  return (
    <Router>
      <Navbar />
      <main className="flex-grow pt-16">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/recipe" element={<Recipe />} />
          <Route path="/recipe/:id" element={<ProductDetails />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/checkout" element={<Checkout />} />
          <Route path="/contact" element={<ContactUs />} />
          <Route path="/auth" element={<LoginSignup />} />
        </Routes>
      </main>
      <footer className="bg-white border-t border-gray-100 p-6 text-center text-gray-500 text-sm font-medium">
        &copy; {new Date().getFullYear()} Aasife Briyani Shop. All rights reserved.
      </footer>
    </Router>
  );
}

export default App;
