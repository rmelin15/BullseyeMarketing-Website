import Link from 'next/link'
import { Target, ArrowLeft, Home } from 'lucide-react'
import { Button } from '@/components/ui/Button'

export default function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center px-4">
      <div className="text-center">
        {/* 404 Visual */}
        <div className="relative mb-8">
          <div className="text-[12rem] md:text-[16rem] font-montserrat font-black text-white/5 leading-none select-none">
            404
          </div>
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="relative">
              <div className="w-24 h-24 rounded-full border-4 border-bullseye-red/30" />
              <div className="absolute inset-4 rounded-full border-4 border-bullseye-red/50" />
              <div className="absolute inset-8 rounded-full bg-bullseye-red flex items-center justify-center">
                <Target className="w-6 h-6 text-white" />
              </div>
            </div>
          </div>
        </div>

        {/* Content */}
        <h1 className="heading-lg text-white mb-4">
          Page Not Found
        </h1>
        <p className="text-lg text-white/60 mb-8 max-w-md mx-auto">
          The page you&apos;re looking for doesn&apos;t exist or has been moved. 
          Let&apos;s get you back on track.
        </p>

        {/* Actions */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Button href="/" leftIcon={<Home className="w-5 h-5" />}>
            Back to Home
          </Button>
          <Button href="/contact" variant="outline" leftIcon={<ArrowLeft className="w-5 h-5" />}>
            Contact Support
          </Button>
        </div>
      </div>
    </div>
  )
}

