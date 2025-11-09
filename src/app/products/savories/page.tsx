import { getProductsByCategory } from '@/data/products'
import ProductCard from '@/components/ui/ProductCard'
import Link from 'next/link'

export default function SavoriesPage() {
  const savoryProducts = getProductsByCategory('savories')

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
                <span className="text-primary-600">Savories</span>
              </nav>
              
              <h1 className="text-4xl lg:text-6xl font-display font-bold text-gray-800 mb-6">
                Crispy <span className="text-primary-600">Savories</span>
              </h1>
              <p className="text-xl text-gray-600 mb-8">
                Spicy, crunchy, and irresistibly delicious savories perfect for tea-time, 
                parties, or whenever you crave that authentic taste of tradition.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4">
                <a href="tel:9533858577" className="btn-primary px-8 py-4">
                  Order Fresh: 9533858577
                </a>
                <Link href="/contact" className="btn-outline px-8 py-4">
                  Bulk Orders
                </Link>
              </div>
            </div>
            
            <div className="relative">
              <div className="w-full h-80 lg:h-96 bg-gradient-to-br from-primary-200 to-primary-300 rounded-2xl flex items-center justify-center shadow-lg">
                <div className="text-center">
                  <div className="w-32 h-32 mx-auto mb-4 bg-gradient-to-r from-primary-500 to-primary-600 rounded-full flex items-center justify-center">
                    <span className="text-white font-bold text-4xl">🥨</span>
                  </div>
                  <p className="text-gray-700 font-medium">Crispy Savories</p>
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
                Our Savory Collection
              </h2>
              <p className="text-gray-600">
                {savoryProducts.length} crunchy varieties to satisfy your cravings
              </p>
            </div>
            
            <div className="hidden lg:flex items-center space-x-4">
              <select className="border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-red-500 focus:border-red-500">
                <option>Sort by</option>
                <option>Spice Level</option>
                <option>Price: Low to High</option>
                <option>Price: High to Low</option>
                <option>Most Popular</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
            {savoryProducts.map((product, index) => (
              <div
                key={product.id}
                className="animate-slide-up"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <ProductCard product={product} />
              </div>
            ))}
          </div>

          {/* Savory Info */}
          <div className="mt-16 bg-white rounded-2xl shadow-lg p-8">
            <h3 className="text-2xl font-display font-bold text-gray-800 mb-6 text-center">
              Why Our Savories Are Special
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="text-center">
                <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-2xl">🌶️</span>
                </div>
                <h4 className="font-semibold text-gray-800 mb-2">Perfect Spice Balance</h4>
                <p className="text-gray-600 text-sm">
                  Carefully crafted spice blends that create the perfect flavor profile
                </p>
              </div>
              
              <div className="text-center">
                <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-2xl">⚡</span>
                </div>
                <h4 className="font-semibold text-gray-800 mb-2">Ultimate Crunch</h4>
                <p className="text-gray-600 text-sm">
                  Made fresh daily to ensure maximum crispiness and texture
                </p>
              </div>
              
              <div className="text-center">
                <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-2xl">🍵</span>
                </div>
                <h4 className="font-semibold text-gray-800 mb-2">Tea-Time Perfect</h4>
                <p className="text-gray-600 text-sm">
                  The ideal companion for your evening tea or coffee breaks
                </p>
              </div>
            </div>
          </div>

          {/* Varieties Showcase */}
          <div className="mt-16 grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-gradient-to-br from-yellow-50 to-orange-50 p-8 rounded-2xl">
              <h4 className="text-xl font-display font-bold text-gray-800 mb-4">
                Traditional Mixtures
              </h4>
              <p className="text-gray-600 mb-4">
                Our signature mixtures combine various ingredients like peanuts, sev, 
                curry leaves, and spices for a delightful snacking experience.
              </p>
              <ul className="text-sm text-gray-700 space-y-2">
                <li>• Savories Mixture</li>
                <li>• Corn Mixture (Hot & Sweet)</li>
                <li>• Daalmoot Mixture</li>
                <li>• Navaratan Mixture</li>
              </ul>
            </div>
            
            <div className="bg-gradient-to-br from-red-50 to-pink-50 p-8 rounded-2xl">
              <h4 className="text-xl font-display font-bold text-gray-800 mb-4">
                Specialty Savories
              </h4>
              <p className="text-gray-600 mb-4">
                Individual savory items that showcase specific textures and flavors, 
                each with its own unique preparation method.
              </p>
              <ul className="text-sm text-gray-700 space-y-2">
                <li>• Kaara Boondhi</li>
                <li>• Various Chakodi Types</li>
                <li>• Murukulu Varieties</li>
                <li>• Special Seasonal Items</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-padding bg-gradient-to-r from-red-500 to-orange-500 text-white">
        <div className="container-custom text-center">
          <h2 className="text-3xl lg:text-4xl font-display font-bold mb-6">
            Craving Something Crunchy?
          </h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto">
            Don't resist the temptation! Our fresh, crispy savories are made daily 
            and delivered with care. Perfect for sharing or enjoying all by yourself.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href="tel:9533858577" className="bg-white text-red-600 hover:bg-gray-100 font-semibold text-lg px-8 py-4 rounded-lg transition-colors inline-flex items-center space-x-2">
              <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                <path d="M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z"/>
              </svg>
              <span>Order Now: 9533858577</span>
            </a>
            <a href="https://instagram.com/sreevalini_pindi_vantalu" target="_blank" rel="noopener noreferrer"
               className="border-2 border-white text-white hover:bg-white hover:text-red-600 font-semibold text-lg px-8 py-4 rounded-lg transition-colors">
              Follow on Instagram
            </a>
          </div>
        </div>
      </section>
    </div>
  )
}