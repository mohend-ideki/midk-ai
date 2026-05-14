import type { Celeb, CelebPost, NewsArticle, StoreItem, CardItem } from '@/types';

const NOW = Date.now();

export const CELEBS: Celeb[] = [
  { username: "elonmusk", displayName: "Elon Musk", bio: "CEO SpaceX & Tesla. Owner of X. Making life multi-planetary 🚀", verified: true, followers: 195000000 },
  { username: "Cristiano", displayName: "Cristiano Ronaldo", bio: "⚽ 5x Ballon d'Or. Al Nassr FC. SIUUU! 🐐 #CR7", verified: true, followers: 620000000 },
  { username: "sama", displayName: "Sam Altman", bio: "CEO @OpenAI. Building AGI for the benefit of all humanity. 🤖", verified: true, followers: 3800000 },
  { username: "KMbappe", displayName: "Kylian Mbappé", bio: "🤍 @RealMadrid | 🇫🇷 Équipe de France | Ballon d'Or 2025 🏆", verified: true, followers: 112000000 },
  { username: "zuck", displayName: "Mark Zuckerberg", bio: "Founder & CEO @Meta. Building the future of connection 👓", verified: true, followers: 14000000 },
  { username: "leomessi", displayName: "Lionel Messi", bio: "🐐 @InterMiamiCF | 🇦🇷 Argentina | 8x Ballon d'Or", verified: true, followers: 502000000 },
  { username: "nvidia_ceo", displayName: "Jensen Huang", bio: "Founder & CEO @NVIDIA. Accelerated computing ⚡", verified: true, followers: 2100000 },
  { username: "erlinghaaland", displayName: "Erling Haaland", bio: "⚽ @ManCity | 🇳🇴 Norway | Goals machine 🎩", verified: true, followers: 48000000 },
  { username: "timcook", displayName: "Tim Cook", bio: "CEO @Apple. Privacy is a fundamental human right. 🍎", verified: true, followers: 13000000 },
  { username: "neymarjr", displayName: "Neymar Jr", bio: "⚽ Al Hilal | 🇧🇷 Brazil | The most creative player 🎭 #NJR", verified: true, followers: 221000000 },
];

