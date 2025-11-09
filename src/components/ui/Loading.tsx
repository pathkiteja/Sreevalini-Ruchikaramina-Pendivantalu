'use client'

import { useEffect, useState } from 'react'
import Image from 'next/image'

interface LoadingScreenProps {
  isLoading: boolean
  message?: string
}

export default function LoadingScreen({ isLoading, message = "Loading..." }: LoadingScreenProps) {
  const [dots, setDots] = useState('')

  useEffect(() => {
    if (!isLoading) return

    const interval = setInterval(() => {
      setDots(prev => {
        if (prev === '...') return ''
        return prev + '.'
      })
    }, 500)

    return () => clearInterval(interval)
  }, [isLoading])

  if (!isLoading) return null

  return (
    <div className="fixed inset-0 z-50 bg-white flex items-center justify-center">
      <div className="text-center">
        {/* Logo Animation */}
        <div className="relative mb-8">
          <div className="w-32 h-32 mx-auto bg-gradient-to-br from-primary-500 to-primary-600 rounded-full flex items-center justify-center shadow-xl animate-pulse">
            <span className="text-white font-bold text-4xl">श्री</span>
          </div>
          
          {/* Rotating Ring */}
          <div className="absolute inset-0 w-32 h-32 mx-auto border-4 border-primary-200 border-t-primary-500 rounded-full animate-spin"></div>
        </div>

        {/* Brand Name */}
        <h1 className="text-3xl font-display font-bold text-primary-600 mb-2">
          Sreevalini
        </h1>
        
        {/* Loading Message */}
        <p className="text-gray-600 text-lg">
          {message}{dots}
        </p>
        
        {/* Decorative Element */}
        <div className="mt-6 flex justify-center">
          <div className="w-16 h-1 bg-gradient-to-r from-transparent via-primary-500 to-transparent rounded animate-pulse"></div>
        </div>
      </div>
    </div>
  )
}

// Simple Loading Spinner Component
export function LoadingSpinner({ size = 'md', className = '' }: { size?: 'sm' | 'md' | 'lg', className?: string }) {
  const sizeClasses = {
    sm: 'w-4 h-4',
    md: 'w-6 h-6',
    lg: 'w-8 h-8'
  }

  return (
    <div className={`${sizeClasses[size]} border-2 border-primary-200 border-t-primary-500 rounded-full animate-spin ${className}`}></div>
  )
}

// Page Transition Loading
export function PageTransition({ isLoading }: { isLoading: boolean }) {
  if (!isLoading) return null

  return (
    <div className="fixed top-0 left-0 right-0 z-50">
      <div className="h-1 bg-primary-200">
        <div className="h-full bg-gradient-to-r from-primary-500 to-primary-600 animate-pulse"></div>
      </div>
    </div>
  )
}