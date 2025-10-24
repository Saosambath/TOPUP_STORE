"use client"

import { useState } from "react"
import { Heart } from "lucide-react"

export default function Footer() {
  const [selectedAmount] = useState(25)

  return (
    <footer className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 shadow-lg z-50">
      <div className="max-w-5xl mx-auto px-3 sm:px-4 py-4">
        <div className="flex items-center justify-between gap-4">
          {/* Selected Amount */}
          <div className="flex items-center gap-2">
            <svg className="w-5 h-5 text-cyan-400" fill="currentColor" viewBox="0 0 20 20">
              <path d="M10 2L3 7v6c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V7l-7-5z" />
            </svg>
            <span className="text-lg font-bold text-gray-900">{selectedAmount}</span>
          </div>

          {/* Payment Selection Text */}
          <div className="flex-1 text-center">
            <p className="text-sm text-gray-600">Select Payment Method</p>
          </div>

          {/* Buy Now Button */}
          <button className="px-8 py-3 bg-gradient-to-r from-pink-500 to-red-500 hover:from-pink-600 hover:to-red-600 text-white font-semibold rounded-lg transition-all hover:scale-105 flex items-center gap-2 shadow-lg">
            <Heart className="w-5 h-5 fill-current" />
            Buy Now
          </button>
        </div>
      </div>
    </footer>
  )
}
