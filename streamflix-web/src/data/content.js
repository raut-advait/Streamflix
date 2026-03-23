// TMDB Image Base URLs
export const TMDB_IMAGE_BASE = "https://image.tmdb.org/t/p/w500";
export const TMDB_BACKDROP_BASE = "https://image.tmdb.org/t/p/original";
export const PLACEHOLDER_IMAGE = "https://via.placeholder.com/300x450?text=Streamflix";

// Movies Data
export const movies = [
  {
    id: 1,
    title: "Extraction 2",
    year: 2023,
    runtime: "2h 2m",
    genres: ["Action", "Thriller"],
    rating: 7.0,
    votes: "142K",
    director: "Sam Hargrave",
    cast: ["Chris Hemsworth", "Golshifteh Farahani", "Adam Bessa", "Olga Kurylenko"],
    language: "English",
    description: "After barely surviving his grievous wounds from his mission in Dhaka, Bangladesh, Tyler Rake is recruited back to extract a family from the clutches of a Georgian gangster — this time, from one of the world's deadliest prisons.",
    tagline: "Back from the brink.",
    poster_path: null,
    backdrop_path: null,
    plan_required: "Basic",
    streamflix_original: true,
  },
  {
    id: 2,
    title: "The Gray Man",
    year: 2022,
    runtime: "2h 2m",
    genres: ["Action", "Thriller", "Spy"],
    rating: 6.4,
    votes: "215K",
    director: "Anthony Russo, Joe Russo",
    cast: ["Ryan Gosling", "Chris Evans", "Ana de Armas", "Regé-Jean Page"],
    language: "English",
    description: "When the CIA's most skilled operative — whose true identity is known to none — accidentally uncovers dark agency secrets, a psychopathic former colleague puts a bounty on his head, setting off a global manhunt by international assassins.",
    tagline: "The CIA's deadliest asset is now their most wanted target.",
    poster_path: null,
    backdrop_path: null,
    plan_required: "Basic",
    streamflix_original: true,
  },
  {
    id: 3,
    title: "Don't Look Up",
    year: 2021,
    runtime: "2h 18m",
    genres: ["Sci-Fi", "Comedy", "Drama"],
    rating: 7.2,
    votes: "487K",
    director: "Adam McKay",
    cast: ["Leonardo DiCaprio", "Jennifer Lawrence", "Meryl Streep", "Cate Blanchett"],
    language: "English",
    description: "Two low-level astronomers must go on a giant media tour to warn mankind of an approaching comet that will destroy planet Earth — but nobody seems to care.",
    tagline: "Based on the upcoming disaster.",
    poster_path: null,
    backdrop_path: null,
    plan_required: "Premium",
    streamflix_original: true,
  },
  {
    id: 4,
    title: "Bird Box",
    year: 2018,
    runtime: "2h 4m",
    genres: ["Horror", "Thriller", "Drama"],
    rating: 6.6,
    votes: "323K",
    director: "Susanne Bier",
    cast: ["Sandra Bullock", "Trevante Rhodes", "John Malkovich", "Sarah Paulson"],
    language: "English",
    description: "When a mysterious force decimates the world's population, a mother must find the strength to flee with her children down a treacherous river — all without ever looking.",
    tagline: "Never lose sight of survival.",
    poster_path: null,
    backdrop_path: null,
    plan_required: "Basic",
    streamflix_original: true,
  },
  {
    id: 5,
    title: "The Adam Project",
    year: 2022,
    runtime: "1h 46m",
    genres: ["Sci-Fi", "Adventure", "Comedy"],
    rating: 6.7,
    votes: "178K",
    director: "Shawn Levy",
    cast: ["Ryan Reynolds", "Mark Ruffalo", "Jennifer Garner", "Walker Scobell"],
    language: "English",
    description: "A time-traveling fighter pilot teams up with his 12-year-old self and his late father to come to terms with his past while saving the future.",
    tagline: "The greatest adventure is coming home.",
    poster_path: null,
    backdrop_path: null,
    plan_required: "Basic",
    streamflix_original: true,
  },
  {
    id: 6,
    title: "Enola Holmes",
    year: 2020,
    runtime: "2h 3m",
    genres: ["Mystery", "Adventure", "Comedy"],
    rating: 6.6,
    votes: "156K",
    director: "Harry Bradbeer",
    cast: ["Millie Bobby Brown", "Henry Cavill", "Sam Claflin", "Helena Bonham Carter"],
    language: "English",
    description: "While searching for her missing mother, Enola Holmes becomes embroiled in a mysterious case involving a runaway lord — outsmarting her famous older brother Sherlock along the way.",
    tagline: "Mystery runs in the family.",
    poster_path: null,
    backdrop_path: null,
    plan_required: "Basic",
    streamflix_original: false,
  },
  {
    id: 7,
    title: "Glass Onion",
    year: 2022,
    runtime: "2h 19m",
    genres: ["Mystery", "Comedy", "Thriller"],
    rating: 7.1,
    votes: "264K",
    director: "Rian Johnson",
    cast: ["Daniel Craig", "Edward Norton", "Janelle Monáe", "Kate Hudson"],
    language: "English",
    description: "Tech billionaire Miles Bron invites his inner circle of friends to his private island in Greece for a Murder Mystery weekend. But when someone turns up dead, detective Benoit Blanc must unravel the layers of deceit.",
    tagline: "A Knives Out Mystery.",
    poster_path: null,
    backdrop_path: null,
    plan_required: "Premium",
    streamflix_original: false,
  },
  {
    id: 8,
    title: "Knives Out",
    year: 2019,
    runtime: "2h 10m",
    genres: ["Mystery", "Comedy", "Drama"],
    rating: 7.9,
    votes: "512K",
    director: "Rian Johnson",
    cast: ["Daniel Craig", "Ana de Armas", "Chris Evans", "Jamie Lee Curtis"],
    language: "English",
    description: "A detective investigates the death of a patriarch of an eccentric, combative family. The twists and turns keep coming in this sharp, funny whodunit.",
    tagline: "Hell, any of them could have done it.",
    poster_path: null,
    backdrop_path: null,
    plan_required: "Basic",
    streamflix_original: false,
  },
  {
    id: 9,
    title: "Bullet Train",
    year: 2022,
    runtime: "2h 6m",
    genres: ["Action", "Comedy", "Thriller"],
    rating: 7.3,
    votes: "389K",
    director: "David Leitch",
    cast: ["Brad Pitt", "Joey King", "Aaron Taylor-Johnson", "Brian Tyree Henry"],
    language: "English",
    description: "Five assassins aboard a swiftly-moving bullet train from Tokyo to Kyoto discover that their missions have a great deal in common. A stylish, violent action comedy.",
    tagline: "The harder they fall, the faster they ride.",
    poster_path: null,
    backdrop_path: null,
    plan_required: "Premium",
    streamflix_original: false,
  },
  {
    id: 10,
    title: "Murder Mystery 2",
    year: 2023,
    runtime: "1h 30m",
    genres: ["Comedy", "Mystery", "Action"],
    rating: 5.7,
    votes: "94K",
    director: "Jeremy Garelick",
    cast: ["Adam Sandler", "Jennifer Aniston", "Mark Strong", "Mélanie Laurent"],
    language: "English",
    description: "Nick and Audrey Spitz, now running their own detective agency, are invited to a friend's destination wedding but soon find themselves ensnared in an international kidnapping case.",
    tagline: "The case is wide open.",
    poster_path: null,
    backdrop_path: null,
    plan_required: "Basic",
    streamflix_original: true,
  },
];

