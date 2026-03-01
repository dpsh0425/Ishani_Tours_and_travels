import React from 'react';
import { Mail, Phone, MapPin, MessageCircle, Send, Clock } from 'lucide-react';

export default function Contact() {
  return (
    <div className="bg-slate-50 min-h-screen">
      {/* Header */}
      <div className="bg-white border-b border-slate-100 pt-32 md:pt-12 pb-20 md:pb-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-black text-slate-900 mb-6 tracking-tight">Get in Touch</h1>
          <p className="text-lg md:text-xl text-slate-500 max-w-2xl mx-auto font-medium leading-relaxed">
            Have questions about a trek? Want a custom itinerary? Our team of experts is here to help you plan your perfect Himalayan adventure.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-12 pb-24">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Contact Info */}
          <div className="lg:col-span-1 space-y-6">
            <div className="bg-white p-8 rounded-[40px] shadow-sm border border-slate-100">
              <div className="w-12 h-12 bg-green-50 rounded-2xl flex items-center justify-center mb-6">
                <Phone className="w-6 h-6 text-primary" />
              </div>
              <h3 className="text-lg font-bold text-slate-900 mb-2">Call Us</h3>
              <p className="text-slate-500 text-sm mb-4">Available 24/7 for emergency support.</p>
              <a href="tel:+97714XXXXXX" className="text-primary font-bold text-lg">+977-1-4XXXXXX</a>
            </div>

            <div className="bg-white p-8 rounded-[40px] shadow-sm border border-slate-100">
              <div className="w-12 h-12 bg-blue-50 rounded-2xl flex items-center justify-center mb-6">
                <Mail className="w-6 h-6 text-blue-500" />
              </div>
              <h3 className="text-lg font-bold text-slate-900 mb-2">Email Us</h3>
              <p className="text-slate-500 text-sm mb-4">We'll respond within 24 hours.</p>
              <a href="mailto:info@ishanitours.com" className="text-primary font-bold text-lg">info@ishanitours.com</a>
            </div>

            <div className="bg-white p-8 rounded-[40px] shadow-sm border border-slate-100">
              <div className="w-12 h-12 bg-orange-50 rounded-2xl flex items-center justify-center mb-6">
                <MapPin className="w-6 h-6 text-orange-500" />
              </div>
              <h3 className="text-lg font-bold text-slate-900 mb-2">Visit Our Office</h3>
              <p className="text-slate-500 text-sm mb-4">Located in the heart of Kathmandu.</p>
              <p className="text-slate-900 font-bold">Thamel-29, Kathmandu, Nepal</p>
            </div>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-2">
            <div className="bg-white p-6 md:p-12 rounded-[32px] md:rounded-[40px] shadow-sm border border-slate-100 h-full">
              <h2 className="text-2xl md:text-3xl font-bold text-slate-900 mb-8">Send Us a Message</h2>
              <form className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-xs font-black text-slate-700 ml-1 uppercase tracking-widest">Full Name</label>
                    <input 
                      type="text" 
                      placeholder="Ram Bahadur Thapa"
                      className="w-full px-6 py-4 bg-slate-50 border-none rounded-2xl focus:ring-2 focus:ring-primary/20 text-slate-900 text-sm"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-black text-slate-700 ml-1 uppercase tracking-widest">Email Address</label>
                    <input 
                      type="email" 
                      placeholder="ram.thapa@example.com"
                      className="w-full px-6 py-4 bg-slate-50 border-none rounded-2xl focus:ring-2 focus:ring-primary/20 text-slate-900 text-sm"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-xs font-black text-slate-700 ml-1 uppercase tracking-widest">Phone Number</label>
                    <input 
                      type="tel" 
                      placeholder="+977-98XXXXXXXX"
                      className="w-full px-6 py-4 bg-slate-50 border-none rounded-2xl focus:ring-2 focus:ring-primary/20 text-slate-900 text-sm"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-black text-slate-700 ml-1 uppercase tracking-widest">Interested In</label>
                    <div className="relative">
                      <select className="w-full px-6 py-4 bg-slate-50 border-none rounded-2xl focus:ring-2 focus:ring-primary/20 text-slate-900 appearance-none text-sm">
                        <option>Muktinath Tour Package</option>
                        <option>Kalinchowk Tour Package</option>
                        <option>Ilam Tour Package</option>
                        <option>Khaptad Tour Package</option>
                        <option>Tatopani Tour Package</option>
                        <option>Other</option>
                      </select>
                    </div>
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-xs font-black text-slate-700 ml-1 uppercase tracking-widest">Your Message</label>
                  <textarea 
                    rows={6}
                    placeholder="Tell us about your travel plans..."
                    className="w-full px-6 py-4 bg-slate-50 border-none rounded-2xl focus:ring-2 focus:ring-primary/20 text-slate-900 resize-none text-sm"
                  ></textarea>
                </div>

                <button className="w-full bg-primary hover:bg-primary-dark text-white py-5 rounded-2xl font-black text-lg flex items-center justify-center gap-3 transition-all transform hover:scale-[1.01] active:scale-[0.99] shadow-lg shadow-primary/20">
                  <Send className="w-5 h-5" />
                  Send Message
                </button>
              </form>

              <div className="mt-12 pt-12 border-t border-slate-50 flex flex-col md:flex-row items-center justify-between gap-6">
                <div className="flex items-center gap-3 text-slate-500 text-sm">
                  <Clock className="w-5 h-5 text-primary" />
                  <span>Average response time: <strong>4 hours</strong></span>
                </div>
                <button className="w-full md:w-auto flex items-center justify-center gap-2 bg-[#25D366] text-white px-8 py-4 rounded-xl font-black hover:bg-[#128C7E] transition-colors">
                  <MessageCircle className="w-5 h-5" />
                  Chat on WhatsApp
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
