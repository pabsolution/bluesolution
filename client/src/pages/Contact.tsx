import { useState } from "react";
import { trpc } from "@/lib/trpc";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Phone, Mail, MapPin, Clock, ArrowRight } from "lucide-react";
import { toast } from "sonner";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    serviceType: "",
    message: "",
  });

  const submitMutation = trpc.contact.submit.useMutation({
    onSuccess: () => {
      toast.success("Your inquiry has been submitted successfully! We'll contact you soon.");
      setFormData({ name: "", email: "", phone: "", serviceType: "", message: "" });
    },
    onError: (error) => {
      let errorMessage = "Failed to submit form. Please try again.";
      if (error.message) {
        errorMessage = error.message;
      }
      toast.error(errorMessage);
    },
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Frontend validation
    if (!formData.name) {
      toast.error("Please enter your full name");
      return;
    }
    if (formData.name.length < 2) {
      toast.error("Name must be at least 2 characters");
      return;
    }
    if (!formData.email) {
      toast.error("Please enter your email address");
      return;
    }
    if (!formData.email.includes("@")) {
      toast.error("Please enter a valid email address");
      return;
    }
    if (!formData.phone) {
      toast.error("Please enter your phone number");
      return;
    }
    const phoneDigits = formData.phone.replace(/\D/g, "");
    if (phoneDigits.length < 7) {
      toast.error("Phone number must be at least 7 digits");
      return;
    }
    if (!formData.serviceType) {
      toast.error("Please select a service type");
      return;
    }
    if (!formData.message) {
      toast.error("Please enter your message");
      return;
    }
    if (formData.message.length < 5) {
      toast.error("Message must be at least 5 characters");
      return;
    }
    
    submitMutation.mutate(formData);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  return (
    <div className="min-h-screen bg-white overflow-hidden">
      {/* Header */}
      <section className="bg-gradient-to-br from-slate-900 to-slate-800 text-white py-20 relative overflow-hidden">
        <div className="absolute inset-0 opacity-5">
          <div className="absolute top-0 right-0 w-96 h-96 bg-blue-400 rounded-full mix-blend-multiply filter blur-3xl"></div>
        </div>
        <div className="container mx-auto px-4 text-center relative z-10">
          <h1 className="text-5xl font-bold mb-4 animate-fade-in-up">Contact Us</h1>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto animate-fade-in-up" style={{ animationDelay: "0.2s" }}>
            Get in touch with our team for any inquiries or emergency services
          </p>
        </div>
      </section>

      {/* Contact Information Cards */}
      <section className="py-20 bg-white relative">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-16">
            <Card className="p-8 text-center hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 border-gray-200 group cursor-pointer animate-fade-in-up">
              <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:bg-blue-200 transition-colors">
                <Phone className="w-6 h-6 text-blue-600" />
              </div>
              <h3 className="font-semibold text-slate-900 mb-3 text-lg">Phone</h3>
              <a href="tel:+447833813846" className="text-blue-600 hover:text-blue-700 font-semibold text-lg block mb-2">
                +44 7833 813846
              </a>
              <p className="text-sm text-gray-600">24/7 Emergency Support</p>
            </Card>

            <Card className="p-8 text-center hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 border-gray-200 group cursor-pointer animate-fade-in-up" style={{ animationDelay: "0.1s" }}>
              <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:bg-blue-200 transition-colors">
                <Mail className="w-6 h-6 text-blue-600" />
              </div>
              <h3 className="font-semibold text-slate-900 mb-3 text-lg">Email</h3>
              <a href="mailto:info@bluefiresolution.com" className="text-blue-600 hover:text-blue-700 font-semibold text-lg block mb-2">
                info@bluefiresolution.com
              </a>
              <p className="text-sm text-gray-600">Response within 24 hours</p>
            </Card>

            <Card className="p-8 text-center hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 border-gray-200 group cursor-pointer animate-fade-in-up" style={{ animationDelay: "0.2s" }}>
              <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:bg-blue-200 transition-colors">
                <MapPin className="w-6 h-6 text-blue-600" />
              </div>
              <h3 className="font-semibold text-slate-900 mb-3 text-lg">Location</h3>
              <p className="text-blue-600 font-semibold mb-2">Northwest UK</p>
              <p className="text-sm text-gray-600">Serving all of UK</p>
            </Card>

            <Card className="p-8 text-center hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 border-gray-200 group cursor-pointer animate-fade-in-up" style={{ animationDelay: "0.3s" }}>
              <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:bg-blue-200 transition-colors">
                <Clock className="w-6 h-6 text-blue-600" />
              </div>
              <h3 className="font-semibold text-slate-900 mb-3 text-lg">Hours</h3>
              <p className="text-blue-600 font-semibold mb-2">24/7 Available</p>
              <p className="text-sm text-gray-600">Every day of the week</p>
            </Card>
          </div>
        </div>
      </section>

      {/* Contact Form Section */}
      <section className="py-20 bg-gradient-to-br from-slate-50 to-white relative overflow-hidden">
        <div className="absolute bottom-0 right-0 w-72 h-72 bg-blue-100 rounded-full mix-blend-multiply filter blur-3xl opacity-20 translate-x-1/2 translate-y-1/2"></div>
        
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-2xl mx-auto">
            <div className="text-center mb-12 animate-fade-in-up">
              <h2 className="text-4xl font-bold text-slate-900 mb-4">Send us a Message</h2>
              <p className="text-lg text-gray-600">Fill out the form below and we'll get back to you as soon as possible</p>
            </div>

            <Card className="p-8 md:p-12 border-gray-200 shadow-lg hover:shadow-xl transition-shadow animate-fade-in-up" style={{ animationDelay: "0.2s" }}>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-semibold text-slate-900 mb-2">Full Name *</label>
                    <Input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="Your name"
                      className="border-gray-300 focus:border-blue-600 focus:ring-blue-600"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-slate-900 mb-2">Email *</label>
                    <Input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="your@email.com"
                      className="border-gray-300 focus:border-blue-600 focus:ring-blue-600"
                      required
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-semibold text-slate-900 mb-2">Phone *</label>
                    <Input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="Your phone number"
                      className="border-gray-300 focus:border-blue-600 focus:ring-blue-600"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-slate-900 mb-2">Service Type *</label>
                    <Select value={formData.serviceType} onValueChange={(value) => setFormData((prev) => ({ ...prev, serviceType: value }))}>
                      <SelectTrigger className="border-gray-300 focus:border-blue-600 focus:ring-blue-600">
                        <SelectValue placeholder="Select a service" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="boilers">Boilers</SelectItem>
                        <SelectItem value="heating">Central Heating</SelectItem>
                        <SelectItem value="plumbing">Plumbing</SelectItem>
                        <SelectItem value="gas">Gas Services</SelectItem>
                        <SelectItem value="electrical">Electrical</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-slate-900 mb-2">Message *</label>
                  <Textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Tell us about your service needs..."
                    className="border-gray-300 focus:border-blue-600 focus:ring-blue-600 min-h-32"
                    required
                  />
                </div>

                <Button
                  type="submit"
                  disabled={submitMutation.isPending}
                  className="w-full bg-blue-600 hover:bg-blue-700 text-white py-6 text-lg font-semibold transition-all hover:scale-105 active:scale-95"
                >
                  {submitMutation.isPending ? "Sending..." : "Send Message"}
                  {!submitMutation.isPending && <ArrowRight className="ml-2 w-5 h-5" />}
                </Button>
              </form>
            </Card>
          </div>
        </div>
      </section>
    </div>
  );
}
