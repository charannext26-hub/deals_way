import Link from 'next/link';

export default function PrivacyPolicy() {
  return (
    <main className="min-h-screen bg-[#f0f2f5] p-4 md:p-8 font-sans pb-24">
      <div className="max-w-4xl mx-auto bg-white rounded-2xl shadow-sm border border-gray-100 p-6 md:p-10 mt-4">
        
        <h1 className="text-2xl md:text-4xl font-black text-gray-900 mb-6">Privacy Policy</h1>
        
        <div className="prose prose-sm md:prose-base text-gray-600 leading-relaxed">
          <p>Welcome to Metrova! Your privacy is critically important to us.</p>
          <p>
            Yahan par aap apna Privacy Policy ka lamba text daal sakte ho. Aap internet se koi bhi free "Privacy Policy Generator" use karke apne site ka text generate karke yahan paste kar sakte hain.
          </p>
          <br/>
          <p>Last updated: {new Date().toLocaleDateString()}</p>
        </div>

        <div className="mt-10 pt-6 border-t border-gray-100">
          <Link href="/" className="text-blue-600 font-bold hover:underline">
            ← Back to Home
          </Link>
        </div>
        
      </div>
    </main>
  );
}