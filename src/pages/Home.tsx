import React, { useState } from 'react';
import { 
  MapPin, 
  Calendar, 
  ArrowRight,
  ShieldCheck, 
  Users, 
  Compass,
  ChevronLeft,
  ChevronRight
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { PackageCard } from '../components/Tours/PackageCard';
import TourModal from '../components/Tours/TourModal';
import BlogCard from '../components/Blog/BlogCard';
import BlogModal from '../components/Blog/BlogModal';
import { Link } from 'react-router-dom';
import { TOURS_DATA } from '../data/tours';
import { BLOG_POSTS } from '../data/blogs';

const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden">
      {/* Background Image with Parallax effect */}
      <div className="absolute inset-0 z-0">
        <img 
          src="/hero_home.png" 
          alt="Himalayan Mountains" 
          className="w-full h-full object-cover scale-105"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-slate-900/70 via-slate-900/40 to-slate-900/80" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full pt-32 md:pt-64">
        <div className="max-w-3xl">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <span className="inline-block px-4 py-1.5 bg-primary/20 backdrop-blur-md border border-primary/30 text-primary-light text-[10px] font-black uppercase tracking-[0.4em] rounded-full mb-6 md:mb-8">
              Short Treks & Tours in Nepal
            </span>
            <h1 className="text-4xl sm:text-6xl md:text-8xl font-black text-white mb-6 md:mb-8 leading-[0.9] tracking-tighter">
              Explore Nepal's <br />
              <span className="text-primary">Hidden Gems</span>
            </h1>
            <p className="text-lg md:text-xl text-slate-200 mb-8 md:mb-12 leading-relaxed max-w-2xl font-medium">
              Ishani Tours specializes in short, accessible treks and tours to Nepal's most beautiful destinations. From Muktinath to Ilam, we provide premium services for both local and international travelers.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 md:gap-6">
              <Link 
                to="/tours" 
                className="px-8 md:px-10 py-4 md:py-5 bg-primary text-white rounded-2xl font-black text-base md:text-lg shadow-2xl shadow-primary/40 hover:bg-primary-dark transition-all flex items-center justify-center gap-3 group active:scale-95"
              >
                Explore Adventures
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link 
                to="/about" 
                className="px-8 md:px-10 py-4 md:py-5 bg-white/10 backdrop-blur-md border border-white/20 text-white rounded-2xl font-black text-base md:text-lg hover:bg-white/20 transition-all flex items-center justify-center active:scale-95"
              >
                Our Story
              </Link>
            </div>
          </motion.div>

          {/* Quick Stats */}
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6, duration: 1 }}
            className="grid grid-cols-1 sm:grid-cols-3 gap-8 md:gap-12 mt-16 md:mt-24 pt-8 md:pt-12 border-t border-white/10"
          >
            {[
              { label: 'TREKS COMPLETED', value: '500+' },
              { label: 'HAPPY TRAVELERS', value: '2.5k' },
              { label: 'EXPERIENCE', value: '12 Yrs' },
            ].map((stat, i) => (
              <div key={i} className="text-center sm:text-left">
                <div className="text-3xl md:text-4xl font-black text-white mb-1 md:mb-2">{stat.value}</div>
                <div className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">{stat.label}</div>
              </div>
            ))}
          </motion.div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <motion.div 
        animate={{ y: [0, 12, 0] }}
        transition={{ repeat: Infinity, duration: 2.5, ease: "easeInOut" }}
        className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-3 text-white/30"
      >
        <span className="text-[10px] font-black uppercase tracking-[0.3em]">Scroll</span>
        <div className="w-px h-16 bg-gradient-to-b from-white/30 to-transparent" />
      </motion.div>
    </section>
  );
};

const FeatureCard = ({ icon: Icon, title, description }: { icon: any, title: string, description: string }) => {
  return (
    <div className="bg-white p-8 md:p-10 rounded-3xl border border-slate-100 shadow-sm text-center">
      <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center mx-auto mb-6">
        <Icon className="w-8 h-8 text-primary" />
      </div>
      <h3 className="text-xl font-bold mb-4 text-slate-900">{title}</h3>
      <p className="text-slate-500 text-sm leading-relaxed">
        {description}
      </p>
    </div>
  );
};

