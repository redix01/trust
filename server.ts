import express from "express";
import path from "path";
import dotenv from "dotenv";
import { createServer as createViteServer } from "vite";
import fs from "fs";

// Load environment variables
dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());

// In-memory newsletter storage
const newsletterFilePath = path.join(process.cwd(), "newsletter_subscribers.json");
let subscribers: string[] = [];
if (fs.existsSync(newsletterFilePath)) {
  try {
    subscribers = JSON.parse(fs.readFileSync(newsletterFilePath, "utf8"));
  } catch (err) {
    console.error("Failed to read subscriber list, resetting.", err);
  }
}

// Helper to save subscribers
const saveSubscribers = () => {
  try {
    fs.writeFileSync(newsletterFilePath, JSON.stringify(subscribers, null, 2));
  } catch (err) {
    console.error("Failed to save subscriber list.", err);
  }
};

const supportGuides = [
  {
    keywords: ["restore", "recover", "recovery", "import", "phrase", "seed"],
    title: "Restore or import your wallet",
    description: "Use only the official Trust Wallet app when restoring an existing wallet.",
    steps: [
      "Install Trust Wallet from the official Apple App Store or Google Play listing.",
      "Open Trust Wallet, choose Add Existing Wallet, then select the correct blockchain or multi-coin wallet.",
      "Enter your recovery phrase only inside the official app. Support staff will never ask for it.",
      "After import, verify your wallet addresses before sending funds."
    ]
  },
  {
    keywords: ["pending", "stuck", "failed", "transaction", "gas", "fee"],
    title: "Resolve a pending or failed transaction",
    description: "Most delayed transactions are caused by network congestion or insufficient gas fees.",
    steps: [
      "Check the transaction hash on the correct blockchain explorer.",
      "Make sure your wallet has enough native tokens to pay gas fees.",
      "Wait for congested networks to clear before retrying.",
      "If a transaction failed, review the explorer error before submitting another one."
    ]
  },
  {
    keywords: ["scam", "safe", "security", "private", "key"],
    title: "Keep your wallet secure",
    description: "Your recovery phrase and private keys control your assets and must remain private.",
    steps: [
      "Never share your recovery phrase, private key, or screen with anyone claiming to be support.",
      "Avoid entering wallet details on websites reached from ads, direct messages, or suspicious links.",
      "Use device security features and keep your operating system updated.",
      "Disconnect unknown dapps and revoke token approvals you no longer trust."
    ]
  },
  {
    keywords: ["swap", "staking", "stake", "token", "bnb", "dapp"],
    title: "Use wallet features safely",
    description: "Review network, token, and dapp details before confirming transactions.",
    steps: [
      "Confirm you are using the correct network for the asset or dapp.",
      "Review token contract addresses and transaction previews before approval.",
      "Keep enough native tokens available for network fees.",
      "Start with a small transaction when using a new dapp or token."
    ]
  }
];

const defaultSupportGuide = {
  title: "General Trust Wallet support checklist",
  description: "Start with these checks for most wallet, token, transaction, and dapp issues.",
  steps: [
    "Confirm you are using the latest official Trust Wallet app.",
    "Check the correct blockchain explorer for transaction or token status.",
    "Never share your recovery phrase or private keys with anyone.",
    "Use the live chat widget for account-specific support questions."
  ]
};

// API: Search Support Knowledge Base
app.post("/api/support/search", async (req, res) => {
  try {
    const { query } = req.body;
    if (!query || query.trim() === "") {
      return res.status(400).json({ error: "Query is required" });
    }

    const normalizedQuery = query.toLowerCase();
    const result =
      supportGuides.find((guide) =>
        guide.keywords.some((keyword) => normalizedQuery.includes(keyword))
      ) || defaultSupportGuide;

    res.json({ query, results: [result] });
  } catch (error: any) {
    console.error("Search API error:", error);
    res.status(500).json({ error: "Search failed. " + (error.message || "") });
  }
});

// API: Newsletter Sign-up
app.post("/api/support/newsletter", (req, res) => {
  const { email } = req.body;
  if (!email || !email.includes("@")) {
    return res.status(400).json({ error: "Please enter a valid email address." });
  }

  if (subscribers.includes(email)) {
    return res.status(400).json({ error: "This email is already subscribed to our newsletter!" });
  }

  subscribers.push(email);
  saveSubscribers();

  res.json({ success: true, message: "Thank you for subscribing to our newsletter!" });
});

// Main Server Setup (Express + Vite)
async function startServer() {
  // Vite development middleware
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
