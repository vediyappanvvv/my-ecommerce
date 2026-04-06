import React from 'react'
import { assets, features } from '../assets/assets'

const BottumBanner = () => {
  return (
    <div className="relative w-full mt-12">

      {/* Background Image */}
      <img
        src={assets.bottom_banner_image}
        alt="banner"
        className="w-full hidden md:block"
      />
      <img
        src={assets.bottom_banner_image_sm}
        alt="banner"
        className="w-full md:hidden"
      />

      {/* Right Side Content inside Image */}
      <div className="absolute top-1/2 right-6 md:right-16 transform -translate-y-1/2 max-w-md text-left">
        <h1 className="text-2xl md:text-4xl font-bold mb-4 text-black">
          Why We're the Best ?
        </h1>

        {features.map((feature, index) => (
          <div key={index} className="flex items-center gap-3 mb-3">
            <img
              src={feature.icon}
              alt={feature.title}
              className="w-8 md:w-10"
            />
            <p className="text-sm md:text-base text-black">
              {feature.title}
            </p>
          </div>
        ))}
      </div>

    </div>
  )
}

export default BottumBanner