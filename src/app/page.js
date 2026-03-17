import ProductGrid from './ProductGrid';

export default async function Home() {
  // API se latest deals lana (Server Side par)
 const res = await fetch('https://cb.metrovatech.com/ms_post/api_deals.php?action=latest', {
    cache: 'no-store',
    headers: {
      'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/122.0.0.0 Safari/537.36',
      'Accept': 'application/json'
    }
  });
  const json = await res.json();
  const deals = json.data || [];

  return (
    <main className="min-h-screen bg-[#f0f2f5] p-2 md:p-5 font-sans pb-24">
      <div className="max-w-7xl mx-auto">
        
        {/* SEO Hidden H1 (Google ko batane ke liye ki site kis baare mein hai) */}
        <h1 className="sr-only">Metrova Deals - Today's Top Loot Offers & Coupons</h1>

        {/* Aapka Naya Masterpiece UI Yahan Chalega */}
        <ProductGrid deals={deals} />

      </div>
    </main>
  );
}