import React from "react";

const Contact = () => {
  return (
    <div className="min-h-screen bg-gray-50 px-4 sm:px-8 lg:px-16 py-16">
      {/* Header */}
      <div className="text-center mb-12">
        <h1 className="text-3xl md:text-4xl font-bold text-gray-800">
          Contact Us
        </h1>
        <p className="text-gray-500 mt-3">
          Have questions or need help? We’d love to hear from you.
        </p>
      </div>

      {/* Content */}
      <div className="grid md:grid-cols-2 gap-10 max-w-6xl mx-auto">
        {/* Left - Contact Info */}
        <div className="bg-white rounded-2xl shadow-md p-8">
          <h2 className="text-2xl font-semibold text-gray-800 mb-6">
            Get in Touch
          </h2>

          <div className="space-y-6 text-gray-600">
            <div>
              <p className="font-medium text-gray-800">📍 Address</p>
              <p>Kattur, Tamil Nadu, India</p>
            </div>

            <div>
              <p className="font-medium text-gray-800">📞 Phone</p>
              <p>+91 98765 43210</p>
            </div>

            <div>
              <p className="font-medium text-gray-800">✉️ Email</p>
              <p>support@yourstore.com</p>
            </div>

            <div>
              <p className="font-medium text-gray-800">⏰ Working Hours</p>
              <p>Mon - Sat : 9:00 AM - 7:00 PM</p>
            </div>
          </div>
        </div>

        {/* Right - Contact Form */}
        <div className="bg-white rounded-2xl shadow-md p-8">
          <h2 className="text-2xl font-semibold text-gray-800 mb-6">
            Send Message
          </h2>

          <form className="space-y-5">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Your Name
              </label>
              <input
                type="text"
                placeholder="Enter your name"
                className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-primary outline-none"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Email Address
              </label>
              <input
                type="email"
                placeholder="Enter your email"
                className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-primary outline-none"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Message
              </label>
              <textarea
                rows="4"
                placeholder="Write your message..."
                className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-primary outline-none"
              ></textarea>
            </div>

            <button
              type="submit"
              className="w-full bg-primary hover:bg-primary-dull text-white font-medium py-3 rounded-lg transition"
            >
              Send Message
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Contact;