import React from "react";
import FooterLogo from "../../assets/logo-footer.png"
const Footer = () => {
  return (
    <footer className="relative bg-[#050816] pt-40 pb-10 px-6 mt-70">
      {/* Floating Newsletter Card */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-5xl px-4">
        <div
          className="rounded-3xl p-8 md:p-16 text-center shadow-2xl border border-white/10"
          style={{
            background:
              "linear-gradient(135deg, #e0f7ff 0%, #ffffff 50%, #fff3e0 100%)",
          }}
        >
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-3">
            Subscribe to our Newsletter
          </h2>
          <p className="text-gray-600 mb-8 font-medium">
            Get the latest updates and news right in your inbox!
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <input
              type="email"
              placeholder="Enter your email"
              className="input input-bordered w-full max-w-md bg-white border-gray-300 text-gray-800 focus:outline-none focus:border-blue-400"
            />
            <button className="btn border-none px-10 text-gray-900 font-bold bg-linear-to-r from-[#f4a7bb] via-[#f9cb82] to-[#f9d976] hover:opacity-90 transition-opacity">
              Subscribe
            </button>
          </div>
        </div>
      </div>

      {/* Main Footer Content */}
      <div className="max-w-7xl mx-auto">
        {/* Logo Section */}
        <div className="flex flex-col items-center mb-16 pt-10">
          <div className="relative flex flex-col items-center">
            <img
              src={FooterLogo}
              alt="Cricket Logo"
              className="w-24 h-24 mb-2"
            />
            <h3 className="text-2xl font-black tracking-[0.3em] text-white">
              CRICKET
            </h3>
            <div className="h-0.5 w-32 bg-linear-to-r from-transparent via-white/30 to-transparent mt-2"></div>
          </div>
        </div>

        {/* Links Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 border-b border-gray-800 pb-16 text-gray-400">
          {/* About Column */}
          <div>
            <h4 className="text-xl font-bold text-white mb-6">About Us</h4>
            <p className="leading-relaxed max-w-xs">
              We are a passionate team dedicated to providing the best services
              to our customers.
            </p>
          </div>

          {/* Quick Links Column */}
          <div className="md:pl-20">
            <h4 className="text-xl font-bold text-white mb-6">Quick Links</h4>
            <ul className="space-y-3">
              {["Home", "Services", "About", "Contact"].map((link) => (
                <li key={link}>
                  <a
                    href={`#${link.toLowerCase()}`}
                    className="hover:text-white transition-colors flex items-center gap-3"
                  >
                    <span className="text-[10px]">■</span> {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Inline Subscribe Column */}
          <div>
            <h4 className="text-xl font-bold text-white mb-6">Subscribe</h4>
            <p className="mb-6">
              Subscribe to our newsletter for the latest updates.
            </p>
            <div className="join w-full">
              <input
                className="input input-bordered join-item w-full bg-white text-gray-800 focus:outline-none"
                placeholder="Enter your email"
              />
              <button className="btn join-item border-none bg-linear-to-r from-[#f9cb82] to-[#f4a7bb] text-gray-900 px-6 hover:opacity-90">
                Subscribe
              </button>
            </div>
          </div>
        </div>

        {/* Copyright */}
        <div className="text-center pt-8 text-gray-600 text-sm font-medium">
          © {new Date().getFullYear()} Pranto Dutta. All Rights Reserved.
        </div>
      </div>
    </footer>
  );
};

export default Footer;
