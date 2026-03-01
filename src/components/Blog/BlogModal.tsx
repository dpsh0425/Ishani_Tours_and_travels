import React from 'react';
import { X, Calendar, Clock, User, Share2, Bookmark, ArrowRight } from 'lucide-react';
import { motion } from 'motion/react';

interface BlogModalProps {
  post: any;
  onClose: () => void;
}

export default function BlogModal({ post, onClose }: BlogModalProps) {
  if (!post) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6">
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="absolute inset-0 bg-slate-900/80 backdrop-blur-md"
      />
      
      <motion.div 
        initial={{ opacity: 0, y: 50, scale: 0.95 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 50, scale: 0.95 }}
        className="relative w-full max-w-4xl max-h-[90vh] bg-white rounded-[40px] shadow-2xl overflow-hidden flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button 
          onClick={onClose}
          className="absolute top-6 right-6 z-20 p-2 bg-white/90 backdrop-blur-md hover:bg-white rounded-full shadow-lg transition-all active:scale-95"
        >
          <X className="w-6 h-6 text-slate-900" />
        </button>

        <div className="overflow-y-auto flex-1">
          {/* Hero Section */}
          <div className="relative h-[400px] sm:h-[500px]">
            <img 
              src={post.image} 
              alt={post.title} 
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-white via-white/20 to-transparent" />
            
            <div className="absolute bottom-0 left-0 right-0 p-8 sm:p-12">
              <div className="max-w-3xl">
                <span className="inline-block px-4 py-1.5 bg-primary text-white text-[10px] font-black uppercase tracking-widest rounded-full mb-6 shadow-lg shadow-primary/20">
                  {post.category}
                </span>
                <h2 className="text-4xl sm:text-5xl font-black text-slate-900 mb-6 leading-[1.1] tracking-tight">
                  {post.title}
                </h2>
                
                <div className="flex flex-wrap items-center gap-6">
                  <div className="flex items-center gap-3">
                    <img 
                      src={`https://i.pravatar.cc/100?u=${post.author}`} 
                      className="w-10 h-10 rounded-full border-2 border-white shadow-md" 
                      alt={post.author} 
                    />
                    <div>
                      <div className="text-xs font-black text-slate-900 uppercase tracking-wider">{post.author}</div>
                      <div className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Adventure Expert</div>
                    </div>
                  </div>
                  <div className="h-8 w-px bg-slate-200 hidden sm:block" />
                  <div className="flex items-center gap-4 text-slate-500 font-bold text-xs uppercase tracking-widest">
                    <div className="flex items-center gap-2">
                      <Calendar className="w-4 h-4 text-primary" />
                      <span>{post.date}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Clock className="w-4 h-4 text-primary" />
                      <span>{post.readTime}</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Content Section */}
          <div className="px-8 sm:px-12 pb-12">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
              {/* Main Content */}
              <div className="lg:col-span-8">
                <div className="prose prose-slate prose-lg max-w-none">
                  <p className="text-xl text-slate-600 leading-relaxed font-medium mb-8 italic border-l-4 border-primary pl-6">
                    {post.description}
                  </p>
                  <p className="text-slate-600 leading-relaxed mb-6">
                    The Himalayas offer more than just physical challenges; they provide a spiritual awakening and a deep connection with nature. As you embark on this journey, every step tells a story of resilience and beauty.
                  </p>
                  <h3 className="text-2xl font-black text-slate-900 mt-12 mb-6">Preparing for the Journey</h3>
                  <p className="text-slate-600 leading-relaxed mb-6">
                    Proper preparation is the key to a successful Himalayan adventure. From physical training to mental readiness, every aspect counts. We recommend starting your training at least three months before your departure date.
                  </p>
                  <div className="my-12 p-8 bg-slate-50 rounded-[32px] border border-slate-100 italic text-slate-700 text-lg text-center font-medium">
                    "The mountains are calling and I must go." — John Muir
                  </div>
                  <p className="text-slate-600 leading-relaxed mb-6">
                    Whether you're a seasoned trekker or a first-timer, the magic of the mountains never fades. It's a place where time stands still and the soul finds peace.
                  </p>
                </div>

                {/* Tags & Share */}
                <div className="mt-12 pt-8 border-t border-slate-100 flex flex-wrap items-center justify-between gap-6">
                  <div className="flex flex-wrap gap-2">
                    {['Himalayas', 'Trekking', 'Adventure', 'Nepal'].map((tag) => (
                      <span key={tag} className="px-4 py-2 bg-slate-50 text-slate-500 text-[10px] font-black uppercase tracking-widest rounded-xl border border-slate-100 hover:bg-white hover:border-primary/20 transition-all cursor-pointer">
                        #{tag}
                      </span>
                    ))}
                  </div>
                  <div className="flex items-center gap-3">
                    <button className="p-3 bg-slate-50 text-slate-400 hover:text-primary hover:bg-white hover:shadow-lg rounded-xl border border-slate-100 transition-all">
                      <Share2 className="w-5 h-5" />
                    </button>
                    <button className="p-3 bg-slate-50 text-slate-400 hover:text-primary hover:bg-white hover:shadow-lg rounded-xl border border-slate-100 transition-all">
                      <Bookmark className="w-5 h-5" />
                    </button>
                  </div>
                </div>
              </div>

              {/* Sidebar */}
              <div className="lg:col-span-4 space-y-8">
                {/* Related Tours */}
                <div className="bg-slate-900 rounded-[32px] p-8 text-white">
                  <h4 className="text-lg font-black mb-6">Ready to Experience It?</h4>
                  <p className="text-slate-400 text-sm leading-relaxed mb-8">
                    Join our upcoming expeditions and see the beauty of the Himalayas for yourself.
                  </p>
                  <button className="w-full py-4 bg-primary text-white rounded-2xl font-black text-sm shadow-xl shadow-primary/20 hover:bg-primary-dark transition-all flex items-center justify-center gap-2 group">
                    View Trekking Packages
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </button>
                </div>

                {/* Newsletter */}
                <div className="bg-primary/5 rounded-[32px] p-8 border border-primary/10">
                  <h4 className="text-lg font-black text-slate-900 mb-4">Stay Inspired</h4>
                  <p className="text-slate-600 text-sm leading-relaxed mb-6">
                    Get the latest adventure stories and travel tips delivered to your inbox.
                  </p>
                  <div className="space-y-3">
                    <input 
                      type="email" 
                      placeholder="Your email address" 
                      className="w-full px-4 py-3 bg-white border border-slate-200 rounded-xl text-sm focus:ring-2 focus:ring-primary/20 outline-none"
                    />
                    <button className="w-full py-3 bg-slate-900 text-white rounded-xl font-black text-xs uppercase tracking-widest hover:bg-slate-800 transition-all">
                      Subscribe
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
