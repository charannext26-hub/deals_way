"use client";

import { useState, useEffect } from 'react';
import Link from 'next/link';

// 🚀 NAYA: yahan 'categoryFilter' ko bhi add kar diya gaya hai
export default function ProductGrid({ deals: initialDeals, storeFilter, searchFilter, categoryFilter }) {
  const [viewMode, setViewMode] = useState('grid'); 
  const [activeFilter, setActiveFilter] = useState('latest');
  const [showTopBtn, setShowTopBtn] = useState(false);

  // 🚀 LOAD MORE STATES
  const [allDeals, setAllDeals] = useState(initialDeals || []);
  const [page, setPage] = useState(1);
  const [isLoading, setIsLoading] = useState(false);
  const [hasMore, setHasMore] = useState(true);

  // 🖼️ BANNER IMAGES ARRAY (Slider ke liye)
  const bannerImages = [
    "https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?q=80&w=1200&auto=format&fit=crop", 
    "https://images.unsplash.com/photo-1607082349566-187342175e2f?q=80&w=1200&auto=format&fit=crop", 
    "https://images.unsplash.com/photo-1483985988355-763728e1935b?q=80&w=1200&auto=format&fit=crop"  
  ];
  const [currentSlide, setCurrentSlide] = useState(0);

  // 👆 SWIPE LOGIC STATES
  const [touchStart, setTouchStart] = useState(0);
  const [touchEnd, setTouchEnd] = useState(0);

  // 🌟 SLIDER AUTO-PLAY LOGIC (Slide animation)
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % bannerImages.length);
    }, 3500); 
    return () => clearInterval(timer);
  }, [bannerImages.length]);

  // 👋 SWIPE HANDLERS
  const handleTouchStart = (e) => setTouchStart(e.targetTouches[0].clientX);
  const handleTouchMove = (e) => setTouchEnd(e.targetTouches[0].clientX);
  const handleTouchEnd = () => {
    if (!touchStart || !touchEnd) return;
    const distance = touchStart - touchEnd;
    const isLeftSwipe = distance > 50;
    const isRightSwipe = distance < -50;
    
    if (isLeftSwipe) setCurrentSlide((prev) => (prev + 1) % bannerImages.length);
    if (isRightSwipe) setCurrentSlide((prev) => (prev === 0 ? bannerImages.length - 1 : prev - 1));
    
    setTouchStart(0);
    setTouchEnd(0);
  };

  // 🌟 SCROLL EVENT (For Back to Top button)
  useEffect(() => {
    const handleScroll = () => {
      setShowTopBtn(window.scrollY > 400);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // 🕒 1. FIXED REAL-TIME CALCULATION LOGIC
  const getTimeAgo = (dateString) => {
    if (!dateString) return "Just now";
    const safeDateString = dateString.replace(' ', 'T');
    const dealDate = new Date(safeDateString);
    const now = new Date();
    
    if (isNaN(dealDate.getTime())) return "Just now"; 
    
    let diffInSeconds = Math.floor((now - dealDate) / 1000);
    if (diffInSeconds < 0) diffInSeconds = 0; 

    if (diffInSeconds < 60) return "Just now";
    if (diffInSeconds < 3600) return `${Math.floor(diffInSeconds / 60)}m ago`;
    if (diffInSeconds < 86400) return `${Math.floor(diffInSeconds / 3600)}h ago`;
    return `${Math.floor(diffInSeconds / 86400)}d ago`;
  };

  // ⬇️ 2. LOAD MORE LOGIC
  const loadMoreDeals = async () => {
    if (isLoading || !hasMore) return;
    setIsLoading(true);
    
    try {
      const nextPage = page + 1;
      const res = await fetch(`https://cb.metrovatech.com/ms_post/api_deals.php?action=latest&page=${nextPage}`);
      const json = await res.json();
      
      if (json.data && json.data.length > 0) {
        setAllDeals([...allDeals, ...json.data]); 
        setPage(nextPage);
      } else {
        setHasMore(false); 
      }
    } catch (error) {
      console.error("Error loading more deals:", error);
    }
    
    setIsLoading(false);
  };

  // 🧠 3. THE MASTER FILTER (Future-Proofed for Search, Stores, and ANY Categories)
  const filteredDeals = allDeals.filter((deal) => {
    // 1. Store Filter
    if (storeFilter && deal.brand?.toLowerCase() !== storeFilter.toLowerCase()) return false;
    
    // 2. Search Filter
    if (searchFilter) {
      const keyword = searchFilter.toLowerCase();
      const titleMatch = deal.title?.toLowerCase().includes(keyword);
      const brandMatch = deal.brand?.toLowerCase().includes(keyword);
      const catMatch = deal.category?.toLowerCase().includes(keyword);
      if (!titleMatch && !brandMatch && !catMatch) return false;
    }

    // 🚀 3. CATEGORY FILTER (Koi bhi future category catch karega)
    if (categoryFilter && !deal.category?.toLowerCase().includes(categoryFilter.toLowerCase())) return false;

    // 4. Tab Filter (Under 99)
    if (activeFilter === 'under99') {
      const priceNum = parseInt(deal.price.replace(/[^0-9]/g, ''));
      return priceNum < 100;
    }
    return true;
  });

  // 🏷️ DYNAMIC TITLE
  const renderTitle = () => {
    if (activeFilter === 'latest') {
      return (
        <div className="flex items-center gap-3">
          <span className="flex items-center gap-1.5 bg-red-50 text-red-600 px-3 py-1.5 rounded-md border border-red-100 shadow-sm transition-transform hover:scale-105 cursor-default">
            <span className="relative flex h-3 w-3">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-3 w-3 bg-red-600"></span>
            </span>
            <span className="font-black text-[13px] md:text-sm tracking-widest uppercase">Live</span>
          </span>
          <button onClick={() => window.location.reload()} className="p-1.5 bg-white text-gray-500 hover:text-blue-600 border border-gray-200 rounded-full hover:bg-blue-50 transition-all duration-300 shadow-sm active:rotate-180 flex items-center justify-center" title="Refresh Latest Deals">
            <svg className="w-4 h-4 md:w-5 md:h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"></path></svg>
          </button>
        </div>
      );
    }
    if (activeFilter === 'hot') {
      return (
        <span className="flex items-center gap-2 text-red-600">
          <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor"><path fillRule="evenodd" d="M14.615 1.595a.75.75 0 01.359.852L12.982 9.75h7.268a.75.75 0 01.548 1.262l-10.5 11.25a.75.75 0 01-1.272-.71l1.992-7.302H3.75a.75.75 0 01-.548-1.262l10.5-11.25a.75.75 0 01.913-.143z" clipRule="evenodd" /></svg>
          Super Hot Deals
        </span>
      );
    }
    if (activeFilter === 'under99') {
      return (
        <span className="flex items-center gap-2 text-green-600">
          <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor"><path fillRule="evenodd" d="M7.5 6v.75H5.513c-.96 0-1.764.724-1.865 1.679l-1.263 12A1.875 1.875 0 004.25 22.5h15.5a1.875 1.875 0 001.865-2.071l-1.263-12a1.875 1.875 0 00-1.865-1.679H16.5V6a4.5 4.5 0 10-9 0zM12 3a3 3 0 00-3 3v.75h6V6a3 3 0 00-3-3zm-3 8.25a3 3 0 106 0v-.75a.75.75 0 011.5 0v.75a4.5 4.5 0 11-9 0v-.75a.75.75 0 011.5 0v.75z" clipRule="evenodd" /></svg>
          Loot Under ₹99
        </span>
      );
    }
  };

  // 🎨 FUTURE PROOF STORE COLORS FUNCTION
  const getBrandColor = (brandName) => {
    if (!brandName) return '#111'; // Default Black
    const name = brandName.toLowerCase();
    if (name === 'meesho') return '#f43397'; // Pink
    if (name === 'shopsy') return '#2874f0'; // Blue
    if (name === 'amazon') return '#ff9900'; // Amazon Orange
    if (name === 'flipkart') return '#0456c8'; // Flipkart Blue
    return '#111'; // Default for any unknown future store
  };

  return (
    <div className="mt-2 flex flex-col min-h-screen pb-6">
      
      {/* 🚀 1. CLEAN & SWIPEABLE BANNER CAROUSEL */}
      <div className="mb-6">
        <div 
          className="relative w-full h-36 md:h-56 rounded-2xl overflow-hidden border border-gray-200 bg-gray-50"
          onTouchStart={handleTouchStart}
          onTouchMove={handleTouchMove}
          onTouchEnd={handleTouchEnd}
        >
          <div 
            className="flex w-full h-full transition-transform duration-500 ease-out"
            style={{ transform: `translateX(-${currentSlide * 100}%)` }}
          >
            {bannerImages.map((img, idx) => (
              <div key={idx} className="w-full h-full flex-shrink-0">
                <img src={img} alt={`Banner ${idx + 1}`} className="w-full h-full object-cover" />
              </div>
            ))}
          </div>
        </div>

        {/* Small Navigation Dots */}
        <div className="flex justify-center gap-1.5 mt-2.5">
          {bannerImages.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setCurrentSlide(idx)}
              className={`h-1.5 rounded-full transition-all duration-300 ${idx === currentSlide ? 'w-4 bg-blue-600' : 'w-1.5 bg-gray-300 hover:bg-gray-400'}`}
              title={`Go to slide ${idx + 1}`}
            />
          ))}
        </div>
      </div>

      {/* 🔥 2. FILTER BUTTONS */}
      <div className="flex gap-2.5 mb-6 overflow-x-auto pb-2 scrollbar-hide px-1">
        <button onClick={() => setActiveFilter('latest')} className={`px-5 py-2 rounded-full text-xs md:text-sm font-bold whitespace-nowrap shadow-sm transition-all duration-200 active:scale-95 flex items-center gap-1.5 ${activeFilter === 'latest' ? 'bg-gray-900 text-white shadow-md' : 'bg-white border border-gray-200 text-gray-600 hover:bg-gray-50'}`}>
          <svg className={`w-4 h-4 ${activeFilter === 'latest' ? 'text-orange-400' : 'text-gray-400'}`} viewBox="0 0 24 24" fill="currentColor"><path d="M11.644 1.59a.75.75 0 01.656-.431 9.008 9.008 0 012.392.051.75.75 0 01.394 1.16c-1.552 1.726-2.44 3.993-2.44 6.36 0 1.25.328 2.46.941 3.528.114.198.243.39.387.575.215.275.452.535.709.775.228.21.472.4.73.575a.75.75 0 01.318.895 8.983 8.983 0 01-1.353 2.081.75.75 0 01-1.297-.477c.18-1.531-.226-3.076-1.124-4.225a.75.75 0 00-1.144-.09 6.002 6.002 0 00-1.896 4.606.75.75 0 01-1.115.65 8.974 8.974 0 01-2.934-2.88.75.75 0 01.12-1.042c.866-.69 1.44-1.72 1.52-2.846a.75.75 0 00-1.282-.607 6.002 6.002 0 00-1.297 3.011.75.75 0 01-1.46-.226A8.995 8.995 0 019.26 3.23a.75.75 0 01.996.11A6.003 6.003 0 0011.644 1.59z" /></svg>
          Latest Deals
        </button>
        <button onClick={() => setActiveFilter('hot')} className={`px-5 py-2 rounded-full text-xs md:text-sm font-bold whitespace-nowrap shadow-sm transition-all duration-200 active:scale-95 flex items-center gap-1.5 ${activeFilter === 'hot' ? 'bg-red-50 text-red-600 border border-red-200 shadow-md' : 'bg-white border border-gray-200 text-gray-600 hover:bg-gray-50'}`}>
          <svg className={`w-4 h-4 ${activeFilter === 'hot' ? 'text-red-500' : 'text-gray-400'}`} viewBox="0 0 24 24" fill="currentColor"><path fillRule="evenodd" d="M14.615 1.595a.75.75 0 01.359.852L12.982 9.75h7.268a.75.75 0 01.548 1.262l-10.5 11.25a.75.75 0 01-1.272-.71l1.992-7.302H3.75a.75.75 0 01-.548-1.262l10.5-11.25a.75.75 0 01.913-.143z" clipRule="evenodd" /></svg>
          Hot Deals
        </button>
        <button onClick={() => setActiveFilter('under99')} className={`px-5 py-2 rounded-full text-xs md:text-sm font-bold whitespace-nowrap shadow-sm transition-all duration-200 active:scale-95 flex items-center gap-1.5 ${activeFilter === 'under99' ? 'bg-green-50 text-green-700 border border-green-200 shadow-md' : 'bg-white border border-gray-200 text-gray-600 hover:bg-gray-50'}`}>
          <svg className={`w-4 h-4 ${activeFilter === 'under99' ? 'text-green-600' : 'text-gray-400'}`} viewBox="0 0 24 24" fill="currentColor"><path fillRule="evenodd" d="M7.5 6v.75H5.513c-.96 0-1.764.724-1.865 1.679l-1.263 12A1.875 1.875 0 004.25 22.5h15.5a1.875 1.875 0 001.865-2.071l-1.263-12a1.875 1.875 0 00-1.865-1.679H16.5V6a4.5 4.5 0 10-9 0zM12 3a3 3 0 00-3 3v.75h6V6a3 3 0 00-3-3zm-3 8.25a3 3 0 106 0v-.75a.75.75 0 011.5 0v.75a4.5 4.5 0 11-9 0v-.75a.75.75 0 011.5 0v.75z" clipRule="evenodd" /></svg>
          Under ₹99
        </button>
      </div>

      {/* 🎚️ 3. TITLE & VIEW TOGGLES */}
      <div className="flex justify-between items-center mb-4 px-1">
        <h2 className="text-base md:text-xl font-extrabold text-gray-800 tracking-tight transition-all duration-300">
          {renderTitle()}
        </h2>
        
        <div className="flex bg-gray-200/80 rounded-lg p-1 shadow-inner backdrop-blur-sm">
          <button onClick={() => setViewMode('grid')} className={`px-3 py-1.5 text-[11px] md:text-xs font-bold rounded-md transition-all duration-200 active:scale-95 flex items-center gap-1 ${viewMode === 'grid' ? 'bg-white shadow text-black' : 'text-gray-500 hover:text-gray-700'}`}>
            <svg fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-3.5 h-3.5"><path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6A2.25 2.25 0 016 3.75h2.25A2.25 2.25 0 0110.5 6v2.25a2.25 2.25 0 01-2.25 2.25H6a2.25 2.25 0 01-2.25-2.25V6zM3.75 15.75A2.25 2.25 0 016 13.5h2.25a2.25 2.25 0 012.25 2.25V18a2.25 2.25 0 01-2.25 2.25H6A2.25 2.25 0 013.75 18v-2.25zM13.5 6a2.25 2.25 0 012.25-2.25H18A2.25 2.25 0 0120.25 6v2.25A2.25 2.25 0 0118 10.5h-2.25a2.25 2.25 0 01-2.25-2.25V6zM13.5 15.75a2.25 2.25 0 012.25-2.25H18a2.25 2.25 0 012.25 2.25V18A2.25 2.25 0 0113.5 18v-2.25z" /></svg>
            Grid
          </button>
          <button onClick={() => setViewMode('flat')} className={`px-3 py-1.5 text-[11px] md:text-xs font-bold rounded-md transition-all duration-200 active:scale-95 flex items-center gap-1 ${viewMode === 'flat' ? 'bg-white shadow text-black' : 'text-gray-500 hover:text-gray-700'}`}>
            <svg fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-3.5 h-3.5"><path strokeLinecap="round" strokeLinejoin="round" d="M8.25 6.75h12M8.25 12h12m-12 5.25h12M3.75 6.75h.007v.008H3.75V6.75zm.375 0a.375.375 0 11-.75 0 .375.375 0 01.75 0zM3.75 12h.007v.008H3.75V12zm.375 0a.375.375 0 11-.75 0 .375.375 0 01.75 0zm-.375 5.25h.007v.008H3.75v-.008zm.375 0a.375.375 0 11-.75 0 .375.375 0 01.75 0z" /></svg>
            Flat
          </button>
        </div>
      </div>

      {/* 📦 4. PRODUCTS LOOP (PERFECT FIXED LAYOUT) */}
      {filteredDeals.length > 0 ? (
        <>
          <div className={viewMode === 'grid' ? "grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-3 md:gap-4" : "flex flex-col gap-3"}>
            {filteredDeals.map((deal, index) => (
              <Link href={`/deal/${deal.seo_slug}`} key={deal.id || index} className={`bg-white rounded-xl shadow-[0_2px_8px_-4px_rgba(0,0,0,0.1)] hover:shadow-xl hover:-translate-y-1 active:scale-[0.98] border border-gray-100/80 overflow-hidden relative transition-all duration-300 flex ${viewMode === 'flat' ? 'flex-row items-center h-28 md:h-36' : 'flex-col'}`}>
                
                <div className={`relative bg-white flex items-center justify-center p-2 ${viewMode === 'flat' ? 'w-[40%] h-full border-r border-gray-50' : 'w-full h-32 md:h-40 border-b border-gray-50'}`}>
                  <img src={deal.full_image_url} alt={deal.title} className="max-h-full max-w-full object-contain mix-blend-multiply drop-shadow-sm transition-transform duration-500 hover:scale-110" />
                </div>
                
                <div className={`p-3 flex flex-col flex-grow ${viewMode === 'flat' ? 'w-[60%] h-full py-2' : ''}`}>
                  
                  {/* TITLE AREA */}
                  <h2 className="text-xs md:text-sm font-semibold text-gray-800 line-clamp-2 leading-tight mb-2">
                    {deal.title}
                  </h2>
                  
                  {/* 🔒 FIXED BOTTOM LAYOUT */}
                  <div className="mt-auto flex flex-col gap-2.5 pt-2.5 border-t border-gray-50">
                    
                    {/* Top Row of Bottom Section: Brand Badge & Time */}
                    <div className="flex items-center gap-2">
                      {/* 🎨 FUTURE PROOF BRAND COLOR BADGE */}
                      <span 
                        className="text-[10px] md:text-xs font-bold px-2 py-0.5 rounded text-white shadow-sm tracking-wide" 
                        style={{backgroundColor: getBrandColor(deal.brand)}}
                      >
                        {deal.brand || 'Store'}
                      </span>
                      
                      <span className="text-[10px] md:text-xs text-gray-400 font-semibold flex items-center gap-1">
                        <svg fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor" className="w-3.5 h-3.5"><path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                        {getTimeAgo(deal.added_on)}
                      </span>
                    </div>

                    {/* Bottom Row of Bottom Section: Price & Get Deal Button */}
                    <div className="flex items-center justify-between">
                      <p className="text-green-600 font-black text-lg md:text-xl tracking-tight leading-none">{deal.price}</p>
                      <span className="bg-gray-900 text-white text-[10px] md:text-xs font-bold px-3.5 py-1.5 rounded-lg hover:bg-black transition-all shadow-sm active:scale-95">
                        Get Deal
                      </span>
                    </div>

                  </div>
                </div>

              </Link>
            ))}
          </div>

          {/* 🚀 LOAD MORE BUTTON */}
          {hasMore && activeFilter === 'latest' && (
            <div className="flex justify-center mt-8 mb-4">
              <button onClick={loadMoreDeals} disabled={isLoading} className={`bg-white border-2 border-blue-600 text-blue-600 font-bold py-2.5 px-8 rounded-full shadow-sm hover:bg-blue-50 transition-all flex items-center gap-2 ${isLoading ? 'opacity-70 cursor-not-allowed' : 'hover:-translate-y-1'}`}>
                {isLoading ? (
                  <>
                    <svg className="animate-spin h-5 w-5 text-blue-600" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path></svg>
                    Loading Deals...
                  </>
                ) : (
                  <>Load More Deals</>
                )}
              </button>
            </div>
          )}
        </>
      ) : (
        // Empty State
        <div className="bg-white rounded-xl p-10 text-center shadow-sm border border-gray-100 mt-4">
          <svg fill="none" viewBox="0 0 24 24" strokeWidth={1} stroke="currentColor" className="w-20 h-20 text-gray-300 mx-auto mb-4">
            <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 15.75l-2.489-2.489m0 0a3.375 3.375 0 10-4.773-4.773 3.375 3.375 0 004.774 4.774zM21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          <h3 className="text-gray-800 font-bold text-lg">No deals found!</h3>
          <p className="text-gray-500 text-sm mt-1">Try checking another category or come back later.</p>
        </div>
      )}

      {/* 🚀 BACK TO TOP BUTTON */}
      {showTopBtn && (
        <button onClick={scrollToTop} className="fixed bottom-24 right-4 md:bottom-28 md:right-8 z-40 bg-gray-900 text-white p-3 rounded-full shadow-2xl transition-all duration-300 hover:-translate-y-2 hover:bg-black border-2 border-white focus:outline-none animate-bounce" title="Go to Top">
          <svg fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor" className="w-5 h-5 md:w-6 md:h-6"><path strokeLinecap="round" strokeLinejoin="round" d="M4.5 10.5L12 3m0 0l7.5 7.5M12 3v18" /></svg>
        </button>
      )}

    </div>
  );
}