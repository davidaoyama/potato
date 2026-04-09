import './globals.css';
import Link from 'next/link';
import { Home, ListOrdered, Search, Trophy, User } from 'lucide-react';

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      {/* Lock the body strictly to the viewport height to prevent full-page scroll */}
      <body className="bg-gray-100 text-gray-900 font-sans antialiased flex justify-center h-[100dvh] overflow-hidden">
        
        {/* Mobile App Container */}
        <div className="w-full max-w-md bg-white h-full shadow-2xl relative flex flex-col">
          
          {/* Top Header */}
          <header className="flex-shrink-0 bg-white/90 backdrop-blur-md px-4 py-3 text-center z-40">
            <Link href="/" className="text-xl font-extrabold tracking-tight text-[#A68B70]">
              potato
            </Link>
          </header>

          {/* Main Content Area (Scrolls independently) */}
          <main className="flex-1 overflow-y-auto pb-20 relative z-0">
            {children}
          </main>
          
          {/* Bottom Navigation Bar (Fixed to bottom of container) */}
          <nav className="absolute bottom-0 w-full bg-white border-t border-gray-200 px-6 py-4 flex justify-between items-center z-50 pb-safe">
            <Link href="/"><Home className="w-6 h-6 text-gray-400 hover:text-[#A68B70] transition-colors" /></Link>
            <Link href="/lists"><ListOrdered className="w-6 h-6 text-gray-400 hover:text-[#A68B70] transition-colors" /></Link>
            <Link href="/search"><Search className="w-6 h-6 text-gray-400 hover:text-[#A68B70] transition-colors" /></Link>
            <Link href="/leaderboard"><Trophy className="w-6 h-6 text-gray-400 hover:text-[#A68B70] transition-colors" /></Link>
            <Link href="/profile"><User className="w-6 h-6 text-gray-400 hover:text-[#A68B70] transition-colors" /></Link>
          </nav>

        </div>
      </body>
    </html>
  );
}