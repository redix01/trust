import React, { useState } from "react";
import { Headphones, Search, Loader2, X, ChevronRight, HelpCircle } from "lucide-react";
import { SearchResult } from "../types";

export default function Hero() {
  const [searchQuery, setSearchQuery] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [searchResult, setSearchResult] = useState<SearchResult | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleSearchSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!searchQuery.trim()) return;

    setIsLoading(true);
    setError(null);
    setSearchResult(null);

    try {
      const response = await fetch("/api/support/search", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ query: searchQuery }),
      });

      if (!response.ok) {
        throw new Error("Search service currently unavailable");
      }

      const data = await response.json();
      if (data.results && data.results.length > 0) {
        setSearchResult(data.results[0]);
      } else {
        throw new Error("No guide generated. Please try again.");
      }
    } catch (err: any) {
      console.error(err);
      setError(err.message || "Something went wrong. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  const handleClearSearch = () => {
    setSearchQuery("");
    setSearchResult(null);
    setError(null);
  };

  return (
    <section
      id="home"
      className="relative overflow-hidden pt-12 pb-20 md:pt-20 md:pb-28 px-4 md:px-8 border-b border-[#1e293b]"
      style={{
        background: "radial-gradient(circle at 50% 0%, #0c152d 0%, #020617 75%)",
      }}
    >
      {/* Visual background accents */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl -z-10 animate-pulse"></div>
      <div className="absolute top-1/3 right-1/4 w-96 h-96 bg-indigo-500/10 rounded-full blur-3xl -z-10 animate-pulse delay-75"></div>

      <div className="max-w-4xl mx-auto text-center flex flex-col items-center">
        {/* Support Badge */}
        <div className="inline-flex items-center space-x-2 bg-blue-950/45 border border-blue-500/20 text-blue-400 text-xs md:text-sm px-4 py-1.5 rounded-full mb-6 font-medium shadow-lg backdrop-blur-sm">
          <Headphones className="w-4 h-4 animate-bounce" />
          <span>24/7 Support Available</span>
        </div>

        {/* Hero Headings */}
        <h1 className="font-display font-bold text-3xl sm:text-4xl md:text-5xl lg:text-6xl text-white tracking-tight leading-tight mb-6 max-w-3xl">
          How Can We Help You <span className="text-blue-500">Today?</span>
        </h1>

        <p className="font-sans text-slate-300 text-sm sm:text-base md:text-lg max-w-2xl mb-8 leading-relaxed">
          Get instant support for your Trust Wallet. Our team is here to assist you with any questions or issues.
        </p>

        {/* Interactive Search Bar */}
        <form onSubmit={handleSearchSubmit} className="w-full max-w-2xl mb-12 relative px-2">
          <div className="relative flex items-center bg-[#090d16]/80 border border-slate-700/60 rounded-2xl p-2 focus-within:border-blue-500 focus-within:ring-2 focus-within:ring-blue-500/20 transition-all duration-300 shadow-xl backdrop-blur-md">
            <div className="pl-3 text-slate-400">
              <HelpCircle className="w-5 h-5" />
            </div>
            <input
              type="text"
              placeholder="Search for help... (e.g., failed transaction, recovery phrase)"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-3 pr-12 py-3 bg-transparent text-white placeholder-slate-500 outline-none text-sm md:text-base"
              disabled={isLoading}
            />
            {searchQuery && (
              <button
                type="button"
                onClick={handleClearSearch}
                className="absolute right-16 p-2 text-slate-400 hover:text-white transition duration-200"
              >
                <X className="w-5 h-5" />
              </button>
            )}
            <button
              type="submit"
              disabled={isLoading || !searchQuery.trim()}
              className="bg-blue-600 hover:bg-blue-500 text-white p-3 rounded-xl shadow-md flex items-center justify-center transition-all duration-200 disabled:opacity-50 disabled:hover:bg-blue-600 cursor-pointer"
            >
              {isLoading ? (
                <Loader2 className="w-5 h-5 animate-spin" />
              ) : (
                <Search className="w-5 h-5" />
              )}
            </button>
          </div>
        </form>

        {/* Interactive Search Result Panel */}
        {(searchResult || error || isLoading) && (
          <div className="w-full max-w-2xl bg-slate-900/50 border border-slate-800 rounded-3xl p-6 mb-12 text-left shadow-2xl backdrop-blur-md animate-fade-in relative">
            <button
              onClick={handleClearSearch}
              className="absolute top-4 right-4 p-2 text-slate-400 hover:text-white bg-slate-800/40 rounded-full transition-all"
              title="Close guide"
            >
              <X className="w-4 h-4" />
            </button>

            {isLoading && (
              <div className="py-12 flex flex-col items-center justify-center space-y-4">
                <Loader2 className="w-8 h-8 text-blue-500 animate-spin" />
                <p className="text-slate-400 text-sm font-mono animate-pulse">
                  Searching support records...
                </p>
              </div>
            )}

            {error && !isLoading && (
              <div className="py-4 text-center">
                <p className="text-red-400 text-sm font-medium">{error}</p>
                <button
                  onClick={handleSearchSubmit}
                  className="mt-3 text-xs text-blue-400 hover:text-blue-300 underline"
                >
                  Try Again
                </button>
              </div>
            )}

            {searchResult && !isLoading && (
              <div>
                <span className="inline-block text-[10px] font-mono tracking-wider font-semibold uppercase bg-blue-500/10 text-blue-400 border border-blue-500/20 px-2.5 py-1 rounded-full mb-3">
                  Support Guide
                </span>
                <h3 className="font-display font-bold text-xl md:text-2xl text-white mb-2">
                  {searchResult.title}
                </h3>
                <p className="font-sans text-sm md:text-base text-slate-300 mb-6 leading-relaxed border-b border-slate-800 pb-4">
                  {searchResult.description}
                </p>

                {searchResult.steps && searchResult.steps.length > 0 && (
                  <div>
                    <h4 className="text-xs font-mono font-semibold uppercase text-slate-400 tracking-wider mb-3">
                      Recommended Steps:
                    </h4>
                    <div className="space-y-3.5">
                      {searchResult.steps.map((step, idx) => (
                        <div key={idx} className="flex items-start space-x-3 group">
                          <div className="flex-shrink-0 w-6 h-6 rounded-full bg-blue-500/10 text-blue-400 border border-blue-500/20 flex items-center justify-center font-mono text-xs font-bold mt-0.5 group-hover:bg-blue-500 group-hover:text-white group-hover:border-blue-500 transition-all duration-300">
                            {idx + 1}
                          </div>
                          <p className="font-sans text-slate-300 text-sm md:text-base leading-relaxed">
                            {step}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
                <div className="mt-8 pt-4 border-t border-slate-800/60 flex items-center justify-between flex-wrap gap-4">
                  <p className="text-xs text-slate-500">
                    Was this guide helpful?
                  </p>
                  <div className="flex space-x-2">
                    <button className="text-xs bg-slate-800 hover:bg-slate-700 text-slate-300 px-3 py-1.5 rounded-lg transition">
                      👍 Yes
                    </button>
                    <button className="text-xs bg-slate-800 hover:bg-slate-700 text-slate-300 px-3 py-1.5 rounded-lg transition">
                      👎 No
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>
        )}

        {/* Statistics Block */}
        <div className="w-full max-w-3xl grid grid-cols-3 gap-4 md:gap-8 pt-6 border-t border-slate-800/50 mt-4">
          <div className="text-center">
            <p className="font-display font-bold text-2xl sm:text-3xl md:text-4xl text-white tracking-tight mb-1">
              60M+
            </p>
            <p className="font-sans text-[11px] sm:text-xs md:text-sm text-slate-400 uppercase tracking-wider font-medium">
              Users Worldwide
            </p>
          </div>
          <div className="text-center border-x border-slate-800/60 px-2">
            <p className="font-display font-bold text-2xl sm:text-3xl md:text-4xl text-white tracking-tight mb-1">
              4.5M+
            </p>
            <p className="font-sans text-[11px] sm:text-xs md:text-sm text-slate-400 uppercase tracking-wider font-medium">
              Reviews
            </p>
          </div>
          <div className="text-center">
            <p className="font-display font-bold text-2xl sm:text-3xl md:text-4xl text-white tracking-tight mb-1 text-emerald-400">
              99.9%
            </p>
            <p className="font-sans text-[11px] sm:text-xs md:text-sm text-slate-400 uppercase tracking-wider font-medium">
              Uptime
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
