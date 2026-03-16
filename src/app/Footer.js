import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="bg-green-100 border-t border-gray-200 mt-auto">
      <div className="max-w-7xl mx-auto px-4 py-8 md:py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          
          {/* 🌟 1. Brand & About Section */}
          <div className="col-span-1 md:col-span-2">
            <Link href="/" className="text-2xl font-black tracking-tighter text-transparent bg-clip-text bg-gradient-to-r from-blue-600 via-indigo-500 to-purple-600 flex items-center gap-1 mb-4">
              <svg className="w-7 h-7 text-blue-600" fill="currentColor" viewBox="0 0 24 24"><path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"></path></svg>
            Deals Way
            </Link>
            <p className="text-gray-500 text-sm leading-relaxed mb-4 max-w-sm">
              Your ultimate destination for the best loot deals, discounts, and offers from top e-commerce stores like Amazon, Flipkart, Meesho, and Shopsy. We hunt so you can save!
            </p>
          </div>

          {/* 🔗 2. Quick Links */}
          <div>
            <h3 className="font-bold text-gray-900 mb-4">Quick Links</h3>
            <ul className="space-y-2 text-sm text-gray-600 font-medium">
              <li><Link href="/" className="hover:text-blue-600 transition-colors">Home</Link></li>
              <li><Link href="/store/meesho" className="hover:text-[#f43397] transition-colors">Meesho Deals</Link></li>
              <li><Link href="/store/shopsy" className="hover:text-[#2874f0] transition-colors">Shopsy Deals</Link></li>
              <li><Link href="/category/fashion" className="hover:text-blue-600 transition-colors">Fashion Loots</Link></li>
            </ul>
          </div>
{/* ⚖️ 3. Legal & Info */}
          <div>
            <h3 className="font-bold text-gray-900 mb-4">Legal</h3>
            <ul className="space-y-2 text-sm text-gray-600 font-medium">
              {/* 🚀 Yahan href="#" ko change karke asli page ke links daal diye hain */}
              <li><Link href="/privacy-policy" className="hover:text-blue-600 transition-colors">Privacy Policy</Link></li>
              <li><Link href="/terms" className="hover:text-blue-600 transition-colors">Terms & Conditions</Link></li>
              <li><Link href="/disclaimer" className="hover:text-blue-600 transition-colors">Disclaimer</Link></li>
              <li><Link href="/contact" className="hover:text-blue-600 transition-colors">Contact Us</Link></li>
            </ul>
          </div>

        </div>

        {/* ⬇️ 4. Bottom Copyright & Disclosure */}
        <div className="border-t border-gray-200 mt-4 pt-3 flex flex-col md:flex-row items-center justify-between gap-4 pb-6 md:pb-0">
          <p className="text-xs text-gray-400 text-center md:text-left font-medium">
            © {new Date().getFullYear()} DealWeb.in All rights reserved.
          </p>
          <p className="text-[10px] text-gray-400 text-center md:text-right max-w-lg leading-relaxed">
            <strong>Affiliate Disclosure:</strong> We may earn a commission when you buy through links on our site. Prices and product availability are subject to change without notice.
          </p>
        </div>
      </div>
    </footer>
  );
}