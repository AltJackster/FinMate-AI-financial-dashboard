// ─── Types ────────────────────────────────────────────────────────────────────

export interface PortfolioPoint { date: string; value: number }

export interface Holding {
  ticker: string; name: string; shares: number; avgPrice: number
  currentPrice: number; value: number; pnl: number; pnlPct: number
  sector: string; assetClass: 'stock' | 'crypto' | 'forex'; allocation: number
}

export interface NewsItem {
  id: string; title: string; source: string; time: string
  tickers: string[]; sentiment: 'bullish' | 'bearish' | 'neutral'
  summary: string; category: 'stocks' | 'crypto' | 'forex' | 'macro'
}

export interface ScreenerStock {
  ticker: string; name: string; sector: string; price: number
  pe: number; industryPE: number; pb: number; roe: number
  debtEquity: number; revenueGrowth: number
  analystRating: 'Strong Buy' | 'Buy' | 'Hold' | 'Sell'
  marketCap: string; score: number
}

export interface CalendarEvent {
  id: string; date: string; type: 'earnings' | 'economic' | 'dividend'
  ticker?: string; company?: string; event?: string
  expectedEps?: number; previousEps?: number
  importance: 'high' | 'medium' | 'low'; time?: string
}

export interface MarketIndex {
  name: string; symbol: string; value: number
  change: number; changePct: number; sparkline: number[]
}

export interface CryptoAsset {
  name: string; ticker: string; price: number
  change: number; changePct: number; marketCap: string; sparkline: number[]
}

export interface ForexPair {
  pair: string; rate: number; change: number; changePct: number; sparkline: number[]
}

// ─── Portfolio History (90 days) ─────────────────────────────────────────────

export const portfolioHistory: PortfolioPoint[] = [
  { date: 'Dec 20', value: 95200 }, { date: 'Dec 23', value: 96800 },
  { date: 'Dec 27', value: 97100 }, { date: 'Dec 30', value: 98400 },
  { date: 'Jan 02', value: 99100 }, { date: 'Jan 05', value: 100400 },
  { date: 'Jan 08', value: 102200 }, { date: 'Jan 12', value: 101800 },
  { date: 'Jan 15', value: 103500 }, { date: 'Jan 19', value: 105600 },
  { date: 'Jan 22', value: 107200 }, { date: 'Jan 26', value: 108900 },
  { date: 'Jan 29', value: 108100 }, { date: 'Feb 02', value: 110800 },
  { date: 'Feb 05', value: 111200 }, { date: 'Feb 09', value: 110500 },
  { date: 'Feb 12', value: 112300 }, { date: 'Feb 16', value: 114200 },
  { date: 'Feb 19', value: 115800 }, { date: 'Feb 23', value: 116900 },
  { date: 'Feb 26', value: 118200 }, { date: 'Mar 02', value: 119100 },
  { date: 'Mar 05', value: 121200 }, { date: 'Mar 09', value: 122500 },
  { date: 'Mar 12', value: 123100 }, { date: 'Mar 16', value: 125800 },
  { date: 'Mar 19', value: 126400 }, { date: 'Mar 20', value: 124350 },
]

// ─── Portfolio Holdings ───────────────────────────────────────────────────────

export const holdings: Holding[] = [
  { ticker: 'NVDA', name: 'NVIDIA Corp', shares: 5, avgPrice: 420, currentPrice: 875.20, value: 4376, pnl: 2276, pnlPct: 108.4, sector: 'Technology', assetClass: 'stock', allocation: 35.2 },
  { ticker: 'MSFT', name: 'Microsoft Corp', shares: 12, avgPrice: 310, currentPrice: 415.80, value: 4989.60, pnl: 1269.60, pnlPct: 34.1, sector: 'Technology', assetClass: 'stock', allocation: 40.2 },
  { ticker: 'AAPL', name: 'Apple Inc', shares: 10, avgPrice: 165, currentPrice: 182.50, value: 1825, pnl: 175, pnlPct: 10.6, sector: 'Technology', assetClass: 'stock', allocation: 14.7 },
  { ticker: 'TSLA', name: 'Tesla Inc', shares: 8, avgPrice: 210, currentPrice: 195.30, value: 1562.40, pnl: -117.60, pnlPct: -7.0, sector: 'Consumer Disc.', assetClass: 'stock', allocation: 12.6 },
  { ticker: 'BTC', name: 'Bitcoin', shares: 0.5, avgPrice: 42000, currentPrice: 67500, value: 33750, pnl: 12750, pnlPct: 60.7, sector: 'Crypto', assetClass: 'crypto', allocation: 27.1 },
  { ticker: 'ETH', name: 'Ethereum', shares: 2, avgPrice: 2800, currentPrice: 3450, value: 6900, pnl: 1300, pnlPct: 23.2, sector: 'Crypto', assetClass: 'crypto', allocation: 5.6 },
  { ticker: 'JPM', name: 'JPMorgan Chase', shares: 15, avgPrice: 178, currentPrice: 225.40, value: 3381, pnl: 711, pnlPct: 26.6, sector: 'Financials', assetClass: 'stock', allocation: 27.2 },
]