const TestimonialSection = () => {
  return (
    <section className="bg-slate-50 py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <span className="text-primary font-bold text-xs uppercase tracking-[0.2em] mb-4 block">Testimonials</span>
        <h2 className="text-4xl font-bold mb-16 text-slate-900">What Our Adventurers Say</h2>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="bg-white p-8 md:p-12 rounded-[32px] md:rounded-[40px] shadow-sm relative">
            <div className="text-6xl text-primary/20 absolute top-6 left-6 md:top-8 md:left-8 font-serif">"</div>
            <p className="text-lg md:text-xl text-slate-600 leading-relaxed mb-8 relative z-10 italic">
              Ishani Tours made our Kalinchowk trip absolutely perfect. The coordination was seamless, and the experience of seeing the snow-capped peaks was unforgettable. Highly recommended for short getaways!
            </p>
            <div className="flex items-center gap-4">
              <img 
                src="https://picsum.photos/seed/user1/100/100" 
                alt="User" 
                className="w-14 h-14 rounded-full object-cover"
                referrerPolicy="no-referrer"
              />
              <div>
                <h4 className="font-bold text-slate-900">Sarah Jenkins</h4>
                <p className="text-xs text-slate-400 uppercase tracking-widest font-bold">Traveler from Kathmandu</p>
              </div>
            </div>
            
            <div className="flex gap-4 mt-12">
              <button className="w-12 h-12 rounded-full border border-slate-200 flex items-center justify-center hover:bg-white hover:shadow-md transition-all">
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button className="w-12 h-12 rounded-full border border-slate-200 flex items-center justify-center hover:bg-white hover:shadow-md transition-all">
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>
          
          <div className="grid grid-cols-2 gap-4 md:gap-6">
            <img 
              src="https://picsum.photos/seed/trek1/600/800" 
              alt="Trek" 
              className="rounded-2xl md:rounded-3xl h-full object-cover shadow-lg"
              referrerPolicy="no-referrer"
            />
            <img 
              src="https://picsum.photos/seed/trek2/600/800" 
              alt="Trek" 
              className="rounded-2xl md:rounded-3xl h-full object-cover shadow-lg mt-8 md:mt-12"
              referrerPolicy="no-referrer"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default function Home() {
  const [selectedTour, setSelectedTour] = useState<any>(null);
  const [selectedBlog, setSelectedBlog] = useState<any>(null);

  const featuredPackages = TOURS_DATA;
  const blogPosts = BLOG_POSTS.slice(0, 3);
      
  return (
    <>
      <Hero />
      
      {/* Featured Packages */}
      <section className="section-container">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 mb-12">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-slate-900">Featured Short Treks & Tours</h2>
            <p className="text-slate-500">Our most popular destinations for quick and memorable escapes</p>
          </div>
          <Link to="/tours" className="text-primary font-bold text-sm flex items-center gap-2 group">
            View All Tours
            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {featuredPackages.map((pkg, i) => (
            <PackageCard 
              key={i}
              {...pkg}
              onClick={() => setSelectedTour(pkg)}
            />
          ))}
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="bg-white py-24 border-t border-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold mb-6 text-slate-900">Why Choose Ishani Tours?</h2>
          <p className="text-slate-500 max-w-2xl mx-auto mb-16">
            We provide safe, authentic, and unforgettable travel experiences in the heart of Nepal since 2010.
          </p>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <FeatureCard 
              icon={Users}
              title="Expert Local Guides"
              description="Our guides are native to the mountains, certified, and have decades of combined experience."
            />
            <FeatureCard 
              icon={ShieldCheck}
              title="Safety & Security"
              description="We follow strict safety protocols and provide 24/7 support throughout your entire journey."
            />
            <FeatureCard 
              icon={Compass}
              title="Custom Itineraries"
              description="We don't believe in one-size-fits-all. Every trip is tailored to your physical pace and interests."
            />
          </div>
        </div>
      </section>
      
      <TestimonialSection />
      
      {/* Blog Section */}
      <section className="section-container">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 mb-12">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-slate-900">Latest From Our Blog</h2>
            <p className="text-slate-500">Tips, stories, and news from the roof of the world</p>
          </div>
          <Link to="/blog" className="border border-primary text-primary px-6 py-2 rounded-lg text-sm font-bold hover:bg-primary hover:text-white transition-all">
            Read More
          </Link>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {blogPosts.map((post, i) => (
            <BlogCard 
              key={i}
              {...post}
              onClick={() => setSelectedBlog(post)}
            />
          ))}
        </div>
      </section>

      <AnimatePresence>
        {selectedTour && (
          <TourModal 
            tour={selectedTour} 
            onClose={() => setSelectedTour(null)} 
          />
        )}
        {selectedBlog && (
          <BlogModal 
            post={selectedBlog} 
            onClose={() => setSelectedBlog(null)} 
          />
        )}
      </AnimatePresence>
    </>
  );
}
