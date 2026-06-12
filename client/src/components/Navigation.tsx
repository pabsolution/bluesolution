import { useState } from "react";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Menu, X, ChevronDown } from "lucide-react";
import { trpc } from "@/lib/trpc";

export default function Navigation() {
  const [isOpen, setIsOpen] = useState(false);
  const [isServicesOpen, setIsServicesOpen] = useState(false);
  const { data: services = [] } = trpc.services.list.useQuery();

  const handleMenuClick = () => {
    setIsOpen(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <nav className="sticky top-0 z-50 bg-white border-b border-gray-200 shadow-md">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-24">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-3 hover:opacity-90 transition-opacity">
            <img src="/manus-storage/bluefire-logo_d07f710e.png" alt="Bluefire Solutions" className="h-20 object-contain" />
          </Link>

          {/* Desktop Menu */}
          <div className="hidden lg:flex items-center gap-8">
            <Link href="/" className="text-slate-700 hover:text-blue-600 transition-colors font-medium">Home</Link>

            {/* Services Dropdown */}
            <div className="relative group">
              <button className="flex items-center gap-1 text-slate-700 hover:text-blue-600 transition-colors font-medium">
                Services
                <ChevronDown className="w-4 h-4" />
              </button>
              <div className="absolute left-0 mt-0 w-48 bg-white border border-gray-200 rounded-lg shadow-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200">
                {services.map((service) => {
                  const serviceRoutes: Record<string, string> = {
                    boilers: '/service/boilers',
                    heating: '/service/heating',
                    plumbing: '/service/plumbing',
                    gas: '/service/gas',
                    electrical: '/service/electrical',
                  };
                  const href = serviceRoutes[service.slug] || '/';
                  return (
                    <Link key={service.slug} href={href} className="block px-4 py-3 text-slate-700 hover:bg-blue-50 hover:text-blue-600 first:rounded-t-lg last:rounded-b-lg transition-colors">
                      {service.name}
                    </Link>
                  );
                })}
              </div>
            </div>

            <Link href="/about" className="text-slate-700 hover:text-blue-600 transition-colors font-medium">About</Link>

            <Link href="/contact" className="text-slate-700 hover:text-blue-600 transition-colors font-medium">Contact</Link>
          </div>

          {/* Right Section */}
          <div className="flex items-center gap-4">
            <a
              href="tel:+447833813846"
              className="hidden md:flex items-center gap-2 text-blue-600 font-semibold hover:text-blue-700 transition-colors"
            >
              <span className="text-sm">📞</span>
              <span className="hidden lg:inline">+44 7833 813846</span>
            </a>

            {/* Book Appointment Button */}
            <Link href="/contact" asChild>
              <Button className="hidden sm:inline-flex bg-blue-600 hover:bg-blue-700 text-white font-semibold">
                Book Appointment
              </Button>
            </Link>

            {/* Mobile Menu Button */}
            <button
              className="lg:hidden p-2"
              onClick={() => setIsOpen(!isOpen)}
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <div className="lg:hidden pb-4 border-t border-gray-200 animate-slide-down">
            <Link href="/" onClick={handleMenuClick} className="block px-4 py-2 text-slate-700 hover:text-blue-600 font-medium">Home</Link>

            {/* Mobile Services Dropdown */}
            <button
              onClick={() => setIsServicesOpen(!isServicesOpen)}
              className="w-full text-left px-4 py-2 text-slate-700 hover:text-blue-600 font-medium flex items-center justify-between"
            >
              Services
              <ChevronDown className={`w-4 h-4 transition-transform ${isServicesOpen ? "rotate-180" : ""}`} />
            </button>
            {isServicesOpen && (
              <div className="bg-blue-50">
                {services.map((service) => {
                  const serviceRoutes: Record<string, string> = {
                    boilers: '/service/boilers',
                    heating: '/service/heating',
                    plumbing: '/service/plumbing',
                    gas: '/service/gas',
                    electrical: '/service/electrical',
                  };
                  const href = serviceRoutes[service.slug] || '/';
                  return (
                    <Link key={service.slug} href={href} onClick={() => { setIsOpen(false); setIsServicesOpen(false); window.scrollTo({ top: 0, behavior: "smooth" }); }} className="block px-8 py-2 text-slate-700 hover:text-blue-600 font-medium">
                      {service.name}
                    </Link>
                  );
                })}
              </div>
            )}

            <Link href="/about" onClick={handleMenuClick} className="block px-4 py-2 text-slate-700 hover:text-blue-600 font-medium">About</Link>

            <Link href="/contact" onClick={handleMenuClick} className="block px-4 py-2 text-slate-700 hover:text-blue-600 font-medium">Contact</Link>

            <a href="tel:+447833813846" className="block px-4 py-2 text-blue-600 font-semibold">
              📞 +44 7833 813846
            </a>
          </div>
        )}
      </div>
    </nav>
  );
}