// Series Data
export const series = [
  {
    id: 101,
    title: "Stranger Things",
    years: "2016–2025",
    seasons: 5,
    genres: ["Sci-Fi", "Horror", "Drama"],
    rating: 8.7,
    votes: "1.2M",
    creator: "The Duffer Brothers",
    cast: ["Millie Bobby Brown", "Finn Wolfhard", "David Harbour", "Winona Ryder"],
    language: "English",
    description: "When a young boy vanishes, a small town uncovers a mystery involving secret experiments, terrifying supernatural forces, and one very strange little girl. Set in the 1980s, it is a love letter to classic adventure movies.",
    tagline: "Every ending has a beginning.",
    poster_path: null,
    backdrop_path: null,
    plan_required: "Premium",
    streamflix_original: true,
    episodeData: {
      1: [
        { ep: 1, title: "The Vanishing of Will Byers", duration: "47m", synopsis: "On his way home from a friend's house, young Will sees something terrifying. Nearby, a strange girl is on the run." },
        { ep: 2, title: "The Weirdo on Maple Street", duration: "55m", synopsis: "Lucas, Mike and Dustin try to talk to the girl they found in the woods. Hopper questions an anxious Joyce." },
        { ep: 3, title: "Holly, Jolly", duration: "51m", synopsis: "An anguished Joyce makes a startling discovery. Elsewhere, an unlikely group of allies begin to communicate with the Upside Down." },
        { ep: 4, title: "The Body", duration: "55m", synopsis: "Refusing to believe Will is dead, Joyce tries to connect with her son. The boys give Eleven a makeover to sneak her into school." },
      ],
      2: [
        { ep: 1, title: "MADMAX", duration: "48m", synopsis: "As the town preps for Halloween, a high-scoring newcomer shakes up the arcade. Will feels like something is watching him." },
        { ep: 2, title: "Trick or Treat, Freak", duration: "56m", synopsis: "After Will shares a vision, Mike contemplates whether Eleven could still be alive. Joyce meets with Will's doctor." },
        { ep: 3, title: "The Pollywog", duration: "51m", synopsis: "Dustin makes a startling discovery and puts his trust in Steve. Will is given a piece of advice that may prove impossible to follow." },
        { ep: 4, title: "Will the Wise", duration: "46m", synopsis: "An ailing Will opens up to Joyce. A shaken Mike confides in Hopper. Eleven searches for a friend." },
      ],
    },
  },
  {
    id: 102,
    title: "Money Heist",
    years: "2017–2021",
    seasons: 5,
    genres: ["Thriller", "Crime", "Drama"],
    rating: 8.2,
    votes: "389K",
    creator: "Álex Pina",
    cast: ["Álvaro Morte", "Úrsula Corberó", "Itziar Ituño", "Pedro Alonso"],
    language: "Spanish",
    description: "A criminal mastermind who goes by 'The Professor' has a plan to pull off the biggest heist in recorded history — to print billions of euros in the Royal Mint of Spain. To help him carry out the ambitious plan, he recruits eight people with certain abilities.",
    tagline: "Live many lives. Die many times.",
    poster_path: null,
    backdrop_path: null,
    plan_required: "Basic",
    streamflix_original: false,
    episodeData: {
      1: [
        { ep: 1, title: "Efectuar lo acordado", duration: "50m", synopsis: "A mysterious man called the Professor recruits eight thieves and plans the perfect heist of the Royal Mint of Spain." },
        { ep: 2, title: "Imprudencias letales", duration: "45m", synopsis: "The heist begins but early mistakes put the robbers' mission in jeopardy as the hostages begin to resist." },
        { ep: 3, title: "Coge el dinero y corre", duration: "45m", synopsis: "The Professor talks to inspector Raquel Murillo. Inside the Mint, tensions escalate between the crew." },
        { ep: 4, title: "El origen de los tiempos", duration: "47m", synopsis: "Berlin takes control of the hostages. Tokyo and Rio's relationship creates problems for the team." },
      ],
      2: [
        { ep: 1, title: "Voilà", duration: "46m", synopsis: "With the Mint under siege, the gang faces mounting pressure from both the police and rebellious hostages." },
        { ep: 2, title: "Las leyes de la termodinámica", duration: "44m", synopsis: "The Professor's plan enters its critical phase. Berlin makes a ruthless decision." },
        { ep: 3, title: "Un dia de pesca", duration: "48m", synopsis: "Raquel Murillo gets closer to identifying the Professor. Inside, the crew faces an unexpected betrayal." },
        { ep: 4, title: "Cállate el cuerpo", duration: "47m", synopsis: "As the police close in, the Professor pulls off a brilliant counter-move to buy more time." },
      ],
    },
  },
  {
    id: 103,
    title: "Squid Game",
    years: "2021–present",
    seasons: 2,
    genres: ["Thriller", "Drama", "Survival"],
    rating: 8.0,
    votes: "614K",
    creator: "Hwang Dong-hyuk",
    cast: ["Lee Jung-jae", "Park Hae-soo", "Wi Ha-jun", "HoYeon Jung"],
    language: "Korean",
    description: "Hundreds of cash-strapped players accept a strange invitation to compete in children's games. Inside, a tempting prize awaits with deadly consequences — ₹38 billion for the winner.",
    tagline: "456 players. 1 winner. No way out.",
    poster_path: null,
    backdrop_path: null,
    plan_required: "Premium",
    streamflix_original: false,
    episodeData: {
      1: [
        { ep: 1, title: "Red Light, Green Light", duration: "60m", synopsis: "Seong Gi-hun, a divorced and indebted chauffeur, is invited to play a series of children's games for a chance at a life-changing prize." },
        { ep: 2, title: "Hell", duration: "63m", synopsis: "The 456 players reconvene in the real world, trying to return to their normal lives — but the real world may be far crueler." },
        { ep: 3, title: "The Man with the Umbrella", duration: "55m", synopsis: "Teams are formed for the second game. Gi-hun discovers an unlikely ally in the brutal competition." },
        { ep: 4, title: "Stick to the Team", duration: "53m", synopsis: "Players choose partners for the next game. Betrayal and alliance-forming reach a fever pitch." },
      ],
      2: [
        { ep: 1, title: "Jo-gak-bo", duration: "60m", synopsis: "Three years after the games, Gi-hun returns — this time with a mission. But the games have already begun again." },
        { ep: 2, title: "Halloween Party", duration: "55m", synopsis: "The new round of games introduces fresh horrors. New players reveal surprising depths." },
        { ep: 3, title: "One More Game", duration: "58m", synopsis: "A final twist upends everything players thought they understood about the rules." },
      ],
    },
  },
  {
    id: 104,
    title: "Wednesday",
    years: "2022–present",
    seasons: 2,
    genres: ["Mystery", "Comedy", "Horror"],
    rating: 8.1,
    votes: "417K",
    creator: "Alfred Gough, Miles Millar",
    cast: ["Jenna Ortega", "Gwendoline Christie", "Riki Lindhome", "Percy Hynes White"],
    language: "English",
    description: "Wednesday Addams is sent to Nevermore Academy, a quirky boarding school for outcasts. While mastering her psychic ability, she tries to unravel a monstrous killing spree that has terrorized the local town.",
    tagline: "She's got it all figured out — sort of.",
    poster_path: null,
    backdrop_path: null,
    plan_required: "Premium",
    streamflix_original: true,
    episodeData: {
      1: [
        { ep: 1, title: "Wednesday's Child Is Full of Woe", duration: "49m", synopsis: "After a piranha incident, Wednesday Addams is enrolled at Nevermore Academy — where she discovers her psychic powers." },
        { ep: 2, title: "Woe Is the Loneliest Number", duration: "46m", synopsis: "Wednesday hunts for answers about the monster sightings. She infiltrates a secret society." },
        { ep: 3, title: "Friend or Woe", duration: "45m", synopsis: "Wednesday navigates Nevermore's social scene as she investigates a mysterious map in the town." },
        { ep: 4, title: "Woe What a Night", duration: "50m", synopsis: "Wednesday attends the Rave'N dance but the evening takes a dark turn as the monster strikes again." },
      ],
    },
  },
  {
    id: 105,
    title: "The Crown",
    years: "2016–2023",
    seasons: 6,
    genres: ["Drama", "Historical", "Biography"],
    rating: 8.6,
    votes: "221K",
    creator: "Peter Morgan",
    cast: ["Imelda Staunton", "Jonathan Pryce", "Elizabeth Debicki", "Dominic West"],
    language: "English",
    description: "This drama follows the political rivalries and romance of Queen Elizabeth II's reign and the events that shaped the second half of the 20th century. A sweeping historical epic.",
    tagline: "Rule. Reign. Endure.",
    poster_path: null,
    backdrop_path: null,
    plan_required: "Basic",
    streamflix_original: true,
    episodeData: {
      1: [
        { ep: 1, title: "Wolferton Splash", duration: "58m", synopsis: "The young Princess Elizabeth marries Philip Mountbatten as the ailing King George VI reluctantly approves." },
        { ep: 2, title: "Hyde Park Corner", duration: "57m", synopsis: "With King George's condition worsening, Philip and Elizabeth tour the Commonwealth. Tragedy strikes." },
        { ep: 3, title: "Windsor", duration: "53m", synopsis: "Elizabeth begins her reign and navigates the tension between being a monarch and a wife." },
        { ep: 4, title: "Act of God", duration: "53m", synopsis: "London's Great Smog of 1952 tests Churchill's cabinet. Elizabeth faces her first political test." },
      ],
      2: [
        { ep: 1, title: "Misadventure", duration: "56m", synopsis: "The Crown faces a crisis as gossip about Philip's private life threatens the monarchy's image." },
        { ep: 2, title: "A Company of Men", duration: "53m", synopsis: "Philip joins a naval expedition. Elizabeth navigates growing tensions with the press." },
        { ep: 3, title: "Lisbon", duration: "52m", synopsis: "The Queen visits Portugal amid political pressure and a delicate diplomatic balancing act." },
      ],
    },
  },
];

