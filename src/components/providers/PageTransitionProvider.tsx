'use client'

import { useEffect, useState } from 'react'
import { usePathname } from 'next/navigation'
import LoadingScreen from '@/components/ui/Loading'

export default function PageTransitionProvider({ children }: { children: React.ReactNode }) {
  const pathname = usePathname()
  const [isLoading, setIsLoading] = useState(false)

  useEffect(() => {
    setIsLoading(true)
    
    // Simulate page load time
    const timer = setTimeout(() => {
      setIsLoading(false)
    }, 800)

    return () => clearTimeout(timer)
  }, [pathname])

  return (
    <>
      <LoadingScreen isLoading={isLoading} message="Loading delicious content" />
      {children}
    </>
  )
}