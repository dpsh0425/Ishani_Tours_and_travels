import React, { useState } from 'react';
import { Calendar, Clock, ArrowRight, Search } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import BlogCard from '../components/Blog/BlogCard';
import BlogModal from '../components/Blog/BlogModal';
import { BLOG_POSTS } from '../data/blogs';

export default function Blog() {
  const [selectedPost, setSelectedPost] = useState<any>(null);

  return (
    <div className="bg-slate-50 min-h-screen pb-24">
      {/* Hero */}
      <div className="bg-white border-b border-slate-100 pt-12 pb-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="text-primary font-bold text-xs uppercase tracking-[0.2em] mb-4 block">Our Journal</span>
          <h1 className="text-5xl font-bold text-slate-900 mb-6">Stories from the Roof of the World</h1>
          <p className="text-xl text-slate-500 max-w-2xl mx-auto font-light">
            Insights, guides, and inspiration for your next Himalayan adventure.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-16">
        {/* Featured Post */}
        <div 
          onClick={() => setSelectedPost(BLOG_POSTS[0])}
          className="bg-white rounded-[40px] overflow-hidden shadow-sm border border-slate-100 mb-16 group cursor-pointer hover:shadow-xl transition-all"
        >
          <div className="grid grid-cols-1 lg:grid-cols-2">
            <div className="h-80 lg:h-auto overflow-hidden">
              <img 
                src={BLOG_POSTS[0].image} 
                alt={BLOG_POSTS[0].title} 
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="p-12 flex flex-col justify-center">
              <span className="text-xs font-bold text-primary uppercase tracking-widest mb-4 block">Featured Post</span>
              <h2 className="text-3xl font-bold text-slate-900 mb-6 group-hover:text-primary transition-colors">
                {BLOG_POSTS[0].title}
              </h2>
              <p className="text-slate-500 leading-relaxed mb-8">
                {BLOG_POSTS[0].description}
              </p>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-full bg-slate-100 border border-slate-200" />
                  <div>
                    <p className="text-sm font-bold text-slate-900">{BLOG_POSTS[0].author}</p>
                    <p className="text-xs text-slate-400">{BLOG_POSTS[0].date}</p>
                  </div>
                </div>
                <button className="text-primary font-bold flex items-center gap-2 group/btn">
                  Read Article
                  <ArrowRight className="w-4 h-4 transition-transform group-hover/btn:translate-x-1" />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Search & Categories */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-8 mb-12">
          <div className="relative w-full md:w-96">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
            <input 
              type="text" 
              placeholder="Search articles..." 
              className="w-full pl-12 pr-4 py-3 bg-white border border-slate-100 rounded-2xl focus:ring-2 focus:ring-primary/20 text-slate-900 shadow-sm"
            />
          </div>
          <div className="flex gap-4 overflow-x-auto pb-2 w-full md:w-auto">
            {['All', 'Preparation', 'Culture', 'Health', 'Destinations'].map(cat => (
              <button key={cat} className="px-6 py-2 rounded-full bg-white border border-slate-100 text-sm font-bold text-slate-600 hover:border-primary hover:text-primary transition-all shadow-sm shrink-0">
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {BLOG_POSTS.slice(1).map((post) => (
            <BlogCard 
              key={post.id}
              {...post}
              onClick={() => setSelectedPost(post)}
            />
          ))}
        </div>

        {/* Pagination */}
        <div className="mt-16 flex justify-center gap-2">
          <button className="w-10 h-10 rounded-xl bg-primary text-white font-bold">1</button>
          <button className="w-10 h-10 rounded-xl bg-white border border-slate-100 text-slate-600 font-bold hover:border-primary hover:text-primary transition-all">2</button>
          <button className="w-10 h-10 rounded-xl bg-white border border-slate-100 text-slate-600 font-bold hover:border-primary hover:text-primary transition-all">3</button>
        </div>
      </div>

      <AnimatePresence>
        {selectedPost && (
          <BlogModal 
            post={selectedPost} 
            onClose={() => setSelectedPost(null)} 
          />
        )}
      </AnimatePresence>
    </div>
  );
}