export const CELEB_POSTS: CelebPost[] = [
  { id: "cp1", author: "elonmusk", displayName: "Elon Musk", time: "Il y a 2 min", ts: NOW - 120000, text: "🚀 Starship Flight 9 successfully launched and landed! This changes everything for humanity. #SpaceX #Starship #Mars", image: "https://images.unsplash.com/photo-1446776811953-b23d57bd21aa?w=700&q=80", likes: 982400, comments: 47200, shares: 89100 },
  { id: "cp2", author: "Cristiano", displayName: "Cristiano Ronaldo", time: "Il y a 10 min", ts: NOW - 600000, text: "⚽ AL NASSR 4-0 ! Hard work always pays off. Grateful for this amazing team & fans. SIUUU! 🔥 #CR7 #777", image: "https://images.unsplash.com/photo-1540747913346-19e32dc3e97e?w=700&q=80", likes: 4210000, comments: 315000, shares: 210000 },
  { id: "cp3", author: "sama", displayName: "Sam Altman", time: "Il y a 30 min", ts: NOW - 1800000, text: "🤖 GPT-5 is now live for all users. 96% on medical tests, 99% on advanced math. Real-time web, vision, reasoning. #OpenAI #GPT5 #AGI", image: "https://images.unsplash.com/photo-1677442135703-1787eea5ce01?w=700&q=80", likes: 560000, comments: 89000, shares: 145000 },
  { id: "cp4", author: "KMbappe", displayName: "Kylian Mbappé", time: "Il y a 1h", ts: NOW - 3600000, text: "🏟️ Un rêve devenu réalité au Bernabeu. Je donne tout pour ce club. Hala Madrid 🤍 #RealMadrid #Mbappe #UCL", image: "https://images.unsplash.com/photo-1574629810360-7efbbe195018?w=700&q=80", likes: 3800000, comments: 275000, shares: 190000 },
  { id: "cp5", author: "zuck", displayName: "Mark Zuckerberg", time: "Il y a 2h", ts: NOW - 7200000, text: "👓 Meta AI glasses crossed 10 million units shipped this quarter. The next computing platform is on your face. #MetaAI #AR #WearableTech", image: "https://images.unsplash.com/photo-1593642632559-0c6d3fc62b89?w=700&q=80", likes: 720000, comments: 52000, shares: 98000 },
  { id: "cp6", author: "leomessi", displayName: "Lionel Messi", time: "Il y a 3h", ts: NOW - 10800000, text: "🐐 Another magical night with @InterMiamiCF. Football is my life, my passion, my everything. ❤️ #Messi #InterMiami #MLS", image: "https://images.unsplash.com/photo-1508098682722-e99c43a406b2?w=700&q=80", likes: 5100000, comments: 420000, shares: 310000 },
  { id: "cp7", author: "nvidia_ceo", displayName: "Jensen Huang", time: "Il y a 4h", ts: NOW - 14400000, text: "⚡ NVIDIA Blackwell Ultra GB300: 10x performance vs H100. AI infrastructure is the new electricity grid. #NVIDIA #AI #Blackwell", image: "https://images.unsplash.com/photo-1591696205602-2f950c417cb9?w=700&q=80", likes: 430000, comments: 31000, shares: 67000 },
  { id: "cp8", author: "erlinghaaland", displayName: "Erling Haaland", time: "Il y a 5h", ts: NOW - 18000000, text: "💪 HAT-TRICK 🎩🎩🎩 Manchester City back on top! 55 goals in all competitions this season. #MCFC #Haaland #EPL", image: "https://images.unsplash.com/photo-1551698618-1dfe5d97d256?w=700&q=80", likes: 2900000, comments: 180000, shares: 145000 },
  { id: "cp9", author: "timcook", displayName: "Tim Cook", time: "Il y a 6h", ts: NOW - 21600000, text: "🍎 iPhone 17 Pro: A19 Bionic chip, on-device AI that never leaves your phone, titanium design. Privacy is a fundamental human right. #Apple", image: "https://images.unsplash.com/photo-1512054502232-10a0a035d672?w=700&q=80", likes: 890000, comments: 64000, shares: 120000 },
  { id: "cp10", author: "neymarjr", displayName: "Neymar Jr", time: "Il y a 7h", ts: NOW - 25200000, text: "🇧🇷 Back at 100%! Working hard every single day. The magic is coming back. Al Hilal, Brazil, we go 🎭 #NJR #Neymar #AlHilal", image: "https://images.unsplash.com/photo-1577223625816-7546f13df25d?w=700&q=80", likes: 3200000, comments: 210000, shares: 175000 },
];

