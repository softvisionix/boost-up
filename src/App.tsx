import { useState, useEffect, useRef } from 'react';
import { FaBolt, FaHeadset, FaDownload, FaBars, FaTimes } from 'react-icons/fa';

import Logo from './assets/logo.jpeg';
import './App.css';

function App() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [jackpot, setJackpot] = useState(8662955);

  // Handle scroll effect for navbar
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile menu on window resize
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 1024) {
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const intervalRef = useRef<number | null>(null);

  useEffect(() => {
    intervalRef.current = window.setInterval(() => {
      setJackpot(prev => prev + Math.floor(Math.random() * 5000 + 1000));
    }, 150);

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, []);

  const handleDownload = () => {
    const link = document.createElement('a');
    link.href = '/assets/bkash999.apk';
    link.download = 'MyApp.apk';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="min-h-screen bg-[#1b1b1b] text-white relative">
      {/* Background Glow */}
      <div className="fixed inset-0 bg-[radial-gradient(circle_at_center,rgba(255,193,7,0.15),transparent_60%)] pointer-events-none"></div>

      {/* Top Winner Bar - Horizontal Scrolling */}
      <div className="w-full bg-[#2b2b2b] border-b border-yellow-500/20 py-2.5 overflow-hidden relative">
        <div className="flex gap-6 animate-scroll whitespace-nowrap px-4">
          {[...Array(2)].map((_, idx) => (
            <div key={idx} className="flex gap-6">
              <p className="text-xs sm:text-sm text-yellow-100/90 flex items-center gap-1">
                🏆 Rahim জিতেছে ৳12,500 — Gates of Olympus
              </p>
              <p className="text-xs sm:text-sm text-yellow-100/90 flex items-center gap-1">
                💎 Sumon জিতেছে ৳25,000 — Sweet Bonanza
              </p>
              <p className="text-xs sm:text-sm text-yellow-100/90 flex items-center gap-1">
                🎰 Nabil জিতেছে ৳42,100 — Mega Slots
              </p>
              <p className="text-xs sm:text-sm text-yellow-100/90 flex items-center gap-1">
                ⭐ Tamim জিতেছে ৳18,200 — Lucky Spin
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Navbar - Mobile Optimized */}
      <header
        className={`sticky top-0 z-50 transition-all duration-300 ${scrolled ? 'py-2' : 'pt-4 sm:pt-6'}`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <nav
            className={`bg-[#111827]/95 backdrop-blur-sm border border-yellow-500/20 rounded-2xl sm:rounded-full px-4 py-3 flex items-center justify-between shadow-lg transition-all ${scrolled ? 'shadow-xl' : ''}`}
          >
            {/* Logo - Fixed Version */}
            <div className="flex items-center gap-2 sm:gap-3">
              {Logo ? (
                <img
                  className="h-8 sm:h-10 w-auto object-contain"
                  src={Logo}
                  alt="PrimeBD88"
                />
              ) : (
                // Fallback if logo image fails to load or is not provided
                <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-yellow-400 text-black flex items-center justify-center font-bold text-sm sm:text-base">
                  88
                </div>
              )}
              {/* Optional: Add text logo alongside image */}
              {!Logo && (
                <h1 className="text-lg sm:text-2xl font-extrabold">
                  Prime<span className="text-yellow-400">BD88</span>
                </h1>
              )}
            </div>

            {/* Desktop Menu */}
            <div className="hidden md:flex items-center gap-4 lg:gap-6">
              <a
                href="https://bkash999.com"
                className="text-gray-300 hover:text-yellow-400 transition text-sm lg:text-base"
              >
                সাপোর্ট
              </a>

              <a
                href="https://bkash999.com"
                className="text-gray-300 hover:text-yellow-400 transition text-sm lg:text-base"
              >
                প্রবেশ
              </a>

              <a
                href="https://bkash999.com/register"
                className="bg-yellow-400 text-black font-bold px-5 lg:px-6 py-2 rounded-full hover:scale-105 transition text-sm lg:text-base inline-flex items-center justify-center"
              >
                লগইন
              </a>
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden text-yellow-400 text-2xl p-2"
            >
              {mobileMenuOpen ? <FaTimes /> : <FaBars />}
            </button>
          </nav>

          {/* Mobile Dropdown Menu */}
          {mobileMenuOpen && (
            <div className="md:hidden mt-2 bg-[#111827]/95 backdrop-blur-sm border border-yellow-500/20 rounded-2xl p-4 flex flex-col gap-3 animate-slideDown">
              <a
                href="https://bkash999.com"
                className="text-gray-300 hover:text-yellow-400 transition py-2 text-center"
              >
                সাপোর্ট
              </a>

              <a
                href="https://bkash999.com"
                className="text-gray-300 hover:text-yellow-400 transition py-2 text-center"
              >
                প্রবেশ
              </a>

              <a
                href="https://bkash999.com/register"
                className="bg-yellow-400 text-black font-bold py-3 rounded-xl hover:scale-105 transition text-center"
              >
                লগইন
              </a>
            </div>
          )}
        </div>
      </header>

      {/* Hero Section - Mobile First */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 pt-8 sm:pt-12 lg:pt-20 pb-12">
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-16 items-center">
          {/* Left Content */}
          <div className="order-1 lg:order-1">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 bg-yellow-500/10 border border-yellow-500/20 px-3 py-1.5 rounded-full text-yellow-400 text-xs sm:text-sm mb-4 sm:mb-6">
              <span className="w-1.5 h-1.5 rounded-full bg-yellow-400"></span>
              <span className="whitespace-nowrap">
                লাইভ • বাংলাদেশের বিশ্বস্ত বেটিং প্ল্যাটফর্ম
              </span>
            </div>

            {/* Heading */}
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black leading-tight">
              সর্বোচ্চ জয়ের সুযোগ
              <br className="hidden sm:block" />
              নিন —
              <br />
              <span className="text-yellow-400">Bkash999 </span> এর সাথে!
            </h1>

            {/* Description */}
            <p className="text-gray-400 mt-4 sm:mt-6 max-w-xl leading-relaxed text-sm sm:text-base">
              লাইভ বেট, ক্যাসিনো ও হাজারো গেম একটি প্ল্যাটফর্মে উপভোগ করুন।
              দ্রুত পেমেন্ট এবং ২৪/৭ সাপোর্ট সহ নিরাপদ অভিজ্ঞতা।
            </p>

            {/* Stats - Responsive Grid */}
            <div className="grid grid-cols-3 gap-3 sm:gap-6 mt-6 sm:mt-8">
              <div>
                <h3 className="text-xl sm:text-2xl lg:text-3xl font-bold text-yellow-400">
                  ৫২,৪৮০+
                </h3>
                <p className="text-gray-500 text-xs sm:text-sm">
                  সক্রিয় প্লেয়ার
                </p>
              </div>
              <div>
                <h3 className="text-xl sm:text-2xl lg:text-3xl font-bold text-yellow-400">
                  ৩,২০০+
                </h3>
                <p className="text-gray-500 text-xs sm:text-sm">গেম টাইটেল</p>
              </div>
              <div>
                <h3 className="text-xl sm:text-2xl lg:text-3xl font-bold text-yellow-400">
                  ৮৮,৪০,০০০
                </h3>
                <p className="text-gray-500 text-xs sm:text-sm">
                  আজকের জ্যাকপট
                </p>
              </div>
            </div>

            {/* Buttons - Stack on mobile */}
            <div className="mt-6 sm:mt-10 flex flex-col sm:flex-row gap-3 sm:gap-4">
              <a href="https://bkash999.com/register" className="inline-block">
                <button className="bg-yellow-400 hover:bg-yellow-300 text-black font-bold px-6 sm:px-10 py-3 sm:py-4 rounded-2xl transition shadow-lg shadow-yellow-500/20 text-sm sm:text-base w-full sm:w-auto">
                  🎰 সাইন আপ করুন
                </button>
              </a>

              <button
                onClick={handleDownload}
                className="bg-white/5 border border-white/10 hover:border-yellow-500/40 px-6 sm:px-10 py-3 sm:py-4 rounded-2xl text-white font-semibold transition flex items-center justify-center gap-2 text-sm sm:text-base w-full sm:w-auto"
              >
                <FaDownload className="text-sm sm:text-base" />
                অ্যাপ ডাউনলোড করুন
              </button>
            </div>
          </div>

          {/* Right Slot Card - Responsive */}
          <div className="order-2 lg:order-2 flex justify-center mb-6 lg:mb-0">
            <div className="bg-[#111827] border border-yellow-500/20 rounded-md p-4 sm:p-6 w-full max-w-[360px] shadow-2xl shadow-yellow-500/10">
              <div className="text-center mb-4 sm:mb-6">
                <p className="text-yellow-400 tracking-[4px] sm:tracking-[6px] text-xs sm:text-sm">
                  PRIME SLOTS
                </p>
                <div className="mt-3 sm:mt-5 bg-[#1e293b] border border-yellow-500/20 rounded-xl sm:rounded-2xl py-3 sm:py-5">
                  <p className="text-gray-400 text-[10px] sm:text-xs tracking-[2px] sm:tracking-[4px]">
                    JACKPOT
                  </p>
                  <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black text-yellow-400 mt-1 sm:mt-2">
                    ৳ {jackpot.toLocaleString('bn-BD')}
                  </h2>
                </div>
              </div>

              {/* Slot Grid - Responsive with Alternating Animation */}
              <div className="slot-window">
                <div className="slot-track">
                  {[...Array(6)].map((_, rowIndex) => (
                    <div className="slot-row" key={rowIndex}>
                      <div className="slot-item">🎰</div>
                      <div className="slot-item">💰</div>
                      <div className="slot-item">🔥</div>
                    </div>
                  ))}

                  {/* duplicate for smooth loop */}
                  {[...Array(6)].map((_, rowIndex) => (
                    <div className="slot-row" key={'dup-' + rowIndex}>
                      <div className="slot-item">🍒</div>
                      <div className="slot-item">💎</div>
                      <div className="slot-item">👑</div>
                    </div>
                  ))}
                </div>
              </div>

              <button className="w-full mt-4 sm:mt-6 bg-yellow-400 hover:bg-yellow-300 text-black font-bold py-3 sm:py-4 rounded-xl sm:rounded-2xl transition text-sm sm:text-base">
                🎲 স্পিন করুন!
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Features - Responsive Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-12 sm:py-16 lg:py-24">
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 lg:gap-8">
          <div className="bg-white/5 border border-white/10 rounded-2xl sm:rounded-3xl p-5 sm:p-6 lg:p-8 hover:border-yellow-500/30 transition group">
            <div className="w-10 h-10 sm:w-12 sm:h-12 lg:w-14 lg:h-14 rounded-xl sm:rounded-2xl bg-yellow-500/10 flex items-center justify-center text-yellow-400 text-xl sm:text-2xl group-hover:scale-110 transition">
              <FaBolt />
            </div>
            <h3 className="text-lg sm:text-xl lg:text-2xl font-bold mt-4 sm:mt-6">
              ফাস্ট পেমেন্ট
            </h3>
            <p className="text-gray-400 mt-2 sm:mt-3 text-sm sm:text-base">
              দ্রুত ডিপোজিট এবং উইথড্র সিস্টেম।
            </p>
          </div>

          <div className="bg-white/5 border border-white/10 rounded-2xl sm:rounded-3xl p-5 sm:p-6 lg:p-8 hover:border-yellow-500/30 transition group">
            <div className="w-10 h-10 sm:w-12 sm:h-12 lg:w-14 lg:h-14 rounded-xl sm:rounded-2xl bg-green-500/10 flex items-center justify-center text-green-400 text-xl sm:text-2xl group-hover:scale-110 transition">
              💸
            </div>
            <h3 className="text-lg sm:text-xl lg:text-2xl font-bold mt-4 sm:mt-6">
              ফ্রি বোনাস
            </h3>
            <p className="text-gray-400 mt-2 sm:mt-3 text-sm sm:text-base">
              নতুন ইউজারদের জন্য স্পেশাল বোনাস।
            </p>
          </div>

          <div className="bg-white/5 border border-white/10 rounded-2xl sm:rounded-3xl p-5 sm:p-6 lg:p-8 hover:border-yellow-500/30 transition group sm:col-span-2 lg:col-span-1">
            <div className="w-10 h-10 sm:w-12 sm:h-12 lg:w-14 lg:h-14 rounded-xl sm:rounded-2xl bg-purple-500/10 flex items-center justify-center text-purple-400 text-xl sm:text-2xl group-hover:scale-110 transition">
              <FaHeadset />
            </div>
            <h3 className="text-lg sm:text-xl lg:text-2xl font-bold mt-4 sm:mt-6">
              ২৪/৭ সাপোর্ট
            </h3>
            <p className="text-gray-400 mt-2 sm:mt-3 text-sm sm:text-base">
              যেকোনো সময় লাইভ সাপোর্ট টিম প্রস্তুত।
            </p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/10 py-6 sm:py-8 text-center text-gray-500 text-xs sm:text-sm">
        <p>© 2026 Bkash999 — সর্বস্বত্ব সংরক্ষিত</p>
      </footer>

      {/* Custom CSS for animations */}
      <style>{`
        @keyframes scroll {
          0% {
            transform: translateX(0);
          }
          100% {
            transform: translateX(-50%);
          }
        }
        
        .animate-scroll {
          animation: scroll 20s linear infinite;
        }
        
        .animate-scroll:hover {
          animation-play-state: paused;
        }
        
        @keyframes slideDown {
          from {
            opacity: 0;
            transform: translateY(-10px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        .animate-slideDown {
          animation: slideDown 0.3s ease-out;
        }
        
        /* Better touch targets for mobile */
        @media (max-width: 768px) {
          button, 
          [role="button"],
          .cursor-pointer {
            min-height: 44px;
          }
        }
        
        /* Smooth scrolling */
        html {
          scroll-behavior: smooth;
        }
        
        /* Hide scrollbar for winner bar but keep functionality */
        .overflow-hidden {
          overflow: hidden;
        }
      `}</style>
    </div>
  );
}

export default App;
