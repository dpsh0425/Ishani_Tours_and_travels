import React from 'react';
import { motion } from 'motion/react';
import { Users, ShieldCheck, Compass, Heart, Award, Globe } from 'lucide-react';

const Stat = ({ label, value }: { label: string, value: string }) => (
  <div className="text-center">
    <div className="text-4xl font-bold text-primary mb-2">{value}</div>
    <div className="text-sm text-slate-500 uppercase tracking-widest font-bold">{label}</div>
  </div>
);

export default function About() {
  return (
    <div className="bg-white">
      {/* Hero Section */}
      <section className="relative py-32 bg-slate-900 text-white overflow-hidden">
        <div className="absolute inset-0 opacity-40">
          <img 
            src="https://picsum.photos/seed/himalayan-range/1920/1080" 
            alt="Mountains" 
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-slate-900/60 to-slate-900/80" />
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center pt-32 md:pt-56">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-6xl font-black mb-6 tracking-tight"
          >
            Our Story & Mission
          </motion.h1>
          <p className="text-lg md:text-xl text-slate-300 max-w-3xl mx-auto font-medium leading-relaxed">
            Founded by travel enthusiasts, Ishani Tours specializes in short treks and tours across Nepal's most iconic destinations for local and international travelers.
          </p>
        </div>
      </section>

      {/* Stats */}
      <section className="py-12 md:py-16 border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12">
            <Stat label="Years Experience" value="13+" />
            <Stat label="Happy Travelers" value="5k+" />
            <Stat label="Local Guides" value="50+" />
            <Stat label="Destinations" value="120+" />
          </div>
        </div>
      </section>

      {/* Content Section */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <span className="text-primary font-bold text-xs uppercase tracking-[0.2em] mb-4 block">Who We Are</span>
              <h2 className="text-4xl font-bold mb-8 text-slate-900 leading-tight">
                Your Trusted Partner for Short Treks & Tours in Nepal
              </h2>
              <div className="space-y-6 text-slate-600 leading-relaxed">
                <p>
                  Ishani Tours & Travels was born out of a desire to make Nepal's natural beauty accessible to everyone. We specialize in short, high-quality treks and tours to famous destinations like Muktinath, Ilam, Khaptad, and Kalinchowk.
                </p>
                <p>
                  Our mission is to provide seamless travel experiences for both local and international clients. Whether you're looking for a spiritual pilgrimage, a scenic tea garden escape, or a quick mountain adventure, we have the perfect itinerary for you.
                </p>
                <p>
                  Every tour we organize is designed with comfort, safety, and authenticity in mind, ensuring you get the most out of your time in Nepal without the need for long, strenuous expeditions.
                </p>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-6">
              <img 
                src="https://picsum.photos/seed/sherpa-guide/600/800" 
                alt="Team" 
                className="rounded-[40px] shadow-xl"
                referrerPolicy="no-referrer"
              />
              <img 
                src="https://picsum.photos/seed/nepal-trekking-team/600/800" 
                alt="Team" 
                className="rounded-[40px] shadow-xl mt-12"
                referrerPolicy="no-referrer"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="bg-slate-50 py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-slate-900 mb-4">Our Core Values</h2>
            <p className="text-slate-500">The principles that guide every journey we take.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white p-10 rounded-[40px] shadow-sm">
              <div className="w-14 h-14 bg-red-50 rounded-2xl flex items-center justify-center mb-6">
                <Heart className="w-7 h-7 text-red-500" />
              </div>
              <h3 className="text-xl font-bold mb-4 text-slate-900">Passion for People</h3>
              <p className="text-slate-500 text-sm leading-relaxed">
                We treat every guest like family and every local community with the utmost respect and care.
              </p>
            </div>
            <div className="bg-white p-10 rounded-[40px] shadow-sm">
              <div className="w-14 h-14 bg-blue-50 rounded-2xl flex items-center justify-center mb-6">
                <Globe className="w-7 h-7 text-blue-500" />
              </div>
              <h3 className="text-xl font-bold mb-4 text-slate-900">Sustainability</h3>
              <p className="text-slate-500 text-sm leading-relaxed">
                We are committed to eco-friendly practices and supporting the local economy in every region we visit.
              </p>
            </div>
            <div className="bg-white p-10 rounded-[40px] shadow-sm">
              <div className="w-14 h-14 bg-primary/10 rounded-2xl flex items-center justify-center mb-6">
                <Award className="w-7 h-7 text-primary" />
              </div>
              <h3 className="text-xl font-bold mb-4 text-slate-900">Excellence</h3>
              <p className="text-slate-500 text-sm leading-relaxed">
                From luxury logistics to expert guiding, we strive for perfection in every detail of your trip.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
