import Link from 'next/link'

export default function Categories() {
  const categories = [
    {
      id: 'sweets',
      name: 'Sweets',
      description: 'Traditional Indian sweets made with pure ingredients',
      image: '/images/categories/sweets.jpg',
      items: ['Arisalu', 'Putharekulu', 'Kaja', 'Laddu'],
      href: '/products/sweets',
      color: 'from-orange-400 to-red-400'
    },
    {
      id: 'savories',
      name: 'Savories', 
      description: 'Crispy and spicy savory snacks for every occasion',
      image: '/images/categories/savories.jpg',
      items: ['Mixture', 'Boondhi', 'Chakodi', 'Murukulu'],
      href: '/products/savories',
      color: 'from-yellow-400 to-orange-400'
    },
    {
      id: 'pickles',
      name: 'Pickles',
      description: 'Authentic pickles that add flavor to every meal',
      image: '/images/categories/pickles.jpg', 
      items: ['Avakkai', 'Gongura', 'Tomato', 'Ginger'],
      href: '/products/pickles',
      color: 'from-green-400 to-yellow-400'
    }
  ]

  return (
    <section className="section-padding bg-gray-50">
      <div className="container-custom">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-display font-bold text-gray-800 mb-4">
            Our <span className="text-primary-600">Categories</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Discover our carefully curated collection of traditional Indian delicacies, 
            each made with authentic recipes and premium ingredients.
          </p>
        </div>

        {/* Categories Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {categories.map((category, index) => (
            <div 
              key={category.id}
              className={`group card-product overflow-hidden animate-slide-up`}
              style={{ animationDelay: `${index * 0.2}s` }}
            >
              {/* Image Section */}
              <div className="relative h-64 overflow-hidden">
                <div className={`w-full h-full bg-gradient-to-br ${category.color} flex items-center justify-center relative`}>
                  {/* Placeholder with icon */}
                  <div className="text-center text-white">
                    <div className="w-20 h-20 mx-auto mb-4 bg-white/20 rounded-full flex items-center justify-center">
                      <svg className="w-10 h-10" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
                      </svg>
                    </div>
                    <p className="font-medium opacity-80">{category.name}</p>
                  </div>
                  
                  {/* Overlay */}
                  <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-all duration-300"></div>
                </div>
              </div>

              {/* Content Section */}
              <div className="p-6">
                <h3 className="text-2xl font-display font-bold text-gray-800 mb-3 group-hover:text-primary-600 transition-colors">
                  {category.name}
                </h3>
                <p className="text-gray-600 mb-4">
                  {category.description}
                </p>

                {/* Popular Items */}
                <div className="mb-6">
                  <h4 className="text-sm font-semibold text-gray-700 mb-2">Popular Items:</h4>
                  <div className="flex flex-wrap gap-2">
                    {category.items.map((item) => (
                      <span key={item} className="px-3 py-1 bg-primary-50 text-primary-700 text-sm rounded-full">
                        {item}
                      </span>
                    ))}
                  </div>
                </div>

                {/* CTA Button */}
                <Link 
                  href={category.href}
                  className="inline-flex items-center space-x-2 text-primary-600 hover:text-primary-700 font-semibold group-hover:text-primary-700 transition-colors"
                >
                  <span>Explore {category.name}</span>
                  <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </Link>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-16">
          <Link href="/products" className="btn-primary text-lg px-8 py-4">
            View All Products
          </Link>
        </div>
      </div>
    </section>
  )
}