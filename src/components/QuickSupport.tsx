import React, { useState } from "react";
import * as Icons from "lucide-react";
import { SUPPORT_TOPICS } from "../data";
import { SupportTopic } from "../types";

// Dynamic icon mapper helper
function TopicIcon({ name, className }: { name: string; className?: string }) {
  const IconComponent = (Icons as any)[name];
  if (!IconComponent) return <Icons.HelpCircle className={className} />;
  return <IconComponent className={className} />;
}

export default function QuickSupport() {
  const [selectedTopic, setSelectedTopic] = useState<SupportTopic | null>(null);
  const [aiQuestion, setAiQuestion] = useState("");
  const [aiReply, setAiReply] = useState("");
  const [isAiLoading, setIsAiLoading] = useState(false);
  const [aiError, setAiError] = useState<string | null>(null);

  const handleTopicClick = (topic: SupportTopic) => {
    setSelectedTopic(topic);
    setAiQuestion("");
    setAiReply("");
    setAiError(null);
  };

  const handleAskAI = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!aiQuestion.trim() || !selectedTopic) return;

    setIsAiLoading(true);
    setAiError(null);
    setAiReply("");

    try {
      const prompt = `Under the topic of "${selectedTopic.title}" (${selectedTopic.longDescription}), a user asks: "${aiQuestion}". Help them resolve this specific issue step-by-step.`;
      
      const response = await fetch("/api/support/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message: prompt,
          history: [] // Let it generate a single rich guide response
        })
      });

      if (!response.ok) {
        throw new Error("Our AI assistant is temporarily busy. Please try again.");
      }

      const data = await response.json();
      setAiReply(data.text);
    } catch (err: any) {
      console.error(err);
      setAiError(err.message || "Something went wrong.");
    } finally {
      setIsAiLoading(false);
    }
  };

  return (
    <section id="support" className="py-20 px-4 md:px-8 bg-white text-slate-900 border-b border-slate-200">
      <div className="max-w-6xl mx-auto">
        {/* Section Headers */}
        <div className="text-center mb-12">
          <h2 className="font-display font-bold text-3xl sm:text-4xl text-slate-900 tracking-tight mb-2">
            Quick Support
          </h2>
          <p className="font-sans text-slate-500 text-sm sm:text-base font-medium">
            Select a topic to get started
          </p>
        </div>

        {/* Support Grid - High-fidelity layout mimicking the screenshot */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {SUPPORT_TOPICS.map((topic) => (
            <div
              key={topic.id}
              onClick={() => handleTopicClick(topic)}
              className="bg-slate-50 hover:bg-slate-100 border border-slate-200/60 rounded-2xl p-6 flex flex-col items-center text-center cursor-pointer hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 relative group"
            >
              {/* Blue rounded square container from screenshot */}
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-blue-600 to-indigo-700 flex items-center justify-center mb-5 shadow-lg shadow-blue-500/20 group-hover:scale-110 transition duration-300">
                <TopicIcon name={topic.iconName} className="w-7 h-7 text-white" />
              </div>

              <h3 className="font-display font-bold text-lg text-slate-900 mb-1">
                {topic.title}
              </h3>
              <p className="font-sans text-sm text-slate-500 font-medium">
                {topic.description}
              </p>

              {/* Action indicator */}
              <span className="mt-4 text-xs font-semibold text-blue-600 group-hover:text-blue-500 flex items-center space-x-1">
                <span>View Steps</span>
                <Icons.ArrowRight className="w-3.5 h-3.5 transform group-hover:translate-x-1 transition duration-200" />
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Modal / Dialog showing steps & interactive AI support */}
      {selectedTopic && (
        <div className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div
            className="bg-white rounded-3xl w-full max-w-2xl max-h-[90vh] overflow-y-auto shadow-2xl border border-slate-100 text-slate-900 animate-fade-in relative flex flex-col"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header */}
            <div className="p-6 border-b border-slate-100 sticky top-0 bg-white z-10 flex items-center justify-between">
              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 rounded-xl bg-blue-500/10 text-blue-600 flex items-center justify-center">
                  <TopicIcon name={selectedTopic.iconName} className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-display font-bold text-xl text-slate-900">
                    {selectedTopic.title}
                  </h3>
                  <p className="text-xs font-mono text-slate-500 uppercase tracking-wider font-semibold">
                    Support Guides
                  </p>
                </div>
              </div>
              <button
                onClick={() => setSelectedTopic(null)}
                className="p-2 text-slate-400 hover:text-slate-600 bg-slate-100 hover:bg-slate-200 rounded-full transition-all"
              >
                <Icons.X className="w-5 h-5" />
              </button>
            </div>

            {/* Content Area */}
            <div className="p-6 flex-1 space-y-6">
              <div>
                <h4 className="font-display font-bold text-slate-800 text-base mb-2">
                  Troubleshooting Guide
                </h4>
                <p className="text-sm text-slate-600 mb-4 leading-relaxed">
                  {selectedTopic.longDescription}
                </p>

                {/* Steps */}
                <div className="space-y-3.5">
                  {selectedTopic.steps.map((step, idx) => (
                    <div key={idx} className="flex items-start space-x-3 bg-slate-50/80 border border-slate-100 p-3.5 rounded-xl">
                      <span className="flex-shrink-0 w-6 h-6 rounded-full bg-blue-600 text-white font-mono text-xs font-bold flex items-center justify-center shadow-md">
                        {idx + 1}
                      </span>
                      <p className="font-sans text-sm text-slate-700 leading-relaxed font-medium">
                        {step}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Interactive Topic AI Assistant */}
              <div className="border-t border-slate-100 pt-6">
                <div className="bg-slate-50 border border-slate-100 rounded-2xl p-4 md:p-5">
                  <div className="flex items-center space-x-2.5 mb-3.5">
                    <Icons.Sparkles className="w-5 h-5 text-blue-600 animate-pulse" />
                    <h5 className="font-display font-bold text-sm text-slate-800">
                      Still Need Help? Ask Our AI Assistant
                    </h5>
                  </div>

                  <form onSubmit={handleAskAI} className="flex items-center space-x-2">
                    <input
                      type="text"
                      placeholder={`Ask about ${selectedTopic.title.toLowerCase()}...`}
                      value={aiQuestion}
                      onChange={(e) => setAiQuestion(e.target.value)}
                      disabled={isAiLoading}
                      className="flex-1 px-4 py-2.5 bg-white border border-slate-200 rounded-xl text-sm outline-none focus:border-blue-500 transition"
                    />
                    <button
                      type="submit"
                      disabled={isAiLoading || !aiQuestion.trim()}
                      className="bg-blue-600 hover:bg-blue-500 text-white px-4 py-2.5 rounded-xl font-medium text-sm flex items-center space-x-1 shadow-md transition disabled:opacity-50 cursor-pointer"
                    >
                      {isAiLoading ? (
                        <Icons.Loader2 className="w-4 h-4 animate-spin" />
                      ) : (
                        <span>Ask</span>
                      )}
                    </button>
                  </form>

                  {/* AI Reply container */}
                  {(aiReply || isAiLoading || aiError) && (
                    <div className="mt-4 bg-white border border-slate-100 rounded-xl p-4 shadow-sm animate-fade-in text-sm leading-relaxed max-h-48 overflow-y-auto">
                      {isAiLoading && (
                        <div className="flex items-center space-x-2 text-slate-400 py-2">
                          <Icons.Loader2 className="w-4 h-4 animate-spin text-blue-500" />
                          <span className="font-mono text-xs">AI is writing solution...</span>
                        </div>
                      )}
                      {aiError && (
                        <p className="text-red-500 font-medium">{aiError}</p>
                      )}
                      {aiReply && (
                        <div className="text-slate-700 whitespace-pre-wrap font-sans text-xs md:text-sm">
                          {aiReply}
                        </div>
                      )}
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* Footer */}
            <div className="p-4 border-t border-slate-100 flex justify-end sticky bottom-0 bg-white">
              <button
                onClick={() => setSelectedTopic(null)}
                className="bg-slate-100 hover:bg-slate-200 text-slate-700 px-5 py-2 rounded-xl text-sm font-semibold transition"
              >
                Close Guide
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
