import React, { useState, useEffect } from 'react';
import { Mail, Phone, MapPin, Send, Instagram, Facebook, Youtube, Sparkles } from 'lucide-react';

export default function GetInTouch() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    service: '',
    message: ''
  });
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  const handleSubmit = () => {
    if (formData.name && formData.email && formData.service && formData.message) {
      alert('Thank you for reaching out! We\'ll get back to you soon.');
      setFormData({ name: '', email: '', phone: '', service: '', message: '' });
    } else {
      alert('Please fill in all required fields.');
    }
  };

  type FormField = keyof typeof formData;

  const handleChange = (field: FormField, value: string) => {
    setFormData((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  return (
    <div className="min-h-screen" style={{ backgroundColor: '#E8DFD3' }}>
      {/* Floating Decorative Elements */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-20 left-10 w-32 h-32 bg-gradient-to-br from-amber-200/20 to-orange-200/20 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-20 right-10 w-40 h-40 bg-gradient-to-br from-rose-200/20 to-pink-200/20 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }}></div>
        <div className="absolute top-1/2 left-1/4 w-24 h-24 bg-gradient-to-br from-blue-200/20 to-cyan-200/20 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '2s' }}></div>
      </div>

      {/* Hero Section */}
      <section className="relative py-24 px-6 overflow-hidden">
        <div className={`max-w-5xl mx-auto text-center relative z-10 transition-all duration-1000 transform ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>
          <div className="inline-flex items-center gap-2 bg-white/60 backdrop-blur-sm px-6 py-2 rounded-full mb-8 shadow-lg border border-amber-100">
            <Sparkles className="w-4 h-4 text-amber-900" />
            <span className="text-sm font-medium text-gray-700">Award-Winning Visual Storytellers</span>
          </div>
          <h1 className="text-6xl md:text-7xl font-bold text-gray-900 mb-6 leading-tight">
            Let's Create Something
            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-amber-900 via-orange-900 to-rose-900 animate-pulse"> Extraordinary</span>
          </h1>
          <p className="text-xl md:text-2xl text-gray-600 mb-12 max-w-3xl mx-auto leading-relaxed">
            Your story deserves to be told beautifully. Let's make it happen together.
          </p>
          <div className="flex gap-4 justify-center flex-wrap">
            <a href="#contact" className="bg-gradient-to-r from-amber-900 to-orange-900 hover:from-amber-900 hover:to-orange-900 text-white hover:text-white font-semibold px-8 py-4 rounded-2xl shadow-lg transition-all transform hover:scale-105 hover:shadow-xl">
              Start Your Journey
            </a>
            <a href="#about" className="bg-white/80 backdrop-blur-sm hover:bg-white text-gray-800 font-semibold px-8 py-4 rounded-2xl shadow-lg transition-all transform hover:scale-105 border border-gray-200">
              Learn More
            </a>
          </div>
        </div>
      </section>

      {/* About Us Section */}
      <section id="about" className="py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <div className={`grid md:grid-cols-2 gap-16 items-center transition-all duration-1000 ${isVisible ? 'opacity-100' : 'opacity-0'}`}>
            <div className="order-2 md:order-1">
              <div className="inline-block bg-white/60 backdrop-blur-sm px-4 py-2 rounded-full mb-6 shadow-md border border-amber-100">
                <span className="text-sm font-medium text-amber-900">About Reclipse</span>
              </div>
              <h2 className="text-5xl font-bold text-gray-900 mb-8 leading-tight">Capturing Moments That Last Forever</h2>
              <p className="text-gray-700 text-lg mb-6 leading-relaxed">
                We are a passionate team of visual storytellers dedicated to capturing life's most precious moments. With over a decade of combined experience, we specialize in wedding photography, corporate events, and cinematic videography.
              </p>
              <p className="text-gray-700 text-lg mb-8 leading-relaxed">
                Our approach blends artistic vision with technical excellence, ensuring every frame tells a compelling story. From intimate ceremonies to grand celebrations, we're committed to preserving your memories with creativity and care.
              </p>
              <div className="grid grid-cols-3 gap-6 mt-10">
                <div className="text-center p-6 bg-white/80 backdrop-blur-sm rounded-2xl shadow-lg border border-gray-100 hover:shadow-xl transition-all transform hover:scale-105">
                  <div className="text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-amber-900 to-orange-900 mb-2">500+</div>
                  <div className="text-gray-600 text-sm font-medium">Events Covered</div>
                </div>
                <div className="text-center p-6 bg-white/80 backdrop-blur-sm rounded-2xl shadow-lg border border-gray-100 hover:shadow-xl transition-all transform hover:scale-105">
                  <div className="text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-amber-900 to-orange-900 mb-2">10+</div>
                  <div className="text-gray-600 text-sm font-medium">Years Experience</div>
                </div>
                <div className="text-center p-6 bg-white/80 backdrop-blur-sm rounded-2xl shadow-lg border border-gray-100 hover:shadow-xl transition-all transform hover:scale-105">
                  <div className="text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-amber-900 to-orange-900 mb-2">98%</div>
                  <div className="text-gray-600 text-sm font-medium">Client Satisfaction</div>
                </div>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4 order-1 md:order-2">
              <div className="space-y-4">
                <div className="aspect-square rounded-3xl overflow-hidden shadow-2xl transform hover:scale-105 transition-all duration-500 hover:shadow-amber-200 border-4 border-white">
                  <img 
                    src="https://images.unsplash.com/photo-1606216794074-735e91aa2c92?w=500&h=500&fit=crop" 
                    alt="Wedding photography"
                    className="w-full h-full object-cover hover:scale-110 transition-transform duration-700"
                  />
                </div>
                <div className="aspect-video rounded-3xl overflow-hidden shadow-2xl transform hover:scale-105 transition-all duration-500 hover:shadow-purple-200 border-4 border-white">
                  <img 
                    src="https://images.unsplash.com/photo-1511285560929-80b456fea0bc?w=500&h=350&fit=crop" 
                    alt="Event videography"
                    className="w-full h-full object-cover hover:scale-110 transition-transform duration-700"
                  />
                </div>
              </div>
              <div className="space-y-4 pt-12">
                <div className="aspect-video rounded-3xl overflow-hidden shadow-2xl transform hover:scale-105 transition-all duration-500 hover:shadow-blue-200 border-4 border-white">
                  <img 
                    src="https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?w=500&h=350&fit=crop" 
                    alt="Corporate events"
                    className="w-full h-full object-cover hover:scale-110 transition-transform duration-700"
                  />
                </div>
                <div className="aspect-square rounded-3xl overflow-hidden shadow-2xl transform hover:scale-105 transition-all duration-500 hover:shadow-green-200 border-4 border-white">
                  <img 
                    src="https://images.unsplash.com/photo-1519741497674-611481863552?w=500&h=500&fit=crop" 
                    alt="Portrait photography"
                    className="w-full h-full object-cover hover:scale-110 transition-transform duration-700"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <div className="inline-block bg-white/60 backdrop-blur-sm px-4 py-2 rounded-full mb-6 shadow-md border border-amber-100">
              <span className="text-sm font-medium text-amber-900">Contact Us</span>
            </div>
            <h2 className="text-5xl font-bold text-gray-900 mb-6">Get in Touch</h2>
            <p className="text-gray-600 text-xl max-w-2xl mx-auto">Ready to start your project? We'd love to hear from you.</p>
          </div>

          <div className="grid md:grid-cols-2 gap-12">
            {/* Contact Form */}
            <div className="bg-white/90 backdrop-blur-md rounded-3xl p-10 shadow-2xl border border-gray-100 transform hover:shadow-amber-200/50 transition-all">
              <div className="space-y-6">
                <div className="transform hover:translate-x-1 transition-transform">
                  <label className="block text-gray-700 mb-2 text-sm font-semibold">Full Name</label>
                  <input
                    type="text"
                    value={formData.name}
                    onChange={(e) => handleChange('name', e.target.value)}
                    className="w-full px-5 py-4 bg-gray-50/50 backdrop-blur-sm border border-gray-200 rounded-2xl text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-amber-900 focus:border-transparent focus:bg-white transition-all shadow-sm"
                    placeholder="John Doe"
                  />
                </div>

                <div className="transform hover:translate-x-1 transition-transform">
                  <label className="block text-gray-700 mb-2 text-sm font-semibold">Email Address</label>
                  <input
                    type="email"
                    value={formData.email}
                    onChange={(e) => handleChange('email', e.target.value)}
                    className="w-full px-5 py-4 bg-gray-50/50 backdrop-blur-sm border border-gray-200 rounded-2xl text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-amber-900 focus:border-transparent focus:bg-white transition-all shadow-sm"
                    placeholder="john@example.com"
                  />
                </div>

                <div className="transform hover:translate-x-1 transition-transform">
                  <label className="block text-gray-700 mb-2 text-sm font-semibold">Phone Number</label>
                  <input
                    type="tel"
                    value={formData.phone}
                    onChange={(e) => handleChange('phone', e.target.value)}
                    className="w-full px-5 py-4 bg-gray-50/50 backdrop-blur-sm border border-gray-200 rounded-2xl text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-amber-900 focus:border-transparent focus:bg-white transition-all shadow-sm"
                    placeholder="+1 (555) 000-0000"
                  />
                </div>

                <div className="transform hover:translate-x-1 transition-transform">
                  <label className="block text-gray-700 mb-2 text-sm font-semibold">Service Interested In</label>
                  <select
                    value={formData.service}
                    onChange={(e) => handleChange('service', e.target.value)}
                    className="w-full px-5 py-4 bg-gray-50/50 backdrop-blur-sm border border-gray-200 rounded-2xl text-gray-900 focus:outline-none focus:ring-2 focus:ring-amber-900 focus:border-transparent focus:bg-white transition-all shadow-sm"
                  >
                    <option value="">Select a service</option>
                    <option value="wedding">Wedding Photography</option>
                    <option value="corporate">Corporate Events</option>
                    <option value="portrait">Portrait Sessions</option>
                    <option value="videography">Videography</option>
                    <option value="other">Other</option>
                  </select>
                </div>

                <div className="transform hover:translate-x-1 transition-transform">
                  <label className="block text-gray-700 mb-2 text-sm font-semibold">Message</label>
                  <textarea
                    value={formData.message}
                    onChange={(e) => handleChange('message', e.target.value)}
                    rows={5}
                    className="w-full px-5 py-4 bg-gray-50/50 backdrop-blur-sm border border-gray-200 rounded-2xl text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-amber-900 focus:border-transparent focus:bg-white resize-none transition-all shadow-sm"
                    placeholder="Tell us about your project..."
                  />
                </div>

                <button
                  onClick={handleSubmit}
                  className="w-full bg-gradient-to-r from-amber-900 via-orange-900 to-amber-900 hover:from-amber-900 hover:via-orange-900 hover:to-amber-900 text-white font-bold py-4 px-6 rounded-2xl flex items-center justify-center gap-3 transition-all transform hover:scale-105 shadow-xl hover:shadow-2xl"
                >
                  <Send className="w-5 h-5" />
                  Send Message
                </button>
              </div>
            </div>

            {/* Contact Information */}
            <div className="space-y-6">
              <div className="bg-white/90 backdrop-blur-md rounded-3xl p-10 shadow-2xl border border-gray-100 transform hover:shadow-amber-200/50 transition-all">
                <h3 className="text-3xl font-bold text-gray-900 mb-8">Contact Information</h3>
                <div className="space-y-6">
                  <div className="flex items-start gap-5 group">
                    <div className="bg-gradient-to-br from-amber-100 to-orange-100 p-4 rounded-2xl group-hover:scale-110 transition-transform shadow-md">
                      <Mail className="w-6 h-6 text-amber-900" />
                    </div>
                    <div>
                      <div className="text-gray-500 text-sm mb-1 font-medium">Email</div>
                      <div className="text-gray-900 font-semibold text-lg">hello@reclipse.com</div>
                    </div>
                  </div>

                  <div className="flex items-start gap-5 group">
                    <div className="bg-gradient-to-br from-amber-100 to-orange-100 p-4 rounded-2xl group-hover:scale-110 transition-transform shadow-md">
                      <Phone className="w-6 h-6 text-amber-900" />
                    </div>
                    <div>
                      <div className="text-gray-500 text-sm mb-1 font-medium">Phone</div>
                      <div className="text-gray-900 font-semibold text-lg">+1 (555) 123-4567</div>
                    </div>
                  </div>

                  <div className="flex items-start gap-5 group">
                    <div className="bg-gradient-to-br from-amber-100 to-orange-100 p-4 rounded-2xl group-hover:scale-110 transition-transform shadow-md">
                      <MapPin className="w-6 h-6 text-amber-900" />
                    </div>
                    <div>
                      <div className="text-gray-500 text-sm mb-1 font-medium">Address</div>
                      <div className="text-gray-900 font-semibold text-lg">123 Creative Avenue<br />Studio City, CA 90210</div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-white/90 backdrop-blur-md rounded-3xl p-10 shadow-2xl border border-gray-100 transform hover:shadow-amber-200/50 transition-all">
                <h3 className="text-3xl font-bold text-gray-900 mb-8">Follow Us</h3>
                <div className="flex gap-4">
                  <a href="#" className="bg-gradient-to-br from-gray-100 to-gray-50 hover:from-amber-100 hover:to-orange-100 p-4 rounded-2xl transition-all transform hover:scale-110 shadow-md hover:shadow-lg group">
                    <Instagram className="w-7 h-7 text-gray-700 group-hover:text-amber-900 transition-colors" />
                  </a>
                  <a href="#" className="bg-gradient-to-br from-gray-100 to-gray-50 hover:from-amber-100 hover:to-orange-100 p-4 rounded-2xl transition-all transform hover:scale-110 shadow-md hover:shadow-lg group">
                    <Facebook className="w-7 h-7 text-gray-700 group-hover:text-amber-900 transition-colors" />
                  </a>
                  <a href="#" className="bg-gradient-to-br from-gray-100 to-gray-50 hover:from-amber-100 hover:to-orange-100 p-4 rounded-2xl transition-all transform hover:scale-110 shadow-md hover:shadow-lg group">
                    <Youtube className="w-7 h-7 text-gray-700 group-hover:text-amber-900 transition-colors" />
                  </a>
                </div>
              </div>

              <div className="bg-gradient-to-br from-amber-50 to-orange-50 rounded-3xl p-10 shadow-2xl border-2 border-amber-200 transform hover:shadow-amber-200/50 transition-all">
                <h3 className="text-2xl font-bold text-gray-900 mb-6">Office Hours</h3>
                <div className="space-y-3 text-gray-700">
                  <div className="flex justify-between items-center p-3 bg-white/60 rounded-xl">
                    <span className="font-medium">Monday - Friday</span>
                    <span className="font-bold text-amber-900">9:00 AM - 6:00 PM</span>
                  </div>
                  <div className="flex justify-between items-center p-3 bg-white/60 rounded-xl">
                    <span className="font-medium">Saturday</span>
                    <span className="font-bold text-amber-900">10:00 AM - 4:00 PM</span>
                  </div>
                  <div className="flex justify-between items-center p-3 bg-white/60 rounded-xl">
                    <span className="font-medium">Sunday</span>
                    <span className="font-bold text-amber-900">By Appointment</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-white/80 backdrop-blur-md border-t border-gray-200 py-8 px-6 mt-16">
        <div className="max-w-7xl mx-auto text-center text-gray-600">
          <p className="font-medium">&copy; 2025 Reclipse Photography & Videography. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}