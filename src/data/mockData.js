export const INITIAL_MATCHES = [
  {
    id: "CRIC-001",
    sport: "cricket",
    status: "live", // live, upcoming, completed
    title: "3rd T20I • Australia Tour of India",
    team1: { name: "India", code: "IND", score: "184/3", overs: "17.2", flag: "🇮🇳" },
    team2: { name: "Australia", code: "AUS", score: "178/8", overs: "20.0", flag: "🇦🇺" },
    summary: "India need 5 runs in 16 balls to win",
    venue: "M. Chinnaswamy Stadium, Bengaluru",
    odds: { team1: "1.25", team2: "4.10" },
    batsmen: [
      { name: "Virat Kohli", runs: 74, balls: 42, fours: 6, sixes: 4, strikeRate: "176.19", isStriker: true },
      { name: "Hardik Pandya", runs: 28, balls: 11, fours: 2, sixes: 3, strikeRate: "254.54", isStriker: false }
    ],
    bowler: { name: "Mitchell Starc", overs: "3.2", runs: 38, wickets: 1, economy: "11.40" },
    crr: "10.61",
    rrr: "1.88",
    commentary: [
      { over: "17.2", text: "Starc to Hardik Pandya, SIX! Smashed over long-on! Massive hit, into the 2nd tier!", type: "six" },
      { over: "17.1", text: "Starc to Hardik Pandya, FOUR! SubLime timing through extra cover.", type: "four" },
      { over: "16.6", text: "Zampa to Kohli, 1 run, driven down to long-off.", type: "single" },
      { over: "16.5", text: "Zampa to Kohli, SIX! Picked up off the pads and dispatched over deep mid-wicket!", type: "six" },
      { over: "16.4", text: "Zampa to Hardik Pandya, 1 run, worked away towards deep square leg.", type: "single" }
    ],
    stats: {
      team1Boundaries: "18 Fours • 9 Sixes",
      team2Boundaries: "15 Fours • 7 Sixes",
      winProbability: "IND 94% • AUS 6%"
    }
  },
  {
    id: "CRIC-002",
    sport: "cricket",
    status: "live",
    title: "IPL Mega Match • Blockbuster Night",
    team1: { name: "Chennai Super Kings", code: "CSK", score: "162/4", overs: "16.4", flag: "🦁" },
    team2: { name: "Mumbai Indians", code: "MI", score: "187/6", overs: "20.0", flag: "💙" },
    summary: "CSK need 26 runs in 20 balls",
    venue: "MA Chidambaram Stadium, Chennai",
    odds: { team1: "1.65", team2: "2.25" },
    batsmen: [
      { name: "Shivam Dube", runs: 51, balls: 24, fours: 3, sixes: 5, strikeRate: "212.50", isStriker: true },
      { name: "Ravindra Jadeja", runs: 14, balls: 8, fours: 1, sixes: 1, strikeRate: "175.00", isStriker: false }
    ],
    bowler: { name: "Jasprit Bumrah", overs: "3.4", runs: 22, wickets: 2, economy: "6.00" },
    crr: "9.72",
    rrr: "7.80",
    commentary: [
      { over: "16.4", text: "Bumrah to Dube, 2 runs, flicked fine past short fine leg.", type: "double" },
      { over: "16.3", text: "Bumrah to Dube, DOT BALL! Perfect yorker on middle stump.", type: "dot" },
      { over: "16.2", text: "Bumrah to Jadeja, 1 run, tapped towards mid-wicket.", type: "single" }
    ],
    stats: {
      team1Boundaries: "14 Fours • 8 Sixes",
      team2Boundaries: "16 Fours • 10 Sixes",
      winProbability: "CSK 62% • MI 38%"
    }
  },
  {
    id: "FOOT-001",
    sport: "football",
    status: "live",
    title: "UEFA Champions League • Semi Final",
    team1: { name: "Real Madrid", code: "RMA", score: "2", overs: "78'", flag: "👑" },
    team2: { name: "Manchester City", code: "MCI", score: "2", overs: "78'", flag: "🩵" },
    summary: "78th Minute • High Intensity Thriller",
    venue: "Santiago Bernabéu, Madrid",
    odds: { team1: "2.10", team2: "2.05" },
    scorers: [
      { team: "RMA", player: "Vinícius Jr (34')", type: "goal" },
      { team: "RMA", player: "Jude Bellingham (62')", type: "goal" },
      { team: "MCI", player: "Erling Haaland (19')", type: "goal" },
      { team: "MCI", player: "Kevin De Bruyne (71')", type: "goal" }
    ],
    possession: { team1: 48, team2: 52 },
    shotsOnTarget: { team1: 7, team2: 9 },
    commentary: [
      { over: "78'", text: "Yellow Card! Rodri commits a tactical foul near center circle.", type: "card" },
      { over: "74'", text: "CHANCE! Vinicius Jr curls it just wide of the far post!", type: "chance" },
      { over: "71'", text: "GOAL! Kevin De Bruyne scores a magnificent freekick from 25 yards!", type: "goal" }
    ],
    stats: {
      team1Boundaries: "12 Shots (7 on target)",
      team2Boundaries: "15 Shots (9 on target)",
      winProbability: "Draw 45% • RMA 30% • MCI 25%"
    }
  },
  {
    id: "CRIC-003",
    sport: "cricket",
    status: "upcoming",
    title: "1st ODI • England Tour of South Africa",
    team1: { name: "England", code: "ENG", score: "-", overs: "-", flag: "🏴󠁧󠁢󠁥󠁮󠁧󠁿" },
    team2: { name: "South Africa", code: "SA", score: "-", overs: "-", flag: "🇿🇦" },
    summary: "Starts Today at 7:30 PM IST",
    venue: "Lord's Cricket Ground, London",
    odds: { team1: "1.80", team2: "2.00" },
    crr: "-",
    rrr: "-",
    commentary: [],
    stats: { winProbability: "ENG 52% • SA 48%" }
  },
  {
    id: "FOOT-002",
    sport: "football",
    status: "upcoming",
    title: "Indian Super League • Derby Night",
    team1: { name: "Kerala Blasters", code: "KBFC", score: "-", overs: "-", flag: "🟡" },
    team2: { name: "Mohun Bagan SG", code: "MBSG", score: "-", overs: "-", flag: "🔴" },
    summary: "Starts Tomorrow at 8:00 PM IST",
    venue: "Jawaharlal Nehru Stadium, Kochi",
    odds: { team1: "2.40", team2: "1.90" },
    commentary: [],
    stats: { winProbability: "KBFC 45% • MBSG 55%" }
  },
  {
    id: "CRIC-004",
    sport: "cricket",
    status: "completed",
    title: "Final • Asia Cup 2026",
    team1: { name: "India", code: "IND", score: "214/4 (20.0)", overs: "20.0", flag: "🇮🇳" },
    team2: { name: "Pakistan", code: "PAK", score: "168/10 (18.4)", overs: "18.4", flag: "🇵🇰" },
    summary: "India won by 46 runs • Champions 🏆",
    venue: "R. Premadasa Stadium, Colombo",
    odds: { team1: "WON", team2: "LOST" },
    crr: "10.70",
    rrr: "-",
    commentary: [],
    stats: { winProbability: "India Champions" }
  }
];

