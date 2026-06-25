import { SupportTopic, FeatureItem } from "./types";

export const SUPPORT_TOPICS: SupportTopic[] = [
  {
    id: "recovery",
    title: "Wallet Recovery",
    description: "Restore your wallet",
    longDescription: "Recover your existing multi-coin wallet safely using your 12-word secret Recovery Phrase.",
    iconName: "Wallet",
    steps: [
      "Open Trust Wallet and select 'I already have a wallet'.",
      "Choose a secure passcode for your device.",
      "Select 'Multi-Coin Wallet' or choose the specific network.",
      "Enter your 12-word Recovery Phrase exactly as written, in all lowercase, with spaces between each word.",
      "Tap 'Import' to successfully restore your wallet balances and transaction history."
    ]
  },
  {
    id: "transactions",
    title: "Transaction Issues",
    description: "Pending or failed",
    longDescription: "Diagnose why your cryptocurrency transfer is taking too long or has failed.",
    iconName: "ArrowLeftRight",
    steps: [
      "Check the blockchain explorer (like Etherscan or BscScan) using your transaction hash.",
      "Ensure you have enough native blockchain tokens (e.g., ETH, BNB, or SOL) to pay for network gas fees.",
      "If the network is congested, you can speed up or cancel the transaction by re-submitting with a higher gas fee.",
      "For failed transactions, verify that the smart contract rules weren't violated (e.g. slippage was too low on swaps)."
    ]
  },
  {
    id: "security",
    title: "Security & Passphrase",
    description: "Protect your assets",
    longDescription: "Best practices to keep your funds secure and protect your private keys from scammers.",
    iconName: "ShieldAlert",
    steps: [
      "Never share your 12-word secret Recovery Phrase or private keys with ANYONE, including people claiming to be support.",
      "Write down your phrase on physical paper and store it in a secure, fireproof offline location.",
      "Avoid taking screenshots, photos, or saving your Recovery Phrase in emails, cloud storage, or note-taking apps.",
      "Enable biometric lock (FaceID/Fingerprint) and app-lock passcode inside Trust Wallet settings."
    ]
  },
  {
    id: "dapps",
    title: "DApp Connection",
    description: "Connect to Web3",
    longDescription: "Connect your wallet seamlessly to decentralized platforms like PancakeSwap, Uniswap, and OpenSea.",
    iconName: "Globe",
    steps: [
      "In Trust Wallet, use the built-in DApp browser (Android) or use WalletConnect (iOS).",
      "On the DApp website, click 'Connect Wallet' and select 'WalletConnect' or 'Trust Wallet'.",
      "A prompt will open in your Trust Wallet app; check the URL and tap 'Connect' to authorize.",
      "Once finished, always remember to disconnect your session from the settings panel for security."
    ]
  },
  {
    id: "staking",
    title: "Staking & Earn",
    description: "Passive crypto yield",
    longDescription: "Stake your cryptocurrencies securely directly inside Trust Wallet to earn passive validator rewards.",
    iconName: "TrendingUp",
    steps: [
      "Tap on the staking-supported token in your main wallet list (e.g., SOL, BNB, DOT, or ADA).",
      "Tap the 'Stake' button or go to 'Discover' > 'Staking'.",
      "Choose a trusted validator based on their APR (Annual Percentage Rate) and lock-up parameters.",
      "Enter the amount you wish to stake and approve the smart contract transaction.",
      "Your rewards will start accumulating automatically! Note that unstaking has a cool-down period specific to each network."
    ]
  },
  {
    id: "tokens",
    title: "Token Management",
    description: "Add or send custom assets",
    longDescription: "Learn how to manually add custom tokens, import NFTs, and send assets to other wallets.",
    iconName: "Coins",
    steps: [
      "To add a custom token, tap the toggle icon in the top-right corner of the main page.",
      "Scroll down and tap 'Add Custom Token'.",
      "Select the correct Network (e.g., Ethereum, Binance Smart Chain) and paste the Token Contract Address.",
      "The symbol, name, and decimals will autofill. Tap 'Save'.",
      "To send tokens, click 'Send' on the token's page, paste the recipient's address, and review the transaction fees."
    ]
  }
];

export const KEY_FEATURES: FeatureItem[] = [
  {
    id: "multi-chain",
    title: "True Multi-Chain Support",
    description: "Access 100+ blockchains and millions of digital assets including Bitcoin, Ethereum, Solana, and BSC all in one unified location.",
    iconName: "Layers"
  },
  {
    id: "non-custodial",
    title: "100% Self-Custody",
    description: "We never store your keys. Your secret recovery phrase is encrypted locally on your device, giving you absolute control over your funds.",
    iconName: "Lock"
  },
  {
    id: "native-swap",
    title: "In-App Swap & Bridge",
    description: "Exchange tokens instantly across different networks at the best rates with low slippage, directly within your wallet interface.",
    iconName: "RefreshCw"
  },
  {
    id: "secure-web3",
    title: "Secure Web3 Portal",
    description: "Interact with smart contracts, collect premium NFTs, play blockchain games, and explore the future of finance with peace of mind.",
    iconName: "Compass"
  }
];