export const DEFAULT_NEWS: NewsArticle[] = [
  { cat: "tech", tag: "Tech 🖥️", title: "Apple lance l'iPhone 17 Pro avec puce A19 Bionic", desc: "La nouvelle puce offre des performances 40% supérieures. Pour la première fois, les modèles d'IA générative tournent entièrement en local.", img: "https://images.unsplash.com/photo-1512054502232-10a0a035d672?w=500&q=80", time: "Il y a 45 min", author: "Apple Insider" },
  { cat: "sport", tag: "Football ⚽", title: "Champions League : Real Madrid vs Man City — Finale à Wembley", desc: "90 000 spectateurs, diffusion dans 196 pays. Mbappé contre Haaland : le choc des générations pour le titre suprême du football.", img: "https://images.unsplash.com/photo-1574629810360-7efbbe195018?w=500&q=80", time: "Il y a 1h", author: "UEFA Official" },
  { cat: "tech", tag: "Tech 🤖", title: "OpenAI : GPT-5 surpasse les médecins humains dans les diagnostics", desc: "Une étude révèle que GPT-5 atteint 96.3% de précision dans les diagnostics médicaux complexes contre 91.2% pour les spécialistes.", img: "https://images.unsplash.com/photo-1677442135703-1787eea5ce01?w=500&q=80", time: "Il y a 2h", author: "OpenAI Research" },
  { cat: "politique", tag: "Politique 🌍", title: "G20 : Accord historique sur une taxe mondiale de 15% sur l'IA", desc: "Un fonds de 500 milliards créé pour financer la transition numérique des pays en développement.", img: "https://images.unsplash.com/photo-1541872705-1f73c6400ec9?w=500&q=80", time: "Il y a 3h", author: "Reuters World" },
  { cat: "tech", tag: "Tech 🚀", title: "SpaceX : Starship se pose sur la Lune — Nouveau cap historique", desc: "Dans un moment historique comparable au premier pas sur la Lune, le Starship de SpaceX effectue un atterrissage parfait. Mission habitée 2026.", img: "https://images.unsplash.com/photo-1446776811953-b23d57bd21aa?w=500&q=80", time: "Il y a 4h", author: "SpaceX Official" },
  { cat: "sport", tag: "Football ⚽", title: "Ballon d'Or 2025 : Kylian Mbappé sacré, Haaland 2ème", desc: "Mbappé remporte son premier Ballon d'Or après une saison historique : 47 buts, 21 passes décisives, vainqueur de La Liga et UCL.", img: "https://images.unsplash.com/photo-1551698618-1dfe5d97d256?w=500&q=80", time: "Il y a 5h", author: "France Football" },
  { cat: "science", tag: "Science 🧬", title: "VIH éradiqué chez 12 patients avec CRISPR", desc: "Rémission complète après traitement CRISPR-Cas9. Si confirmé en phase 3, cela pourrait bénéficier aux 40 millions d'infectés dans le monde.", img: "https://images.unsplash.com/photo-1631549916768-4119b2e5f926?w=500&q=80", time: "Il y a 11h", author: "Nature Medicine" },
  { cat: "business", tag: "Business 💰", title: "Microsoft rachète Mistral AI pour 8 milliards d'euros", desc: "La Commission Européenne ouvre une enquête antitrust. Arthur Mensch reste CEO avec une autonomie totale sur la R&D.", img: "https://images.unsplash.com/photo-1553877522-43269d4ea984?w=500&q=80", time: "Il y a 12h", author: "Financial Times" },
  { cat: "tech", tag: "Tech ⚡", title: "NVIDIA Blackwell Ultra GB300 : 10x plus rapide que le H100", desc: "Jensen Huang présente le GB300. NVIDIA valorisée à 3 500 milliards. Apple, Google et Microsoft se battent pour les allocations.", img: "https://images.unsplash.com/photo-1591696205602-2f950c417cb9?w=500&q=80", time: "Il y a 7h", author: "Bloomberg Tech" },
  { cat: "sport", tag: "Sport 🏀", title: "NBA Finals 2025 : Golden State Warriors champions, Curry MVP", desc: "Stephen Curry réalise 48 points dans le match 7 contre Boston. À 37 ans, il devient le joueur MVP le plus âgé des Finals.", img: "https://images.unsplash.com/photo-1546519638492-4f3f37e0e96f?w=500&q=80", time: "Il y a 8h", author: "ESPN NBA" },
];

