import { getProductsByCategory } from '@/data/products'
import ProductCard from '@/components/ui/ProductCard'
import Link from 'next/link'

export default function PicklesPage() {
  const pickleProducts = getProductsByCategory('pickles')

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary-50 to-primary-100 py-16 lg:py-24">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
            <div>
              <nav className="flex items-center space-x-2 text-sm text-gray-600 mb-4">
                <Link href="/" className="hover:text-primary-600">Home</Link>
                <span>/</span>
                <Link href="/products" className="hover:text-primary-600">Products</Link>
                <span>/</span>
                <span className="text-primary-600">Pickles</span>
              </nav>
              
              <h1 className="text-4xl lg:text-6xl font-display font-bold text-gray-800 mb-6">
                Traditional <span className="text-primary-600">Pickles</span>
              </h1>
              <p className="text-xl text-gray-600 mb-8">
                Authentic Indian pickles that add incredible flavor and zest to every meal. 
                Made with traditional methods and the finest ingredients for that perfect tangy taste.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4">
                <a href="tel:9533858577" className="btn-primary px-8 py-4">
                  Order Fresh: 9533858577
                </a>
                <Link href="/contact" className="btn-outline px-8 py-4">
                  Custom Varieties
                </Link>
              </div>
            </div>
            
            <div className="relative">
              <div className="w-full h-80 lg:h-96 bg-gradient-to-br from-primary-200 to-primary-300 rounded-2xl flex items-center justify-center shadow-lg">
                <div className="text-center">
                  <div className="w-32 h-32 mx-auto mb-4 bg-gradient-to-r from-primary-500 to-primary-600 rounded-full flex items-center justify-center">
                    <span className="text-white font-bold text-4xl">🥒</span>
                  </div>
                  <p className="text-gray-700 font-medium">Traditional Pickles</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Products Grid */}
      <section className="section-padding">
        <div className="container-custom">
          <div className="flex items-center justify-between mb-12">
            <div>
              <h2 className="text-3xl font-display font-bold text-gray-800 mb-2">
                Our Pickle Collection
              </h2>
              <p className="text-gray-600">
                {pickleProducts.length} flavorful varieties to enhance your meals
              </p>
            </div>
            
            <div className="hidden lg:flex items-center space-x-4">
              <select className="border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-green-500 focus:border-green-500">
                <option>Sort by</option>
                <option>Spice Level</option>
                <option>Vegetable Type</option>
                <option>Price: Low to High</option>
                <option>Most Popular</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
            {pickleProducts.map((product, index) => (
              <div
                key={product.id}
                className="animate-slide-up"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <ProductCard product={product} />
              </div>
            ))}
          </div>

          {/* Pickle Info */}
          <div className="mt-16 bg-white rounded-2xl shadow-lg p-8">
            <h3 className="text-2xl font-display font-bold text-gray-800 mb-6 text-center">
              The Art of Traditional Pickle Making
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="text-center">
                <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-2xl">🌿</span>
                </div>
                <h4 className="font-semibold text-gray-800 mb-2">Fresh Vegetables</h4>
                <p className="text-gray-600 text-sm">
                  We select only the freshest, highest quality vegetables for our pickles
                </p>
              </div>
              
              <div className="text-center">
                <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-2xl">⏳</span>
                </div>
                <h4 className="font-semibold text-gray-800 mb-2">Perfect Aging</h4>
                <p className="text-gray-600 text-sm">
                  Aged to perfection using traditional methods for the best flavors
                </p>
              </div>
              
              <div className="text-center">
                <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-2xl">🔥</span>
                </div>
                <h4 className="font-semibold text-gray-800 mb-2">Secret Spice Blends</h4>
                <p className="text-gray-600 text-sm">
                  Our family recipes with secret spice combinations passed down generations
                </p>
              </div>
            </div>
          </div>

          {/* Health Benefits */}
          <div className="mt-16 bg-gradient-to-br from-green-50 to-blue-50 p-8 rounded-2xl">
            <h4 className="text-2xl font-display font-bold text-gray-800 mb-6 text-center">
              Health Benefits of Our Pickles
            </h4>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <div className="text-center">
                <div className="w-12 h-12 bg-green-500 text-white rounded-full flex items-center justify-center mx-auto mb-3">
                  <span className="text-xl">💪</span>
                </div>
                <h5 className="font-semibold text-gray-800 mb-2">Rich in Probiotics</h5>
                <p className="text-gray-600 text-sm">Good for digestive health</p>
              </div>
              
              <div className="text-center">
                <div className="w-12 h-12 bg-green-500 text-white rounded-full flex items-center justify-center mx-auto mb-3">
                  <span className="text-xl">🛡️</span>
                </div>
                <h5 className="font-semibold text-gray-800 mb-2">Antioxidants</h5>
                <p className="text-gray-600 text-sm">Boosts immune system</p>
              </div>
              
              <div className="text-center">
                <div className="w-12 h-12 bg-green-500 text-white rounded-full flex items-center justify-center mx-auto mb-3">
                  <span className="text-xl">🌱</span>
                </div>
                <h5 className="font-semibold text-gray-800 mb-2">Vitamins & Minerals</h5>
                <p className="text-gray-600 text-sm">Essential nutrients</p>
              </div>
              
              <div className="text-center">
                <div className="w-12 h-12 bg-green-500 text-white rounded-full flex items-center justify-center mx-auto mb-3">
                  <span className="text-xl">🍽️</span>
                </div>
                <h5 className="font-semibold text-gray-800 mb-2">Appetite Enhancer</h5>
                <p className="text-gray-600 text-sm">Makes meals more enjoyable</p>
              </div>
            </div>
          </div>

          {/* Popular Varieties */}
          <div className="mt-16 grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-gradient-to-br from-orange-50 to-yellow-50 p-8 rounded-2xl">
              <h4 className="text-xl font-display font-bold text-gray-800 mb-4">
                🥭 Mango Varieties
              </h4>
              <p className="text-gray-600 mb-4">
                Our signature Avakkai mango pickle is made with tender raw mangoes 
                and traditional Andhra spices for an authentic taste.
              </p>
              <ul className="text-sm text-gray-700 space-y-2">
                <li>• Avakkai (Traditional Mango)</li>
                <li>• Sweet Mango Pickle</li>
                <li>• Mixed Mango Varieties</li>
              </ul>
            </div>
            
            <div className="bg-gradient-to-br from-green-50 to-lime-50 p-8 rounded-2xl">
              <h4 className="text-xl font-display font-bold text-gray-800 mb-4">
                🌿 Leafy & Vegetable
              </h4>
              <p className="text-gray-600 mb-4">
                Our famous Gongura pickle and other vegetable pickles bring unique 
                flavors and health benefits to your dining table.
              </p>
              <ul className="text-sm text-gray-700 space-y-2">
                <li>• Gongura (Sorrel Leaves)</li>
                <li>• Tomato Pickle</li>
                <li>• Ginger & Other Spices</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-padding bg-gradient-to-r from-green-500 to-teal-500 text-white">
        <div className="container-custom text-center">
          <h2 className="text-3xl lg:text-4xl font-display font-bold mb-6">
            Add Flavor to Every Meal
          </h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto">
            Transform ordinary meals into extraordinary experiences with our traditional pickles. 
            Each jar is packed with authentic flavors and made with love.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href="tel:9533858577" className="bg-white text-green-600 hover:bg-gray-100 font-semibold text-lg px-8 py-4 rounded-lg transition-colors inline-flex items-center space-x-2">
              <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                <path d="M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z"/>
              </svg>
              <span>Order Fresh Pickles: 9533858577</span>
            </a>
            <Link href="/contact" className="border-2 border-white text-white hover:bg-white hover:text-green-600 font-semibold text-lg px-8 py-4 rounded-lg transition-colors">
              Custom Pickle Orders
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}