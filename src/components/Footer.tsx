import React, { useState } from "react";
import { Twitter, Send, MessageSquare, Github, Youtube, Shield, CheckCircle2, AlertCircle, Loader2 } from "lucide-react";

export default function Footer() {
  const [email, setEmail] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [status, setStatus] = useState<{ type: "success" | "error"; message: string } | null>(null);

  const handleSubscribe = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !email.includes("@")) {
      setStatus({ type: "error", message: "Please enter a valid email address." });
      return;
    }

    setIsLoading(true);
    setStatus(null);

    try {
      const response = await fetch("/api/support/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Failed to subscribe.");
      }

      setStatus({ type: "success", message: data.message });
      setEmail("");
    } catch (err: any) {
      console.error(err);
      setStatus({ type: "error", message: err.message || "Newsletter service is temporarily down." });
    } finally {
      setIsLoading(false);
    }
  };

  const handleSmoothScroll = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <footer id="newsletter" className="bg-[#030712] text-slate-400 pt-16 pb-12 border-t border-slate-900 px-4 md:px-8">
      <div className="max-w-6xl mx-auto">
        
        {/* Top Segment: Brand & Newsletter */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 pb-12 border-b border-slate-900">
          
          {/* Brand Presentation */}
          <div className="flex flex-col space-y-4 max-w-md">
            <a href="#home" onClick={(e) => handleSmoothScroll(e, "#home")} className="flex items-center space-x-3 group w-fit">
              <div className="relative w-9 h-9 flex items-center justify-center">
                <img
                  src="https://avatars.githubusercontent.com/u/32179889?s=200&v=4"
                  alt="Trust Wallet Logo"
                  className="w-8 h-8 object-contain"
                  referrerPolicy="no-referrer"
                />
              </div>
              <span className="font-display font-bold text-xl tracking-tight text-white">
                Trust<span className="text-blue-500">Wallet</span>
              </span>
            </a>
            <p className="font-sans text-sm leading-relaxed text-slate-400">
              The most trusted & secure decentralized multi-coin wallet. Store, send, receive, and swap digital assets securely on your local device.
            </p>
            
            {/* Social Icons Stack */}
            <div className="flex items-center space-x-3 pt-2">
              <a
                href="https://twitter.com"
                target="_blank"
                rel="noreferrer"
                className="w-10 h-10 rounded-xl bg-slate-900 border border-slate-800 flex items-center justify-center text-slate-400 hover:text-white hover:border-blue-500 hover:bg-blue-500/5 transition-all duration-300"
                title="Twitter / X"
              >
                <Twitter className="w-4 h-4" />
              </a>
              <a
                href="https://telegram.org"
                target="_blank"
                rel="noreferrer"
                className="w-10 h-10 rounded-xl bg-slate-900 border border-slate-800 flex items-center justify-center text-slate-400 hover:text-white hover:border-sky-500 hover:bg-sky-500/5 transition-all duration-300"
                title="Telegram Support"
              >
                <Send className="w-4 h-4" />
              </a>
              <a
                href="https://discord.com"
                target="_blank"
                rel="noreferrer"
                className="w-10 h-10 rounded-xl bg-slate-900 border border-slate-800 flex items-center justify-center text-slate-400 hover:text-white hover:border-indigo-500 hover:bg-indigo-500/5 transition-all duration-300"
                title="Discord Community"
              >
                <MessageSquare className="w-4 h-4" />
              </a>
              <a
                href="https://github.com"
                target="_blank"
                rel="noreferrer"
                className="w-10 h-10 rounded-xl bg-slate-900 border border-slate-800 flex items-center justify-center text-slate-400 hover:text-white hover:border-purple-500 hover:bg-purple-500/5 transition-all duration-300"
                title="GitHub Repository"
              >
                <Github className="w-4 h-4" />
              </a>
              <a
                href="https://youtube.com"
                target="_blank"
                rel="noreferrer"
                className="w-10 h-10 rounded-xl bg-slate-900 border border-slate-800 flex items-center justify-center text-slate-400 hover:text-white hover:border-red-500 hover:bg-red-500/5 transition-all duration-300"
                title="YouTube Guides"
              >
                <Youtube className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Newsletter Form */}
          <div className="flex flex-col space-y-4 max-w-md lg:ml-auto w-full">
            <h4 className="font-display font-bold text-lg text-white">
              Stay Secure & Updated
            </h4>
            <p className="font-sans text-xs sm:text-sm text-slate-400">
              Subscribe to our security bulletin and newsletter for the latest app updates, wallet safety alerts, and Web3 insights.
            </p>

            <form onSubmit={handleSubscribe} className="space-y-3">
              <div className="flex flex-col sm:flex-row gap-2">
                <input
                  type="email"
                  placeholder="Enter your security email..."
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  disabled={isLoading}
                  className="bg-slate-900 border border-slate-800 rounded-xl px-4 py-3 text-sm text-white placeholder-slate-500 outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500/25 flex-1 transition duration-200"
                  required
                />
                <button
                  type="submit"
                  disabled={isLoading || !email.trim()}
                  className="bg-blue-600 hover:bg-blue-500 text-white font-medium text-sm px-6 py-3 rounded-xl shadow-lg hover:shadow-blue-500/20 active:scale-95 transition-all duration-200 flex items-center justify-center space-x-2 disabled:opacity-50 cursor-pointer"
                >
                  {isLoading ? (
                    <Loader2 className="w-4 h-4 animate-spin" />
                  ) : (
                    <span>Subscribe</span>
                  )}
                </button>
              </div>

              {status && (
                <div
                  className={`flex items-start space-x-2 p-3 rounded-xl border text-xs animate-fade-in ${
                    status.type === "success"
                      ? "bg-emerald-950/20 border-emerald-500/20 text-emerald-400"
                      : "bg-red-950/20 border-red-500/20 text-red-400"
                  }`}
                >
                  {status.type === "success" ? (
                    <CheckCircle2 className="w-4 h-4 flex-shrink-0 mt-0.5" />
                  ) : (
                    <AlertCircle className="w-4 h-4 flex-shrink-0 mt-0.5" />
                  )}
                  <p className="leading-relaxed">{status.message}</p>
                </div>
              )}
            </form>
          </div>
        </div>

        {/* Bottom Segment: Quick Links & Credits */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 py-12 text-sm border-b border-slate-900">
          
          {/* Column 1 */}
          <div className="flex flex-col space-y-3">
            <h5 className="font-display font-bold text-white text-xs uppercase tracking-wider">
              Guides
            </h5>
            <a href="#support" onClick={(e) => handleSmoothScroll(e, "#support")} className="hover:text-white transition">Wallet Recovery</a>
            <a href="#support" onClick={(e) => handleSmoothScroll(e, "#support")} className="hover:text-white transition">Transaction Speed</a>
            <a href="#support" onClick={(e) => handleSmoothScroll(e, "#support")} className="hover:text-white transition">DApp Connection</a>
            <a href="#support" onClick={(e) => handleSmoothScroll(e, "#support")} className="hover:text-white transition">Token Swaps</a>
          </div>

          {/* Column 2 */}
          <div className="flex flex-col space-y-3">
            <h5 className="font-display font-bold text-white text-xs uppercase tracking-wider">
              Safety
            </h5>
            <a href="#support" onClick={(e) => handleSmoothScroll(e, "#support")} className="hover:text-white transition">Passphrase Storage</a>
            <a href="#support" onClick={(e) => handleSmoothScroll(e, "#support")} className="hover:text-white transition">Scam Prevention</a>
            <a href="#support" onClick={(e) => handleSmoothScroll(e, "#support")} className="hover:text-white transition">Hardware Wallets</a>
            <a href="#support" onClick={(e) => handleSmoothScroll(e, "#support")} className="hover:text-white transition">Security Audits</a>
          </div>

          {/* Column 3 */}
          <div className="flex flex-col space-y-3">
            <h5 className="font-display font-bold text-white text-xs uppercase tracking-wider">
              Features
            </h5>
            <a href="#features" onClick={(e) => handleSmoothScroll(e, "#features")} className="hover:text-white transition">Multi-Chain support</a>
            <a href="#features" onClick={(e) => handleSmoothScroll(e, "#features")} className="hover:text-white transition">Decentralized exchange</a>
            <a href="#features" onClick={(e) => handleSmoothScroll(e, "#features")} className="hover:text-white transition">DApp browser</a>
            <a href="#features" onClick={(e) => handleSmoothScroll(e, "#features")} className="hover:text-white transition">Earn Staking</a>
          </div>

          {/* Column 4 */}
          <div className="flex flex-col space-y-3">
            <h5 className="font-display font-bold text-white text-xs uppercase tracking-wider">
              Legal
            </h5>
            <a href="#newsletter" className="hover:text-white transition">Terms of Service</a>
            <a href="#newsletter" className="hover:text-white transition">Privacy Policy</a>
            <a href="#newsletter" className="hover:text-white transition">Risk Disclaimer</a>
            <a href="#newsletter" className="hover:text-white transition">Developer API</a>
          </div>
        </div>

        {/* Disclaimer & Copyright */}
        <div className="pt-8 flex flex-col md:flex-row items-center justify-between text-xs text-slate-500 gap-4">
          <p className="max-w-md text-center md:text-left leading-relaxed">
            <strong className="text-slate-400">Security Note:</strong> Trust Wallet Support will NEVER request your recovery phrase, passcode, or private keys. If anyone asks for these, they are trying to steal your funds. Report scams immediately.
          </p>
          <p className="text-center md:text-right font-mono">
            &copy; {new Date().getFullYear()} Trust Wallet Help Center.
          </p>
        </div>

      </div>
    </footer>
  );
}