// ─── News Feed ────────────────────────────────────────────────────────────────

export const newsItems: NewsItem[] = [
  {
    id: '1', title: 'NVIDIA Posts Record Revenue as AI Chip Demand Surges', source: 'Bloomberg',
    time: '2h ago', tickers: ['NVDA'], sentiment: 'bullish', category: 'stocks',
    summary: 'NVIDIA reported quarterly revenue of $22.1B, a 265% YoY increase driven by explosive demand for H100 and upcoming B200 GPUs. Data centre segment alone accounted for $18.4B. Analysts have raised price targets across the board with consensus now at $1,050.'
  },
  {
    id: '2', title: 'Fed Signals Two More Rate Cuts Possible in 2026', source: 'Reuters',
    time: '3h ago', tickers: [], sentiment: 'bullish', category: 'macro',
    summary: 'Federal Reserve minutes reveal broad consensus that inflation is trending toward target, with two 25bps cuts now considered likely for H2 2026. Markets rallied on the news, with growth and tech stocks leading gains as discounted cash flow valuations improve.'
  },
  {
    id: '3', title: 'Tesla Delivery Numbers Disappoint for Third Consecutive Quarter', source: 'WSJ',
    time: '5h ago', tickers: ['TSLA'], sentiment: 'bearish', category: 'stocks',
    summary: 'Tesla delivered 386,810 vehicles in Q1 2026, missing analyst estimates of 421,000. Competition from BYD and new entrants continues to pressure margins. Management maintained full-year guidance but investor confidence is wavering amid Elon Musk\'s growing distractions.'
  },
  {
    id: '4', title: 'Bitcoin Consolidates Near $67K After ETF Inflows Slow', source: 'CoinDesk',
    time: '6h ago', tickers: ['BTC'], sentiment: 'neutral', category: 'crypto',
    summary: 'Bitcoin is trading sideways in a $65K–$69K range as spot ETF inflows moderated to $180M this week, down from $1.2B at peak. On-chain data shows long-term holders accumulating while short-term traders take profits. Analysts are split on near-term direction.'
  },
  {
    id: '5', title: 'Microsoft Azure Growth Accelerates on Copilot Adoption', source: 'CNBC',
    time: '7h ago', tickers: ['MSFT'], sentiment: 'bullish', category: 'stocks',
    summary: 'Microsoft\'s Azure cloud platform grew 32% YoY as enterprise adoption of AI Copilot features accelerates. Over 65% of Fortune 500 companies are now active Microsoft Copilot customers. The company raised revenue guidance for FY2026 by 4% citing AI monetisation.'
  },
  {
    id: '6', title: 'EUR/USD Drops on Weak Eurozone PMI Data', source: 'FX Street',
    time: '8h ago', tickers: ['EUR/USD'], sentiment: 'bearish', category: 'forex',
    summary: 'The euro fell 0.6% against the dollar after Eurozone composite PMI came in at 47.2, below the 50 expansion threshold for the third month running. German manufacturing remains the key drag. ECB rate cut expectations have been brought forward to May following the data.'
  },
  {
    id: '7', title: 'Apple Rumoured to Debut AI-Powered AR Glasses at WWDC', source: 'MacRumors',
    time: '10h ago', tickers: ['AAPL'], sentiment: 'bullish', category: 'stocks',
    summary: 'Supply chain sources indicate Apple is preparing an AR glasses product with on-device AI inference for WWDC announcement. The device is said to feature a custom M4-class chip and 12-hour battery life. Analysts estimate the addressable market at $80B within 5 years.'
  },
  {
    id: '8', title: 'JPMorgan Raises Dividend 15%, Announces $30B Buyback', source: 'Financial Times',
    time: '11h ago', tickers: ['JPM'], sentiment: 'bullish', category: 'stocks',
    summary: 'JPMorgan Chase announced a 15% increase in its quarterly dividend to $1.40 per share alongside a $30B share repurchase programme. CEO Jamie Dimon cited strong capital reserves and robust loan book performance. The stock hit an all-time high following the announcement.'
  },
  {
    id: '9', title: 'Ethereum Layer-2 Transactions Hit All-Time High', source: 'The Block',
    time: '12h ago', tickers: ['ETH'], sentiment: 'bullish', category: 'crypto',
    summary: 'Ethereum Layer-2 networks processed a combined 8.4M daily transactions, a new record. Base, Arbitrum and Optimism are driving the growth, with DeFi TVL on L2s now exceeding $42B. This reduces mainnet congestion and positions ETH for sustained fee revenue.'
  },
  {
    id: '10', title: 'Inflation Data Comes in Hot, Rattling Rate Cut Hopes', source: 'Bloomberg',
    time: '1d ago', tickers: [], sentiment: 'bearish', category: 'macro',
    summary: 'US CPI came in at 3.4% YoY in February, above expectations of 3.1%. Core inflation excluding food and energy remained sticky at 3.8%. Futures markets have repriced Fed cuts, with the first fully-priced cut now pushed back to September from June.'
  },
  {
    id: '11', title: 'GBP/USD Approaches 1.30 on Stronger UK Jobs Data', source: 'Reuters',
    time: '1d ago', tickers: ['GBP/USD'], sentiment: 'bullish', category: 'forex',
    summary: 'Sterling climbed toward the 1.30 psychological level after UK unemployment held at 4.1% and wages grew 5.6% YoY, both beating expectations. The data reduces pressure on the Bank of England to cut rates aggressively, supporting the pound against the dollar.'
  },
  {
    id: '12', title: 'Solana Network Congestion Resurfaces Amid Memecoin Frenzy', source: 'CoinTelegraph',
    time: '1d ago', tickers: ['SOL'], sentiment: 'bearish', category: 'crypto',
    summary: 'Solana experienced significant transaction failures as a wave of memecoin launches overwhelmed network capacity. Failed transaction rates spiked to 65%, angering legitimate users and DeFi protocols. Developers say a network upgrade scheduled for Q2 should address the issue.'
  },
]