export const DEFAULT_STORE_ITEMS: StoreItem[] = [
  { id: 1, cat: "tech", name: "iPhone 17 Pro Max Titane", price: "€ 1 599", rating: 4.9, img: "https://images.unsplash.com/photo-1512054502232-10a0a035d672?w=400&q=80" },
  { id: 2, cat: "tech", name: "MacBook Pro M4 Ultra 16\"", price: "€ 3 999", rating: 4.8, img: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=400&q=80" },
  { id: 3, cat: "tech", name: "Samsung Galaxy S25 Ultra 1TB", price: "€ 1 399", rating: 4.7, img: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=400&q=80" },
  { id: 4, cat: "tech", name: "NVIDIA RTX 5090 32GB", price: "€ 2 499", rating: 5.0, img: "https://images.unsplash.com/photo-1591696205602-2f950c417cb9?w=400&q=80" },
  { id: 5, cat: "tech", name: "Apple Vision Pro 2", price: "€ 2 999", rating: 4.6, img: "https://images.unsplash.com/photo-1593642632559-0c6d3fc62b89?w=400&q=80" },
  { id: 6, cat: "tech", name: "Sony PlayStation 6 Pro", price: "€ 699", rating: 4.9, img: "https://images.unsplash.com/photo-1606144042614-b2417e99c4e3?w=400&q=80" },
  { id: 7, cat: "tech", name: "Apple Watch Ultra 3 Titane", price: "€ 899", rating: 4.8, img: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400&q=80" },
  { id: 8, cat: "tech", name: "DJI Mavic 4 Pro Drone 8K", price: "€ 2 199", rating: 4.8, img: "https://images.unsplash.com/photo-1473968512647-3e447244af8f?w=400&q=80" },
  { id: 9, cat: "gaming", name: "Xbox Series X + Game Pass 1 an", price: "€ 649", rating: 4.7, img: "https://images.unsplash.com/photo-1621259182978-fbf93132d53d?w=400&q=80" },
  { id: 10, cat: "gaming", name: "Manette PS6 Edge Pro Wireless", price: "€ 199", rating: 4.6, img: "https://images.unsplash.com/photo-1593642702821-c8da6771f0c6?w=400&q=80" },
  { id: 11, cat: "gaming", name: "Clavier Mécanique Razer Huntsman", price: "€ 249", rating: 4.8, img: "https://images.unsplash.com/photo-1541140532154-b024d705b90a?w=400&q=80" },
  { id: 12, cat: "gaming", name: "Écran Gaming ASUS ROG 4K 240Hz", price: "€ 1 299", rating: 4.9, img: "https://images.unsplash.com/photo-1547119957-637f8679db1e?w=400&q=80" },
  { id: 13, cat: "gaming", name: "Chaise Gaming SecretLab Titan XL", price: "€ 599", rating: 4.7, img: "https://images.unsplash.com/photo-1593640495253-23196b27a87f?w=400&q=80" },
  { id: 14, cat: "mode", name: "Sneakers Nike Air Max 2025", price: "€ 219", rating: 4.7, img: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400&q=80" },
  { id: 15, cat: "mode", name: "Maillot CR7 Al Nassr Officiel", price: "€ 129", rating: 4.9, img: "https://images.unsplash.com/photo-1540747913346-19e32dc3e97e?w=400&q=80" },
  { id: 16, cat: "mode", name: "Veste Adidas Real Madrid 2025", price: "€ 179", rating: 4.8, img: "https://images.unsplash.com/photo-1551028719-00167b16eac5?w=400&q=80" },
  { id: 17, cat: "mode", name: "Casquette Jordan Brand Premium", price: "€ 89", rating: 4.6, img: "https://images.unsplash.com/photo-1556306535-0f09a537f0a3?w=400&q=80" },
  { id: 18, cat: "mode", name: "Sac à Dos The North Face 50L", price: "€ 149", rating: 4.7, img: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400&q=80" },
  { id: 19, cat: "sport", name: "Ballon FIFA World Cup 2026 Pro", price: "€ 149", rating: 4.9, img: "https://images.unsplash.com/photo-1552053831-71594a27632d?w=400&q=80" },
  { id: 20, cat: "sport", name: "Raquette Wilson Pro Staff RF 97", price: "€ 329", rating: 4.8, img: "https://images.unsplash.com/photo-1554068865-24cecd4e34b8?w=400&q=80" },
  { id: 21, cat: "sport", name: "Vélo Canyon Aeroad CF SLX", price: "€ 4 999", rating: 4.9, img: "https://images.unsplash.com/photo-1485965120184-e220f721d03e?w=400&q=80" },
  { id: 22, cat: "sport", name: "Haltères Adjust. Bowflex 552", price: "€ 499", rating: 4.7, img: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=400&q=80" },
  { id: 23, cat: "sport", name: "Tapis Yoga Lululemon Reversible", price: "€ 99", rating: 4.6, img: "https://images.unsplash.com/photo-1506629082955-511b1aa562c8?w=400&q=80" },
  { id: 24, cat: "deco", name: "Philips Hue Gradient Kit 75\"", price: "€ 349", rating: 4.6, img: "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=400&q=80" },
  { id: 25, cat: "deco", name: "Bang & Olufsen Beosound A9", price: "€ 2 999", rating: 4.9, img: "https://images.unsplash.com/photo-1545454675-3531b543be5d?w=400&q=80" },
  { id: 26, cat: "deco", name: "Robot Cuiseur Thermomix TM7", price: "€ 1 399", rating: 4.8, img: "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=400&q=80" },
  { id: 27, cat: "tech", name: "Sony WH-1000XM6 ANC Headphones", price: "€ 449", rating: 4.9, img: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&q=80" },
  { id: 28, cat: "tech", name: "Meta Quest 4 Pro VR", price: "€ 699", rating: 4.5, img: "https://images.unsplash.com/photo-1622979135225-d2ba269cf1ac?w=400&q=80" },
];

export const CELEBRITY_PAGES: CardItem[] = [
  { name: "Elon Musk", category: "Tech / Business", desc: "Tesla, SpaceX, X, xAI. Page officielle.", url: "https://x.com/elonmusk" },
  { name: "Cristiano Ronaldo", category: "Sport / Influence", desc: "Football, CR7, contenus publics officiels.", url: "https://www.instagram.com/cristiano/" },
  { name: "Lionel Messi", category: "Sport / Influence", desc: "Football, Inter Miami, Argentine.", url: "https://www.instagram.com/leomessi/" },
  { name: "Kylian Mbappé", category: "Sport", desc: "Football, France, Real Madrid.", url: "https://www.instagram.com/k.mbappe/" },
  { name: "Neymar Jr", category: "Sport / Influence", desc: "Football et contenus publics officiels.", url: "https://www.instagram.com/neymarjr/" },
  { name: "Mark Zuckerberg", category: "Tech", desc: "Meta, Facebook, Instagram, WhatsApp, IA.", url: "https://www.facebook.com/zuck/" },
  { name: "Sam Altman", category: "IA", desc: "OpenAI, IA générative, innovation.", url: "https://x.com/sama" },
  { name: "Tim Cook", category: "Technologie", desc: "Apple, produits, privacy, innovation.", url: "https://x.com/tim_cook" },
  { name: "MrBeast", category: "Créateur / Business", desc: "Créateur mondial, contenus et business digital.", url: "https://www.youtube.com/@MrBeast" },
  { name: "OpenAI", category: "Entreprise IA", desc: "Recherche IA, modèles avancés, produits ChatGPT.", url: "https://openai.com/" },
  { name: "Apple", category: "Entreprise Tech", desc: "iPhone, Mac, services, confidentialité.", url: "https://www.apple.com/" },
  { name: "Microsoft", category: "Cloud / IA", desc: "Windows, Azure, Copilot, Microsoft 365.", url: "https://www.microsoft.com/" },
  { name: "NVIDIA", category: "Semi-conducteurs / IA", desc: "GPU, data centers, IA, calcul accéléré.", url: "https://www.nvidia.com/" },
  { name: "Tesla", category: "Auto / Énergie", desc: "Véhicules électriques, énergie, robotique.", url: "https://www.tesla.com/" },
  { name: "Amazon", category: "E-commerce / Cloud", desc: "Mondiale, AWS, services numériques.", url: "https://www.amazon.com/" },
  { name: "Meta", category: "Réseaux sociaux", desc: "Facebook, Instagram, WhatsApp, IA.", url: "https://about.meta.com/" },
  { name: "Google", category: "Recherche / IA", desc: "Search, Android, YouTube, Gemini, Cloud.", url: "https://www.google.com/" },
  { name: "Samsung", category: "Technologie", desc: "Smartphones, écrans, semi-conducteurs.", url: "https://www.samsung.com/" },
];

export const NEWS_SOURCES: CardItem[] = [
  { name: "France 24", category: "FR", desc: "Internationales en français.", url: "https://www.france24.com/fr/" },
  { name: "BBC News", category: "Monde", desc: "Information internationale fiable.", url: "https://www.bbc.com/news" },
  { name: "Reuters", category: "Business / Monde", desc: "Économiques, entreprises et marchés.", url: "https://www.reuters.com/" },
  { name: "Associated Press", category: "Monde", desc: "Agence de presse internationale.", url: "https://apnews.com/" },
  { name: "The Verge", category: "Technologie", desc: "Tech, produits, entreprises numériques.", url: "https://www.theverge.com/" },
  { name: "TechCrunch", category: "Startups / Tech", desc: "Startups, entreprises, levées de fonds.", url: "https://techcrunch.com/" },
  { name: "CoinDesk", category: "Crypto", desc: "Crypto, blockchain, marchés numériques.", url: "https://www.coindesk.com/" },
  { name: "CoinTelegraph", category: "Crypto", desc: "Crypto, Web3, blockchain.", url: "https://cointelegraph.com/" },
  { name: "Yahoo Finance", category: "Bourse", desc: "Actions, indices, finance mondiale.", url: "https://finance.yahoo.com/" },
  { name: "TradingView", category: "Trading", desc: "Graphiques, marchés, idées de trading.", url: "https://www.tradingview.com/markets/" },
];

export const MARKET_LINKS: CardItem[] = [
  { name: "Bitcoin", category: "Crypto", desc: "Cours BTC, capitalisation, historique.", url: "https://www.coingecko.com/en/coins/bitcoin" },
  { name: "Ethereum", category: "Crypto", desc: "Cours ETH, DeFi, smart contracts.", url: "https://www.coingecko.com/en/coins/ethereum" },
  { name: "BNB", category: "Crypto", desc: "Suivi du cours BNB.", url: "https://www.coingecko.com/en/coins/bnb" },
  { name: "Solana", category: "Crypto", desc: "Suivi du cours SOL.", url: "https://www.coingecko.com/en/coins/solana" },
  { name: "NASDAQ", category: "Indice", desc: "Indice technologique américain.", url: "https://finance.yahoo.com/quote/%5EIXIC/" },
  { name: "S&P 500", category: "Indice", desc: "Indice large du marché américain.", url: "https://finance.yahoo.com/quote/%5EGSPC/" },
  { name: "Tesla", category: "Action", desc: "Action TSLA.", url: "https://finance.yahoo.com/quote/TSLA/" },
  { name: "NVIDIA", category: "Action", desc: "Action NVDA.", url: "https://finance.yahoo.com/quote/NVDA/" },
  { name: "Apple", category: "Action", desc: "Action AAPL.", url: "https://finance.yahoo.com/quote/AAPL/" },
  { name: "Microsoft", category: "Action", desc: "Action MSFT.", url: "https://finance.yahoo.com/quote/MSFT/" },
];

export const EXTERNAL_COMMERCE: CardItem[] = [
  { name: "Amazon", category: "Global", desc: "Produits Amazon via lien direct.", url: "https://www.amazon.fr/" },
  { name: "eBay", category: "Global", desc: "Achat/vente, enchères, produits internationaux.", url: "https://www.ebay.fr/" },
  { name: "AliExpress", category: "Global", desc: "Produits internationaux et petits prix.", url: "https://www.aliexpress.com/" },
  { name: "Leboncoin", category: "Occasion", desc: "Petites annonces locales en France.", url: "https://www.leboncoin.fr/" },
  { name: "Cdiscount", category: "FR", desc: "E-commerce français, produits tech et maison.", url: "https://www.cdiscount.com/" },
  { name: "Fnac", category: "Culture / Tech", desc: "Produits culturels, tech, livres, smartphones.", url: "https://www.fnac.com/" },
];

export const TRENDS = [
  '#Bitcoin', '#IA', '#Amazon', '#Trading', '#SocialCommerce',
  '#Mbappé', '#GPT5', '#Starship', '#NVIDIA', '#AppleVision',
];

export function initials(name: string = "MW"): string {
  return name.trim().split(/\s+/).map(w => w[0]).join("").toUpperCase().slice(0, 2) || "MW";
}

export function formatNum(n: number = 0): string {
  if (n >= 1e6) return (n / 1e6).toFixed(1) + "M";
  if (n >= 1000) return (n / 1000).toFixed(1) + "K";
  return String(n);
}
