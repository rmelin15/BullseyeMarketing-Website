import { Target } from 'lucide-react'

export default function Loading() {
  return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="relative">
        {/* Outer ring - spinning */}
        <div className="w-16 h-16 rounded-full border-2 border-white/10 border-t-bullseye-red animate-spin" />
        
        {/* Center icon */}
        <div className="absolute inset-0 flex items-center justify-center">
          <Target className="w-6 h-6 text-bullseye-red animate-pulse" />
        </div>
      </div>
    </div>
  )
}