// ─── Screener Data ────────────────────────────────────────────────────────────

export const screenerStocks: ScreenerStock[] = [
  { ticker: 'BRK.B', name: 'Berkshire Hathaway B', sector: 'Financials', price: 412.50, pe: 9.2, industryPE: 14.8, pb: 1.4, roe: 18.2, debtEquity: 0.3, revenueGrowth: 12.4, analystRating: 'Buy', marketCap: '892B', score: 88 },
  { ticker: 'GOOG', name: 'Alphabet Inc', sector: 'Technology', price: 178.30, pe: 18.4, industryPE: 28.5, pb: 5.8, roe: 24.1, debtEquity: 0.1, revenueGrowth: 15.2, analystRating: 'Strong Buy', marketCap: '2.18T', score: 85 },
  { ticker: 'META', name: 'Meta Platforms', sector: 'Technology', price: 524.70, pe: 21.3, industryPE: 28.5, pb: 7.2, roe: 32.8, debtEquity: 0.2, revenueGrowth: 21.6, analystRating: 'Strong Buy', marketCap: '1.34T', score: 82 },
  { ticker: 'JPM', name: 'JPMorgan Chase', sector: 'Financials', price: 225.40, pe: 11.8, industryPE: 14.8, pb: 1.9, roe: 16.8, debtEquity: 1.2, revenueGrowth: 9.8, analystRating: 'Buy', marketCap: '648B', score: 79 },
  { ticker: 'CVX', name: 'Chevron Corp', sector: 'Energy', price: 158.20, pe: 12.4, industryPE: 15.6, pb: 1.8, roe: 14.9, debtEquity: 0.2, revenueGrowth: 7.2, analystRating: 'Buy', marketCap: '289B', score: 76 },
  { ticker: 'BAC', name: 'Bank of America', sector: 'Financials', price: 42.80, pe: 10.2, industryPE: 14.8, pb: 1.1, roe: 11.2, debtEquity: 1.4, revenueGrowth: 6.4, analystRating: 'Buy', marketCap: '334B', score: 74 },
  { ticker: 'XOM', name: 'Exxon Mobil', sector: 'Energy', price: 112.40, pe: 13.1, industryPE: 15.6, pb: 2.1, roe: 17.3, debtEquity: 0.2, revenueGrowth: 5.8, analystRating: 'Hold', marketCap: '448B', score: 72 },
  { ticker: 'UNH', name: 'UnitedHealth Group', sector: 'Healthcare', price: 478.90, pe: 16.8, industryPE: 22.4, pb: 4.9, roe: 27.4, debtEquity: 0.7, revenueGrowth: 11.9, analystRating: 'Strong Buy', marketCap: '442B', score: 71 },
  { ticker: 'VZ', name: 'Verizon Communications', sector: 'Telecom', price: 41.20, pe: 8.9, industryPE: 12.3, pb: 1.6, roe: 22.4, debtEquity: 1.8, revenueGrowth: 3.1, analystRating: 'Hold', marketCap: '173B', score: 68 },
  { ticker: 'INTC', name: 'Intel Corp', sector: 'Technology', price: 24.60, pe: 11.2, industryPE: 28.5, pb: 0.9, roe: 4.2, debtEquity: 0.5, revenueGrowth: -8.4, analystRating: 'Hold', marketCap: '105B', score: 55 },
  { ticker: 'WFC', name: 'Wells Fargo', sector: 'Financials', price: 68.40, pe: 11.4, industryPE: 14.8, pb: 1.3, roe: 12.1, debtEquity: 1.3, revenueGrowth: 4.2, analystRating: 'Buy', marketCap: '229B', score: 67 },
  { ticker: 'JNJ', name: 'Johnson & Johnson', sector: 'Healthcare', price: 152.80, pe: 14.2, industryPE: 22.4, pb: 4.1, roe: 20.8, debtEquity: 0.4, revenueGrowth: 5.4, analystRating: 'Buy', marketCap: '367B', score: 73 },
  { ticker: 'PFE', name: 'Pfizer Inc', sector: 'Healthcare', price: 27.40, pe: 9.8, industryPE: 22.4, pb: 1.6, roe: 8.9, debtEquity: 0.6, revenueGrowth: -41.2, analystRating: 'Hold', marketCap: '155B', score: 48 },
  { ticker: 'DIS', name: 'Walt Disney Co', sector: 'Comm. Services', price: 104.30, pe: 19.8, industryPE: 24.6, pb: 1.8, roe: 9.1, debtEquity: 0.5, revenueGrowth: 4.8, analystRating: 'Buy', marketCap: '191B', score: 62 },
  { ticker: 'AMZN', name: 'Amazon.com Inc', sector: 'Consumer Disc.', price: 202.40, pe: 38.4, industryPE: 42.1, pb: 9.8, roe: 21.2, debtEquity: 0.4, revenueGrowth: 13.4, analystRating: 'Strong Buy', marketCap: '2.12T', score: 70 },
]

