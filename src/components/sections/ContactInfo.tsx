import Link from 'next/link'

export default function ContactInfo() {
  return (
    <section className="section-padding">
      <div className="container-custom">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Contact Information */}
          <div className="space-y-8">
            <div>
              <h2 className="text-4xl lg:text-5xl font-display font-bold text-gray-800 mb-6">
                Get in <span className="text-primary-600">Touch</span>
              </h2>
              <p className="text-xl text-gray-600">
                Ready to order? Have questions? We're here to help! 
                Contact us through any of these convenient methods.
              </p>
            </div>

            {/* Contact Methods */}
            <div className="space-y-6">
              {/* Phone */}
              <div className="flex items-center space-x-4 p-4 bg-primary-50 rounded-xl">
                <div className="w-12 h-12 bg-primary-500 text-white rounded-full flex items-center justify-center">
                  <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z"/>
                  </svg>
                </div>
                <div>
                  <h3 className="font-semibold text-gray-800">Call Us</h3>
                  <a href="tel:9533858577" className="text-primary-600 hover:text-primary-700 font-medium text-lg">
                    9533858577
                  </a>
                  <p className="text-sm text-gray-600">Available 9 AM - 8 PM</p>
                </div>
              </div>

              {/* Instagram */}
              <div className="flex items-center space-x-4 p-4 bg-gradient-to-r from-purple-50 to-pink-50 rounded-xl">
                <div className="w-12 h-12 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-full flex items-center justify-center">
                  <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12.017 0C5.396 0 .029 5.367.029 11.987c0 6.618 5.367 11.986 11.988 11.986s11.987-5.368 11.987-11.986C24.004 5.367 18.635.001 12.017.001zM8.449 16.988c-1.297 0-2.348-1.051-2.348-2.348s1.051-2.348 2.348-2.348 2.348 1.051 2.348 2.348-1.051 2.348-2.348 2.348zm7.718 0c-1.297 0-2.348-1.051-2.348-2.348s1.051-2.348 2.348-2.348 2.348 1.051 2.348 2.348-1.051 2.348-2.348 2.348z"/>
                  </svg>
                </div>
                <div>
                  <h3 className="font-semibold text-gray-800">Follow Us</h3>
                  <a href="https://instagram.com/sreevalini_pindi_vantalu" target="_blank" rel="noopener noreferrer" 
                     className="text-purple-600 hover:text-purple-700 font-medium">
                    @sreevalini_pindi_vantalu
                  </a>
                  <p className="text-sm text-gray-600">See our latest products</p>
                </div>
              </div>

              {/* Location */}
              <div className="flex items-center space-x-4 p-4 bg-green-50 rounded-xl">
                <div className="w-12 h-12 bg-green-500 text-white rounded-full flex items-center justify-center">
                  <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"/>
                  </svg>
                </div>
                <div>
                  <h3 className="font-semibold text-gray-800">Visit Us</h3>
                  <p className="text-green-600 font-medium">Ruchikaramina Pendivantalu</p>
                  <p className="text-sm text-gray-600">Scan QR code for location</p>
                </div>
              </div>
            </div>

            {/* Quick Actions */}
            <div className="flex flex-col sm:flex-row gap-4">
              <a href="tel:9533858577" className="btn-primary text-lg px-8 py-4">
                Call Now
              </a>
              <Link href="/products" className="btn-outline text-lg px-8 py-4">
                Browse Products
              </Link>
            </div>
          </div>

          {/* QR Codes Section */}
          <div className="space-y-8">
            {/* Instagram QR */}
            <div className="bg-white rounded-2xl shadow-xl p-8 text-center">
              <h3 className="text-2xl font-display font-bold text-gray-800 mb-4">
                Follow Us on Instagram
              </h3>
              <div className="w-48 h-48 mx-auto mb-6 bg-gradient-to-br from-purple-100 to-pink-100 rounded-xl flex items-center justify-center">
                {/* QR Code Placeholder */}
                <div className="text-center">
                  <div className="w-8 h-8 bg-gray-400 rounded mb-2 mx-auto"></div>
                  <div className="w-16 h-8 bg-gray-300 rounded mb-2 mx-auto"></div>
                  <div className="w-12 h-8 bg-gray-400 rounded mb-2 mx-auto"></div>
                  <p className="text-sm text-gray-500 mt-4">Instagram QR</p>
                </div>
              </div>
              <p className="text-gray-600">
                Scan to follow @sreevalini_pindi_vantalu
              </p>
            </div>

            {/* Location QR */}
            <div className="bg-white rounded-2xl shadow-xl p-8 text-center">
              <h3 className="text-2xl font-display font-bold text-gray-800 mb-4">
                Find Our Location
              </h3>
              <div className="w-48 h-48 mx-auto mb-6 bg-gradient-to-br from-green-100 to-blue-100 rounded-xl flex items-center justify-center">
                {/* QR Code Placeholder */}
                <div className="text-center">
                  <div className="w-8 h-8 bg-gray-400 rounded mb-2 mx-auto"></div>
                  <div className="w-16 h-8 bg-gray-300 rounded mb-2 mx-auto"></div>
                  <div className="w-12 h-8 bg-gray-400 rounded mb-2 mx-auto"></div>
                  <p className="text-sm text-gray-500 mt-4">Location QR</p>
                </div>
              </div>
              <p className="text-gray-600">
                Scan for directions to our location
              </p>
            </div>
          </div>
        </div>

        {/* Additional Info */}
        <div className="mt-16 text-center">
          <div className="bg-gradient-to-r from-primary-500 to-primary-600 text-white rounded-2xl p-8">
            <h3 className="text-2xl font-display font-bold mb-4">
              Special Orders & Bulk Orders Welcome!
            </h3>
            <p className="text-lg mb-6">
              Planning an event? Need sweets for festivals? We accept custom orders 
              for weddings, parties, and special occasions.
            </p>
            <a href="tel:9533858577" className="inline-flex items-center space-x-2 bg-white text-primary-600 hover:bg-gray-100 font-semibold px-8 py-4 rounded-lg transition-colors">
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z"/>
              </svg>
              <span>Discuss Custom Orders</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}