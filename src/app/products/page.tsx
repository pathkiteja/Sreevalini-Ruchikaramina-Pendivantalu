import { getProductsByCategory } from '@/data/products'
import ProductCard from '@/components/ui/ProductCard'
import Link from 'next/link'

export default function ProductsPage() {
  const sweetProducts = getProductsByCategory('sweets').slice(0, 4)
  const savoryProducts = getProductsByCategory('savories').slice(0, 4)
  const pickleProducts = getProductsByCategory('pickles').slice(0, 4)

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary-50 to-primary-100 py-16 lg:py-24">
        <div className="container-custom text-center">
          <h1 className="text-4xl lg:text-6xl font-display font-bold text-gray-800 mb-6">
            Our <span className="text-primary-600">Products</span>
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-8">
            Discover our complete range of authentic Indian sweets, savories, and pickles. 
            Each product is crafted with traditional recipes and premium ingredients.
          </p>
          
          {/* Quick Navigation */}
          <div className="flex flex-wrap justify-center gap-4">
            <a href="#sweets" className="btn-primary px-6 py-3">
              Sweets
            </a>
            <a href="#savories" className="btn-secondary px-6 py-3">
              Savories
            </a>
            <a href="#pickles" className="btn-outline px-6 py-3">
              Pickles
            </a>
          </div>
        </div>
      </section>

      {/* Sweets Section */}
      <section id="sweets" className="section-padding">
        <div className="container-custom">
          <div className="flex items-center justify-between mb-12">
            <div>
              <h2 className="text-3xl lg:text-4xl font-display font-bold text-gray-800 mb-4">
                Traditional <span className="text-orange-500">Sweets</span>
              </h2>
              <p className="text-gray-600 max-w-2xl">
                Authentic Indian sweets made with pure ingredients and traditional recipes
              </p>
            </div>
            <Link href="/products/sweets" className="btn-primary hidden sm:block">
              View All Sweets
            </Link>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
            {sweetProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
          
          <div className="text-center sm:hidden">
            <Link href="/products/sweets" className="btn-primary">
              View All Sweets
            </Link>
          </div>
        </div>
      </section>

      {/* Savories Section */}
      <section id="savories" className="section-padding bg-white">
        <div className="container-custom">
          <div className="flex items-center justify-between mb-12">
            <div>
              <h2 className="text-3xl lg:text-4xl font-display font-bold text-gray-800 mb-4">
                Crispy <span className="text-red-500">Savories</span>
              </h2>
              <p className="text-gray-600 max-w-2xl">
                Spicy and crunchy savories perfect for tea-time or anytime snacking
              </p>
            </div>
            <Link href="/products/savories" className="btn-primary hidden sm:block">
              View All Savories
            </Link>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
            {savoryProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
          
          <div className="text-center sm:hidden">
            <Link href="/products/savories" className="btn-primary">
              View All Savories
            </Link>
          </div>
        </div>
      </section>

      {/* Pickles Section */}
      <section id="pickles" className="section-padding bg-gray-50">
        <div className="container-custom">
          <div className="flex items-center justify-between mb-12">
            <div>
              <h2 className="text-3xl lg:text-4xl font-display font-bold text-gray-800 mb-4">
                Traditional <span className="text-green-600">Pickles</span>
              </h2>
              <p className="text-gray-600 max-w-2xl">
                Authentic pickles that add flavor and zest to every meal
              </p>
            </div>
            <Link href="/products/pickles" className="btn-primary hidden sm:block">
              View All Pickles
            </Link>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
            {pickleProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
          
          <div className="text-center sm:hidden">
            <Link href="/products/pickles" className="btn-primary">
              View All Pickles
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-padding bg-gray-900 text-white">
        <div className="container-custom text-center">
          <h2 className="text-3xl lg:text-4xl font-display font-bold mb-6">
            Ready to Order?
          </h2>
          <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
            Call us now for fresh products or place your order online. 
            We also accept custom orders for special occasions.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href="tel:9533858577" className="btn-primary text-lg px-8 py-4">
              Call: 9533858577
            </a>
            <a href="https://instagram.com/sreevalini_pindi_vantalu" target="_blank" rel="noopener noreferrer" 
               className="btn-outline text-lg px-8 py-4 border-white text-white hover:bg-white hover:text-gray-900">
              Follow on Instagram
            </a>
          </div>
        </div>
      </section>
    </div>
  )
}