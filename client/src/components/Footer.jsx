import React from "react";
import {assets} from "../assets/assets.js";
const Footer = () => {
  return (
    <footer className="w-full bg-green-200 text-gray-700">
      {/* Inner Container */}
      <div className="max-w-7xl mx-auto px-6 pt-10 md:px-16 lg:px-36">

        {/* Top Section */}
        <div className="flex flex-col md:flex-row justify-between w-full gap-10 border-b border-gray-400 pb-10">

          {/* Logo + About */}
          <div className="md:max-w-96">
            <img
              alt="logo"
              className="h-11"
              src={assets.logo}
             ></img>
            <p className="mt-6 text-sm leading-relaxed">
              We provide high-quality products with best offers and fast delivery.
              Shop your favorite items with confidence and enjoy secure payments.
            </p>

            {/* App Buttons */}
            <div className="flex items-center gap-3 mt-5">
              <img
                src="https://raw.githubusercontent.com/prebuiltui/prebuiltui/refs/heads/main/assets/appDownload/googlePlayBtnBlack.svg"
                alt="google play"
                className="h-10 border border-gray-400 rounded"
              />
              <img
                src="https://raw.githubusercontent.com/prebuiltui/prebuiltui/refs/heads/main/assets/appDownload/appleStoreBtnBlack.svg"
                alt="app store"
                className="h-10 border border-gray-400 rounded"
              />
            </div>
          </div>

          {/* Links Section */}
          <div className="flex-1 flex flex-col sm:flex-row items-start md:justify-end gap-10 md:gap-28">
            <div>
              <h2 className="font-semibold mb-4 text-black">Company</h2>
              <ul className="text-sm space-y-2">
                <li><a href="#" className="hover:text-black transition">About Us</a></li>
                <li><a href="#" className="hover:text-black transition">Contact Us</a></li>
                <li><a href="#" className="hover:text-black transition">Privacy Policy</a></li>
                <li><a href="#" className="hover:text-black transition">Terms & Conditions</a></li>
              </ul>
            </div>

            <div>
              <h2 className="font-semibold mb-4 text-black">Get in touch</h2>
              <div className="text-sm space-y-2 mb-4">
                <p>+91 8754 096139</p>
                <p>support@yourstore.com</p>
              </div>

              <div className="flex items-center gap-4 mt-2">
                <img src="https://cdn-icons-png.flaticon.com/128/2111/2111463.png" alt="instagram" className="w-6 h-6" />
                <img src="https://cdn-icons-png.flaticon.com/128/733/733547.png" alt="facebook" className="w-6 h-6" />
                <img src="https://cdn-icons-png.flaticon.com/128/1384/1384060.png" alt="youtube" className="w-6 h-6" />
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Copyright */}
        <p className="pt-5 text-center text-sm pb-6 text-gray-600">
          Copyright {new Date().getFullYear()} © YourStore. All Rights Reserved.
        </p>
      </div>
    </footer>
  );
};

export default Footer;