export const INITIAL_TRANSACTIONS = [
  { id: "TXN-98421", type: "deposit", amount: 2000, gateway: "UPI / PhonePe", status: "Success", time: "10 mins ago" },
  { id: "TXN-87319", type: "withdrawal", amount: 1500, gateway: "Instant Bank UPI", status: "Fast Cashout", time: "2 hours ago" },
  { id: "TXN-65412", type: "reward", amount: 500, gateway: "Referral Bonus", status: "Success", time: "1 day ago" },
  { id: "TXN-43109", type: "deposit", amount: 5000, gateway: "Paytm Wallet", status: "Success", time: "2 days ago" }
];

export const WHY_US_FEATURES = [
  {
    icon: "Zap",
    title: "⚡ Fast Platform",
    description: "Sub-second live match updates and zero-lag streaming engine designed for sports lovers."
  },
  {
    icon: "ShieldCheck",
    title: "🔒 Secure Transactions",
    description: "256-bit encrypted wallet with instant deposits via Google Pay, PhonePe, Paytm & UPI."
  },
  {
    icon: "TrendingUp",
    title: "📈 Live Score Updates",
    description: "Ball-by-ball cricket commentary, live overs, run-rates, and minute-by-minute football stats."
  },
  {
    icon: "Smartphone",
    title: "📱 Mobile Friendly",
    description: "Optimized for high performance on Android & iOS mobile devices with dark gaming aesthetics."
  },
  {
    icon: "Target",
    title: "🎯 Modern UI",
    description: "Glassmorphism design, vibrant electric cyan glow, and intuitive sports match center."
  },
  {
    icon: "Moon",
    title: "🌙 Dark Gaming Theme",
    description: "Eye-friendly sleek #0A0A0A dark mode tailored for late-night sports match viewings."
  }
];

export const FAQS = [
  {
    q: "How fast are withdrawals processed on Brahman Gaming?",
    a: "Withdrawals are processed instantly through our automated UPI and Bank transfer engine, usually crediting within 2 to 5 minutes."
  },
  {
    q: "How do I join the official Telegram Community?",
    a: "Click on the 'Join Telegram' button in the top navigation or footer to get direct access to live match predictions, updates, and 24x7 community chat."
  },
  {
    q: "Can I track both Cricket and Football live scores?",
    a: "Yes! Our Match Center supports detailed live ball-by-ball cricket scores as well as minute-by-minute football stats and goal alerts."
  },
  {
    q: "What deposit payment methods are supported?",
    a: "We support Google Pay, PhonePe, Paytm, BHIM UPI, Net Banking, and direct QR Code scanning."
  }
];
