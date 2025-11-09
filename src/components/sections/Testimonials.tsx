'use client'

import { useState } from 'react'

export default function Testimonials() {
  const [activeTestimonial, setActiveTestimonial] = useState(0)
  
  const testimonials = [
    {
      id: 1,
      name: "Priya Sharma",
      location: "Hyderabad",
      rating: 5,
      comment: "Absolutely authentic taste! The arisalu and putharekulu remind me of my grandmother's cooking. The quality is consistently excellent and delivery is always on time.",
      avatar: "PS"
    },
    {
      id: 2,
      name: "Raj Kumar",
      location: "Bangalore",
      rating: 5,
      comment: "Best traditional sweets I've found outside of Andhra Pradesh. The kakinada kaja is perfectly crispy and the mixture has the right balance of spices. Highly recommended!",
      avatar: "RK"
    },
    {
      id: 3,
      name: "Anitha Reddy",
      location: "Chennai",
      rating: 5,
      comment: "Ordered for Diwali and everyone loved the sweets! The packaging was beautiful and everything arrived fresh. The gongura pickle is to die for - exactly like homemade!",
      avatar: "AR"
    },
    {
      id: 4,
      name: "Srinivas Rao",
      location: "Mumbai",
      rating: 5,
      comment: "Finally found authentic Telugu sweets in perfect quality. The customer service is excellent and they even do custom orders. Shreevalini has become our go-to for all festivals!",
      avatar: "SR"
    }
  ]

  return (
    <section className="section-padding bg-gradient-to-br from-primary-50 to-primary-100">
      <div className="container-custom">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-display font-bold text-gray-800 mb-4">
            What Our <span className="text-primary-600">Customers</span> Say
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Don't just take our word for it. Here's what our happy customers 
            have to say about their experience with Shreevalini.
          </p>
        </div>

        {/* Testimonials Slider */}
        <div className="max-w-4xl mx-auto">
          {/* Active Testimonial */}
          <div className="bg-white rounded-2xl shadow-xl p-8 md:p-12 text-center animate-fade-in">
            {/* Stars */}
            <div className="flex justify-center mb-6">
              {[...Array(testimonials[activeTestimonial].rating)].map((_, i) => (
                <svg key={i} className="w-6 h-6 text-yellow-400 fill-current" viewBox="0 0 24 24">
                  <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
                </svg>
              ))}
            </div>

            {/* Comment */}
            <blockquote className="text-xl md:text-2xl text-gray-700 leading-relaxed mb-8 italic">
              "{testimonials[activeTestimonial].comment}"
            </blockquote>

            {/* Author */}
            <div className="flex items-center justify-center space-x-4">
              <div className="w-16 h-16 bg-gradient-to-r from-primary-500 to-primary-600 rounded-full flex items-center justify-center text-white font-bold text-xl">
                {testimonials[activeTestimonial].avatar}
              </div>
              <div className="text-left">
                <p className="font-semibold text-gray-800 text-lg">
                  {testimonials[activeTestimonial].name}
                </p>
                <p className="text-gray-600">
                  {testimonials[activeTestimonial].location}
                </p>
              </div>
            </div>
          </div>

          {/* Navigation Dots */}
          <div className="flex justify-center space-x-3 mt-8">
            {testimonials.map((_, index) => (
              <button
                key={index}
                onClick={() => setActiveTestimonial(index)}
                className={`w-3 h-3 rounded-full transition-all duration-300 ${
                  index === activeTestimonial 
                    ? 'bg-primary-500 scale-125' 
                    : 'bg-gray-300 hover:bg-gray-400'
                }`}
              />
            ))}
          </div>

          {/* Navigation Arrows */}
          <div className="flex justify-between items-center mt-8">
            <button
              onClick={() => setActiveTestimonial(activeTestimonial === 0 ? testimonials.length - 1 : activeTestimonial - 1)}
              className="flex items-center space-x-2 text-gray-600 hover:text-primary-600 transition-colors"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
              <span className="hidden sm:block">Previous</span>
            </button>
            
            <span className="text-gray-500 text-sm">
              {activeTestimonial + 1} of {testimonials.length}
            </span>
            
            <button
              onClick={() => setActiveTestimonial(activeTestimonial === testimonials.length - 1 ? 0 : activeTestimonial + 1)}
              className="flex items-center space-x-2 text-gray-600 hover:text-primary-600 transition-colors"
            >
              <span className="hidden sm:block">Next</span>
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </button>
          </div>
        </div>

        {/* Review Stats */}
        <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
          <div className="bg-white rounded-xl p-6 shadow-lg">
            <div className="text-3xl font-bold text-primary-600 mb-2">500+</div>
            <p className="text-gray-600">Happy Customers</p>
          </div>
          <div className="bg-white rounded-xl p-6 shadow-lg">
            <div className="text-3xl font-bold text-primary-600 mb-2">4.9★</div>
            <p className="text-gray-600">Average Rating</p>
          </div>
          <div className="bg-white rounded-xl p-6 shadow-lg">
            <div className="text-3xl font-bold text-primary-600 mb-2">98%</div>
            <p className="text-gray-600">Customer Satisfaction</p>
          </div>
        </div>
      </div>
    </section>
  )
}