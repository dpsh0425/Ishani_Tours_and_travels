import React from 'react';
import { motion } from 'motion/react';
import { Clock, ChevronRight } from 'lucide-react';
import { cn } from '../../lib/utils';

interface PackageCardProps {
  title: string;
  image: string;
  difficulty: string;
  duration: string;
  description: string;
  price: string;
  popular?: boolean;
  onClick?: () => void;
}

export const PackageCard: React.FC<PackageCardProps> = ({ 
  title, 
  image, 
  difficulty, 
  duration, 
  description, 
  price, 
  popular = false,
  onClick
}) => {
  return (
    <motion.div 
      whileHover={{ y: -10 }}
      onClick={onClick}
      className="bg-white rounded-3xl overflow-hidden border border-slate-100 shadow-sm hover:shadow-xl transition-all group cursor-pointer"
    >
      <div className="relative h-48 md:h-64 overflow-hidden">
        <img 
          src={image} 
          alt={title} 
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
          referrerPolicy="no-referrer"
        />
        {popular && (
          <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-md px-3 py-1 rounded-full text-xs font-bold text-slate-900 shadow-sm">
            Popular
          </div>
        )}
      </div>
      <div className="p-6 md:p-8">
        <div className="flex items-center gap-4 mb-4">
          <span className={cn(
            "text-[10px] uppercase tracking-widest font-bold px-2 py-1 rounded",
            difficulty === 'Challenging' ? "bg-green-100 text-green-700" : 
            difficulty === 'Moderate' ? "bg-blue-100 text-blue-700" : "bg-orange-100 text-orange-700"
          )}>
            {difficulty}
          </span>
          <div className="flex items-center gap-1 text-slate-400 text-xs">
            <Clock className="w-3 h-3" />
            {duration}
          </div>
        </div>
        <h3 className="text-xl font-bold mb-3 text-slate-900">{title}</h3>
        <p className="text-slate-500 text-sm leading-relaxed mb-8">
          {description}
        </p>
        <div className="flex items-center justify-between pt-6 border-t border-slate-50">
          <div>
            <span className="block text-[10px] uppercase tracking-widest text-slate-400 font-bold mb-1">Starts From</span>
            <span className="text-2xl font-bold text-slate-900">Rs. {price}</span>
          </div>
          <button 
            onClick={(e) => {
              e.stopPropagation();
              // Booking logic would go here
            }}
            className="w-12 h-12 rounded-full bg-slate-50 flex items-center justify-center text-slate-900 hover:bg-primary hover:text-white transition-all"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      </div>
    </motion.div>
  );
};
