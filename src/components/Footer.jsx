import { Store } from 'lucide-react';
import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white mt-12">
      <div className="max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="col-span-1 md:col-span-1">
            <Link to="/" className="flex items-center gap-2 mb-4">
              <Store className="h-8 w-8 text-primary-500" />
              <span className="font-bold text-2xl tracking-tight">StoreIt</span>
            </Link>
            <p className="text-gray-400 text-sm">
              Your one-stop destination for premium products. Quality you can trust, prices you'll love.
            </p>
          </div>
          <div>
            <h3 className="text-sm font-semibold tracking-wider uppercase mb-4">Shop</h3>
            <ul className="space-y-4">
              <li><Link to="/products" className="text-base text-gray-400 hover:text-white">All Products</Link></li>
              <li><Link to="/categories" className="text-base text-gray-400 hover:text-white">Categories</Link></li>
              <li><Link to="/offers" className="text-base text-gray-400 hover:text-white">Special Offers</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="text-sm font-semibold tracking-wider uppercase mb-4">Support</h3>
            <ul className="space-y-4">
              <li><Link to="/faq" className="text-base text-gray-400 hover:text-white">FAQ</Link></li>
              <li><Link to="/shipping" className="text-base text-gray-400 hover:text-white">Shipping Info</Link></li>
              <li><Link to="/returns" className="text-base text-gray-400 hover:text-white">Returns</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="text-sm font-semibold tracking-wider uppercase mb-4">Company</h3>
            <ul className="space-y-4">
              <li><Link to="/about" className="text-base text-gray-400 hover:text-white">About Us</Link></li>
              <li><Link to="/contact" className="text-base text-gray-400 hover:text-white">Contact</Link></li>
              <li><Link to="/privacy" className="text-base text-gray-400 hover:text-white">Privacy Policy</Link></li>
            </ul>
          </div>
        </div>
        <div className="mt-8 border-t border-gray-700 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-base text-gray-400">
            &copy; {new Date().getFullYear()} StoreIt. All rights reserved.
          </p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <span className="text-gray-400 hover:text-white cursor-pointer">Facebook</span>
            <span className="text-gray-400 hover:text-white cursor-pointer">Twitter</span>
            <span className="text-gray-400 hover:text-white cursor-pointer">Instagram</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
