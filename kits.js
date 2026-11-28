// ============================================================
//  RETRO KIT VAULT — stock list
//  To add a shirt: drop photos in /images, then copy one block
//  and change the details. Set sold:true to mark it sold.
//  team:  kits with the same team are shown together
//  tier:  "icon" (signed / star player / rare retro), "hero", "gold", "silver"
//  retro: true puts it in the Retro Classics menu
// ============================================================

// Order the team sections appear in on the site
window.TEAM_ORDER = [
  "Manchester United", "FC Barcelona", "Wellington Phoenix",
  "Formula 1", "More Clubs & Countries"
];

window.KITS = [
  // ---------------- MANCHESTER UNITED ----------------
  {
    id: "manutd-9496-third", team: "Manchester United",
    name: "Man United Third", season: "1994–96", sport: "Football", tier: "icon", retro: true,
    rating: 95, signed: false, price: 349, size: "See photos / ask",
    blurb: "The legendary blue-and-white 'names' shirt, with every past player's name woven through the stripes, the club coat of arms and Sharp across the chest. Cantona-era classic.",
    stats: { ERA: "94–96", FIT: "RETRO", CON: "8/10" },
    images: ["images/manutd-9496-third.jpg"]
  },
  {
    id: "manutd-9697", team: "Manchester United",
    name: "Man United Home", season: "1996/97", sport: "Football", tier: "icon", retro: true,
    rating: 94, signed: false, price: 329, size: "See photos / ask",
    blurb: "Umbro-era home with Old Trafford 'Theatre of Dreams' shadow print and the Sharp sponsor. Beckham's breakout season.",
    stats: { ERA: "96/97", FIT: "RETRO", CON: "8/10" },
    images: ["images/manutd-9697.jpg"]
  },
  {
    id: "manutd-2122-ronaldo", team: "Manchester United",
    name: "Man United Home Ronaldo #7", season: "2021/22", sport: "Football", tier: "icon", star: true,
    rating: 96, signed: false, price: 299, size: "See photos / ask",
    blurb: "adidas HEAT.RDY authentic (player-spec) home with RONALDO 7 and Premier League sleeve-style name set. From the season he came home.",
    stats: { ERA: "21/22", FIT: "AUTH", CON: "9/10" },
    images: ["images/manutd-2122-ronaldo-back.jpg", "images/manutd-2122-ronaldo-front.jpg"]
  },
  {
    id: "manutd-2223-authentic", team: "Manchester United",
    name: "Man United Home Authentic", season: "2022/23", sport: "Football", tier: "hero",
    rating: 90, signed: false, price: 149, size: "See photos / ask",
    blurb: "adidas HEAT.RDY authentic (player-spec) version with the polo collar. Ten Hag's first season.",
    stats: { ERA: "22/23", FIT: "AUTH", CON: "9/10" },
    images: ["images/manutd-2223-authentic.jpg"]
  },
  {
    id: "manutd-2425-ls", team: "Manchester United",
    name: "Man United Home Long Sleeve", season: "2024/25", sport: "Football", tier: "gold",
    rating: 87, signed: false, price: 139, size: "See photos / ask",
    blurb: "adidas long-sleeve home with the Snapdragon front. Hard to find in long sleeve.",
    stats: { ERA: "24/25", FIT: "L/S", CON: "9/10" },
    images: ["images/manutd-2425-ls.jpg"]
  },
  {
    id: "manutd-2122", team: "Manchester United",
    name: "Man United Home", season: "2021/22", sport: "Football", tier: "gold",
    rating: 86, signed: false, price: 119, size: "See photos / ask",
    blurb: "adidas AEROREADY home with the 'Youth · Courage · Success' neck tape. The Ronaldo-return season.",
    stats: { ERA: "21/22", FIT: "STD", CON: "8/10" },
    images: ["images/manutd-2122.jpg"]
  },

  // ---------------- FC BARCELONA ----------------
  {
    id: "barca-1415-neymar", team: "FC Barcelona",
    name: "Barça Home Neymar Jr #11", season: "2014/15", sport: "Football", tier: "icon", star: true, retro: true,
    rating: 96, signed: false, price: 299, size: "See photos / ask",
    blurb: "Nike Dri-FIT home from the treble season: MSN up front, Qatar Airways on the chest, UNICEF and NEYMAR JR 11 on the back.",
    stats: { ERA: "14/15", FIT: "NIKE", CON: "9/10" },
    images: ["images/barca-1415-neymar-back.jpg", "images/barca-1415-neymar-front.jpg"]
  },
  {
    id: "barca-2324", team: "FC Barcelona",
    name: "Barça Home with Patches", season: "2023/24", sport: "Football", tier: "icon", badge: "Patches",
    rating: 93, signed: false, price: 229, size: "See photos / ask",
    blurb: "Nike 2023/24 home with the fade stripes and yellow Spotify logo, plus the Champions League starball and Foundation sleeve patches. UNHCR/ACNUR and the Senyera flag on the back.",
    stats: { ERA: "23/24", FIT: "PATCH", CON: "9/10" },
    images: ["images/barca-2324.jpg", "images/barca-unhcr.jpg"]
  },

  {
    id: "barca-2223", team: "FC Barcelona",
    name: "Barça Home Fan Tee", season: "2022/23", sport: "Football", tier: "silver",
    rating: 78, signed: false, price: 69, size: "L",
    blurb: "Official Barça fan tee in the 22/23 stripes with the Spotify front. Fan version, not the Nike match shirt.",
    stats: { ERA: "22/23", FIT: "FAN", CON: "8/10" },
    images: ["images/barca-2223.jpg"]
  },


  // ---------------- WELLINGTON PHOENIX ----------------
  {
    id: "phoenix-signed", team: "Wellington Phoenix",
    name: "Phoenix Home Squad-Signed", season: "Paladin era", sport: "Football", tier: "icon",
    rating: 96, signed: true, price: 349, size: "See photos / ask",
    blurb: "Home shirt signed by the squad: 25+ player signatures across the front, many with numbers. A one-off piece of Nix history.",
    stats: { ERA: "PAL", SIG: "25+", CON: "9/10" },
    images: ["images/phoenix-signed.jpg"]
  },
  {
    id: "phoenix-home-2324", team: "Wellington Phoenix",
    name: "Phoenix Home", season: "Dynasty era", sport: "Football", tier: "gold",
    rating: 86, signed: false, price: 119, size: "See photos / ask",
    blurb: "Dynasty home shirt with the kōwhaiwhai pattern through the black stripes. Entelar Group front.",
    stats: { ERA: "DYN", FIT: "STD", CON: "9/10" },
    images: ["images/phoenix-home-2324.jpg"]
  },
  {
    id: "phoenix-training", team: "Wellington Phoenix",
    name: "Phoenix Training Top", season: "Dynasty era", sport: "Football", tier: "silver",
    rating: 80, signed: false, price: 79, size: "See photos / ask",
    blurb: "Black, yellow and white Dynasty training top. Great everyday wear for match days.",
    stats: { ERA: "DYN", FIT: "TRN", CON: "8/10" },
    images: ["images/phoenix-training.jpg"]
  },

  // ---------------- F1 ----------------
  {
    id: "redbull-2023", team: "Formula 1",
    name: "Red Bull Racing Team Tee", season: "2023", sport: "F1", tier: "icon",
    rating: 94, signed: true, price: 279, size: "See photos / ask",
    blurb: "Castore 2023 team kit from the record-breaking RB19 season. Signed. Front, back and sleeve sponsors all crisp.",
    stats: { ERA: "'23", SIG: "YES", CON: "9/10" },
    images: ["images/redbull-front.jpg", "images/redbull-front2.jpg", "images/redbull-back.jpg"]
  },
  {
    id: "mclaren-ricciardo", team: "Formula 1",
    name: "McLaren Ricciardo #3 Team Tee", season: "2022", sport: "F1", tier: "icon",
    rating: 93, signed: true, price: 249, size: "See photos / ask",
    blurb: "Castore 2022 driver tee with RICCIARDO 3 on the back and the DR3 signature on the chest. Daniel's final full McLaren season.",
    stats: { ERA: "'22", SIG: "DR3", CON: "9/10" },
    images: ["images/mclaren-front.jpg", "images/mclaren-back.jpg"]
  },
  {
    id: "mercedes-2022", team: "Formula 1",
    name: "Mercedes-AMG Petronas Team Tee", season: "2022", sport: "F1", tier: "gold",
    rating: 87, signed: false, price: 119, size: "See photos / ask",
    blurb: "Tommy Hilfiger x Stichd 2022 team tee. Striped collar and cuffs, big PETRONAS across the back.",
    stats: { ERA: "'22", FIT: "TEAM", CON: "8/10" },
    images: ["images/merc-front.jpg", "images/merc-back.jpg"]
  },

  // ---------------- OTHERS ----------------
  {
    id: "psg-prematch", team: "More Clubs & Countries",
    name: "PSG Pre-Match Top", season: "Nike Dri-FIT", sport: "Football", tier: "silver",
    rating: 82, signed: false, price: 99, size: "See photos / ask",
    blurb: "Navy and sky-blue pre-match style top with the ALL Accor Live Limitless front.",
    stats: { ERA: "PSG", FIT: "STD", CON: "8/10" },
    images: ["images/psg-prematch.jpg"]
  },
  {
    id: "brazil-2022-away", team: "More Clubs & Countries",
    name: "Brasil Away", season: "World Cup 2022", sport: "Football", tier: "hero",
    rating: 89, signed: false, price: 129, size: "See photos / ask",
    blurb: "Nike Qatar 2022 away with the jaguar-print sleeves. One of the best kits of the tournament.",
    stats: { ERA: "WC22", FIT: "STD", CON: "9/10" },
    images: ["images/brazil-2022-away.jpg"]
  },
  {
    id: "south-africa-heritage", team: "More Clubs & Countries",
    name: "South Africa Heritage Shirt", season: "adidas Originals", sport: "Football", tier: "hero", retro: true,
    rating: 88, signed: false, price: 149, size: "See photos / ask",
    blurb: "adidas Originals Bafana Bafana shirt in deep green with gold three stripes, trefoil and white retro collar.",
    stats: { ERA: "ORIG", FIT: "RETRO", CON: "9/10" },
    images: ["images/south-africa-heritage.jpg"]
  }
];

window.SELLER_EMAIL = "Jarrodsingh@xtra.co.nz";
