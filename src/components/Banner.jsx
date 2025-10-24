"use client"

import { useState, useEffect } from "react"

const banners = [
  {
    id: 1,
    image: "https://contentgarena-a.akamaihd.net/GOP/newshop_banners/freefire.jpg?v=1740556267",
    alt: "Free Fire",
  },
  {
    id: 2,
    image: "https://contentgarena-a.akamaihd.net/GOP/newshop_banners/Shell_MY_PC.png?v=1728630072",
    alt: "Shell PC",
  },
  {
    id: 3,
    image: "https://contentgarena-a.akamaihd.net/GOP/newshop_banners/freefire.jpg?v=1740556267",
    alt: "Special Offers",
  },
]

export default function Banner() {
  const [currentSlide, setCurrentSlide] = useState(0)
  const [isAnimating, setIsAnimating] = useState(false)
  const [direction, setDirection] = useState('next')

  const totalSlides = banners.length

  useEffect(() => {
    const timer = setInterval(() => {
      handleNext()
    }, 5000)
    return () => clearInterval(timer)
  }, [currentSlide])

  const handleNext = () => {
    if (isAnimating) return
    setIsAnimating(true)
    setDirection('next')
    setTimeout(() => {
      setCurrentSlide((prev) => (prev + 1) % totalSlides)
      setIsAnimating(false)
    }, 300)
  }

  const handlePrev = () => {
    if (isAnimating) return
    setIsAnimating(true)
    setDirection('prev')
    setTimeout(() => {
      setCurrentSlide((prev) => (prev - 1 + totalSlides) % totalSlides)
      setIsAnimating(false)
    }, 300)
  }

  // Calculate slide positions - show previous, current, and next
  const getSlidePosition = (index) => {
    const relativeIndex = (index - currentSlide + totalSlides) % totalSlides
    
    if (direction === 'next') {
      if (isAnimating) {
        // During next animation
        switch(relativeIndex) {
          case 0: return '-translate-x-full scale-100 opacity-100 z-20' // Current moving out to left
          case 1: return 'translate-x-0 scale-100 opacity-100 z-20' // Next becoming current
          case totalSlides - 1: return 'translate-x-full scale-95 opacity-50 z-10' // Previous moving to next position
          default: return 'translate-x-full scale-95 opacity-0 z-0'
        }
      } else {
        // Static positions
        switch(relativeIndex) {
          case 0: return 'translate-x-0 scale-100 opacity-100 z-20' // Current
          case 1: return 'translate-x-full scale-95 opacity-50 z-10' // Next
          case totalSlides - 1: return '-translate-x-full scale-95 opacity-50 z-10' // Previous
          default: return 'translate-x-full scale-95 opacity-0 z-0'
        }
      }
    } else {
      // Previous direction
      if (isAnimating) {
        // During prev animation
        switch(relativeIndex) {
          case 0: return 'translate-x-full scale-100 opacity-100 z-20' // Current moving out to right
          case totalSlides - 1: return 'translate-x-0 scale-100 opacity-100 z-20' // Previous becoming current
          case 1: return '-translate-x-full scale-95 opacity-50 z-10' // Next moving to previous position
          default: return '-translate-x-full scale-95 opacity-0 z-0'
        }
      } else {
        // Static positions
        switch(relativeIndex) {
          case 0: return 'translate-x-0 scale-100 opacity-100 z-20' // Current
          case 1: return 'translate-x-full scale-95 opacity-50 z-10' // Next
          case totalSlides - 1: return '-translate-x-full scale-95 opacity-50 z-10' // Previous
          default: return 'translate-x-full scale-95 opacity-0 z-0'
        }
      }
    }
  }

  return (
    <div className="bg-[#151515]">
      <div className="group mx-auto w-full max-w-[1366px] md:py-2.5 lg:py-5">
        <div className="relative flex justify-center pt-[43.478%] md:pt-[19.106%]">
          
          {/* Main Carousel Container */}
          <div className="absolute inset-0 flex items-center justify-center overflow-hidden">
            <div className="relative h-full w-full">
              {/* Slides Container */}
              <div className="relative h-full w-full md:w-[50.577%] mx-auto">
                {banners.map((banner, index) => (
                  <div
                    key={banner.id}
                    className={`absolute inset-0 transition-all duration-300 ease-in-out ${getSlidePosition(index)}`}
                  >
                    <img
                      className="pointer-events-none h-full w-full object-contain md:rounded-xl"
                      src={banner.image}
                      alt={banner.alt}
                    />
                  </div>
                ))}
              </div>

              {/* Left Gradient Overlay */}
              <div className="absolute inset-y-0 left-0 w-[5%] md:bg-gradient-to-r from-[#151515] to-transparent pointer-events-none z-30" />
              
              {/* Right Gradient Overlay */}
              <div className="absolute inset-y-0 right-0 w-[5%] md:bg-gradient-to-l from-[#151515] to-transparent pointer-events-none z-30" />
            </div>
          </div>

          {/* Left Navigation Button */}
          <div className="pointer-events-none absolute inset-y-0 hidden w-[21.783%] items-center from-[#151515] md:flex start-0 justify-end bg-gradient-to-r rtl:bg-gradient-to-l z-40">
            <button
              type="button"
              onClick={handlePrev}
              className="pointer-events-auto hidden rounded-full bg-black/70 p-4 text-sm text-white transition-colors hover:bg-black md:group-hover:block"
            >
              <svg width="1em" height="1em" viewBox="0 0 7 13" fill="none" xmlns="http://www.w3.org/2000/svg" className="-scale-x-100 rtl:scale-x-100">
                <path d="M6.81438 5.99466L1.68092 0.209207C1.43343 -0.0697356 1.03194 -0.0697356 0.784449 0.209207L0.185654 0.884087C-0.0615759 1.16273 -0.0618396 1.61404 0.184598 1.89328L4.25306 6.49985L0.184862 11.1067C-0.0618401 11.386 -0.0613112 11.8373 0.185919 12.1159L0.784713 12.7908C1.03221 13.0697 1.43369 13.0697 1.68119 12.7908L6.81438 7.00504C7.06187 6.7261 7.06187 6.2736 6.81438 5.99466Z" fill="currentColor"></path>
              </svg>
            </button>
          </div>

          {/* Right Navigation Button */}
          <div className="pointer-events-none absolute inset-y-0 hidden w-[21.783%] items-center from-[#151515] md:flex end-0 justify-start bg-gradient-to-l rtl:bg-gradient-to-r z-40">
            <button
              type="button"
              onClick={handleNext}
              className="pointer-events-auto hidden rounded-full bg-black/70 p-4 text-sm text-white transition-colors hover:bg-black md:group-hover:block"
            >
              <svg width="1em" height="1em" viewBox="0 0 7 13" fill="none" xmlns="http://www.w3.org/2000/svg" className="scale-x-100 rtl:-scale-x-100">
                <path d="M6.81438 5.99466L1.68092 0.209207C1.43343 -0.0697356 1.03194 -0.0697356 0.784449 0.209207L0.185654 0.884087C-0.0615759 1.16273 -0.0618396 1.61404 0.184598 1.89328L4.25306 6.49985L0.184862 11.1067C-0.0618401 11.386 -0.0613112 11.8373 0.185919 12.1159L0.784713 12.7908C1.03221 13.0697 1.43369 13.0697 1.68119 12.7908L6.81438 7.00504C7.06187 6.7261 7.06187 6.2736 6.81438 5.99466Z" fill="currentColor"></path>
              </svg>
            </button>
          </div>

          {/* Two Dots Indicator - Previous & Next */}
          {/* <div className="absolute bottom-2.5 flex gap-2 md:gap-3 z-40">
            <button
              onClick={handlePrev}
              className="h-2.5 w-2.5 cursor-pointer rounded-full bg-white/40 transition-all duration-300 hover:bg-white/60"
              aria-label="Previous slide"
            />
            <button
              onClick={handleNext}
              className="h-2.5 w-2.5 cursor-pointer rounded-full bg-white/40 transition-all duration-300 hover:bg-white/60"
              aria-label="Next slide"
            />
          </div> */}
        </div>
      </div>
    </div>
  )
}