// ─── Calendar Events ──────────────────────────────────────────────────────────

export const calendarEvents: CalendarEvent[] = [
  { id: '1', date: '2026-03-20', type: 'economic', event: 'US Initial Jobless Claims', importance: 'medium', time: '08:30' },
  { id: '2', date: '2026-03-20', type: 'economic', event: 'Philadelphia Fed Manufacturing Index', importance: 'medium', time: '08:30' },
  { id: '3', date: '2026-03-21', type: 'earnings', ticker: 'NKE', company: 'Nike Inc', expectedEps: 0.72, previousEps: 0.98, importance: 'high', time: 'After Close' },
  { id: '4', date: '2026-03-21', type: 'economic', event: 'US Flash PMI Composite', importance: 'high', time: '09:45' },
  { id: '5', date: '2026-03-24', type: 'economic', event: 'New Home Sales', importance: 'medium', time: '10:00' },
  { id: '6', date: '2026-03-25', type: 'earnings', ticker: 'GME', company: 'GameStop Corp', expectedEps: -0.10, previousEps: -0.14, importance: 'low', time: 'After Close' },
  { id: '7', date: '2026-03-25', type: 'economic', event: 'Consumer Confidence Index', importance: 'high', time: '10:00' },
  { id: '8', date: '2026-03-26', type: 'earnings', ticker: 'MU', company: 'Micron Technology', expectedEps: 1.28, previousEps: 0.42, importance: 'high', time: 'After Close' },
  { id: '9', date: '2026-03-27', type: 'earnings', ticker: 'LULU', company: 'Lululemon Athletica', expectedEps: 5.88, previousEps: 5.29, importance: 'medium', time: 'After Close' },
  { id: '10', date: '2026-03-27', type: 'economic', event: 'US GDP (Q4 Final)', importance: 'high', time: '08:30' },
  { id: '11', date: '2026-03-28', type: 'economic', event: 'Core PCE Price Index (Feb)', importance: 'high', time: '08:30' },
  { id: '12', date: '2026-03-28', type: 'economic', event: 'University of Michigan Sentiment', importance: 'medium', time: '10:00' },
  { id: '13', date: '2026-04-01', type: 'economic', event: 'ISM Manufacturing PMI', importance: 'high', time: '10:00' },
  { id: '14', date: '2026-04-02', type: 'economic', event: 'JOLTS Job Openings', importance: 'medium', time: '10:00' },
  { id: '15', date: '2026-04-03', type: 'economic', event: 'Non-Farm Payrolls (March)', importance: 'high', time: '08:30' },
  { id: '16', date: '2026-04-07', type: 'earnings', ticker: 'DAL', company: 'Delta Air Lines', expectedEps: 0.45, previousEps: 0.25, importance: 'medium', time: 'Pre-Market' },
  { id: '17', date: '2026-04-10', type: 'economic', event: 'US CPI (March)', importance: 'high', time: '08:30' },
  { id: '18', date: '2026-04-14', type: 'earnings', ticker: 'JPM', company: 'JPMorgan Chase', expectedEps: 4.62, previousEps: 4.44, importance: 'high', time: 'Pre-Market' },
  { id: '19', date: '2026-04-14', type: 'earnings', ticker: 'WFC', company: 'Wells Fargo', expectedEps: 1.28, previousEps: 1.20, importance: 'high', time: 'Pre-Market' },
  { id: '20', date: '2026-04-15', type: 'earnings', ticker: 'NVDA', company: 'NVIDIA Corp', expectedEps: 6.80, previousEps: 5.16, importance: 'high', time: 'After Close' },
  { id: '21', date: '2026-04-22', type: 'earnings', ticker: 'MSFT', company: 'Microsoft Corp', expectedEps: 3.24, previousEps: 2.94, importance: 'high', time: 'After Close' },
  { id: '22', date: '2026-04-24', type: 'earnings', ticker: 'AAPL', company: 'Apple Inc', expectedEps: 1.62, previousEps: 1.53, importance: 'high', time: 'After Close' },
  { id: '23', date: '2026-04-25', type: 'dividend', ticker: 'JPM', company: 'JPMorgan Chase', importance: 'medium', time: 'Ex-Div' },
]

