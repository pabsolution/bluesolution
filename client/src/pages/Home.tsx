import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Wrench, Flame, Droplets, Wind, Zap, ArrowRight, CheckCircle2, Phone } from "lucide-react";
import { Link } from "wouter";
import { trpc } from "@/lib/trpc";
import { motion } from "framer-motion";
import { ScrollAnimation, FadeInUp, ParallaxSection } from "@/components/ScrollAnimation";

const serviceIcons: Record<string, React.ReactNode> = {
  boilers: <Flame className="w-10 h-10" />,
  heating: <Wind className="w-10 h-10" />,
  plumbing: <Droplets className="w-10 h-10" />,
  gas: <Wrench className="w-10 h-10" />,
  electrical: <Zap className="w-10 h-10" />,
};

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.2,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6 },
  },
};

export default function Home() {
  const { data: services } = trpc.services.list.useQuery();

  return (
    <div className="min-h-screen flex flex-col overflow-hidden">
      {/* Hero Section - Initial Load Animation */}
      <section className="relative w-full min-h-[85vh] bg-gradient-to-r from-slate-900 via-slate-800 to-slate-900 flex items-center justify-center overflow-hidden pt-20">
        {/* Animated Background Elements */}
        <div className="absolute inset-0 opacity-10">
          <motion.div
            className="absolute top-0 right-0 w-96 h-96 bg-blue-400 rounded-full mix-blend-multiply filter blur-3xl"
            animate={{ y: [0, 30, 0] }}
            transition={{ duration: 8, repeat: Infinity }}
          />
          <motion.div
            className="absolute bottom-0 left-0 w-96 h-96 bg-blue-300 rounded-full mix-blend-multiply filter blur-3xl"
            animate={{ y: [0, -30, 0] }}
            transition={{ duration: 10, repeat: Infinity, delay: 1 }}
          />
        </div>

        <div className="relative z-10 container mx-auto px-4 py-20 text-center max-w-5xl">
          <motion.div
            className="mb-8 inline-block"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <span className="text-blue-400 text-sm font-semibold tracking-widest uppercase">Professional Home Services</span>
          </motion.div>

          <motion.h1
            className="text-6xl md:text-7xl font-bold text-white mb-6 leading-tight"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
          >
            Premium Solutions for Your Home
          </motion.h1>

          <motion.p
            className="text-xl text-gray-300 mb-12 leading-relaxed max-w-3xl mx-auto"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            Expert plumbing, heating, gas, and electrical services delivered with professionalism and care. Available 24/7 for emergencies across the UK.
          </motion.p>

          <motion.div
            className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
          >
            <Link href="/contact" asChild>
              <motion.div
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Button size="lg" className="bg-blue-600 hover:bg-blue-700 text-white px-10 py-7 text-lg font-semibold shadow-lg hover:shadow-xl transition-all">
                  Get a Free Quote
                  <ArrowRight className="ml-2 w-5 h-5" />
                </Button>
              </motion.div>
            </Link>
            <a href="tel:+447833813846">
              <motion.div
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Button size="lg" variant="outline" className="border-2 border-gray-400 text-white hover:bg-white/10 px-10 py-7 text-lg font-semibold transition-all">
                  <Phone className="mr-2 w-5 h-5" />
                  +44 7833 813846
                </Button>
              </motion.div>
            </a>
          </motion.div>

          {/* Trust Indicators */}
          <motion.div
            className="flex flex-wrap justify-center gap-8 text-gray-300 text-sm"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
          >
            {[
              { icon: CheckCircle2, text: "Gas Safe Registered" },
              { icon: CheckCircle2, text: "24/7 Emergency Service" },
              { icon: CheckCircle2, text: "Fully Insured & Certified" },
            ].map((item, idx) => (
              <motion.div
                key={idx}
                className="flex items-center gap-2 hover:text-blue-400 transition-colors cursor-pointer"
                variants={itemVariants}
                whileHover={{ scale: 1.1, x: 5 }}
              >
                <motion.div
                  whileHover={{ rotate: 360 }}
                  transition={{ duration: 0.6 }}
                >
                  <item.icon className="w-5 h-5 text-blue-400" />
                </motion.div>
                <span>{item.text}</span>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Services Section - Scroll Reveal with Parallax */}
      <section className="py-24 bg-white relative overflow-hidden">
        <ParallaxSection offset={30}>
          <div className="absolute top-0 left-0 w-72 h-72 bg-blue-100 rounded-full mix-blend-multiply filter blur-3xl opacity-20 -translate-x-1/2 -translate-y-1/2" />
        </ParallaxSection>

        <div className="container mx-auto px-4 relative z-10">
          <div className="text-center mb-20">
            <FadeInUp>
              <span className="text-blue-600 text-sm font-semibold tracking-widest uppercase">What We Offer</span>
            </FadeInUp>
            <FadeInUp>
              <h2 className="text-5xl font-bold text-slate-900 mt-3 mb-4">Our Services</h2>
            </FadeInUp>
            <FadeInUp>
              <div className="w-16 h-1 bg-gradient-to-r from-blue-600 to-blue-400 mx-auto mb-6" />
              <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                Comprehensive home services delivered with expertise and professionalism
              </p>
            </FadeInUp>
          </div>

          <motion.div
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
          >
            {services?.map((service) => {
              const serviceRoutes: Record<string, string> = {
                boilers: '/service/boilers',
                heating: '/service/heating',
                plumbing: '/service/plumbing',
                gas: '/service/gas',
                electrical: '/service/electrical',
              };
              const href = serviceRoutes[service.slug] || '/';
              return (
              <Link key={service.id} href={href} className="group">
                <motion.div
                  variants={itemVariants}
                  whileHover={{ y: -15, rotateZ: 2 }}
                  transition={{ type: "spring", stiffness: 300, damping: 20 }}
                >
                  <Card className="h-full p-8 hover:shadow-2xl transition-all duration-500 bg-white border border-gray-200 hover:border-blue-300 cursor-pointer relative overflow-hidden">
                    <motion.div
                      className="absolute inset-0 bg-gradient-to-br from-blue-50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                    />
                    <motion.div
                      className="flex justify-center mb-6 text-blue-600 group-hover:text-blue-700 transition-all duration-300 relative z-10"
                      whileHover={{ scale: 1.3, rotate: 15 }}
                      transition={{ duration: 0.4 }}
                    >
                      {serviceIcons[service.slug] || <Wrench className="w-10 h-10" />}
                    </motion.div>
                    <h3 className="text-xl font-bold text-slate-900 mb-3 text-center group-hover:text-blue-600 transition-colors relative z-10">
                      {service.name}
                    </h3>
                    <p className="text-gray-600 text-sm mb-6 text-center line-clamp-3 leading-relaxed relative z-10">
                      {service.description}
                    </p>
                    <div className="text-center relative z-10">
                      <motion.span
                        className="inline-flex items-center gap-2 text-blue-600 hover:text-blue-700 font-semibold text-sm transition-all"
                        whileHover={{ gap: "12px" }}
                      >
                        Learn More
                        <ArrowRight className="w-4 h-4" />
                      </motion.span>
                    </div>
                  </Card>
                </motion.div>
              </Link>
            );
            })}
          </motion.div>
        </div>
      </section>



      {/* CTA Section - Scroll Reveal */}
      <section className="py-24 bg-gradient-to-r from-slate-900 to-slate-800 text-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <motion.div
            className="absolute top-0 right-0 w-96 h-96 bg-blue-400 rounded-full mix-blend-multiply filter blur-3xl"
            animate={{ y: [0, -30, 0] }}
            transition={{ duration: 8, repeat: Infinity }}
          />
        </div>

        <div className="container mx-auto px-4 text-center relative z-10">
          <FadeInUp>
            <h2 className="text-5xl font-bold mb-6">Ready to Get Started?</h2>
          </FadeInUp>
          <FadeInUp>
            <p className="text-xl text-gray-300 mb-12 max-w-2xl mx-auto">
              Contact us today for a free quote or to schedule emergency service. Our team is standing by.
            </p>
          </FadeInUp>

          <motion.div
            className="flex flex-col sm:flex-row gap-6 justify-center items-center"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            <Link href="/contact" asChild>
              <motion.div
                variants={itemVariants}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Button size="lg" className="bg-blue-600 hover:bg-blue-700 text-white px-10 py-7 text-lg font-semibold shadow-lg hover:shadow-xl transition-all">
                  Book Appointment
                  <ArrowRight className="ml-2 w-5 h-5" />
                </Button>
              </motion.div>
            </Link>
            <a href="tel:+447833813846">
              <motion.div
                variants={itemVariants}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Button size="lg" variant="outline" className="border-2 border-gray-400 text-white hover:bg-white/10 px-10 py-7 text-lg font-semibold transition-all">
                  <Phone className="mr-2 w-5 h-5" />
                  Call Now
                </Button>
              </motion.div>
            </a>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
