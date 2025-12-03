'use client'

import { useEffect } from 'react'
import { AlertTriangle, RefreshCw, Home } from 'lucide-react'
import { Button } from '@/components/ui/Button'

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string }
  reset: () => void
}) {
  useEffect(() => {
    console.error(error)
  }, [error])

  return (
    <div className="min-h-screen flex items-center justify-center px-4">
      <div className="text-center max-w-md">
        <div className="w-16 h-16 mx-auto mb-6 rounded-full bg-red-500/10 flex items-center justify-center">
          <AlertTriangle className="w-8 h-8 text-red-500" />
        </div>
        
        <h1 className="heading-md text-white mb-4">
          Something Went Wrong
        </h1>
        <p className="text-white/60 mb-8">
          We apologize for the inconvenience. An unexpected error occurred. 
          Please try again or contact our support team.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Button onClick={reset} leftIcon={<RefreshCw className="w-5 h-5" />}>
            Try Again
          </Button>
          <Button href="/" variant="outline" leftIcon={<Home className="w-5 h-5" />}>
            Back to Home
          </Button>
        </div>
      </div>
    </div>
  )
}

