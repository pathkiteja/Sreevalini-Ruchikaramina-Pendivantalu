'use client'

import Image from 'next/image'

export default function LoadingScreen() {
  return (
    <div className="fixed inset-0 bg-gradient-to-br from-primary-50 to-primary-100 flex items-center justify-center z-50">
      <div className="text-center">
        {/* Enhanced Logo with Shadow and Blur */}
        <div className="relative w-32 h-32 mx-auto mb-8 animate-pulse">
          {/* Blur background layer */}
          <div className="absolute inset-0 bg-white/40 backdrop-blur-xl rounded-full shadow-2xl"></div>
          {/* Shadow layer */}
          <div className="absolute inset-1 bg-gradient-to-br from-primary-600/30 to-primary-700/30 rounded-full blur-sm"></div>
          {/* Main logo container */}
          <div className="relative w-full h-full bg-gradient-to-br from-white/95 to-white/90 rounded-full logo-glow border border-white/50 flex items-center justify-center backdrop-blur-sm">
            <div className="relative w-24 h-24 logo-blur-shadow">
              <Image
                src="/images/sreevalini-logo.png"
                alt="Sreevalini Traditional Sweets Logo"
                fill
                className="object-contain rounded-full shadow-lg"
                priority
              />
              {/* Fallback content */}
              <div className="absolute inset-0 bg-gradient-to-br from-primary-600 to-primary-700 rounded-full flex items-center justify-center text-white font-bold text-3xl -z-10">
                श्री
              </div>
            </div>
          </div>
          {/* Animated glow effect */}
          <div className="absolute inset-0 bg-gradient-to-br from-primary-400/40 to-primary-600/40 rounded-full blur-xl opacity-60 animate-pulse"></div>
        </div>
        
        <h2 className="text-2xl font-display font-bold text-primary-700 mb-2">Sreevalini</h2>
        <p className="text-primary-600 mb-4">Traditional Indian Sweets</p>
        
        {/* Loading animation */}
        <div className="flex items-center justify-center space-x-1">
          <div className="w-2 h-2 bg-primary-500 rounded-full animate-bounce"></div>
          <div className="w-2 h-2 bg-primary-500 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
          <div className="w-2 h-2 bg-primary-500 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
        </div>
      </div>
    </div>
  )
}