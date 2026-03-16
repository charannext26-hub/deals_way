import Link from 'next/link';
import ProductGrid from '../../ProductGrid'; // 2 step bahar se grid la rahe hain

export default async function StorePage({ params }) {
  // 1. URL se brand ka naam nikalna (jaise 'meesho' ya 'shopsy')
  const resolvedParams = await params;
  const brandName = resolvedParams.brand.toLowerCase();

  // 2. Database se saari deals lana
  const res = await fetch('https://cb.metrovatech.com/ms_post/api_deals.php?action=latest', {
    cache: 'no-store'
  });
  const json = await res.json();
  const allDeals = json.data || [];

  // 3. 🧠 SMART FILTER: Sirf usi brand ki deals dikhana jo user ne select ki hai
  const storeDeals = allDeals.filter(deal => 
    deal.brand && deal.brand.toLowerCase() === brandName
  );

  // Naam ko sundar banana (meesho -> Meesho)
  const displayBrandName = brandName.charAt(0).toUpperCase() + brandName.slice(1);

  return (
    <main className="min-h-screen bg-[#f0f2f5] p-2 md:p-5 font-sans pb-24">
      <div className="max-w-7xl mx-auto">

        {/* 🌟 STORE HEADER BANNER (Colour automatically change hoga) */}
        <div className={`rounded-2xl p-5 md:p-6 mb-6 shadow-sm border border-gray-100 flex justify-between items-center relative overflow-hidden ${brandName === 'meesho' ? 'bg-pink-50 border-pink-100' : brandName === 'shopsy' ? 'bg-blue-50 border-blue-100' : 'bg-white'}`}>
          <div className="z-10">
            <h1 className="text-xl md:text-3xl font-black text-gray-900 tracking-tight flex items-center gap-2.5">
              {/* Dynamic Logo Badge */}
              <div className={`w-8 h-8 rounded-full flex items-center justify-center text-white text-xs md:text-sm shadow-sm ${brandName === 'meesho' ? 'bg-[#f43397]' : brandName === 'shopsy' ? 'bg-[#2874f0]' : 'bg-gray-900'}`}>
                {displayBrandName.charAt(0)}
              </div>
              {displayBrandName} Deals
            </h1>
            <p className="text-xs md:text-sm text-gray-600 mt-1.5 font-medium">Found <span className="font-bold text-gray-900">{storeDeals.length}</span> active offers for you.</p>
          </div>
          
          <Link href="/" className="z-10 px-4 py-2 md:px-5 md:py-2.5 bg-white hover:bg-gray-50 text-gray-800 rounded-xl font-bold transition-all shadow-sm text-xs md:text-sm flex items-center gap-2 border border-gray-200 active:scale-95">
             <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M10 19l-7-7m0 0l7-7m-7 7h18"></path></svg>
             Back
          </Link>
        </div>

        {/* 📦 PRODUCTS DIKHANA (Aapka Master Grid use ho raha hai) */}
        {storeDeals.length > 0 ? (
        <ProductGrid deals={storeDeals} storeFilter={brandName} />
        ) : (
          <div className="bg-white rounded-2xl p-10 md:p-16 text-center shadow-sm border border-gray-100 mt-4 flex flex-col items-center">
            <div className="bg-gray-50 p-6 rounded-full mb-5">
              <svg className="w-16 h-16 text-gray-300" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4"></path></svg>
            </div>
            <h3 className="text-gray-800 font-bold text-lg md:text-xl mb-2">No deals found for {displayBrandName}</h3>
            <p className="text-gray-500 text-sm mt-1 mb-6">Looks like all the loot is gone. Check back later!</p>
            <Link href="/" className="text-blue-600 font-bold hover:underline bg-blue-50 px-6 py-3 rounded-full">
              Explore Other Deals
            </Link>
          </div>
        )}

      </div>
    </main>
  );
}