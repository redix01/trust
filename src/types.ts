export interface Message {
  id: string;
  role: "user" | "model" | "system";
  content: string;
  timestamp: Date;
}

export interface SupportTopic {
  id: string;
  title: string;
  description: string;
  longDescription: string;
  iconName: string; // we'll map these to Lucide icons
  steps: string[];
}

export interface SearchResult {
  title: string;
  description: string;
  steps: string[];
}

export interface FeatureItem {
  id: string;
  title: string;
  description: string;
  iconName: string;
}
