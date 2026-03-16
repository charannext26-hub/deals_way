import Link from 'next/link';
import ProductGrid from '../../ProductGrid'; 

export default async function CategoryPage({ params }) {
  // 1. URL se category ka naam nikalna (jaise 'men', 'women', 'electronics')
  const resolvedParams = await params;
  const categoryName = resolvedParams.cat.toLowerCase();

  // 2. Database se saari deals lana
  const res = await fetch('https://cb.metrovatech.com/ms_post/api_deals.php?action=latest', {
    cache: 'no-store'
  });
  const json = await res.json();
  const allDeals = json.data || [];

  // 3. 🧠 SMART FILTER: Sirf usi category ki deals dikhana
  // Hum 'includes' use kar rahe hain taaki 'men' search karne par "Men's Fashion" bhi aa jaye
  const categoryDeals = allDeals.filter(deal => 
    deal.category && deal.category.toLowerCase().includes(categoryName)
  );

  // Naam ko sundar banana (men -> Men)
  const displayCategory = categoryName.charAt(0).toUpperCase() + categoryName.slice(1);

  return (
    <main className="min-h-screen bg-[#f0f2f5] p-2 md:p-5 font-sans pb-24">
      <div className="max-w-7xl mx-auto">

        {/* 🌟 CATEGORY HEADER BANNER */}
        <div className="bg-gradient-to-r from-purple-50 to-indigo-50 rounded-2xl p-5 md:p-6 mb-6 shadow-sm border border-purple-100 flex justify-between items-center relative overflow-hidden">
          <div className="z-10">
            <h1 className="text-xl md:text-3xl font-black text-gray-900 tracking-tight flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-full bg-purple-600 flex items-center justify-center text-white text-xs md:text-sm shadow-sm">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A1.994 1.994 0 013 12V7a4 4 0 014-4z"></path></svg>
              </div>
              {displayCategory} Collection
            </h1>
            <p className="text-xs md:text-sm text-gray-600 mt-1.5 font-medium">Found <span className="font-bold text-gray-900">{categoryDeals.length}</span> top trends for you.</p>
          </div>
          
          <Link href="/" className="z-10 px-4 py-2 md:px-5 md:py-2.5 bg-white hover:bg-gray-50 text-gray-800 rounded-xl font-bold transition-all shadow-sm text-xs md:text-sm flex items-center gap-2 border border-gray-200 active:scale-95">
             <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M10 19l-7-7m0 0l7-7m-7 7h18"></path></svg>
             Back
          </Link>
        </div>

        {/* 📦 PRODUCTS DIKHANA */}
        {categoryDeals.length > 0 ? (
          <ProductGrid deals={categoryDeals} categoryFilter={categoryName} />
        ) : (
          <div className="bg-white rounded-2xl p-10 md:p-16 text-center shadow-sm border border-gray-100 mt-4 flex flex-col items-center">
            <div className="bg-gray-50 p-6 rounded-full mb-5">
              <svg className="w-16 h-16 text-gray-300" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4"></path></svg>
            </div>
            <h3 className="text-gray-800 font-bold text-lg md:text-xl mb-2">No items in {displayCategory} yet</h3>
            <p className="text-gray-500 text-sm mt-1 mb-6">We are hunting for the best deals. Check back soon!</p>
            <Link href="/" className="text-blue-600 font-bold hover:underline bg-blue-50 px-6 py-3 rounded-full">
              Explore All Categories
            </Link>
          </div>
        )}

      </div>
    </main>
  );
}