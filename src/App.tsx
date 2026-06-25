/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import Header from "./components/Header";
import Hero from "./components/Hero";
import QuickSupport from "./components/QuickSupport";
import Features from "./components/Features";
import Footer from "./components/Footer";

export default function App() {
  return (
    <div className="min-h-screen bg-[#020617] text-white flex flex-col relative selection:bg-blue-500/30">
      {/* Navigation Header */}
      <Header />

      {/* Main Content Area */}
      <main className="flex-grow">
        {/* Hero Banner with Interactive Search & Trust Statistics */}
        <Hero />

        {/* Quick Support Topic Selection Grid */}
        <QuickSupport />

        {/* Highlighted Features Section */}
        <Features />
      </main>

      {/* Footer with Newsletter signup & Social links */}
      <Footer />
    </div>
  );
}