// Watch Parties Data
export const watchParties = [
  {
    id: "wp1",
    title: "Friday Night Thriller Fest",
    contentId: 4,
    contentType: "movie",
    host: "Rahul_M",
    date: "2026-03-28",
    time: "21:00",
    privacy: "PUBLIC",
    attendees: 14,
    maxAttendees: 30,
    description: "Come watch Bird Box with fellow horror fans! No spoilers in chat please.",
  },
  {
    id: "wp2",
    title: "Squid Game S2 Marathon",
    contentId: 103,
    contentType: "series",
    host: "Priya_K",
    date: "2026-03-29",
    time: "18:00",
    privacy: "FRIENDS ONLY",
    attendees: 6,
    maxAttendees: 10,
    description: "Watching all of Season 2 in one go. Friends only — DM for invite.",
  },
  {
    id: "wp3",
    title: "Glass Onion Mystery Night",
    contentId: 7,
    contentType: "movie",
    host: "Ananya_S",
    date: "2026-03-23",
    time: "20:30",
    privacy: "PUBLIC",
    attendees: 28,
    maxAttendees: 50,
    description: "First-timers welcome! Try to solve the mystery before Blanc does.",
  },
  {
    id: "wp4",
    title: "Money Heist Rewatch",
    contentId: 102,
    contentType: "series",
    host: "Dev_R",
    date: "2026-03-30",
    time: "22:00",
    privacy: "PUBLIC",
    attendees: 41,
    maxAttendees: 100,
    description: "Bella Ciao! Starting from S1E1. The classic rewatch continues.",
  },
];

