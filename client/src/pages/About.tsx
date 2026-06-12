import { Card } from "@/components/ui/card";
import { CheckCircle, Award, Users, Zap } from "lucide-react";

export default function About() {
  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <section className="bg-gradient-to-br from-blue-50 to-white py-16">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl font-bold text-foreground mb-4">About Bluefire Solution</h1>
          <p className="text-lg text-muted-foreground">
            Your trusted partner for professional home services
          </p>
        </div>
      </section>

      {/* Company Story */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold text-foreground mb-6">Our Story</h2>
              <p className="text-muted-foreground mb-4 leading-relaxed">
                Bluefire Solution is dedicated to providing homeowners across the UK with reliable, professional, and trustworthy home services. We've built our reputation on quality workmanship and exceptional customer service, serving customers from Northwest England to every corner of the United Kingdom.
              </p>
              <p className="text-muted-foreground mb-4 leading-relaxed">
                Our team of certified engineers and technicians is dedicated to solving your home service needs, whether it's a routine maintenance check or an emergency repair. We pride ourselves on our transparency, competitive pricing, and commitment to customer satisfaction.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                Today, we serve thousands of satisfied customers across the UK, and we continue to grow by maintaining the highest standards of professionalism, care, and reliability in everything we do.
              </p>
            </div>
            <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-lg h-96 flex items-center justify-center">
              <div className="text-center">
                <div className="text-6xl font-bold text-accent mb-2">100%</div>
                <p className="text-xl text-foreground font-semibold">Customer Commitment</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Trust & Certifications */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-foreground mb-4">Trusted & Certified</h2>
            <p className="text-lg text-muted-foreground">
              We maintain the highest standards of professionalism and safety
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <Card className="p-6 text-center">
              <Award className="w-12 h-12 text-accent mx-auto mb-4" />
              <h3 className="font-semibold text-foreground mb-2">Gas Safe Registered</h3>
              <p className="text-sm text-muted-foreground">
                Certified for all gas installation and repair work
              </p>
            </Card>

            <Card className="p-6 text-center">
              <CheckCircle className="w-12 h-12 text-accent mx-auto mb-4" />
              <h3 className="font-semibold text-foreground mb-2">FGAS Certified</h3>
              <p className="text-sm text-muted-foreground">
                Qualified for refrigeration and air conditioning systems
              </p>
            </Card>

            <Card className="p-6 text-center">
              <Award className="w-12 h-12 text-accent mx-auto mb-4" />
              <h3 className="font-semibold text-foreground mb-2">Which? Trusted Traders</h3>
              <p className="text-sm text-muted-foreground">
                Recognized for quality service and customer satisfaction
              </p>
            </Card>

            <Card className="p-6 text-center">
              <Zap className="w-12 h-12 text-accent mx-auto mb-4" />
              <h3 className="font-semibold text-foreground mb-2">Fully Insured</h3>
              <p className="text-sm text-muted-foreground">
                Comprehensive coverage for your peace of mind
              </p>
            </Card>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-foreground mb-4">Why Choose Us</h2>
            <p className="text-lg text-muted-foreground">
              What sets Bluefire Solution apart from the rest
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="flex gap-4">
              <CheckCircle className="w-6 h-6 text-accent flex-shrink-0 mt-1" />
              <div>
                <h3 className="font-semibold text-foreground mb-2">24/7 Emergency Service</h3>
                <p className="text-muted-foreground">
                  Available round the clock for urgent repairs and emergencies
                </p>
              </div>
            </div>

            <div className="flex gap-4">
              <CheckCircle className="w-6 h-6 text-accent flex-shrink-0 mt-1" />
              <div>
                <h3 className="font-semibold text-foreground mb-2">Transparent Pricing</h3>
                <p className="text-muted-foreground">
                  No hidden fees, competitive rates, and detailed quotations
                </p>
              </div>
            </div>

            <div className="flex gap-4">
              <CheckCircle className="w-6 h-6 text-accent flex-shrink-0 mt-1" />
              <div>
                <h3 className="font-semibold text-foreground mb-2">Expert Technicians</h3>
                <p className="text-muted-foreground">
                  Highly trained and experienced professionals in all services
                </p>
              </div>
            </div>

            <div className="flex gap-4">
              <CheckCircle className="w-6 h-6 text-accent flex-shrink-0 mt-1" />
              <div>
                <h3 className="font-semibold text-foreground mb-2">Guaranteed Satisfaction</h3>
                <p className="text-muted-foreground">
                  Customer satisfaction is our top priority, always
                </p>
              </div>
            </div>

            <div className="flex gap-4">
              <CheckCircle className="w-6 h-6 text-accent flex-shrink-0 mt-1" />
              <div>
                <h3 className="font-semibold text-foreground mb-2">Fast Response Times</h3>
                <p className="text-muted-foreground">
                  Quick dispatch and arrival for urgent service calls
                </p>
              </div>
            </div>

            <div className="flex gap-4">
              <CheckCircle className="w-6 h-6 text-accent flex-shrink-0 mt-1" />
              <div>
                <h3 className="font-semibold text-foreground mb-2">Warranty Coverage</h3>
                <p className="text-muted-foreground">
                  All work backed by comprehensive warranty protection
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>


    </div>
  );
}
