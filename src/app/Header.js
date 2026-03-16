"use client";

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation'; // 🚀 Yeh naya tool add kiya hai

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [isScrolled, setIsScrolled] = useState(false);
  
  const router = useRouter(); // 🚀 Router ko on kiya

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 10);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // 🚀 ASLI SEARCH LOGIC (Ab popup nahi aayega, seedha search page par jayega)
  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim() !== '') {
      // User ko search page par bhej rahe hain keyword ke sath
      router.push(`/search?q=${searchQuery}`);
      setIsMenuOpen(false); 
    }
  };

  return (
    <>
      <header className={`sticky top-0 z-50 transition-all duration-300 ${isScrolled ? 'bg-green-100/90 backdrop-blur-md shadow-sm border-b border-gray-200' : 'bg-green-100 border-b border-gray-100'}`}>
        <div className="max-w-7xl mx-auto px-4 flex justify-between items-center h-16">
          
          <button onClick={() => setIsMenuOpen(true)} className="text-gray-700 hover:text-blue-600 focus:outline-none transition-colors p-1">
            <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M4 6h16M4 12h16M4 18h9"></path></svg>
          </button>

          <div className="flex-1 flex justify-center">
            <Link href="/" className="text-2xl font-black tracking-tighter text-transparent bg-clip-text bg-gradient-to-r from-blue-600 via-indigo-500 to-purple-600 flex items-center gap-1">
              <svg className="w-7 h-7 text-blue-600" fill="currentColor" viewBox="0 0 24 24"><path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"></path></svg>
              Deals Web
            </Link>
          </div>

          <div className="w-8"></div> 
        </div>

        <div className="px-4 pb-3">
          <form onSubmit={handleSearch} className="relative w-full max-w-2xl mx-auto">
            <input 
              type="text" 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search for Kurtis, Gadgets, Shoes..." 
              className="w-full bg-[#f0f2f5] text-gray-800 text-sm font-medium rounded-xl pl-11 pr-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all border border-transparent focus:bg-white"
            />
            <button type="submit" className="absolute left-4 top-3.5 text-gray-400 hover:text-blue-600">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path></svg>
            </button>
          </form>
        </div>
      </header>

      {/* 📂 SLIDE OUT MENU */}
      <div className={`fixed inset-0 z-[60] flex transition-opacity duration-300 ${isMenuOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'}`}>
        <div className="fixed inset-0 bg-black/40 backdrop-blur-sm" onClick={() => setIsMenuOpen(false)}></div>
        <div className={`relative w-72 bg-white h-full shadow-2xl flex flex-col overflow-y-auto z-[70] transform transition-transform duration-300 ease-out ${isMenuOpen ? 'translate-x-0' : '-translate-x-full'}`}>
          <div className="px-5 py-6 flex justify-between items-center bg-gradient-to-r from-blue-50 to-indigo-50 border-b border-gray-100">
            <span className="text-xl font-black text-gray-800 tracking-tight">Explore</span>
            <button onClick={() => setIsMenuOpen(false)} className="text-gray-500 hover:text-red-500 transition-colors p-1 bg-white rounded-full shadow-sm">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path></svg>
            </button>
          </div>
          
          <div className="px-3 py-4 flex-grow space-y-6">
            <div>
              <p className="px-3 text-xs font-bold text-gray-400 uppercase tracking-wider mb-2">Top Stores</p>
              <div className="space-y-1">
                <Link href="/store/meesho" onClick={() => setIsMenuOpen(false)} className="flex items-center gap-3 px-3 py-2.5 rounded-lg font-bold text-gray-800 hover:bg-pink-50 hover:text-[#f43397] transition-colors group">
                  <div className="w-8 h-8 rounded-full bg-pink-100 flex items-center justify-center text-pink-600 group-hover:bg-[#f43397] group-hover:text-white transition-colors">M</div>
                  Meesho Deals
                </Link>
                <Link href="/store/shopsy" onClick={() => setIsMenuOpen(false)} className="flex items-center gap-3 px-3 py-2.5 rounded-lg font-bold text-gray-800 hover:bg-blue-50 hover:text-[#2874f0] transition-colors group">
                  <div className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 group-hover:bg-[#2874f0] group-hover:text-white transition-colors">S</div>
                  Shopsy Deals
                </Link>
              </div>
            </div>

            <div>
              <p className="px-3 text-xs font-bold text-gray-400 uppercase tracking-wider mb-2">Categories</p>
              <div className="space-y-1">
                <Link href="/category/women" onClick={() => setIsMenuOpen(false)} className="flex items-center gap-3 px-3 py-2.5 rounded-lg font-medium text-gray-700 hover:bg-gray-100 transition-colors"><svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 10h4.764a2 2 0 011.789 2.894l-3.5 7A2 2 0 0115.263 21h-4.017c-.163 0-.326-.02-.485-.06L7 20m7-10V5a2 2 0 00-2-2h-.095c-.5 0-.905.405-.905.905 0 .714-.211 1.412-.608 2.006L7 11v9m7-10h-2M7 20H5a2 2 0 01-2-2v-6a2 2 0 012-2h2.5"></path></svg>Women's Fashion</Link>
                <Link href="/category/men" onClick={() => setIsMenuOpen(false)} className="flex items-center gap-3 px-3 py-2.5 rounded-lg font-medium text-gray-700 hover:bg-gray-100 transition-colors"><svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"></path></svg>Men's Fashion</Link>
                <Link href="/category/electronics" onClick={() => setIsMenuOpen(false)} className="flex items-center gap-3 px-3 py-2.5 rounded-lg font-medium text-gray-700 hover:bg-gray-100 transition-colors"><svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z"></path></svg>Electronics</Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}