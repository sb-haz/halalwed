'use client';

import { useState } from 'react';

export default function Home() {
  const [email, setEmail] = useState('');

  return (
    <div className="min-h-screen bg-white">
      {/* Subtle Floating Elements */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-10 w-32 h-32 bg-rose-100/30 rounded-full blur-2xl animate-pulse"></div>
        <div className="absolute bottom-32 right-32 w-40 h-40 bg-blue-100/20 rounded-full blur-2xl animate-pulse" style={{animationDelay: '2s'}}></div>
      </div>

      {/* Header */}
      <header className="fixed top-0 w-full bg-white/90 backdrop-blur-xl border-b border-slate-100 z-50">
        <nav className="max-w-5xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="text-2xl font-bold text-slate-800">HalalWed</div>
          <button className="bg-slate-800 text-white px-6 py-2.5 rounded-full hover:bg-slate-700 transition-all duration-300 font-medium">
            Enter
          </button>
        </nav>
      </header>

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-6">
        <div className="max-w-4xl mx-auto text-center space-y-12">
          <div className="space-y-8">
            <div className="inline-block">
              <span className="bg-slate-50 text-slate-600 px-4 py-2 rounded-full text-sm font-medium border border-slate-200">
                ✨ Something magical is coming
              </span>
            </div>
            
            <h1 className="text-6xl lg:text-7xl font-bold leading-tight text-slate-800">
              Book. Celebrate. Share.
            </h1>
            
            <p className="text-xl text-slate-600 max-w-2xl mx-auto leading-relaxed">
              Where tradition meets innovation. A new way to plan, celebrate, and remember your special day.
            </p>
          </div>

          {/* Feature Preview */}
          <div className="bg-slate-50/50 rounded-3xl p-8 border border-slate-100 max-w-2xl mx-auto">
            <div className="grid grid-cols-2 gap-6">
              <div className="text-center space-y-2">
                <div className="text-3xl">🕌</div>
                <div className="font-semibold text-slate-700">Halal Vendors</div>
              </div>
              <div className="text-center space-y-2">
                <div className="text-3xl">📱</div>
                <div className="font-semibold text-slate-700">QR Experience</div>
              </div>
              <div className="text-center space-y-2">
                <div className="text-3xl">📸</div>
                <div className="font-semibold text-slate-700">Digital Albums</div>
              </div>
              <div className="text-center space-y-2">
                <div className="text-3xl">✨</div>
                <div className="font-semibold text-slate-700">Wedding Magic</div>
              </div>
            </div>
          </div>

          {/* Waitlist */}
          <div className="space-y-6">
            <div className="bg-white border-2 border-slate-200 rounded-2xl p-8 max-w-md mx-auto shadow-sm">
              <div className="space-y-4">
                <div className="text-center space-y-2">
                  <h3 className="text-xl font-bold text-slate-800">Join the Waitlist</h3>
                  <p className="text-slate-600 text-sm">Be first to experience the magic</p>
                </div>
                <input 
                  type="email" 
                  placeholder="your@email.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:border-rose-400 transition-colors"
                />
                <button className="w-full bg-slate-800 text-white py-3 rounded-xl font-semibold hover:bg-slate-700 transition-all duration-300 transform hover:scale-105">
                  Get Early Access ✨
                </button>
              </div>
            </div>
            
            <div className="flex justify-center items-center gap-8 text-sm text-slate-500">
              <span>500+ couples waiting</span>
              <span>•</span>
              <span>Launch early 2025</span>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 px-6 border-t border-slate-100">
        <div className="max-w-4xl mx-auto text-center">
          <div className="flex justify-center space-x-6 text-slate-500 text-sm">
            <a href="#" className="hover:text-slate-700 transition-colors">Privacy</a>
            <a href="#" className="hover:text-slate-700 transition-colors">Terms</a>
            <a href="#" className="hover:text-slate-700 transition-colors">Contact</a>
          </div>
          <div className="text-slate-400 text-xs mt-4">
            © 2025 HalalWed. Made with 💖 for the Muslim community.
          </div>
        </div>
      </footer>
    </div>
  );
}