// ─── Markets ──────────────────────────────────────────────────────────────────

export const marketIndices: MarketIndex[] = [
  { name: 'S&P 500', symbol: 'SPX', value: 5842.10, change: 28.40, changePct: 0.49, sparkline: [5780, 5790, 5775, 5800, 5810, 5795, 5820, 5815, 5830, 5842] },
  { name: 'Nasdaq 100', symbol: 'NDX', value: 20421.30, change: 142.80, changePct: 0.70, sparkline: [20100, 20150, 20080, 20200, 20250, 20190, 20300, 20280, 20380, 20421] },
  { name: 'Dow Jones', symbol: 'DJI', value: 43218.40, change: -82.10, changePct: -0.19, sparkline: [43400, 43350, 43300, 43280, 43250, 43200, 43280, 43300, 43250, 43218] },
  { name: 'Russell 2000', symbol: 'RUT', value: 2142.80, change: 18.60, changePct: 0.88, sparkline: [2100, 2110, 2105, 2115, 2120, 2112, 2125, 2130, 2138, 2143] },
  { name: 'VIX', symbol: 'VIX', value: 14.82, change: -0.64, changePct: -4.14, sparkline: [16.2, 15.8, 16.1, 15.6, 15.2, 15.4, 15.0, 14.8, 14.9, 14.82] },
  { name: 'FTSE 100', symbol: 'UKX', value: 8142.30, change: 24.80, changePct: 0.31, sparkline: [8090, 8100, 8085, 8110, 8120, 8105, 8125, 8130, 8140, 8142] },
]

