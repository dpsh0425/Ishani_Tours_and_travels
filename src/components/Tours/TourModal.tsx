import React, { useState, useRef, useEffect } from 'react';
import { 
  X, 
  Clock, 
  MapPin, 
  Star, 
  ChevronRight, 
  Check, 
  Info, 
  Calendar, 
  Users, 
  ChevronDown,
  Share2,
  FileText,
  ShieldCheck,
  Headphones,
  MessageSquare,
  ArrowRight,
  Compass,
  Heart,
  Camera,
  Map as MapIcon,
  AlertCircle,
  ThumbsUp,
  Zap
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '../../lib/utils';

interface TourModalProps {
  tour: any;
  onClose: () => void;
}

export default function TourModal({ tour, onClose }: TourModalProps) {
  const [activeTab, setActiveTab] = useState('Overview');
  const [expandedDay, setExpandedDay] = useState<number | null>(1);
  const [travelers, setTravelers] = useState(2);
  const [isLiked, setIsLiked] = useState(false);
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  if (!tour) return null;

  const tabs = [
    { id: 'Overview', icon: Info },
    { id: 'Itinerary', icon: Calendar },
    { id: 'Inclusions', icon: Check },
    { id: 'Reviews', icon: MessageSquare }
  ];
  
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element && scrollContainerRef.current) {
      const top = element.offsetTop - 100;
      scrollContainerRef.current.scrollTo({ top, behavior: 'smooth' });
      setActiveTab(id);
    }
  };

  useEffect(() => {
    const handleScroll = () => {
      if (!scrollContainerRef.current) return;
      
      const scrollPos = scrollContainerRef.current.scrollTop + 150;
      
      for (const tab of tabs) {
        const element = document.getElementById(tab.id);
        if (element) {
          const { offsetTop, offsetHeight } = element;
          if (scrollPos >= offsetTop && scrollPos < offsetTop + offsetHeight) {
            setActiveTab(tab.id);
            break;
          }
        }
      }
    };

    const container = scrollContainerRef.current;
    if (container) {
      container.addEventListener('scroll', handleScroll);
      return () => container.removeEventListener('scroll', handleScroll);
    }
  }, []);

  const basePrice = parseInt(tour.price.replace(/,/g, ''));
  const serviceFee = 50 * 140; 
  const totalAmount = (basePrice * travelers) + serviceFee;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-0 sm:p-4 md:p-6 lg:p-8">
      {/* Backdrop */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="absolute inset-0 bg-slate-950/80 backdrop-blur-md"
      />
      
      {/* Modal Container */}
      <motion.div 
        initial={{ opacity: 0, scale: 0.9, y: 40 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.9, y: 40 }}
        className="relative w-full max-w-7xl h-full sm:h-[95vh] bg-slate-50 sm:rounded-[40px] shadow-2xl overflow-hidden flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Navigation Bar (Sticky) */}
        <div className="absolute top-0 left-0 right-0 z-50 flex items-center justify-between p-4 md:p-6 pointer-events-none">
          <div className="flex gap-3 pointer-events-auto">
            <button 
              onClick={onClose}
              className="w-10 h-10 md:w-12 md:h-12 bg-white/90 backdrop-blur-md hover:bg-white rounded-2xl shadow-xl flex items-center justify-center transition-all active:scale-90 group"
            >
              <X className="w-5 h-5 md:w-6 md:h-6 text-slate-900 group-hover:rotate-90 transition-transform duration-300" />
            </button>
          </div>
          
          <div className="flex gap-3 pointer-events-auto">
            <button 
              onClick={() => setIsLiked(!isLiked)}
              className={cn(
                "w-10 h-10 md:w-12 md:h-12 backdrop-blur-md rounded-2xl shadow-xl flex items-center justify-center transition-all active:scale-90",
                isLiked ? "bg-red-500 text-white" : "bg-white/90 text-slate-900 hover:bg-white"
              )}
            >
              <Heart className={cn("w-5 h-5 md:w-6 md:h-6", isLiked && "fill-current")} />
            </button>
            <button className="w-10 h-10 md:w-12 md:h-12 bg-white/90 backdrop-blur-md hover:bg-white rounded-2xl shadow-xl flex items-center justify-center transition-all active:scale-90">
              <Share2 className="w-5 h-5 md:w-6 md:h-6 text-slate-900" />
            </button>
          </div>
        </div>

        {/* Scrollable Content */}
        <div 
          ref={scrollContainerRef}
          className="overflow-y-auto flex-1 scroll-smooth no-scrollbar"
        >
          {/* Hero Section */}
          <div className="relative h-[50vh] md:h-[65vh] min-h-[400px] w-full overflow-hidden">
            <img 
              src={tour.image} 
              alt={tour.title} 
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/20 to-transparent" />
            
            <div className="absolute bottom-0 left-0 right-0 p-6 md:p-12 lg:p-16">
              <div className="max-w-4xl">
                <motion.div 
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.2 }}
                  className="flex items-center gap-3 mb-4"
                >
                  <span className="px-3 py-1 bg-primary text-white text-[10px] font-black uppercase tracking-widest rounded-lg shadow-lg shadow-primary/20">
                    {tour.category}
                  </span>
                  <div className="flex items-center gap-1.5 px-3 py-1 bg-white/10 backdrop-blur-md text-white text-[10px] font-black uppercase tracking-widest rounded-lg border border-white/10">
                    <Star className="w-3 h-3 text-amber-400 fill-current" />
                    4.9 (124 Reviews)
                  </div>
                </motion.div>
                
                <motion.h2 
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 }}
                  className="text-4xl md:text-6xl lg:text-7xl font-black text-white mb-6 tracking-tight leading-[0.9]"
                >
                  {tour.title}
                </motion.h2>
                
                <motion.div 
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.4 }}
                  className="flex flex-wrap items-center gap-6 text-white/80"
                >
                  <div className="flex items-center gap-2 font-bold">
                    <Clock className="w-5 h-5 text-primary" />
                    <span>{tour.duration}</span>
                  </div>
                  <div className="flex items-center gap-2 font-bold">
                    <Compass className="w-5 h-5 text-primary" />
                    <span>{tour.difficulty} Level</span>
                  </div>
                  <div className="flex items-center gap-2 font-bold">
                    <MapPin className="w-5 h-5 text-primary" />
                    <span>Mustang Region, Nepal</span>
                  </div>
                </motion.div>
              </div>
            </div>
            
            {/* Gallery Trigger */}
            <button 
              onClick={() => setSelectedImage(tour.image)}
              className="absolute bottom-8 right-8 md:bottom-12 md:right-12 bg-white/10 backdrop-blur-xl hover:bg-white/20 text-white border border-white/20 px-6 py-3 rounded-2xl font-black text-sm flex items-center gap-3 transition-all active:scale-95"
            >
              <Camera className="w-5 h-5" />
              View All {tour.gallery.length + 1} Photos
            </button>
          </div>

          {/* Gallery Lightbox */}
          <AnimatePresence>
            {selectedImage && (
              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="fixed inset-0 z-[110] bg-slate-950/95 flex items-center justify-center p-4"
                onClick={() => setSelectedImage(null)}
              >
                <button className="absolute top-8 right-8 text-white hover:text-primary transition-colors">
                  <X className="w-10 h-10" />
                </button>
                <motion.img 
                  initial={{ scale: 0.9, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  exit={{ scale: 0.9, opacity: 0 }}
                  src={selectedImage} 
                  className="max-w-full max-h-full object-contain rounded-2xl shadow-2xl"
                  onClick={(e) => e.stopPropagation()}
                />
                <div className="absolute bottom-8 left-0 right-0 flex justify-center gap-4 overflow-x-auto p-4 no-scrollbar">
                  {[tour.image, ...tour.gallery].map((img, i) => (
                    <img 
                      key={i}
                      src={img}
                      className={cn(
                        "w-20 h-20 object-cover rounded-xl cursor-pointer border-2 transition-all shrink-0",
                        selectedImage === img ? "border-primary scale-110" : "border-transparent opacity-50 hover:opacity-100"
                      )}
                      onClick={(e) => {
                        e.stopPropagation();
                        setSelectedImage(img);
                      }}
                    />
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Content & Sidebar Grid */}
          <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-16 py-12">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
              
              {/* Main Content (Left) */}
              <div className="lg:col-span-8 space-y-16">
                
                {/* Navigation Tabs (Sticky within content) */}
                <div className="sticky top-0 z-40 bg-slate-50/80 backdrop-blur-md py-4 -mx-4 px-4 border-b border-slate-200">
                  <div className="flex gap-2 overflow-x-auto no-scrollbar">
                    {tabs.map((tab) => (
                      <button
                        key={tab.id}
                        onClick={() => scrollToSection(tab.id)}
                        className={cn(
                          "flex items-center gap-2 px-5 py-2.5 rounded-xl font-black text-sm transition-all whitespace-nowrap",
                          activeTab === tab.id 
                            ? "bg-slate-900 text-white shadow-xl shadow-slate-900/20" 
                            : "text-slate-500 hover:bg-slate-200 hover:text-slate-900"
                        )}
                      >
                        <tab.icon className="w-4 h-4" />
                        {tab.id}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Content Sections */}
                <div className="space-y-32">
                  
                  {/* Overview Section */}
                  <section id="Overview" className="scroll-mt-32">
                    <div className="flex items-center gap-4 mb-8">
                      <div className="w-12 h-12 bg-primary/10 rounded-2xl flex items-center justify-center">
                        <Zap className="w-6 h-6 text-primary" />
                      </div>
                      <h3 className="text-3xl font-black text-slate-900 tracking-tight">The Experience</h3>
                    </div>
                    
                    <div className="prose prose-slate prose-lg max-w-none">
                      <p className="text-slate-600 leading-relaxed text-xl font-medium">
                        {tour.description}
                      </p>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mt-12">
                      {tour.highlights?.map((highlight: string, i: number) => (
                        <div key={i} className="flex items-start gap-4 p-6 bg-white rounded-3xl border border-slate-100 shadow-sm hover:shadow-xl transition-all group">
                          <div className="w-10 h-10 bg-emerald-50 text-emerald-600 rounded-xl flex items-center justify-center shrink-0 group-hover:bg-emerald-500 group-hover:text-white transition-colors">
                            <Check className="w-5 h-5" />
                          </div>
                          <span className="text-slate-700 font-bold leading-tight">{highlight}</span>
                        </div>
                      ))}
                    </div>
                  </section>

                  {/* Itinerary Section */}
                  <section id="Itinerary" className="scroll-mt-32">
                    <div className="flex items-center gap-4 mb-12">
                      <div className="w-12 h-12 bg-primary/10 rounded-2xl flex items-center justify-center">
                        <MapIcon className="w-6 h-6 text-primary" />
                      </div>
                      <h3 className="text-3xl font-black text-slate-900 tracking-tight">Daily Itinerary</h3>
                    </div>

                    <div className="relative space-y-8 before:absolute before:left-6 before:top-4 before:bottom-4 before:w-0.5 before:bg-slate-200">
                      {tour.itinerary.map((day: any, idx: number) => (
                        <div key={day.day} className="relative pl-16">
                          {/* Timeline Dot */}
                          <div className={cn(
                            "absolute left-0 w-12 h-12 rounded-2xl border-4 border-slate-50 flex items-center justify-center font-black text-sm z-10 transition-all",
                            expandedDay === day.day ? "bg-slate-900 text-white scale-110 shadow-xl" : "bg-white text-slate-400 shadow-md"
                          )}>
                            {day.day}
                          </div>
                          
                          <div 
                            className={cn(
                              "bg-white rounded-3xl border transition-all overflow-hidden",
                              expandedDay === day.day ? "border-slate-900 shadow-2xl" : "border-slate-100 shadow-sm hover:shadow-md cursor-pointer"
                            )}
                            onClick={() => setExpandedDay(expandedDay === day.day ? null : day.day)}
                          >
                            <div className="p-6 md:p-8">
                              <div className="flex items-center justify-between mb-2">
                                <h4 className="text-xl font-black text-slate-900">{day.title}</h4>
                                <ChevronDown className={cn("w-5 h-5 text-slate-400 transition-transform", expandedDay === day.day && "rotate-180")} />
                              </div>
                              
                              <AnimatePresence>
                                {expandedDay === day.day && (
                                  <motion.div
                                    initial={{ height: 0, opacity: 0 }}
                                    animate={{ height: 'auto', opacity: 1 }}
                                    exit={{ height: 0, opacity: 0 }}
                                    className="pt-4"
                                  >
                                    <p className="text-slate-600 leading-relaxed mb-6">
                                      {day.desc}
                                    </p>
                                    <div className="flex flex-wrap gap-6 pt-6 border-t border-slate-50">
                                      <div className="flex items-center gap-2 text-xs font-bold text-slate-400 uppercase tracking-widest">
                                        <Clock className="w-4 h-4 text-primary" />
                                        <span>6-8 Hours Active</span>
                                      </div>
                                      <div className="flex items-center gap-2 text-xs font-bold text-slate-400 uppercase tracking-widest">
                                        <Users className="w-4 h-4 text-primary" />
                                        <span>Group Activity</span>
                                      </div>
                                    </div>
                                  </motion.div>
                                )}
                              </AnimatePresence>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </section>

                  {/* Inclusions Section */}
                  <section id="Inclusions" className="scroll-mt-32">
                    <div className="flex items-center gap-4 mb-12">
                      <div className="w-12 h-12 bg-primary/10 rounded-2xl flex items-center justify-center">
                        <ShieldCheck className="w-6 h-6 text-primary" />
                      </div>
                      <h3 className="text-3xl font-black text-slate-900 tracking-tight">Logistics & Support</h3>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                      <div className="bg-emerald-50/50 rounded-[40px] p-8 md:p-10 border border-emerald-100">
                        <h4 className="text-xl font-black text-emerald-900 mb-8 flex items-center gap-3">
                          <Check className="w-6 h-6" />
                          What's Included
                        </h4>
                        <ul className="space-y-5">
                          {tour.included?.map((item: string, i: number) => (
                            <li key={i} className="flex items-start gap-4 text-emerald-800/80 font-bold text-sm">
                              <div className="w-5 h-5 bg-emerald-500 text-white rounded-full flex items-center justify-center shrink-0 mt-0.5">
                                <Check className="w-3 h-3" />
                              </div>
                              {item}
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="bg-red-50/50 rounded-[40px] p-8 md:p-10 border border-red-100">
                        <h4 className="text-xl font-black text-red-900 mb-8 flex items-center gap-3">
                          <AlertCircle className="w-6 h-6" />
                          Not Included
                        </h4>
                        <ul className="space-y-5">
                          {tour.notIncluded?.map((item: string, i: number) => (
                            <li key={i} className="flex items-start gap-4 text-red-800/80 font-bold text-sm">
                              <div className="w-5 h-5 bg-red-500 text-white rounded-full flex items-center justify-center shrink-0 mt-0.5">
                                <X className="w-3 h-3" />
                              </div>
                              {item}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </section>

                  {/* Reviews Section */}
                  <section id="Reviews" className="scroll-mt-32">
                    <div className="flex items-center justify-between mb-12">
                      <div className="flex items-center gap-4">
                        <div className="w-12 h-12 bg-primary/10 rounded-2xl flex items-center justify-center">
                          <ThumbsUp className="w-6 h-6 text-primary" />
                        </div>
                        <h3 className="text-3xl font-black text-slate-900 tracking-tight">Guest Feedback</h3>
                      </div>
                      <div className="hidden sm:block text-right">
                        <div className="text-3xl font-black text-slate-900">4.9/5.0</div>
                        <div className="text-xs font-black text-slate-400 uppercase tracking-widest">124 Verified Reviews</div>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      {[
                        { name: 'David Miller', country: 'USA', text: 'An absolute life-changing experience. The coordination was perfect and the views were beyond words.', rating: 5 },
                        { name: 'Elena Rossi', country: 'Italy', text: 'Ishani Tours provided the best service. Our guide was professional and very friendly. Highly recommended!', rating: 5 }
                      ].map((review, i) => (
                        <div key={i} className="bg-white p-8 rounded-[32px] border border-slate-100 shadow-sm hover:shadow-xl transition-all">
                          <div className="flex justify-between items-start mb-6">
                            <div className="flex items-center gap-4">
                              <img src={`https://i.pravatar.cc/100?u=${review.name}`} className="w-12 h-12 rounded-2xl object-cover shadow-md" alt={review.name} />
                              <div>
                                <h5 className="font-black text-slate-900">{review.name}</h5>
                                <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">{review.country}</p>
                              </div>
                            </div>
                            <div className="flex gap-0.5">
                              {[1, 2, 3, 4, 5].map(star => (
                                <Star key={star} className="w-3 h-3 text-amber-500 fill-current" />
                              ))}
                            </div>
                          </div>
                          <p className="text-slate-600 leading-relaxed italic font-medium">"{review.text}"</p>
                        </div>
                      ))}
                    </div>
                  </section>
                </div>
              </div>

              {/* Sidebar (Right) */}
              <div className="lg:col-span-4">
                <div className="sticky top-24 space-y-8">
                  
                  {/* Booking Card */}
                  <div className="bg-white rounded-[40px] p-8 md:p-10 shadow-2xl shadow-slate-200/50 border border-slate-100 ring-1 ring-slate-100 overflow-hidden relative">
                    {/* Decorative Element */}
                    <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-full -mr-16 -mt-16 blur-3xl" />
                    
                    <div className="relative z-10">
                      <div className="flex items-center justify-between mb-10">
                        <div>
                          <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Total Package</p>
                          <div className="flex items-baseline gap-1">
                            <span className="text-4xl font-black text-slate-900">Rs. {tour.price}</span>
                            <span className="text-slate-400 text-xs font-bold">/ person</span>
                          </div>
                        </div>
                        <div className="w-14 h-14 bg-primary/10 rounded-2xl flex items-center justify-center">
                          <Compass className="w-7 h-7 text-primary" />
                        </div>
                      </div>

                      <div className="space-y-6">
                        <div className="space-y-4">
                          <div className="p-5 bg-slate-50 rounded-2xl border border-slate-100 group hover:border-primary/30 transition-all cursor-pointer">
                            <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-3 block">DEPARTURE DATE</label>
                            <div className="flex items-center justify-between font-bold text-slate-900">
                              <div className="flex items-center gap-3">
                                <Calendar className="w-5 h-5 text-primary" />
                                <span>Select Date</span>
                              </div>
                              <ChevronDown className="w-4 h-4 text-slate-400" />
                            </div>
                          </div>

                          <div className="p-5 bg-slate-50 rounded-2xl border border-slate-100">
                            <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-3 block">TRAVELERS</label>
                            <div className="flex items-center justify-between">
                              <div className="flex items-center gap-4">
                                <button 
                                  onClick={() => setTravelers(Math.max(1, travelers - 1))}
                                  className="w-10 h-10 bg-white rounded-xl flex items-center justify-center text-slate-900 font-black shadow-sm border border-slate-100 hover:bg-slate-50 transition-all active:scale-90"
                                >
                                  -
                                </button>
                                <span className="font-black text-slate-900 text-lg w-4 text-center">{travelers}</span>
                                <button 
                                  onClick={() => setTravelers(travelers + 1)}
                                  className="w-10 h-10 bg-slate-900 rounded-xl flex items-center justify-center text-white font-black shadow-lg hover:bg-slate-800 transition-all active:scale-90"
                                >
                                  +
                                </button>
                              </div>
                              <Users className="w-5 h-5 text-slate-300" />
                            </div>
                          </div>
                        </div>

                        <div className="pt-8 border-t border-slate-100 space-y-4">
                          <div className="flex justify-between text-sm font-bold text-slate-500">
                            <span>Base Fare ({travelers}x)</span>
                            <span>Rs. {(basePrice * travelers).toLocaleString()}</span>
                          </div>
                          <div className="flex justify-between text-sm font-bold text-slate-500">
                            <span>Service & Taxes</span>
                            <span>Rs. {serviceFee.toLocaleString()}</span>
                          </div>
                          <div className="flex justify-between items-end pt-4">
                            <span className="text-xl font-black text-slate-900">Total Amount</span>
                            <div className="text-right">
                              <span className="block text-3xl font-black text-primary">Rs. {totalAmount.toLocaleString()}</span>
                              <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">All inclusive</span>
                            </div>
                          </div>
                        </div>

                        <button className="w-full py-6 bg-primary text-white rounded-2xl font-black text-xl shadow-2xl shadow-primary/30 hover:bg-primary-dark transition-all flex items-center justify-center gap-3 active:scale-95 group mt-8">
                          Confirm Booking
                          <ArrowRight className="w-6 h-6 group-hover:translate-x-1 transition-transform" />
                        </button>
                        
                        <div className="flex items-center justify-center gap-2 text-[10px] font-black text-slate-400 uppercase tracking-widest pt-4">
                          <ShieldCheck className="w-4 h-4 text-emerald-500" />
                          Secure & Instant Confirmation
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Expert Help Card */}
                  <div className="bg-slate-900 rounded-[40px] p-8 md:p-10 text-white overflow-hidden relative group">
                    <div className="absolute top-0 right-0 w-32 h-32 bg-primary/20 rounded-full -mr-16 -mt-16 blur-3xl group-hover:bg-primary/30 transition-colors" />
                    
                    <div className="relative z-10">
                      <h4 className="text-2xl font-black mb-4 tracking-tight">Need Expert Help?</h4>
                      <p className="text-slate-400 text-sm mb-8 leading-relaxed">
                        Our local travel specialists are available 24/7 to help you customize your perfect Himalayan adventure.
                      </p>
                      
                      <div className="flex items-center gap-4 mb-8">
                        <div className="flex -space-x-3">
                          {[1, 2, 3].map((i) => (
                            <img key={i} src={`https://i.pravatar.cc/100?img=${i+20}`} className="w-10 h-10 rounded-full border-2 border-slate-900" alt="Expert" />
                          ))}
                        </div>
                        <span className="text-xs font-bold text-slate-300">Join 500+ happy travelers</span>
                      </div>

                      <button className="w-full py-4 bg-white text-slate-900 rounded-2xl font-black text-sm hover:bg-slate-100 transition-all flex items-center justify-center gap-3 active:scale-95">
                        <MessageSquare className="w-5 h-5" />
                        Chat with Specialist
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Mobile Floating Action Button */}
        <div className="lg:hidden fixed bottom-6 left-6 right-6 z-[60]">
          <button className="w-full py-5 bg-primary text-white rounded-2xl font-black text-lg shadow-2xl shadow-primary/40 flex items-center justify-center gap-3 active:scale-95 border border-white/20 backdrop-blur-sm">
            Book Now • Rs. {tour.price}
            <ArrowRight className="w-5 h-5" />
          </button>
        </div>
      </motion.div>
    </div>
  );
}
