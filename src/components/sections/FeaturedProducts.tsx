import { getFeaturedProducts } from '@/data/products'
import ProductCard from '@/components/ui/ProductCard'

export default function FeaturedProducts() {
  const featuredProducts = getFeaturedProducts()

  return (
    <section className="section-padding">
      <div className="container-custom">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-display font-bold text-gray-800 mb-4">
            Featured <span className="text-primary-600">Products</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Hand-picked favorites that our customers love the most. 
            Each product represents the perfect blend of tradition and taste.
          </p>
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {featuredProducts.map((product, index) => (
            <div
              key={product.id}
              className="animate-slide-up"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <ProductCard product={product} />
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-16">
          <div className="inline-flex flex-col sm:flex-row gap-4">
            <a href="/products" className="btn-primary text-lg px-8 py-4">
              View All Products
            </a>
            <a href="tel:9533858577" className="btn-outline text-lg px-8 py-4">
              Order by Phone
            </a>
          </div>
          <p className="text-gray-500 mt-4">
            Call us at <span className="font-semibold text-primary-600">9533858577</span> for custom orders
          </p>
        </div>
      </div>
    </section>
  )
}