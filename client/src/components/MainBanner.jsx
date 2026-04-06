import { Link } from "react-router-dom";
import { assets } from "../assets/assets";

const MainBanner = () => {
  return (
    <div className="relative">
      {/* Background Images */}
      <img
        src={assets.main_banner_bg}
        alt="Main Banner"
        className="w-full h-[420px] object-cover hidden md:block"
      />
      <img
        src={assets.main_banner_bg_sm}
        alt="Main Banner"
        className="w-full h-[420px] object-cover md:hidden"
      />

      {/* Overlay */}
      <div className="absolute inset-0 bg-black/30" />

      {/* Content */}
      <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-4 md:px-8">
        <h1 className="text-xl sm:text-2xl md:text-4xl lg:text-5xl font-bold text-white leading-snug max-w-2xl">
          Freshness you can Trust, Love the Fruits
        </h1>

        <p className="text-white/90 text-sm md:text-base mt-2 max-w-md">
          Discover farm-fresh fruits delivered to your doorstep with unbeatable quality.
        </p>

        {/* Buttons */}
        <div className="flex flex-col sm:flex-row items-center gap-3 mt-5">
          <Link
            to="/products"
            className="flex items-center justify-center gap-2 bg-primary hover:bg-primary-dull text-white px-6 py-2.5 rounded-full text-sm md:text-base transition"
          >
            Shop Now
            <img src={assets.white_arrow_icon} alt="arrow" className="w-4" />
          </Link>

          <Link
            to="/products"
            className="flex items-center justify-center gap-2 bg-white text-primary px-6 py-2.5 rounded-full text-sm md:text-base hover:bg-gray-100 transition"
          >
            Explore Deals
            <img src={assets.black_arrow_icon} alt="arrow" className="w-4" />
          </Link>
        </div>
      </div>
    </div>
  );
};

export default MainBanner;