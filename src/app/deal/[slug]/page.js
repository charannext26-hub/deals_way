"use client";

import { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { useParams } from 'next/navigation';

export default function DealPage() {
  const params = useParams();
  const slug = params?.slug;

  const [deal, setDeal] = useState(null);
  const [allDeals, setAllDeals] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showSticky, setShowSticky] = useState(false);
  const buyButtonRef = useRef(null);

  // 🚀 1. SUPER FAST DATA FETCHING LOGIC (Checks up to 5 Pages for older deals)
  useEffect(() => {
    if (!slug) return;
    const fetchDeal = async () => {
      try {
        const pageRequests = [1, 2, 3, 4, 5].map(p => 
            fetch(`https://cb.metrovatech.com/ms_post/api_deals.php?action=latest&page=${p}`, { cache: 'no-store' }).then(res => res.json())
        );
        const pagesData = await Promise.all(pageRequests);
        let allFetchedDeals = [];
        pagesData.forEach(json => {
            if(json.data && json.data.length > 0) {
                allFetchedDeals = [...allFetchedDeals, ...json.data];
            }
        });

        const found = allFetchedDeals.find(d => d.seo_slug === slug);
        setAllDeals(allFetchedDeals);
        setDeal(found);
        setLoading(false);
      } catch(e) {
        console.error(e);
        setLoading(false);
      }
    };
    fetchDeal();
  }, [slug]);

  // 🚀 2. STICKY BUTTON SCROLL LOGIC
  useEffect(() => {
    const handleScroll = () => {
      if (buyButtonRef.current) {
        const rect = buyButtonRef.current.getBoundingClientRect();
        setShowSticky(rect.bottom < 0);
      } else {
        setShowSticky(window.scrollY > 600);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // ⏳ LOADING STATE
  if (loading) {
    return <div className="min-h-screen flex items-center justify-center bg-[#f0f2f5]"><div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div></div>;
  }

  // ❌ 404 NOT FOUND STATE
  if (!deal) {
    return (
      <div className="min-h-screen bg-[#f0f2f5] flex items-center justify-center p-4">
        <div className="bg-white p-10 rounded-2xl shadow-sm text-center max-w-md">
          <h1 className="text-2xl font-black text-gray-800 mb-2">Deal Expired! 😢</h1>
          <p className="text-gray-500 mb-6">This loot deal is no longer available or the link is broken.</p>
          <Link href="/" className="px-6 py-3 bg-blue-600 text-white rounded-xl font-bold hover:bg-blue-700 transition-all">Go Back Home</Link>
        </div>
      </div>
    );
  }

  // ==========================================
  // 🧠 DERIVED VARIABLES & LOGIC
  // ==========================================

  // Time Logic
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

  // Brand Info
  const brandName = deal.brand ? deal.brand.toLowerCase() : '';
  const brandColor = brandName === 'meesho' ? '#f43397' : brandName === 'shopsy' ? '#2874f0' : brandName === 'amazon' ? '#ff9900' : brandName === 'flipkart' ? '#0456c8' : '#111';

  // 🔗 MULTI-LINK LOGIC (Extract all links from message)
  const urlRegex = /(https?:\/\/[^\s]+)/g;
  const extractedLinks = deal.final_message ? deal.final_message.match(urlRegex) || [] : [];
  const mainBuyLink = extractedLinks.length > 0 ? extractedLinks[0] : '#';
  const similarLinks = extractedLinks.length > 1 ? extractedLinks.slice(1) : [];

  // 🚀 1. SHARE LINKS (Ye error 'shareLinks is not defined' ko theek karega)
  const currentUrl = typeof window !== 'undefined' ? window.location.href : `https://deals.metrovatech.com/deal/${slug}`; 
  const whatsappShare = `https://api.whatsapp.com/send?text=🔥 *LOOT DEAL* 🔥%0A${deal?.title || ''}%0A%0A*Price:* ${deal?.price || ''}%0A*Link:* ${currentUrl}`;
  const telegramShare = `https://t.me/share/url?url=${currentUrl}&text=🔥 LOOT DEAL: ${deal?.title || ''} at ${deal?.price || ''}!`;
  
  const shareLinks = {
    whatsapp: whatsappShare,
    telegram: telegramShare
  };

  // 🚀 2. SAFE SHARE FUNCTION (Ye Mobile me 'writeText' wale error ko theek karega)
  const handleShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: deal?.title || 'Loot Deal',
          text: `🔥 Grab this Loot Deal: ${deal?.title} at just ${deal?.price}!\n\n`,
          url: currentUrl,
        });
      } catch (error) {
        console.log('Share cancelled', error);
      }
    } else {
      // Mobile ya HTTP browser ke liye safe copy method
      try {
        const textArea = document.createElement("textarea");
        textArea.value = currentUrl;
        document.body.appendChild(textArea);
        textArea.select();
        document.execCommand('copy');
        document.body.removeChild(textArea);
        alert("Link copied to clipboard!");
      } catch (err) {
        console.error('Failed to copy', err);
      }
    }
  };

  // 🧠 SEO SCHEMA & DESCRIPTION
  const numericPrice = deal.price ? deal.price.replace(/[^0-9]/g, '') : '0'; 
  const seoDescription = `Looking for the absolute best discount on the ${deal.brand || 'top brand'} ${deal.category || 'deal'}? Metrova brings you this incredible loot deal exclusively from ${deal.brand || 'our trusted store'}. Currently listed in the ${deal.category || 'Trending'} section, this product is available at an unbelievable price of only ${deal.price}. Price drops like this don't last long, so secure yours now before it's gone!\n\nWe are constantly tracking the market to bring you the best deals. This ${deal.title} is one of the top picks right now. Ensure you follow the steps mentioned below to claim it successfully. Happy Shopping!`;

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    "name": deal.title,
    "image": deal.full_image_url,
    "description": seoDescription,
    "brand": { "@type": "Brand", "name": deal.brand || "Store" },
    "offers": {
      "@type": "Offer",
      "url": currentUrl,
      "priceCurrency": "INR",
      "price": numericPrice,
      "availability": "https://schema.org/InStock",
      "itemCondition": "https://schema.org/NewCondition"
    }
  };

  return (
    <main className="min-h-screen bg-[#f0f2f5] pb-24 font-sans relative">
      
      {/* Google SEO Schema */}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      {/* 🚀 1. BREADCRUMBS (Chota text on top) */}
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-4xl mx-auto px-4 py-2.5 flex items-center gap-1.5 text-[11px] md:text-xs text-gray-500 font-medium overflow-x-auto scrollbar-hide whitespace-nowrap">
          <Link href="/" className="hover:text-blue-600 transition-colors">Home</Link>
          <span className="text-gray-300">›</span>
          <Link href={`/store/${brandName}`} className="hover:text-blue-600 transition-colors capitalize">{deal.brand || 'Store'}</Link>
          <span className="text-gray-300">›</span>
          <span className="text-blue-600 font-semibold">{deal.category || 'Deals'}</span>
          <span className="text-gray-300">›</span>
          <span className="text-gray-800 truncate max-w-[150px] md:max-w-xs">{deal.title}</span>
        </div>
      </div>

      <div className="max-w-4xl mx-auto p-3 md:p-5 mt-2">
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden flex flex-col md:flex-row items-stretch">
          
          {/* 🚀 2. LEFT SIDE: Image + Single Share Button Overlay */}
          <div className="w-full md:w-5/12 bg-white p-6 flex items-center justify-center border-b md:border-b-0 md:border-r border-gray-100 relative min-h-[300px] overflow-hidden">
            <img src={deal.full_image_url} alt={deal.title} className="max-h-72 md:max-h-80 w-auto object-contain transition-transform duration-500 hover:scale-105 z-10" />
            
            {/* Single Share Overlay */}
            <button onClick={handleShare} className="absolute bottom-4 right-4 z-20 p-2.5 bg-white/90 backdrop-blur-sm rounded-full shadow-md border border-gray-200 hover:scale-110 active:scale-95 text-blue-600 transition-transform">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.368 2.684 3 3 0 00-5.368-2.684z"></path></svg>
            </button>
          </div>

          {/* 🚀 3. RIGHT SIDE: DETAILS (Fixed Layout) */}
          <div className="w-full md:w-7/12 p-5 flex flex-col h-full border-t md:border-t-0 border-gray-100">
            
            {/* Top: Time & Category */}
            <div className="flex items-center gap-2 mb-3 text-[11px] md:text-xs font-semibold text-gray-500">
              <span className="flex items-center gap-1">
                <svg className="w-3.5 h-3.5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
                Verified {getTimeAgo(deal.added_on)}
              </span>
              <span className="text-gray-300">•</span>
              <span className="text-gray-600 bg-gray-100 px-2 py-0.5 rounded">{deal.category || 'Trending'}</span>
            </div>

            {/* Middle: Title */}
            <h1 className="text-lg md:text-xl font-extrabold text-gray-900 leading-snug mb-5 flex-grow">
              {deal.title}
            </h1>

            {/* Bottom: Main Action Box (Price + Primary Buy + Similar Deals) */}
            <div className="mt-auto bg-[#f8f9fa] p-4 rounded-xl border border-gray-100 shadow-inner flex flex-col">
                
                {/* Top of Box: Price & Main Buy Button */}
                <div className="flex flex-row items-end justify-between gap-3">
                    {/* Left: Price Area */}
                    <div className="flex flex-col">
                        <span className="text-[10px] md:text-[11px] font-bold text-red-500 uppercase tracking-widest mb-1.5 animate-pulse w-max">Limited Time Deal</span>
                        <p className="text-3xl md:text-4xl font-black text-green-600 tracking-tight leading-none">{deal.price}</p>
                    </div>

                    {/* Right: Brand Badge & Buy Button */}
                    <div className="flex flex-col items-center md:items-end min-w-[130px]">
                        <span className="text-[10px] md:text-[11px] font-bold px-3 py-1 rounded text-white shadow-sm tracking-widest uppercase mb-2 text-center" style={{backgroundColor: brandColor}}>
                            {deal.brand || 'STORE'}
                        </span>
                        <a href={mainBuyLink} target="_blank" rel="noopener noreferrer" style={{backgroundColor: brandColor}} className="w-full text-white px-5 py-3 rounded-lg font-black text-sm shadow-[0_4px_14px_rgba(0,0,0,0.15)] transition-all active:scale-95 flex items-center justify-center gap-2 group relative overflow-hidden">
                            BUY NOW
                            <span className="group-hover:translate-x-1 transition-transform duration-200">
                                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M14 5l7 7m0 0l-7 7m7-7H3"></path></svg>
                            </span>
                        </a>
                    </div>
                </div>

                {/* Bottom of Box: Similar Deals (Only if multiple links exist) */}
                {similarLinks.length > 0 && (
                    <div className="mt-4 pt-4 border-t border-gray-200/60">
                        <h3 className="font-bold text-gray-700 text-xs mb-2.5 flex items-center gap-1.5">
                            <svg className="w-3.5 h-3.5 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M13.5 10.5V6a2.25 2.25 0 00-2.25-2.25H4.5A2.25 2.25 0 002.25 6v10.5A2.25 2.25 0 004.5 18.75h6.75a2.25 2.25 0 002.25-2.25v-1.5m-3-12h7.5A2.25 2.25 0 0121.75 6v10.5A2.25 2.25 0 0119.5 18.75h-7.5M10.5 10.5l-3 3.75h9m0 0l-3.75 3" /></svg>
                            Similar Deal Option
                        </h3>
                        <div className="flex flex-col gap-2">
                            {similarLinks.map((link, index) => (
                                <a key={index} href={link} target="_blank" rel="noopener noreferrer" className="flex items-center justify-between p-2.5 bg-white hover:bg-gray-50 border border-gray-200 rounded-lg text-xs font-semibold text-gray-600 transition-colors group shadow-sm">
                                    <span className="flex items-center gap-2">
                                        <span className="w-5 h-5 rounded bg-gray-100 flex items-center justify-center text-[10px] text-gray-500 group-hover:text-blue-600 transition-colors">#{(index + 2)}</span>
                                        Buy Link {index + 2}
                                    </span>
                                    <svg className="w-3.5 h-3.5 text-gray-400 group-hover:text-blue-500 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M9 5l7 7-7 7"></path></svg>
                                </a>
                            ))}
                        </div>
                    </div>
                )}
            </div>

          </div>
        </div>

        {/* 🚀 4. HOW TO GET THIS DEAL */}
        <div className="bg-white rounded-2xl p-5 md:p-6 border border-gray-100 mt-5 shadow-sm">
          <h3 className="font-bold text-gray-800 text-lg mb-4 flex items-center gap-2">
            <svg className="w-6 h-6 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
            How to Grab this Offer?
          </h3>
          <div className="grid grid-cols-1 gap-4">
              {[
                  `Click on the BUY NOW button above to visit ${deal.brand || 'the store'}.`,
                  'Add the product to your shopping cart.',
                  'Login or Sign Up using your Mobile Number or Email.',
                  'Enter your delivery address and complete checkout!'
              ].map((step, index) => (
                  <div key={index} className="flex items-start gap-3">
                      <div className="w-7 h-7 rounded-full bg-green-50 text-green-600 flex items-center justify-center flex-shrink-0 text-sm font-bold border border-green-100">{index + 1}</div>
                      <p className="text-sm md:text-base text-gray-600 font-medium pt-0.5">{step}</p>
                  </div>
              ))}
          </div>
        </div>

        {/* 🚀 5. MEESHO SPECIFIC GUIDE */}
        {brandName === 'meesho' && (
            <div className="bg-pink-50/50 rounded-2xl p-5 md:p-6 border border-pink-100 mt-5 shadow-sm">
                <h3 className="font-bold text-pink-900 mb-4 flex items-center gap-2 text-lg">
                    <span className="text-2xl">🛍️</span>
                    Meesho Special Tips
                </h3>
                <ul className="space-y-3">
                    <li className="flex items-start gap-3 text-sm text-gray-700 bg-white p-4 rounded-xl border border-pink-50 shadow-sm">
                        <span className="text-xl mt-0.5">👀</span>
                        <div><b className="text-gray-900">Out of Stock Issue:</b> Open your Meesho App and check the "Recently Viewed" section. The product is usually available there to buy!</div>
                    </li>
                    <li className="flex items-start gap-3 text-sm text-gray-700 bg-white p-4 rounded-xl border border-pink-50 shadow-sm">
                        <span className="text-xl mt-0.5">📍</span>
                        <div><b className="text-gray-900">Pincode Offer:</b> Enter your delivery Pincode on the product page. The price often drops further. Complete your full address during checkout.</div>
                    </li>
                    <li className="flex items-start gap-3 text-sm text-gray-700 bg-white p-4 rounded-xl border border-pink-50 shadow-sm">
                        <span className="text-xl mt-0.5">🔄</span>
                        <div><b className="text-gray-900">Wrong Link?</b> Sometimes the first click goes to the homepage. Just come back here and click <b className="text-pink-600">Buy Now</b> again to reach the exact product.</div>
                    </li>
                </ul>
            </div>
        )}

        {/* 🚀 7. PROGRAMMATIC SEO DESCRIPTION */}
        <div className="bg-white rounded-2xl p-5 md:p-6 border border-gray-100 mt-5 shadow-sm">
          <h3 className="font-bold text-gray-800 mb-4 flex items-center gap-2 text-lg">
            <svg className="w-5 h-5 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
            Product Details
          </h3>
          <div className="text-sm md:text-[15px] text-gray-600 leading-relaxed text-justify space-y-3">
              <p>{seoDescription}</p>
              <p>We are constantly tracking the market to bring you the best deals. This <strong className="text-gray-800">{deal.title}</strong> is one of the top picks right now. Ensure you follow the steps mentioned above to claim it successfully. Happy Shopping!</p>
          </div>
        </div>

        {/* 🚀 7. GLOBAL WARNING NOTE */}
        <div className="bg-red-50 p-4 rounded-xl border border-red-100 flex items-start gap-3 mt-5 shadow-sm">
            <svg className="w-6 h-6 text-red-500 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"></path></svg>
            <p className="text-[11px] md:text-sm text-red-800 leading-relaxed">
                <b>Price & Stock Disclaimer:</b> Prices on e-commerce platforms can change or items can go out of stock within minutes. Please verify the final price on the store's checkout page. Our platform provides informational updates and does not fetch real-time live inventory. Do not rely solely on the price mentioned here.
            </p>
        </div>

        {/* 🚀 8. TRENDING DEALS (Other Deals) */}
        <div className="mt-10 mb-6">
            <h2 className="text-lg md:text-xl font-extrabold text-gray-900 tracking-tight mb-4 px-1">More Trending Loots</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-3 md:gap-4">
                {allDeals.filter(d => d.id !== deal.id).slice(0, 10).map((d, index) => (
                    <Link href={`/deal/${d.seo_slug}`} key={index} className="bg-white rounded-xl shadow-[0_2px_8px_-4px_rgba(0,0,0,0.1)] hover:-translate-y-1 active:scale-[0.98] border border-gray-100 overflow-hidden flex flex-col transition-all group">
                        <div className="relative bg-white flex items-center justify-center p-2 w-full h-32 border-b border-gray-50 overflow-hidden">
                            <img src={d.full_image_url} alt={d.title} className="max-h-full max-w-full object-contain mix-blend-multiply transition-transform duration-500 group-hover:scale-110" />
                        </div>
                        <div className="p-3 flex flex-col flex-grow">
                            <h2 className="text-xs font-semibold text-gray-800 line-clamp-2 leading-tight mb-2">{d.title}</h2>
                            <div className="mt-auto flex items-center justify-between pt-2 border-t border-gray-50">
                                <p className="text-green-600 font-black text-sm">{d.price}</p>
                                <span className="text-[9px] font-bold px-1.5 py-0.5 rounded text-white shadow-sm" style={{backgroundColor: d.brand === 'Meesho' ? '#f43397' : d.brand === 'Shopsy' ? '#2874f0' : '#111'}}>
                                    {d.brand || 'Store'}
                                </span>
                            </div>
                        </div>
                    </Link>
                ))}
            </div>
        </div>

      </div>
    </main>
  );
}