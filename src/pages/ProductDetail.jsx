import { useState } from 'react';
import { useParams } from 'react-router-dom';
import { Star, ShoppingCart, Heart, Shield, Truck, RotateCcw } from 'lucide-react';

const ProductDetail = () => {
  const { id } = useParams();
  const [quantity, setQuantity] = useState(1);

  return (
    <div className="bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="lg:grid lg:grid-cols-2 lg:gap-x-8 xl:gap-x-12">
          {/* Product Images */}
          <div className="flex flex-col-reverse">
            <div className="mt-6 w-full max-w-2xl mx-auto sm:block lg:max-w-none">
              <div className="grid grid-cols-4 gap-4" aria-orientation="horizontal" role="tablist">
                {[1, 2, 3, 4].map((img) => (
                  <button key={img} className="relative h-24 bg-gray-100 rounded-md flex items-center justify-center text-sm font-medium uppercase text-gray-900 cursor-pointer hover:bg-gray-200 focus:outline-none focus:ring focus:ring-opacity-50 focus:ring-primary-500">
                    <span className="sr-only">View Image {img}</span>
                    <span className="text-gray-400">Thumb {img}</span>
                  </button>
                ))}
              </div>
            </div>

            <div className="w-full aspect-w-1 aspect-h-1 bg-gray-200 rounded-lg overflow-hidden flex items-center justify-center h-96 lg:h-[500px]">
              <span className="text-4xl text-gray-400 font-bold">Main Image {id}</span>
            </div>
          </div>

          {/* Product Info */}
          <div className="mt-10 px-4 sm:px-0 sm:mt-16 lg:mt-0">
            <h1 className="text-3xl font-extrabold tracking-tight text-gray-900">Premium Wireless Headphones {id}</h1>
            
            <div className="mt-3">
              <h2 className="sr-only">Product information</h2>
              <p className="text-3xl text-gray-900 font-bold">$299.99</p>
            </div>

            {/* Reviews */}
            <div className="mt-3">
              <h3 className="sr-only">Reviews</h3>
              <div className="flex items-center">
                <div className="flex items-center text-yellow-400">
                  {[1, 2, 3, 4, 5].map((rating) => (
                    <Star key={rating} className="h-5 w-5 fill-current" aria-hidden="true" />
                  ))}
                </div>
                <p className="sr-only">5 out of 5 stars</p>
                <span className="ml-3 text-sm text-primary-600 hover:text-primary-500 font-medium">117 reviews</span>
              </div>
            </div>

            <div className="mt-6">
              <h3 className="sr-only">Description</h3>
              <div className="text-base text-gray-700 space-y-6">
                <p>
                  Experience crystal clear audio with these premium wireless headphones. Featuring active noise cancellation, 30-hour battery life, and ultra-comfortable ear cushions for all-day listening.
                </p>
              </div>
            </div>

            <div className="mt-8 border-t border-gray-200 pt-8">
              <div className="flex items-center gap-4 mb-6">
                <label htmlFor="quantity" className="text-base font-medium text-gray-900">Quantity</label>
                <div className="flex items-center border border-gray-300 rounded-md">
                  <button onClick={() => setQuantity(Math.max(1, quantity - 1))} className="px-4 py-2 text-gray-600 hover:text-gray-900 focus:outline-none">-</button>
                  <span className="px-4 py-2 text-gray-900 font-medium">{quantity}</span>
                  <button onClick={() => setQuantity(quantity + 1)} className="px-4 py-2 text-gray-600 hover:text-gray-900 focus:outline-none">+</button>
                </div>
              </div>

              <div className="flex gap-4">
                <button
                  type="button"
                  className="max-w-xs flex-1 bg-primary-600 border border-transparent rounded-md py-3 px-8 flex items-center justify-center text-base font-medium text-white hover:bg-primary-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-50 focus:ring-primary-500 sm:w-full transition-colors"
                >
                  <ShoppingCart className="mr-2 h-5 w-5" />
                  Add to bag
                </button>
                <button
                  type="button"
                  className="ml-4 py-3 px-4 rounded-md flex items-center justify-center text-gray-400 hover:bg-gray-100 hover:text-red-500 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-50 focus:ring-primary-500 transition-colors"
                >
                  <Heart className="h-6 w-6" aria-hidden="true" />
                  <span className="sr-only">Add to favorites</span>
                </button>
              </div>
            </div>
            
            {/* Guarantee / Shipping features */}
            <div className="mt-8 border-t border-gray-200 pt-8 grid grid-cols-1 sm:grid-cols-3 gap-y-4 gap-x-4">
              <div className="flex items-center text-sm text-gray-600">
                <Shield className="mr-2 h-5 w-5 text-gray-400" />
                1 Year Warranty
              </div>
              <div className="flex items-center text-sm text-gray-600">
                <Truck className="mr-2 h-5 w-5 text-gray-400" />
                Free Shipping
              </div>
              <div className="flex items-center text-sm text-gray-600">
                <RotateCcw className="mr-2 h-5 w-5 text-gray-400" />
                30-Day Returns
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;
