import { Link } from "wouter";
import { Facebook, Instagram, Twitter, MapPin, Phone, Mail } from "lucide-react";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-slate-900 text-gray-100 py-16">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          {/* Company Info */}
          <div>
            <div className="mb-6">
              <img src="/manus-storage/bluefire-logo_d07f710e.png" alt="Bluefire Solutions" className="h-24 object-contain" />
            </div>
            <p className="text-gray-400 mb-6 leading-relaxed">
              Professional home services including plumbing, heating, gas, and electrical solutions.
            </p>
            <div className="flex gap-4">
              <a href="#" className="hover:text-blue-400 transition-colors">
                <Facebook className="w-5 h-5" />
              </a>
              <a href="#" className="hover:text-blue-400 transition-colors">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="#" className="hover:text-blue-400 transition-colors">
                <Twitter className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Services */}
          <div>
            <h3 className="font-bold text-lg mb-6 text-white">Services</h3>
            <ul className="space-y-3 text-gray-400">
              <li>
                <Link href="/services/boilers" className="hover:text-blue-400 transition-colors">Boilers</Link>
              </li>
              <li>
                <Link href="/services/heating" className="hover:text-blue-400 transition-colors">Central Heating</Link>
              </li>
              <li>
                <Link href="/services/plumbing" className="hover:text-blue-400 transition-colors">Plumbing</Link>
              </li>
              <li>
                <Link href="/services/gas" className="hover:text-blue-400 transition-colors">Gas Services</Link>
              </li>
              <li>
                <Link href="/services/electrical" className="hover:text-blue-400 transition-colors">Electrical</Link>
              </li>
            </ul>
          </div>

          {/* Company */}
          <div>
            <h3 className="font-bold text-lg mb-6 text-white">Company</h3>
            <ul className="space-y-3 text-gray-400">
              <li>
                <Link href="/" className="hover:text-blue-400 transition-colors">Home</Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-blue-400 transition-colors">About Us</Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-blue-400 transition-colors">Contact</Link>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="font-bold text-lg mb-6 text-white">Contact</h3>
            <ul className="space-y-4 text-gray-400">
              <li className="flex items-start gap-3">
                <Phone className="w-5 h-5 mt-1 flex-shrink-0 text-blue-400" />
                <a href="tel:+447833813846" className="hover:text-blue-400 transition-colors">
                  +44 7833 813846
                </a>
              </li>
              <li className="flex items-start gap-3">
                <Mail className="w-5 h-5 mt-1 flex-shrink-0 text-blue-400" />
                <a href="mailto:info@bluefiresolution.com" className="hover:text-blue-400 transition-colors">
                  info@bluefiresolution.com
                </a>
              </li>
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 mt-1 flex-shrink-0 text-blue-400" />
                <span>Northwest UK<br /><span className="text-sm text-gray-500">Serving all of UK</span></span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="border-t border-slate-700 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-gray-500 text-sm">
              © {currentYear} Bluefire Solutions. All rights reserved.
            </p>
            <div className="flex gap-6 text-gray-500 text-sm">
              <Link href="/privacy" className="hover:text-blue-400 transition-colors">Privacy Policy</Link>
              <Link href="/terms" className="hover:text-blue-400 transition-colors">Terms & Conditions</Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
