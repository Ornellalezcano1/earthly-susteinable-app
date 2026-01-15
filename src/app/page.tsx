"use client";

import React, { useState, useRef, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import {
  Map,
  Compass,
  Home as HomeIcon,
  Heart,
  ArrowLeft,
  ArrowRight,
  ExternalLink,
  Globe,
  Search,
  User,
  Menu,
  X
} from 'lucide-react';

/* ==========================================================================
   COMPONENTE: Header (Unificado)
   ========================================================================== */
const Header = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    document.body.style.overflow = isMobileMenuOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [isMobileMenuOpen]);

  const navItems = [
    { name: 'About Us', href: '/about-us' },
    { name: 'Globe', href: '/globe-eco' }, 
    { name: 'Settings', href: '/settings' },
    { name: 'Help/FAQ', href: '/help' },
    { name: 'Sign Up', href: '/sign-up' }
  ];

  return (
    <>
      <header className="absolute top-0 left-0 w-full z-50 px-[30px] py-6 flex justify-between items-center h-auto pointer-events-none animate-fade-in-down">
        <Link href="/" className="flex items-center gap-2 group cursor-pointer no-underline relative z-50 pointer-events-auto">
          <Globe 
            className="w-7 h-7 md:w-8 md:h-8 text-white transition-all duration-500 group-hover:scale-110 group-hover:rotate-12" 
            strokeWidth={1.5} 
          />
          <span className="text-white font-bold text-lg md:text-xl tracking-wide font-sans text-white">
            EARTHLY
          </span>
        </Link>

        <nav className="hidden md:flex items-center gap-8 bg-white/10 backdrop-blur-md px-8 py-3 rounded-full border border-white/10 shadow-lg pointer-events-auto">
          {navItems.map((item) => (
            <Link 
              key={item.name} 
              href={item.href} 
              className="text-white text-sm font-medium transition-all duration-300 hover:scale-110 transform no-underline"
            >
              {item.name}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-4 z-50 pointer-events-auto">
          <button className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center text-white transition-all duration-300 hover:bg-white/20 hover:scale-110 active:scale-95 border border-white/5 shadow-lg">
            <Search size={18} />
          </button>
          
          <Link 
            href="/profile" 
            className="hidden md:flex w-10 h-10 rounded-full bg-white/10 items-center justify-center text-white transition-all duration-300 hover:bg-white/20 hover:scale-110 active:scale-95 border border-white/5 no-underline"
          >
            <User size={18} />
          </Link>
          
          <button 
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="md:hidden w-10 h-10 rounded-full bg-white/10 flex items-center justify-center text-white transition-all duration-300 active:scale-95 border border-white/5"
          >
            {isMobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </header>

      {/* OVERLAY MENÚ MOBILE */}
      <div className={`fixed inset-0 z-[100] bg-[#050609] transition-transform duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] md:hidden flex flex-col items-center justify-center ${isMobileMenuOpen ? 'translate-x-0' : 'translate-x-full'}`}>
        <div className="absolute top-6 right-[30px] z-50">
            <button onClick={() => setIsMobileMenuOpen(false)} className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center text-white transition-all duration-300 active:scale-95 border border-white/5">
                <X size={20} />
            </button>
        </div>
        <nav className="flex flex-col items-center gap-6">
          {navItems.map((item) => (
            <Link 
              key={item.name} 
              href={item.href} 
              onClick={() => setIsMobileMenuOpen(false)}
              className="text-white text-sm font-medium tracking-widest transition-all duration-300 hover:text-white/70 no-underline uppercase"
            >
              {item.name}
            </Link>
          ))}
          <Link 
              href="/profile"
              onClick={() => setIsMobileMenuOpen(false)}
              className="text-white text-sm font-medium tracking-widest transition-all duration-300 hover:text-white/70 flex items-center gap-2 mt-4 border-t border-white/10 pt-6 no-underline uppercase"
          >
            <User size={16} />
            <span>Profile</span>
          </Link>
        </nav>
      </div>
    </>
  );
};

/* ==========================================================================
   VISTA: HomeView
   ========================================================================== */
const HomeView = () => {
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  const destinationsData = [
    { id: 1, image: '/Popular_1.jpg', text: 'Tranquil lakes and majestic peaks await.', price: '$400' },
    { id: 2, image: '/Popular_2.jpg', text: 'Hike ancient trails and crystal-clear rivers.', price: '$400' },
    { id: 3, image: '/Popular_3.jpg', text: 'Explore alpine meadows and iconic summits.', price: '$400' },
    { id: 4, image: '/Popular_4.jpg', text: 'Relax on hidden beaches and turquoise waters.', price: '$400' },
  ];

  const scroll = (direction: 'left' | 'right') => {
    if (scrollContainerRef.current) {
      const { current } = scrollContainerRef;
      const firstCard = current.querySelector('div');
      
      if (firstCard) {
        const cardWidth = (firstCard as HTMLElement).offsetWidth;
        const gap = parseInt(window.getComputedStyle(current).columnGap) || 0;
        const stepSize = cardWidth + gap;
        
        const currentIndex = Math.round(current.scrollLeft / stepSize);
        const maxIndex = destinationsData.length - 1;
        
        let targetIndex = direction === 'left' ? currentIndex - 1 : currentIndex + 1;
        targetIndex = Math.max(0, Math.min(targetIndex, maxIndex));
        
        current.scrollTo({
          left: targetIndex * stepSize,
          behavior: 'smooth'
        });
      }
    }
  };

  const categories = [
    { name: 'Destinations', icon: <Map className="w-6 h-6 text-white" />, href: '/destinations' },
    { name: 'Experiences', icon: <Compass className="w-6 h-6 text-white" />, href: '/experiences' },
    { name: 'Lodges', icon: <HomeIcon className="w-6 h-6 text-white" />, href: '/lodges' },
    { name: 'Wishlist', icon: <Heart className="w-6 h-6 text-white" />, href: '/wishlist' },
  ];

  return (
    <div className="flex-1 relative flex flex-col w-full h-full overflow-hidden">
      
      {/* HERO SECTION - px-[30px] */}
      <section className="flex-1 flex flex-col items-center justify-center text-center pt-28 md:pt-40 w-full px-[30px]">
        {/* ANIMACIÓN: Fade In Up */}
        <h1 className="text-white text-[8.5vw] sm:text-6xl md:text-7xl font-medium tracking-tight leading-tight drop-shadow-2xl opacity-0 animate-fade-in-up whitespace-nowrap w-full text-center" style={{ animationDelay: '0.1s' }}>
          Discover Destinations
        </h1>
        {/* ANIMACIÓN: Fade In Up con delay */}
        <h2 className="mt-2 text-white/80 text-[4.4vw] sm:text-2xl md:text-2xl font-light whitespace-nowrap w-full text-center opacity-0 animate-fade-in-up" style={{ animationDelay: '0.3s' }}>
          Sustainable adventures start here
        </h2>

        {/* --- CATEGORIAS --- */}
        <div className="mt-10 flex justify-between w-full md:justify-center md:gap-14 items-start md:mt-14 py-4 md:py-6">
          {categories.map((cat, index) => (
            <Link 
              key={index} 
              href={cat.href} 
              className="flex flex-col items-center gap-2 cursor-pointer group no-underline md:w-[120px] opacity-0 animate-pop-in"
              style={{ animationDelay: `${0.5 + (index * 0.1)}s` }}
            >
              <div className="w-14 h-14 md:w-16 md:h-16 rounded-full bg-white/10 md:bg-white/20 backdrop-blur-md border border-white/10 md:border-white/20 flex items-center justify-center transition-all duration-300 group-hover:scale-110 group-hover:bg-white/30 shadow-lg shadow-black/20 shrink-0">
                {cat.icon}
              </div>
              
              <div className="w-full flex justify-center">
                <span className="text-white text-[9px] sm:text-[10px] md:text-[13px] font-light tracking-wider md:tracking-widest text-center uppercase leading-tight truncate w-full max-w-[80px] md:max-w-none md:overflow-visible md:whitespace-nowrap">
                  {cat.name}
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* CARDS SECTION */}
      <section className="w-full z-20 mt-auto mb-0">
        <div className="flex justify-between items-end mb-4 w-full px-[30px] opacity-0 animate-fade-in" style={{ animationDelay: '0.9s' }}>
          <h2 className="text-white text-lg md:text-2xl font-medium tracking-tight opacity-90">Popular Now</h2>
          <div className="flex gap-4">
            <button 
              onClick={() => scroll('left')}
              className="w-9 h-9 md:w-10 md:h-10 rounded-full border border-white/30 flex items-center justify-center text-white hover:bg-white/10 transition backdrop-blur-sm active:scale-95"
            >
              <ArrowLeft className="w-4 h-4 md:w-5 md:h-5" />
            </button>
            <button 
              onClick={() => scroll('right')}
              className="w-9 h-9 md:w-10 md:h-10 rounded-full border border-white/30 flex items-center justify-center text-white hover:bg-white/10 transition backdrop-blur-sm active:scale-95"
            >
              <ArrowRight className="w-4 h-4 md:w-5 md:h-5" />
            </button>
          </div>
        </div>

        {/* Padding container for cards: px-[30px] and pb-[30px] */}
        <div 
          ref={scrollContainerRef}
          className="flex xl:justify-between justify-start gap-4 md:gap-6 overflow-x-auto snap-x scrollbar-hide w-full items-center px-[30px] pb-[30px]"
        >
          {destinationsData.map((dest, index) => (
            <div 
              key={dest.id} 
              className="relative shrink-0 w-64 h-52 md:w-[23%] md:h-72 rounded-[30px] md:rounded-[35px] bg-black/10 overflow-hidden snap-center group cursor-pointer shadow-xl shadow-black/30 isolate transform-gpu opacity-0 animate-slide-in-right"
              style={{ 
                backfaceVisibility: 'hidden',
                animationDelay: `${1.0 + (index * 0.1)}s`
              }}
            >
              <Image 
                src={dest.image} 
                alt="Destination" 
                fill
                className="object-cover transition-transform duration-1000 group-hover:scale-110 z-0" 
              />
              
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent pointer-events-none z-10" />
              
              <div className="absolute top-4 right-4 w-8 h-8 md:w-10 md:h-10 rounded-2xl bg-white/20 backdrop-blur-md border border-white/30 flex items-center justify-center hover:bg-white/30 transition z-20 transform-gpu">
                <ExternalLink className="w-3 h-3 md:w-4 md:h-4 text-white" />
              </div>

              <div className="absolute bottom-0 left-0 w-full p-4 md:p-6 flex justify-between items-end gap-3 z-20 transform-gpu">
                <p className="text-white text-sm md:text-base font-light leading-snug line-clamp-2 max-w-[160px] md:max-w-[220px] drop-shadow-md">
                  {dest.text}
                </p>
                <div className="w-10 h-10 md:w-14 md:h-14 rounded-full bg-white/20 backdrop-blur-md border border-white/20 flex items-center justify-center shrink-0 shadow-lg">
                  <span className="text-white font-semibold text-xs md:text-sm">{dest.price}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

/* ==========================================================================
   APP
   ========================================================================== */
export default function App() {
  return (
    <main className="relative w-full h-screen bg-[#050609] font-sans text-white overflow-hidden selection:bg-indigo-500/30">
      <div className="relative w-full h-full max-w-[1920px] mx-auto flex flex-col">
        
        {/* Fondo con imágenes (Fade In suave) */}
        <div className="fixed inset-0 z-0 pointer-events-none select-none opacity-0 animate-fade-in duration-[1.5s]">
          <div className="absolute inset-0">
              <div className="hidden md:block absolute inset-0">
                <Image
                   src="/Back_Globe.png"
                   alt="Earth Globe Background"
                   fill
                   className="object-cover"
                />
              </div>
              <div className="block md:hidden absolute inset-0">
                <Image
                   src="/Back_Globe_Mobile.png"
                   alt="Earth Globe Background Mobile"
                   fill
                   className="object-cover"
                />
              </div>
            <div className="absolute inset-0 bg-black/30" />
          </div>
        </div>

        {/* Estructura Principal */}
        <div className="relative z-10 flex flex-col h-full w-full">
          <Header />
          <HomeView />
        </div>
      </div>

      <style dangerouslySetInnerHTML={{ __html: `
        .scrollbar-hide::-webkit-scrollbar { display: none; }
        .scrollbar-hide { -ms-overflow-style: none; scrollbar-width: none; }
        body { overscroll-behavior-y: none; }
        a.no-underline { text-decoration: none !important; }

        /* --- ANIMACIONES --- */
        @keyframes fadeInDown {
          from { opacity: 0; transform: translateY(-20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fade-in-down {
          animation: fadeInDown 0.8s ease-out forwards;
        }

        @keyframes fadeInUp {
          from { opacity: 0; transform: translateY(30px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fade-in-up {
          animation: fadeInUp 0.8s ease-out forwards;
        }

        @keyframes popIn {
          from { opacity: 0; transform: scale(0.9) translateY(10px); }
          to { opacity: 1; transform: scale(1) translateY(0); }
        }
        .animate-pop-in {
          animation: popIn 0.6s cubic-bezier(0.175, 0.885, 0.32, 1.275) forwards;
        }

        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        .animate-fade-in {
          animation: fadeIn 1s ease-out forwards;
        }

        @keyframes slideInRight {
          from { opacity: 0; transform: translateX(50px); }
          to { opacity: 1; transform: translateX(0); }
        }
        .animate-slide-in-right {
          animation: slideInRight 0.8s ease-out forwards;
        }

        /* FIX URGENTE MOBILE (LENTITUD EXTREMA) */
        @media (max-width: 768px) {
          @keyframes mobileSlowUp { 
            0% { opacity: 0; transform: translateY(20px); } 
            100% { opacity: 1; transform: translateY(0); } 
          }
          @keyframes mobileSlowDown { 
            0% { opacity: 0; transform: translateY(-15px); } 
            100% { opacity: 1; transform: translateY(0); } 
          }
          .animate-fade-in-down {
            opacity: 0;
            animation-name: mobileSlowDown !important;
            animation-duration: 2s !important;
            animation-timing-function: cubic-bezier(0.25, 1, 0.5, 1) !important;
            animation-fill-mode: both !important;
          }
          .animate-fade-in-up {
            opacity: 0;
            animation-name: mobileSlowUp !important;
            animation-duration: 2s !important;
            animation-timing-function: cubic-bezier(0.25, 1, 0.5, 1) !important;
            animation-fill-mode: both !important;
          }
          .animate-slide-in-right {
            opacity: 0;
            animation-name: mobileSlowUp !important;
            animation-duration: 2.5s !important;
            animation-timing-function: ease-out !important;
            animation-fill-mode: both !important;
          }
          .animate-pop-in {
            opacity: 0;
            animation-duration: 1.5s !important;
            animation-fill-mode: both !important;
          }
          .animate-fade-in {
            opacity: 0;
            animation-duration: 1.5s !important;
            animation-fill-mode: both !important;
          }
        }
      `}} />
    </main>
  );
}