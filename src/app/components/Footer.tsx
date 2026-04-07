import { Logo } from "./Logo";
import { Facebook, Instagram, Linkedin, Twitter } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-slate-900 text-white py-10 sm:py-12 px-4 sm:px-8">
      <div className="max-w-[1200px] mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8 sm:gap-10">
        <div>
          <div className="flex items-center gap-3 mb-4">
            <Logo size="md" />
            <span className="text-xl sm:text-2xl font-bold bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent" style={{ fontFamily: "'Poppins', sans-serif" }}>
              EasyCarScrap
            </span>
          </div>
          <p className="text-slate-400 text-sm leading-relaxed" style={{ fontFamily: "'Inter', sans-serif" }}>
            India's most trusted car scrapping and vehicle disposal service.
          </p>
        </div>
        
        <div>
          <h3 className="font-bold mb-4 text-white text-base sm:text-lg" style={{ fontFamily: "'Poppins', sans-serif" }}>Quick Links</h3>
          <ul className="space-y-3 text-sm">
            <li><a href="#" className="text-slate-400 hover:text-purple-400 transition-colors block py-1" style={{ fontFamily: "'Inter', sans-serif" }}>About Us</a></li>
            <li><a href="#" className="text-slate-400 hover:text-purple-400 transition-colors block py-1" style={{ fontFamily: "'Inter', sans-serif" }}>How It Works</a></li>
            <li><a href="#" className="text-slate-400 hover:text-purple-400 transition-colors block py-1" style={{ fontFamily: "'Inter', sans-serif" }}>Pricing</a></li>
            <li><a href="#" className="text-slate-400 hover:text-purple-400 transition-colors block py-1" style={{ fontFamily: "'Inter', sans-serif" }}>Contact</a></li>
          </ul>
        </div>
        
        <div>
          <h3 className="font-bold mb-4 text-white text-base sm:text-lg" style={{ fontFamily: "'Poppins', sans-serif" }}>Services</h3>
          <ul className="space-y-3 text-sm">
            <li><a href="#" className="text-slate-400 hover:text-purple-400 transition-colors block py-1" style={{ fontFamily: "'Inter', sans-serif" }}>Car Scrapping</a></li>
            <li><a href="#" className="text-slate-400 hover:text-purple-400 transition-colors block py-1" style={{ fontFamily: "'Inter', sans-serif" }}>Free Pickup</a></li>
            <li><a href="#" className="text-slate-400 hover:text-purple-400 transition-colors block py-1" style={{ fontFamily: "'Inter', sans-serif" }}>Documentation</a></li>
            <li><a href="#" className="text-slate-400 hover:text-purple-400 transition-colors block py-1" style={{ fontFamily: "'Inter', sans-serif" }}>Instant Payment</a></li>
          </ul>
        </div>
        
        <div>
          <h3 className="font-bold mb-4 text-white text-base sm:text-lg" style={{ fontFamily: "'Poppins', sans-serif" }}>Contact</h3>
          <ul className="space-y-3 text-sm">
            <li className="text-slate-400 leading-relaxed" style={{ fontFamily: "'Inter', sans-serif" }}>
              <span className="font-medium text-white">Phone:</span><br />
              <a href="tel:+917534818283" className="hover:text-purple-400 transition-colors">+91 7534818283</a>
            </li>
            <li className="text-slate-400 leading-relaxed" style={{ fontFamily: "'Inter', sans-serif" }}>
              <span className="font-medium text-white">Email:</span><br />
              <a href="mailto:support@easycarscrap.in" className="hover:text-purple-400 transition-colors">support@easycarscrap.in</a>
            </li>
            <li className="text-slate-400 leading-relaxed" style={{ fontFamily: "'Inter', sans-serif" }}>
              <span className="font-medium text-white">Hours:</span><br />
              24/7 Available
            </li>
          </ul>
        </div>
      </div>
      
      <div className="max-w-[1200px] mx-auto mt-8 pt-8 border-t border-slate-800">
        {/* Social Media Icons */}
        <div className="flex items-center justify-center gap-4 mb-6">
          <a
            href="https://facebook.com"
            target="_blank"
            rel="noopener noreferrer"
            className="w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-slate-800 hover:bg-gradient-to-r hover:from-blue-600 hover:to-purple-600 flex items-center justify-center transition-all duration-300 hover:scale-110 hover:shadow-lg hover:shadow-purple-500/30 group"
            aria-label="Facebook"
          >
            <Facebook className="w-5 h-5 sm:w-6 sm:h-6 text-slate-400 group-hover:text-white transition-colors" />
          </a>
          <a
            href="https://instagram.com"
            target="_blank"
            rel="noopener noreferrer"
            className="w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-slate-800 hover:bg-gradient-to-r hover:from-blue-600 hover:to-purple-600 flex items-center justify-center transition-all duration-300 hover:scale-110 hover:shadow-lg hover:shadow-purple-500/30 group"
            aria-label="Instagram"
          >
            <Instagram className="w-5 h-5 sm:w-6 sm:h-6 text-slate-400 group-hover:text-white transition-colors" />
          </a>
          <a
            href="https://linkedin.com"
            target="_blank"
            rel="noopener noreferrer"
            className="w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-slate-800 hover:bg-gradient-to-r hover:from-blue-600 hover:to-purple-600 flex items-center justify-center transition-all duration-300 hover:scale-110 hover:shadow-lg hover:shadow-purple-500/30 group"
            aria-label="LinkedIn"
          >
            <Linkedin className="w-5 h-5 sm:w-6 sm:h-6 text-slate-400 group-hover:text-white transition-colors" />
          </a>
          <a
            href="https://twitter.com"
            target="_blank"
            rel="noopener noreferrer"
            className="w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-slate-800 hover:bg-gradient-to-r hover:from-blue-600 hover:to-purple-600 flex items-center justify-center transition-all duration-300 hover:scale-110 hover:shadow-lg hover:shadow-purple-500/30 group"
            aria-label="X (Twitter)"
          >
            <Twitter className="w-5 h-5 sm:w-6 sm:h-6 text-slate-400 group-hover:text-white transition-colors" />
          </a>
        </div>

        <p className="text-slate-400 text-xs sm:text-sm text-center" style={{ fontFamily: "'Inter', sans-serif" }}>
          © 2026 EasyCarScrap. All rights reserved.
        </p>
      </div>
    </footer>
  );
}