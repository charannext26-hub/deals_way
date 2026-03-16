import Link from 'next/link';
import ProductGrid from '../ProductGrid'; // Aapka banaya hua premium grid import kar rahe hain

export default async function SearchPage({ searchParams }) {
  // 1. URL se search keyword nikalna (jaise ?q=watch)
  const resolvedParams = await searchParams;
  const query = resolvedParams.q || '';

  // 2. Database se saari deals lana
  const res = await fetch('https://cb.metrovatech.com/ms_post/api_deals.php?action=latest', {
    cache: 'no-store'
  });
  const json = await res.json();
  const allDeals = json.data || [];

  // 3. 🧠 SMART FILTER LOGIC (Keyword se match karna)
  const searchResults = allDeals.filter(deal => {
    const keyword = query.toLowerCase();
    const titleMatch = deal.title?.toLowerCase().includes(keyword);
    const brandMatch = deal.brand?.toLowerCase().includes(keyword);
    const categoryMatch = deal.category?.toLowerCase().includes(keyword);
    
    // Agar keyword Title, Brand, ya Category kahin bhi mile, toh show karo
    return titleMatch || brandMatch || categoryMatch;
  });

  return (
    <main className="min-h-screen bg-[#f0f2f5] p-2 md:p-5 font-sans pb-24">
      <div className="max-w-7xl mx-auto">

        {/* 🌟 SEARCH RESULTS HEADER BANNER */}
        <div className="bg-white rounded-2xl p-5 md:p-6 mb-6 shadow-sm border border-gray-100 flex flex-col md:flex-row justify-between items-start md:items-center gap-4 relative overflow-hidden">
          {/* Background Design */}
          <div className="absolute -right-10 -top-10 text-blue-50 opacity-50">
            <svg className="w-40 h-40" fill="currentColor" viewBox="0 0 24 24"><path d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path></svg>
          </div>

          <div className="z-10">
            <h1 className="text-lg md:text-2xl font-black text-gray-800 tracking-tight">
              Search Results for <span className="text-blue-600 bg-blue-50 px-2.5 py-0.5 rounded-lg border border-blue-100">"{query}"</span>
            </h1>
            <p className="text-xs md:text-sm text-gray-500 mt-1.5 font-medium">We found <span className="font-bold text-gray-900">{searchResults.length}</span> amazing deals for you.</p>
          </div>
          
          <Link href="/" className="z-10 px-5 py-2.5 bg-gray-50 hover:bg-gray-100 text-gray-800 rounded-xl font-bold transition-all shadow-sm text-xs md:text-sm flex items-center gap-2 border border-gray-200 active:scale-95">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M10 19l-7-7m0 0l7-7m-7 7h18"></path></svg>
            Back to Home
          </Link>
        </div>

        {/* 📦 PRODUCTS DIKHANA (Ya phir No Results Dikhana) */}
        {searchResults.length > 0 ? (
          <ProductGrid deals={searchResults} searchFilter={query} />
        ) : (
          <div className="bg-white rounded-2xl p-10 md:p-16 text-center shadow-sm border border-gray-100 mt-4 flex flex-col items-center">
            <div className="bg-gray-50 p-6 rounded-full mb-5">
              <svg className="w-16 h-16 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path></svg>
            </div>
            <h3 className="text-gray-800 font-black text-xl md:text-2xl mb-2">Oops! No deals found for "{query}"</h3>
            <p className="text-gray-500 text-sm md:text-base mb-8 max-w-md">Try checking your spelling or use a different keyword like <span className="font-bold text-gray-700">"Watch"</span>, <span className="font-bold text-gray-700">"Shoes"</span>, or <span className="font-bold text-gray-700">"Kurti"</span>.</p>
            <Link href="/" className="px-8 py-3.5 bg-gray-900 hover:bg-black text-white rounded-xl font-bold transition-all shadow-[0_8px_20px_rgba(0,0,0,0.15)] hover:-translate-y-1 active:scale-95">
              Explore All Deals
            </Link>
          </div>
        )}

      </div>
    </main>
  );
}