const WATCH_PARTIES_STORAGE_KEY = 'streamflix_watch_parties';

const readStoredWatchParties = () => {
  if (typeof window === 'undefined') {
    return [];
  }

  try {
    const raw = localStorage.getItem(WATCH_PARTIES_STORAGE_KEY);
    if (!raw) {
      return [];
    }

    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) {
      return [];
    }

    return parsed;
  } catch {
    return [];
  }
};

const writeStoredWatchParties = (parties) => {
  if (typeof window === 'undefined') {
    return;
  }

  localStorage.setItem(WATCH_PARTIES_STORAGE_KEY, JSON.stringify(parties));
};

export const getWatchParties = () => {
  const storedParties = readStoredWatchParties();
  const storedIds = new Set(storedParties.map((party) => party.id));
  const defaultParties = watchParties.filter((party) => !storedIds.has(party.id));

  return [...storedParties, ...defaultParties];
};

export const saveWatchParty = (party) => {
  const current = getWatchParties();
  const updated = [party, ...current.filter((existingParty) => existingParty.id !== party.id)];
  writeStoredWatchParties(updated);
  return party;
};

// Helper function to get content by ID
export const getContentById = (id, type) => {
  const numId = parseInt(id);
  if (type === 'movie') {
    return movies.find(m => m.id === numId);
  } else if (type === 'series') {
    return series.find(s => s.id === numId);
  }
  // Try both if type not specified
  return movies.find(m => m.id === numId) || series.find(s => s.id === numId);
};

// Helper function to get watch party by ID
export const getWatchPartyById = (id) => {
  return getWatchParties().find((wp) => wp.id === id);
};

// Helper function to get all content (movies + series)
export const getAllContent = () => {
  return [...movies, ...series];
};
