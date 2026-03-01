import React, { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { 
  Search, 
  MessageCircle, 
  Compass,
  Instagram,
  Facebook,
  Twitter,
  Mail,
  Phone,
  MapPin,
  Menu,
  X as CloseIcon
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import BackToTop from './BackToTop';

export const Navbar = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const [isScrolled, setIsScrolled] = React.useState(false);
  const [hoveredPath, setHoveredPath] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  
  React.useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile menu on route change
  React.useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [location.pathname]);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Tours', path: '/tours' },
    { name: 'Blog', path: '/blog' },
    { name: 'About', path: '/about' },
    { name: 'Contact', path: '/contact' },
  ];

  const isTransparentPage = location.pathname === '/' || location.pathname === '/about';

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/tours?search=${encodeURIComponent(searchQuery.trim())}`);
      setSearchQuery('');
      setIsMobileMenuOpen(false);
    }
  };

  return (
    <nav className={`fixed top-0 left-0 right-0 z-[60] transition-all duration-500 ${
      isScrolled 
        ? 'bg-white/95 backdrop-blur-xl border-b border-slate-200/60 py-1 shadow-[0_2px_15px_-3px_rgba(0,0,0,0.07),0_4px_6px_-2px_rgba(0,0,0,0.05)]' 
        : isTransparentPage 
          ? 'bg-transparent border-transparent py-4' 
          : 'bg-white border-b border-slate-100 py-2'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className={`flex justify-between items-center transition-all duration-500 ${isScrolled ? 'h-16 md:h-20' : 'h-24 md:h-24'}`}>
          <Link to="/" className="flex items-center group">
            <img 
              src="/logo.png" 
              alt="Ishani Tours Logo" 
              className={`${isScrolled ? 'h-12 md:h-16' : isTransparentPage ? 'h-20 md:h-24' : 'h-16 md:h-20'} w-auto object-contain transition-all duration-500`}
              referrerPolicy="no-referrer"
            />
          </Link>
          
          <div className="hidden md:flex items-center gap-2" onMouseLeave={() => setHoveredPath(null)}>
            {navLinks.map((link) => (
              <Link 
                key={link.path}
                to={link.path} 
                onMouseEnter={() => setHoveredPath(link.path)}
                className={`relative px-4 py-2 text-sm font-bold transition-colors z-10 ${
                  location.pathname === link.path 
                    ? 'text-primary' 
                    : isScrolled || !isTransparentPage 
                      ? 'text-slate-600 hover:text-primary' 
                      : 'text-white/90 hover:text-white'
                }`}
              >
                <span className="relative z-10">{link.name}</span>
                {hoveredPath === link.path && (
                  <motion.div
                    layoutId="navbar-hover"
                    className={`absolute inset-0 rounded-full -z-0 ${
                      isScrolled || !isTransparentPage 
                        ? 'bg-slate-100' 
                        : 'bg-white/10'
                    }`}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{
                      type: "spring",
                      stiffness: 400,
                      damping: 30
                    }}
                  />
                )}
              </Link>
            ))}
          </div>

          <div className="flex items-center gap-2 md:gap-4">
            <form onSubmit={handleSearch} className="relative hidden lg:block">
              <Search className={`absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 transition-colors ${isScrolled || !isTransparentPage ? 'text-slate-400' : 'text-white/60'}`} />
              <input 
                type="text" 
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Find a trek..." 
                className={`pl-10 pr-4 py-2 border-none rounded-full text-sm focus:ring-2 focus:ring-primary/20 w-48 transition-all ${
                  isScrolled || !isTransparentPage 
                    ? 'bg-slate-100 text-slate-900' 
                    : 'bg-white/10 text-white placeholder:text-white/60'
                }`}
              />
            </form>
            <button className="hidden sm:flex items-center gap-2 bg-[#25D366] text-white px-4 py-2 rounded-lg text-sm font-bold hover:bg-[#128C7E] transition-all shadow-lg shadow-[#25D366]/20 active:scale-95">
              <MessageCircle className="w-4 h-4" />
              WhatsApp
            </button>
            
            {/* Mobile Menu Toggle */}
            <button 
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className={`p-2 rounded-lg md:hidden transition-colors ${
                isScrolled || !isTransparentPage ? 'text-slate-900 hover:bg-slate-100' : 'text-white hover:bg-white/10'
              }`}
            >
              {isMobileMenuOpen ? <CloseIcon className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-full left-0 right-0 bg-white border-b border-slate-100 shadow-2xl md:hidden overflow-hidden"
          >
            <div className="p-6 space-y-6">
              <form onSubmit={handleSearch} className="relative">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                <input 
                  type="text" 
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Find a trek..." 
                  className="w-full pl-12 pr-4 py-4 bg-slate-50 border-none rounded-2xl text-slate-900 focus:ring-2 focus:ring-primary/20"
                />
              </form>
              
              <div className="grid grid-cols-1 gap-2">
                {navLinks.map((link) => (
                  <Link 
                    key={link.path}
                    to={link.path}
                    className={`px-4 py-4 rounded-2xl text-lg font-black transition-all ${
                      location.pathname === link.path 
                        ? 'bg-primary/10 text-primary' 
                        : 'text-slate-600 hover:bg-slate-50'
                    }`}
                  >
                    {link.name}
                  </Link>
                ))}
              </div>

              <div className="pt-6 border-t border-slate-100 flex flex-col gap-4">
                <button className="flex items-center justify-center gap-3 bg-[#25D366] text-white py-4 rounded-2xl font-black shadow-xl shadow-[#25D366]/20">
                  <MessageCircle className="w-6 h-6" />
                  Chat on WhatsApp
                </button>
                <div className="flex justify-center gap-6">
                  <Facebook className="w-6 h-6 text-slate-400" />
                  <Instagram className="w-6 h-6 text-slate-400" />
                  <Twitter className="w-6 h-6 text-slate-400" />
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export const Footer = () => {
  return (
    <footer className="bg-slate-900 text-white pt-24 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-20">
          <div className="flex flex-col items-center md:items-start">
            <Link to="/" className="flex items-center mb-8 group">
              <img 
                src="/logo.png" 
                alt="Ishani Tours Logo" 
                className="h-24 md:h-32 w-auto object-contain"
                referrerPolicy="no-referrer"
              />
            </Link>
            <p className="text-slate-400 text-sm leading-relaxed mb-8 text-center md:text-left">
              Your trusted partner for short treks and tours in Nepal. We specialize in accessible, high-quality travel experiences for local and international clients.
            </p>
            <div className="flex gap-4 justify-center md:justify-start">
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-primary transition-colors">
                <Facebook className="w-4 h-4" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-primary transition-colors">
                <Instagram className="w-4 h-4" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-primary transition-colors">
                <Twitter className="w-4 h-4" />
              </a>
            </div>
          </div>
          
          <div className="text-center md:text-left">
            <h4 className="text-lg font-bold mb-8">Quick Links</h4>
            <ul className="space-y-4 text-slate-400 text-sm">
              <li><Link to="/about" className="hover:text-white transition-colors">About Us</Link></li>
              <li><Link to="/about" className="hover:text-white transition-colors">Our Team</Link></li>
              <li><Link to="/tours" className="hover:text-white transition-colors">Trekking Packages</Link></li>
              <li><Link to="/tours" className="hover:text-white transition-colors">Custom Tours</Link></li>
              <li><Link to="/contact" className="hover:text-white transition-colors">Travel Insurance</Link></li>
            </ul>
          </div>
          
          <div className="text-center md:text-left">
            <h4 className="text-lg font-bold mb-8">Support</h4>
            <ul className="space-y-4 text-slate-400 text-sm">
              <li><a href="#" className="hover:text-white transition-colors">Booking Policy</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Terms & Conditions</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Safety Protocols</a></li>
              <li><Link to="/contact" className="hover:text-white transition-colors">Contact Support</Link></li>
              <li><a href="#" className="hover:text-white transition-colors">FAQ</a></li>
            </ul>
          </div>
          
          <div className="text-center md:text-left">
            <h4 className="text-lg font-bold mb-8">Contact Us</h4>
            <ul className="space-y-6 text-slate-400 text-sm">
              <li className="flex gap-3 justify-center md:justify-start">
                <MapPin className="w-5 h-5 text-primary shrink-0" />
                <span>Thamel-29, Kathmandu,<br />Nepal 44600</span>
              </li>
              <li className="flex gap-3 justify-center md:justify-start">
                <Phone className="w-5 h-5 text-primary shrink-0" />
                <span>+977-1-4XXXXXX</span>
              </li>
              <li className="flex gap-3 justify-center md:justify-start">
                <Mail className="w-5 h-5 text-primary shrink-0" />
                <span>info@ishanitours.com</span>
              </li>
            </ul>
          </div>
        </div>
        
        <div className="pt-12 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-6 text-slate-500 text-xs text-center md:text-left">
          <p>© 2023 Ishani Tours & Travels Pvt. Ltd. All Rights Reserved.</p>
          <div className="flex gap-8">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Cookie Policy</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

const Layout = ({ children }: { children: React.ReactNode }) => {
  const location = useLocation();
  const isTransparentPage = location.pathname === '/' || location.pathname === '/about';

  return (
    <div className="min-h-screen">
      <Navbar />
      <main className={isTransparentPage ? 'pt-0' : 'pt-28'}>
        {children}
      </main>
      <Footer />
      <BackToTop />
    </div>
  );
};

export default Layout;
