import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { ArrowLeft, Phone } from "lucide-react";

export default function ServiceBoilers() {
  return (
    <div className="min-h-screen bg-white">
      {/* Back Navigation */}
      <div className="bg-gray-50 border-b border-gray-200">
        <div className="container mx-auto px-4 py-4">
          <Link href="/" className="flex items-center gap-2 text-blue-600 hover:text-blue-700 transition-colors">
            <ArrowLeft className="w-5 h-5" />
            Back to Home
          </Link>
        </div>
      </div>

      {/* Hero Section with Image */}
      <motion.section
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6 }}
        className="w-full"
      >
        <img
          src="https://d2xsxph8kpxj0f.cloudfront.net/310519663723424235/Qo5vftHKHgKv9iVwrSKnQt/boiler-service-69ECk3GXPRzpMbh7q4JSxN.webp"
          alt="Professional Boiler Service"
          className="w-full h-96 object-cover"
        />
      </motion.section>

      {/* Content Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <h1 className="text-4xl font-bold text-foreground mb-6">Boiler Services</h1>
            <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
              Professional boiler installation, maintenance, and repair services for your home. Our certified engineers ensure your heating system operates safely and efficiently.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
              <div>
                <h2 className="text-2xl font-semibold text-foreground mb-4">Our Services Include</h2>
                <ul className="space-y-3 text-muted-foreground">
                  <li className="flex gap-3">
                    <span className="text-blue-600 font-bold">•</span>
                    <span>Boiler Installation & Replacement</span>
                  </li>
                  <li className="flex gap-3">
                    <span className="text-blue-600 font-bold">•</span>
                    <span>Annual Boiler Servicing & Maintenance</span>
                  </li>
                  <li className="flex gap-3">
                    <span className="text-blue-600 font-bold">•</span>
                    <span>Emergency Boiler Repairs</span>
                  </li>
                  <li className="flex gap-3">
                    <span className="text-blue-600 font-bold">•</span>
                    <span>Boiler Efficiency Upgrades</span>
                  </li>
                  <li className="flex gap-3">
                    <span className="text-blue-600 font-bold">•</span>
                    <span>Gas Safe Certified Work</span>
                  </li>
                </ul>
              </div>

              <div className="bg-blue-50 p-8 rounded-lg">
                <h2 className="text-2xl font-semibold text-foreground mb-4">Why Choose Us</h2>
                <ul className="space-y-3 text-muted-foreground">
                  <li className="flex gap-3">
                    <span className="text-blue-600 font-bold">✓</span>
                    <span>Gas Safe Registered Engineers</span>
                  </li>
                  <li className="flex gap-3">
                    <span className="text-blue-600 font-bold">✓</span>
                    <span>24/7 Emergency Service Available</span>
                  </li>
                  <li className="flex gap-3">
                    <span className="text-blue-600 font-bold">✓</span>
                    <span>Transparent, Competitive Pricing</span>
                  </li>
                  <li className="flex gap-3">
                    <span className="text-blue-600 font-bold">✓</span>
                    <span>Warranty on All Work</span>
                  </li>
                  <li className="flex gap-3">
                    <span className="text-blue-600 font-bold">✓</span>
                    <span>Fast Response Times</span>
                  </li>
                </ul>
              </div>
            </div>

            {/* CTA Section */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="bg-gradient-to-r from-blue-600 to-blue-700 text-white p-8 rounded-lg text-center"
            >
              <h2 className="text-2xl font-bold mb-4">Need Boiler Service?</h2>
              <p className="mb-6 text-blue-100">Contact us today for a free quote or emergency repairs</p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <a href="tel:+447833813846" className="inline-block">
                  <Button className="bg-white text-blue-600 hover:bg-gray-100 gap-2">
                    <Phone className="w-5 h-5" />
                    Call Now: +44 7833 813846
                  </Button>
                </a>
                <Link href="/contact">
                  <a className="inline-block">
                    <Button className="bg-white text-blue-600 hover:bg-gray-100">
                      Get a Free Quote
                    </Button>
                  </a>
                </Link>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
