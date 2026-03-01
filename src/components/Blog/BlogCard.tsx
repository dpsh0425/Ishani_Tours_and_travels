import React from 'react';
import { Calendar, Clock } from 'lucide-react';

interface BlogCardProps {
  category: string;
  title: string;
  description: string;
  date: string;
  readTime: string;
  image: string;
  onClick?: () => void;
}

const BlogCard: React.FC<BlogCardProps> = ({ category, title, description, date, readTime, image, onClick }) => {
  return (
    <div 
      onClick={onClick}
      className="bg-white rounded-3xl overflow-hidden border border-slate-100 shadow-sm group cursor-pointer hover:shadow-xl transition-all"
    >
      <div className="h-56 overflow-hidden">
        <img 
          src={image} 
          alt={title} 
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
          referrerPolicy="no-referrer"
        />
      </div>
      <div className="p-8">
        <span className="text-[10px] uppercase tracking-widest font-bold text-primary mb-3 block">{category}</span>
        <h3 className="text-xl font-bold mb-4 text-slate-900 group-hover:text-primary transition-colors line-clamp-2">{title}</h3>
        <p className="text-slate-500 text-sm leading-relaxed mb-6 line-clamp-2">
          {description}
        </p>
        <div className="flex items-center justify-between pt-6 border-t border-slate-50">
          <div className="flex items-center gap-2 text-xs text-slate-400 font-medium">
            <Calendar className="w-3 h-3" />
            <span>{date}</span>
          </div>
          <div className="flex items-center gap-2 text-xs text-slate-400 font-medium">
            <Clock className="w-3 h-3" />
            <span>{readTime}</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BlogCard;
