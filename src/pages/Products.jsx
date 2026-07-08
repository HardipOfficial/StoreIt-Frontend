import { Link } from 'react-router-dom';
import { Filter, ChevronDown } from 'lucide-react';

const Products = () => {
  return (
    <div className="bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between border-b border-gray-200 pb-6 mb-8">
          <h1 className="text-4xl font-extrabold text-gray-900 tracking-tight">All Products</h1>
          <div className="mt-4 md:mt-0 flex items-center space-x-4">
            <button className="flex items-center text-gray-700 hover:text-primary-600 font-medium">
              <Filter className="w-5 h-5 mr-2" />
              Filters
            </button>
            <div className="relative">
              <button className="flex items-center text-gray-700 hover:text-primary-600 font-medium border border-gray-300 rounded-md px-3 py-2">
                Sort By
                <ChevronDown className="w-4 h-4 ml-2" />
              </button>
            </div>
          </div>
        </div>

        <div className="flex flex-col md:flex-row gap-8">
          {/* Sidebar Filters */}
          <div className="w-full md:w-64 flex-shrink-0 space-y-8">
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Categories</h3>
              <ul className="space-y-2">
                {['Electronics', 'Clothing', 'Home & Garden', 'Sports'].map(category => (
                  <li key={category}>
                    <label className="flex items-center">
                      <input type="checkbox" className="rounded border-gray-300 text-primary-600 focus:ring-primary-500" />
                      <span className="ml-3 text-gray-600 hover:text-gray-900">{category}</span>
                    </label>
                  </li>
                ))}
              </ul>
            </div>
            
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Price Range</h3>
              <div className="flex items-center space-x-2">
                <input type="number" placeholder="Min" className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-primary-500" />
                <span className="text-gray-500">-</span>
                <input type="number" placeholder="Max" className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-primary-500" />
              </div>
            </div>
          </div>

          {/* Product Grid */}
          <div className="flex-1">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {[1, 2, 3, 4, 5, 6, 7, 8, 9].map((item) => (
                <div key={item} className="group relative bg-white border border-gray-200 rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col overflow-hidden">
                  <div className="aspect-w-1 aspect-h-1 bg-gray-100 group-hover:opacity-75 transition-opacity h-56 flex items-center justify-center">
                    <span className="text-gray-400 font-medium">Image {item}</span>
                  </div>
                  <div className="p-4 flex flex-col flex-1">
                    <h3 className="text-lg font-semibold text-gray-900">
                      <Link to={`/product/${item}`}>
                        <span aria-hidden="true" className="absolute inset-0" />
                        Product Name {item}
                      </Link>
                    </h3>
                    <p className="mt-1 text-sm text-gray-500 mb-4">Brand Name</p>
                    <div className="flex items-center justify-between mt-auto">
                      <p className="text-xl font-bold text-gray-900">${(item * 19.99).toFixed(2)}</p>
                      <button className="z-10 relative bg-primary-600 text-white hover:bg-primary-700 rounded-full p-2 transition-colors">
                        <span className="sr-only">Add to cart</span>
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" /></svg>
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            
            {/* Pagination */}
            <div className="mt-12 flex justify-center">
              <nav className="relative z-0 inline-flex rounded-md shadow-sm -space-x-px" aria-label="Pagination">
                <button className="relative inline-flex items-center px-2 py-2 rounded-l-md border border-gray-300 bg-white text-sm font-medium text-gray-500 hover:bg-gray-50">
                  Previous
                </button>
                <button className="relative inline-flex items-center px-4 py-2 border border-gray-300 bg-white text-sm font-medium text-gray-700 hover:bg-gray-50">
                  1
                </button>
                <button className="relative inline-flex items-center px-4 py-2 border border-primary-500 bg-primary-50 text-sm font-medium text-primary-600">
                  2
                </button>
                <button className="relative inline-flex items-center px-4 py-2 border border-gray-300 bg-white text-sm font-medium text-gray-700 hover:bg-gray-50">
                  3
                </button>
                <button className="relative inline-flex items-center px-2 py-2 rounded-r-md border border-gray-300 bg-white text-sm font-medium text-gray-500 hover:bg-gray-50">
                  Next
                </button>
              </nav>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Products;
