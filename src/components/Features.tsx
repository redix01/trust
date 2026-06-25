import React from "react";
import * as Icons from "lucide-react";
import { KEY_FEATURES } from "../data";

// Icon resolver helper
function FeatureIcon({ name, className }: { name: string; className?: string }) {
  const IconComponent = (Icons as any)[name];
  if (!IconComponent) return <Icons.Activity className={className} />;
  return <IconComponent className={className} />;
}

export default function Features() {
  return (
    <section id="features" className="py-20 px-4 md:px-8 bg-[#090d16] text-white relative overflow-hidden border-b border-slate-800">
      {/* Background glowing light flares */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-blue-500/5 rounded-full blur-3xl -z-10"></div>

      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="inline-block text-xs font-mono font-bold tracking-widest text-blue-500 uppercase mb-3">
            Why Choose Trust Wallet
          </span>
          <h2 className="font-display font-bold text-3xl sm:text-4xl text-white tracking-tight mb-4">
            Security. Multi-Chain. Simplicity.
          </h2>
          <p className="font-sans text-slate-400 text-sm sm:text-base leading-relaxed">
            Experience the industry-leading self-custody wallet that keeps your assets secure, accessible, and ready for the future of decentralized finance.
          </p>
        </div>

        {/* Features Bento Deck Layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {KEY_FEATURES.map((feature, idx) => (
            <div
              key={feature.id}
              className="bg-slate-900/40 border border-slate-800 hover:border-slate-700/80 rounded-3xl p-6 md:p-8 flex flex-col md:flex-row items-start md:space-x-6 hover:shadow-2xl transition-all duration-300 relative overflow-hidden group"
            >
              {/* Decorative light reflection on card hover */}
              <div className="absolute inset-0 bg-gradient-to-br from-blue-500/10 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition duration-500 -z-10"></div>

              {/* Glowing Icon Frame */}
              <div className="relative mb-5 md:mb-0 flex-shrink-0">
                <div className="absolute -inset-1 bg-gradient-to-r from-blue-500 to-indigo-600 rounded-2xl blur-sm opacity-20 group-hover:opacity-75 transition duration-300"></div>
                <div className="relative w-14 h-14 bg-slate-900 border border-slate-700/60 rounded-2xl flex items-center justify-center text-blue-400 group-hover:text-white transition duration-300">
                  <FeatureIcon name={feature.iconName} className="w-6 h-6" />
                </div>
              </div>

              {/* Feature Content */}
              <div className="flex-1">
                <h3 className="font-display font-bold text-lg md:text-xl text-white mb-2 group-hover:text-blue-400 transition duration-300">
                  {feature.title}
                </h3>
                <p className="font-sans text-sm md:text-base text-slate-400 leading-relaxed">
                  {feature.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