export const cryptoAssets: CryptoAsset[] = [
  { name: 'Bitcoin', ticker: 'BTC', price: 67482.40, change: 1284.20, changePct: 1.94, marketCap: '$1.33T', sparkline: [64200, 64800, 65100, 65800, 66200, 65900, 66800, 67100, 67300, 67482] },
  { name: 'Ethereum', ticker: 'ETH', price: 3448.70, change: -42.30, changePct: -1.21, marketCap: '$414B', sparkline: [3520, 3490, 3480, 3460, 3450, 3470, 3445, 3460, 3452, 3449] },
  { name: 'Solana', ticker: 'SOL', price: 148.20, change: -8.40, changePct: -5.36, marketCap: '$68B', sparkline: [162, 159, 156, 153, 151, 149, 150, 148, 147, 148] },
  { name: 'BNB', ticker: 'BNB', price: 612.40, change: 12.80, changePct: 2.13, marketCap: '$89B', sparkline: [594, 598, 602, 599, 605, 608, 604, 609, 611, 612] },
  { name: 'XRP', ticker: 'XRP', price: 0.5842, change: 0.0124, changePct: 2.17, marketCap: '$32B', sparkline: [0.565, 0.568, 0.572, 0.570, 0.575, 0.578, 0.576, 0.581, 0.583, 0.584] },
  { name: 'Cardano', ticker: 'ADA', price: 0.4812, change: -0.0182, changePct: -3.65, marketCap: '$17B', sparkline: [0.510, 0.505, 0.500, 0.496, 0.492, 0.490, 0.488, 0.485, 0.482, 0.481] },
]

export const forexPairs: ForexPair[] = [
  { pair: 'EUR/USD', rate: 1.0824, change: -0.0042, changePct: -0.39, sparkline: [1.092, 1.089, 1.087, 1.085, 1.083, 1.085, 1.082, 1.083, 1.082, 1.0824] },
  { pair: 'GBP/USD', rate: 1.2948, change: 0.0062, changePct: 0.48, sparkline: [1.282, 1.284, 1.286, 1.288, 1.290, 1.289, 1.292, 1.293, 1.295, 1.2948] },
  { pair: 'USD/JPY', rate: 151.42, change: 0.84, changePct: 0.56, sparkline: [149.8, 150.1, 150.4, 150.8, 151.0, 150.9, 151.2, 151.3, 151.4, 151.42] },
  { pair: 'USD/CHF', rate: 0.9012, change: 0.0028, changePct: 0.31, sparkline: [0.896, 0.897, 0.898, 0.899, 0.900, 0.899, 0.901, 0.901, 0.901, 0.9012] },
  { pair: 'AUD/USD', rate: 0.6284, change: -0.0018, changePct: -0.29, sparkline: [0.632, 0.631, 0.630, 0.630, 0.629, 0.629, 0.629, 0.628, 0.628, 0.6284] },
  { pair: 'USD/CAD', rate: 1.4218, change: 0.0042, changePct: 0.30, sparkline: [1.416, 1.417, 1.418, 1.419, 1.420, 1.420, 1.421, 1.422, 1.422, 1.4218] },
]

// ─── Prediction Markets ───────────────────────────────────────────────────────

export type PredictionCategory = 'fed' | 'macro' | 'political' | 'crypto' | 'corporate'

export interface PredictionMarket {
  id: string
  question: string
  category: PredictionCategory
  yesPct: number      // 0–100
  volume: string
  change: number      // percentage-point change over 24h
  resolves: string
  source: string
}

