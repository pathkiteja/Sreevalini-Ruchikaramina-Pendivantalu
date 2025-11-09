import Link from 'next/link'
import Image from 'next/image'

export default function Hero() {
  return (
    <section className="hero-bg min-h-screen flex items-center relative overflow-hidden">
      <div className="container-custom">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center">
          {/* Text Content - Clean Single-Color Design */}
          <div className="space-y-6 lg:space-y-8 animate-fade-in text-center lg:text-left order-2 lg:order-1">
            <div className="space-y-3 lg:space-y-4">
              {/* Simple badge */}
              <div className="inline-flex items-center px-3 py-2 lg:px-4 lg:py-2 bg-white/90 backdrop-blur-sm rounded-full text-xs lg:text-sm font-medium text-primary-600 border border-primary-200 mb-4 shadow-soft">
                <span className="telugu-text mr-1 lg:mr-2 text-primary-700">श्री</span>
                <span className="hidden sm:inline">Sreevalini - Traditional Sweets</span>
                <span className="sm:hidden">Sreevalini</span>
              </div>
              
              {/* Clean typography */}
              <h1 className="text-2xl sm:text-4xl md:text-5xl lg:text-7xl font-display font-bold text-neutral-800 leading-tight">
                <span className="block">Traditional</span>
                <span className="text-primary-600 block text-xl sm:text-3xl md:text-4xl lg:text-6xl">Indian Sweets</span>
                <span className="text-lg sm:text-2xl md:text-3xl lg:text-5xl text-primary-600">Made with Love</span>
              </h1>
              
              {/* Simple description */}
              <div className="text-sm sm:text-base lg:text-xl text-neutral-600 max-w-lg mx-auto lg:mx-0">
                <p className="telugu-text text-primary-600 font-medium text-xs sm:text-sm lg:text-base mb-2">
                  "Our Sweets and Savouries make you say ఇంతకోసం 🍽️"
                </p>
                <p className="hidden sm:block">
                  Experience authentic flavors crafted with time-honored recipes and the finest ingredients.
                </p>
                <p className="sm:hidden text-xs">
                  Authentic traditional Indian sweets and savories.
                </p>
              </div>
            </div>

            {/* Clean buttons */}
            <div className="flex flex-col sm:flex-row gap-3 lg:gap-4 justify-center lg:justify-start">
              <a href="tel:9533858577" className="btn-primary text-sm sm:text-base lg:text-lg flex items-center justify-center space-x-2 py-3">
                <svg className="w-4 h-4 sm:w-5 sm:h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z"/>
                </svg>
                <span>Order Now</span>
              </a>
              <Link href="/products" className="btn-outline text-sm sm:text-base lg:text-lg py-3">
                View Menu
              </Link>
            </div>

            {/* Minimal features - hidden on mobile for cleaner look */}
            <div className="hidden lg:grid grid-cols-3 gap-6 pt-8">
              <div className="text-left">
                <div className="w-12 h-12 bg-primary-100 rounded-full flex items-center justify-center mb-3 hover:bg-primary-200 transition-colors">
                  <span className="text-2xl">�</span>
                </div>
                <h3 className="font-semibold text-neutral-800 mb-1 text-base">Premium Quality</h3>
                <p className="text-sm text-neutral-600">Finest ingredients</p>
              </div>
              
              <div className="text-left">
                <div className="w-12 h-12 bg-primary-100 rounded-full flex items-center justify-center mb-3 hover:bg-primary-200 transition-colors">
                  <span className="text-2xl">🔥</span>
                </div>
                <h3 className="font-semibold text-neutral-800 mb-1 text-base">Fresh Daily</h3>
                <p className="text-sm text-neutral-600">Made fresh every day</p>
              </div>

              <div className="text-left">
                <div className="w-12 h-12 bg-primary-100 rounded-full flex items-center justify-center mb-3 hover:bg-primary-200 transition-colors">
                  <span className="text-2xl">👑</span>
                </div>
                <h3 className="font-semibold text-neutral-800 mb-1 text-base">Traditional</h3>
                <p className="text-sm text-neutral-600">Authentic recipes</p>
              </div>
            </div>
          </div>

          {/* Hero Image - Clean Single-Color Design */}
          <div className="relative animate-slide-up order-1 lg:order-2">
            {/* Mobile Version - Ultra Clean with Logo */}
            <div className="lg:hidden relative w-full h-40 rounded-2xl overflow-hidden shadow-soft-lg">
              <div className="w-full h-full golden-gradient flex items-center justify-center relative">
                <div className="text-center relative z-10 px-4">
                  {/* Mobile Logo */}
                  <div className="relative w-16 h-16 mx-auto mb-2">
                    <div className="absolute inset-0 bg-white/30 backdrop-blur-sm rounded-full shadow-lg"></div>
                    <div className="relative w-full h-full bg-white/95 rounded-full shadow-lg border border-white/40 flex items-center justify-center">
                      <div className="relative w-12 h-12">
                        <Image
                          src="/images/sreevalini-logo.png"
                          alt="Sreevalini Logo"
                          fill
                          className="object-contain rounded-full"
                          priority
                        />
                        {/* Fallback content */}
                        <div className="absolute inset-0 bg-gradient-to-br from-primary-600 to-primary-700 rounded-full flex items-center justify-center text-white font-bold text-lg -z-10">
                          श्री
                        </div>
                      </div>
                    </div>
                  </div>
                  <h3 className="text-white text-base font-bold mb-1">Traditional Indian Sweets</h3>
                  <p className="text-white/90 text-xs">Fresh • Authentic • Delicious</p>
                </div>
              </div>
            </div>

            {/* Desktop Version - Elegant */}
            <div className="hidden lg:block relative w-full h-[600px] rounded-3xl overflow-hidden shadow-soft-lg">
              <div className="w-full h-full golden-gradient flex items-center justify-center relative">
                {/* Subtle decorative elements */}
                <div className="absolute inset-0 opacity-5">
                  <div className="absolute top-12 left-12 w-20 h-20 border-2 border-white rounded-full"></div>
                  <div className="absolute top-20 right-16 w-12 h-12 bg-white rounded-full"></div>
                  <div className="absolute bottom-16 left-16 w-16 h-16 border border-white rounded-full"></div>
                  <div className="absolute top-1/2 left-12 w-6 h-6 bg-white/60 rounded-full"></div>
                  <div className="absolute top-1/3 right-12 w-8 h-8 border border-white/50 rounded-full"></div>
                </div>
                
                <div className="text-center relative z-10">
                  {/* Enhanced Logo with Shadow and Blur Background */}
                  <div className="relative w-48 h-48 mx-auto mb-8 group hover:scale-105 transition-all duration-700">
                    {/* Blur background layer */}
                    <div className="absolute inset-0 bg-white/20 backdrop-blur-xl rounded-full shadow-2xl"></div>
                    {/* Shadow layer */}
                    <div className="absolute inset-2 bg-gradient-to-br from-primary-600/20 to-primary-700/20 rounded-full blur-sm"></div>
                    {/* Main logo container */}
                    <div className="relative w-full h-full bg-gradient-to-br from-white/95 to-white/90 rounded-full logo-glow border border-white/30 flex items-center justify-center backdrop-blur-sm">
                      <div className="relative w-36 h-36 logo-blur-shadow">
                        <Image
                          src="/images/sreevalini-logo.png"
                          alt="Sreevalini Traditional Sweets Logo"
                          fill
                          className="object-contain rounded-full shadow-lg"
                          priority
                        />
                        {/* Fallback content - will show if image fails to load */}
                        <div className="absolute inset-0 bg-gradient-to-br from-primary-600 to-primary-700 rounded-full flex items-center justify-center text-white font-bold text-4xl -z-10">
                          श्री
                        </div>
                      </div>
                    </div>
                    {/* Animated glow effect */}
                    <div className="absolute inset-0 bg-gradient-to-br from-primary-400/30 to-primary-600/30 rounded-full blur-xl opacity-50 group-hover:opacity-70 transition-opacity duration-700 animate-pulse"></div>
                  </div>
                  <h3 className="text-white text-3xl font-bold mb-4 drop-shadow-md">Sreevalini</h3>
                  <p className="text-white/95 text-xl mb-6 drop-shadow-sm">Traditional Indian Sweets • Savories • Pickles</p>
                  <div className="flex items-center justify-center space-x-6 text-white/90">
                    <div className="flex items-center space-x-2">
                      <span className="text-2xl">🍯</span>
                      <span className="text-sm font-medium">Premium Quality</span>
                    </div>
                    <div className="w-px h-6 bg-white/30"></div>
                    <div className="flex items-center space-x-2">
                      <span className="text-2xl">🔥</span>
                      <span className="text-sm font-medium">Fresh Daily</span>
                    </div>
                    <div className="w-px h-6 bg-white/30"></div>
                    <div className="flex items-center space-x-2">
                      <span className="text-2xl">❤️</span>
                      <span className="text-sm font-medium">Made with Love</span>
                    </div>
                  </div>
                </div>

                {/* Floating elements */}
                <div className="absolute top-12 right-12 w-10 h-10 bg-white/10 rounded-full floating-element opacity-60"></div>
                <div className="absolute bottom-16 left-12 w-8 h-8 bg-white/15 rounded-full floating-element opacity-70" style={{animationDelay: '1s'}}></div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Contact Banner - Clean Single-Color Design */}
      <div className="absolute bottom-4 lg:bottom-8 left-1/2 transform -translate-x-1/2 w-full max-w-xs sm:max-w-md lg:max-w-lg px-4 lg:px-0">
        <div className="bg-white/95 backdrop-blur-sm rounded-xl lg:rounded-2xl px-4 py-3 lg:px-6 lg:py-4 shadow-soft border border-primary-200">
          {/* Mobile: Single contact */}
          <div className="flex lg:hidden items-center justify-center space-x-3 text-sm">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-primary-500 rounded-full flex items-center justify-center">
                <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z"/>
                </svg>
              </div>
              <div>
                <p className="text-neutral-600 text-xs">Call/WhatsApp</p>
                <a href="tel:9533858577" className="font-bold text-primary-600 hover:text-primary-700 transition-colors text-sm">
                  95338 58577
                </a>
              </div>
            </div>
          </div>

          {/* Desktop: Full contact info */}
          <div className="hidden lg:flex items-center justify-center space-x-4 text-base">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-primary-500 rounded-full flex items-center justify-center">
                <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z"/>
                </svg>
              </div>
              <div>
                <p className="text-neutral-600 text-xs">Call/WhatsApp</p>
                <a href="tel:9533858577" className="font-bold text-primary-600 hover:text-primary-700 transition-colors">
                  95338 58577
                </a>
              </div>
            </div>
            <div className="w-px h-8 bg-neutral-300"></div>
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-primary-500 rounded-full flex items-center justify-center">
                <span className="text-white text-xs">📷</span>
              </div>
              <div>
                <p className="text-neutral-600 text-xs">Follow Us</p>
                <a href="https://instagram.com/sreevalinii_pindi_vantalu" target="_blank" rel="noopener noreferrer" 
                   className="font-medium text-primary-600 hover:text-primary-700 transition-colors text-xs">
                  @sreevalinii_pindi_vantalu
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>

    </section>
  )
}