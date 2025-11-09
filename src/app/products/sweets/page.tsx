import { getProductsByCategory } from '@/data/products'
import ProductCard from '@/components/ui/ProductCard'
import Link from 'next/link'

export default function SweetsPage() {
  const sweetProducts = getProductsByCategory('sweets')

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
                <span className="text-primary-600">Sweets</span>
              </nav>
              
              <h1 className="text-4xl lg:text-6xl font-display font-bold text-gray-800 mb-6">
                Traditional <span className="text-primary-600">Sweets</span>
              </h1>
              <p className="text-xl text-gray-600 mb-8">
                Authentic Indian sweets made with pure ingredients, traditional recipes, 
                and lots of love. Each sweet tells a story of our rich culinary heritage.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4">
                <a href="tel:9533858577" className="btn-primary px-8 py-4">
                  Order Now: 9533858577
                </a>
                <Link href="/contact" className="btn-outline px-8 py-4">
                  Custom Orders
                </Link>
              </div>
            </div>
            
            <div className="relative">
              <div className="w-full h-80 lg:h-96 bg-gradient-to-br from-primary-200 to-primary-300 rounded-2xl flex items-center justify-center shadow-lg">
                <div className="text-center">
                  <div className="w-32 h-32 mx-auto mb-4 bg-gradient-to-r from-primary-500 to-primary-600 rounded-full flex items-center justify-center">
                    <span className="text-white font-bold text-4xl">🍬</span>
                  </div>
                  <p className="text-gray-700 font-medium">Traditional Sweets</p>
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
                Our Sweet Collection
              </h2>
              <p className="text-gray-600">
                {sweetProducts.length} delicious varieties to choose from
              </p>
            </div>
            
            {/* Filter/Sort - Future enhancement */}
            <div className="hidden lg:flex items-center space-x-4">
              <select className="border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-primary-500 focus:border-primary-500">
                <option>Sort by</option>
                <option>Price: Low to High</option>
                <option>Price: High to Low</option>
                <option>Most Popular</option>
                <option>Newest</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
            {sweetProducts.map((product, index) => (
              <div
                key={product.id}
                className="animate-slide-up"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <ProductCard product={product} />
              </div>
            ))}
          </div>

          {/* Sweet Categories Info */}
          <div className="mt-16 bg-white rounded-2xl shadow-lg p-8">
            <h3 className="text-2xl font-display font-bold text-gray-800 mb-6 text-center">
              About Our Sweets
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="text-center">
                <div className="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-2xl">🌾</span>
                </div>
                <h4 className="font-semibold text-gray-800 mb-2">Pure Ingredients</h4>
                <p className="text-gray-600 text-sm">
                  We use only the finest quality rice flour, jaggery, ghee, and dry fruits
                </p>
              </div>
              
              <div className="text-center">
                <div className="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-2xl">👵</span>
                </div>
                <h4 className="font-semibold text-gray-800 mb-2">Traditional Recipes</h4>
                <p className="text-gray-600 text-sm">
                  Time-honored recipes passed down through generations
                </p>
              </div>
              
              <div className="text-center">
                <div className="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-2xl">🎉</span>
                </div>
                <h4 className="font-semibold text-gray-800 mb-2">Festival Special</h4>
                <p className="text-gray-600 text-sm">
                  Perfect for festivals, celebrations, and special occasions
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-padding bg-gradient-to-r from-orange-500 to-yellow-500 text-white">
        <div className="container-custom text-center">
          <h2 className="text-3xl lg:text-4xl font-display font-bold mb-6">
            Taste the Tradition
          </h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto">
            Experience authentic flavors that have been perfected over generations. 
            Order now and bring home the sweetness of tradition.
          </p>
          <a href="tel:9533858577" className="bg-white text-orange-600 hover:bg-gray-100 font-semibold text-lg px-8 py-4 rounded-lg transition-colors inline-flex items-center space-x-2">
            <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
              <path d="M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z"/>
            </svg>
            <span>Call Now: 9533858577</span>
          </a>
        </div>
      </section>
    </div>
  )
}