export const predictionMarkets: PredictionMarket[] = [
  // Fed / rates
  { id: 'p1',  question: 'Fed cuts rates at May 2026 meeting?',          category: 'fed',       yesPct: 38,  volume: '$8.4M',  change: +4.2,  resolves: 'May 7, 2026',   source: 'Polymarket' },
  { id: 'p2',  question: 'Fed cuts rates at June 2026 meeting?',         category: 'fed',       yesPct: 71,  volume: '$12.1M', change: +2.8,  resolves: 'Jun 18, 2026',  source: 'Polymarket' },
  { id: 'p3',  question: 'Fed cuts rates at least twice in H2 2026?',    category: 'fed',       yesPct: 64,  volume: '$6.7M',  change: -1.5,  resolves: 'Dec 31, 2026',  source: 'Manifold'   },
  { id: 'p4',  question: 'Fed funds rate below 4% by end of 2026?',      category: 'fed',       yesPct: 52,  volume: '$9.2M',  change: -0.8,  resolves: 'Dec 31, 2026',  source: 'Polymarket' },
  // Macro
  { id: 'p5',  question: 'US enters recession in 2026?',                 category: 'macro',     yesPct: 28,  volume: '$18.3M', change: +3.1,  resolves: 'Dec 31, 2026',  source: 'Polymarket' },
  { id: 'p6',  question: 'US CPI below 3% by end of 2026?',              category: 'macro',     yesPct: 54,  volume: '$5.8M',  change: -2.4,  resolves: 'Dec 31, 2026',  source: 'Manifold'   },
  { id: 'p7',  question: 'US unemployment above 5% in 2026?',            category: 'macro',     yesPct: 31,  volume: '$4.1M',  change: +1.9,  resolves: 'Dec 31, 2026',  source: 'Kalshi'     },
  { id: 'p8',  question: 'ECB cuts rates in April 2026?',                category: 'macro',     yesPct: 76,  volume: '$3.2M',  change: +5.4,  resolves: 'Apr 17, 2026',  source: 'Polymarket' },
  { id: 'p9',  question: 'US 10Y yield below 4% by mid-2026?',           category: 'macro',     yesPct: 41,  volume: '$2.9M',  change: +0.6,  resolves: 'Jun 30, 2026',  source: 'Kalshi'     },
  // Crypto
  { id: 'p10', question: 'Bitcoin hits $100K in 2026?',                  category: 'crypto',    yesPct: 48,  volume: '$22.6M', change: +6.2,  resolves: 'Dec 31, 2026',  source: 'Polymarket' },
  { id: 'p11', question: 'Ethereum above $5,000 in 2026?',               category: 'crypto',    yesPct: 34,  volume: '$9.4M',  change: -3.1,  resolves: 'Dec 31, 2026',  source: 'Polymarket' },
  { id: 'p12', question: 'BTC spot ETF daily inflow > $1B again in Q2?', category: 'crypto',    yesPct: 57,  volume: '$4.8M',  change: +2.0,  resolves: 'Jun 30, 2026',  source: 'Manifold'   },
  // Corporate
  { id: 'p13', question: 'NVIDIA stock above $1,000 by end of 2026?',    category: 'corporate', yesPct: 44,  volume: '$7.2M',  change: +1.8,  resolves: 'Dec 31, 2026',  source: 'Kalshi'     },
  { id: 'p14', question: 'Apple announces AR glasses at WWDC 2026?',     category: 'corporate', yesPct: 62,  volume: '$3.1M',  change: +8.4,  resolves: 'Jun 13, 2026',  source: 'Polymarket' },
  { id: 'p15', question: 'Tesla CEO change in 2026?',                    category: 'corporate', yesPct: 21,  volume: '$11.8M', change: -0.5,  resolves: 'Dec 31, 2026',  source: 'Polymarket' },
  // Political
  { id: 'p16', question: 'US tariffs on China reduced before July 2026?', category: 'political', yesPct: 33,  volume: '$14.2M', change: -4.8,  resolves: 'Jul 1, 2026',   source: 'Polymarket' },
  { id: 'p17', question: 'Any G7 country enters recession in 2026?',     category: 'political', yesPct: 45,  volume: '$6.0M',  change: +2.2,  resolves: 'Dec 31, 2026',  source: 'Manifold'   },
]

// ─── Watchlist (default) ──────────────────────────────────────────────────────

export const defaultWatchlist = ['NVDA', 'MSFT', 'AAPL', 'TSLA', 'GOOG', 'META', 'BTC', 'ETH', 'EUR/USD', 'GBP/USD']

export const defaultInterests = {
  stocks: true, crypto: true, forex: true,
  sectors: ['Technology', 'Financials', 'Healthcare', 'Energy'],
}
