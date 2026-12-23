// shared.js — common state, seed data, and utilities for After Hours
// Imported by both script.js and gameplay.js via ES modules

export const STORAGE_KEY = "after-hours-prototype-state";

export const seedPublicPacks = [
  {
    id: "pub-1",
    categoryName: "Warm Up Energy",
    author: "HouseHost",
    isPublic: true,
    intensity: "Lite",
    source: "community",
    dares: [
      { id: "d1", text: "Do your best celebrity impression for 20 seconds.", type: "dare", enabled: true },
      { id: "d2", text: "Who here would survive longest in a zombie apocalypse?", type: "truth", enabled: true },
      { id: "d3", text: "Take one dramatic high-fashion runway walk across the room.", type: "dare", enabled: true },
      { id: "d13", text: "What's the last lie you told just to get out of social plans?", type: "truth", enabled: true },
      { id: "d14", text: "Deliver a passionate 30-second breakup speech to a couch pillow or lamp.", type: "dare", enabled: true },
      { id: "d15", text: "Take a sip if you've ever pretended to be on the phone to avoid someone in public.", type: "shot", enabled: true },
      { id: "d16", text: "Have you ever practiced an argument or speech in the mirror? What was it about?", type: "truth", enabled: true },
      { id: "d17", text: "Voice Box: For the next 2 rounds, you must sing everything you want to say.", type: "wildcard", enabled: true }
    ]
  },
  {
    id: "pub-2",
    categoryName: "Wild Night Out",
    author: "User123",
    isPublic: true,
    intensity: "Extreme",
    source: "community",
    dares: [
      { id: "d4", text: "Text someone in the room using only song lyrics for one minute.", type: "dare", enabled: true },
      { id: "d5", text: "Take a shot or reveal your most chaotic night-out story.", type: "shot", enabled: true },
      { id: "d6", text: "Let the group pick a dance you must perform right now.", type: "dare", enabled: true },
      { id: "d18", text: "Show the group the last three photos in your camera roll — no skipping.", type: "dare", enabled: true },
      { id: "d19", text: "What is something you searched on your phone this week you'd hate read aloud?", type: "truth", enabled: true },
      { id: "d20", text: "Take a sip if you've ever been kicked out of a bar, club, or venue.", type: "shot", enabled: true },
      { id: "d21", text: "Let the person to your left draw a tiny doodle on your hand or arm.", type: "dare", enabled: true },
      { id: "d22", text: "Confession Booth: Tell a secret nobody here knows. If it's shocking, everyone else drinks; if it's tame, take 2 sips.", type: "wildcard", enabled: true }
    ]
  },
  {
    id: "pub-3",
    categoryName: "After Dark",
    author: "NightShift",
    isPublic: true,
    intensity: "NSFW",
    source: "community",
    dares: [
      { id: "d7", text: "Reveal your boldest first-date move.", type: "truth", enabled: true },
      { id: "d8", text: "Whisper your best fake pickup line to the person on your left.", type: "dare", enabled: true },
      { id: "d9", text: "Take a sip if you've flirted your way out of trouble.", type: "shot", enabled: true },
      { id: "d23", text: "What is the most embarrassing thing you've ever done to get a crush's attention?", type: "truth", enabled: true },
      { id: "d24", text: "Who in this room do you think has the wildest dating history? Explain why.", type: "truth", enabled: true },
      { id: "d25", text: "Take a sip if you've ever sent a text to an ex you regretted before the night ended.", type: "shot", enabled: true },
      { id: "d26", text: "Give the person across from you your best 10-second slow-motion movie look.", type: "dare", enabled: true },
      { id: "d27", text: "Left vs. Right: Point left or right — that player must answer your next truth or take 2 sips.", type: "wildcard", enabled: true }
    ]
  },
  {
    id: "pub-4",
    categoryName: "Bar Cart Roulette",
    author: "MixMaster",
    isPublic: true,
    intensity: "Drinking",
    source: "community",
    dares: [
      { id: "d10", text: "Invent a house cocktail name for the person across from you.", type: "dare", enabled: true },
      { id: "d11", text: "Take a shot of your choice.", type: "shot", enabled: true },
      { id: "d12", text: "What drink order is your biggest red flag?", type: "truth", enabled: true },
      { id: "d28", text: "Take a sip if you've ever flirted with a bartender purely for free drinks.", type: "shot", enabled: true },
      { id: "d29", text: "Pour a mystery mix (water/soda/drink) and rate it like a snobby sommelier.", type: "dare", enabled: true },
      { id: "d30", text: "What's the worst hangover story you're willing to admit?", type: "truth", enabled: true },
      { id: "d31", text: "Drink with your non-dominant hand for the next 3 rounds — slip up and take a sip.", type: "wildcard", enabled: true },
      { id: "d32", text: "Give a 15-second dramatic toast to the host like it's a royal wedding.", type: "dare", enabled: true }
    ]
  },
  {
    id: "pub-5",
    categoryName: "King's Cup Classics",
    author: "RingOfFire",
    isPublic: true,
    intensity: "Drinking",
    source: "community",
    dares: [
      { id: "kc1", text: "Waterfall! Everyone starts drinking at the same time — you can't stop until the person to your left stops.", type: "shot", enabled: true },
      { id: "kc2", text: "Thumb Master: For the next 3 rounds, whenever you put your thumb on the table, last person to copy drinks.", type: "wildcard", enabled: true },
      { id: "kc3", text: "Question Master: Anyone who answers a direct question from you for the next 2 rounds must take a sip.", type: "wildcard", enabled: true },
      { id: "kc4", text: "Categories: Pick a category (e.g. Beer Brands, 90s Movies). Go around the circle; first person to blank drinks.", type: "dare", enabled: true },
      { id: "kc5", text: "Rhyme Time: Say a word. Go around the circle rhyming — first to hesitate or repeat takes a sip.", type: "dare", enabled: true },
      { id: "kc6", text: "Pick a Mate: Choose your drinking buddy. Whenever you drink for the next 3 rounds, they drink too.", type: "wildcard", enabled: true },
      { id: "kc7", text: "Heaven! Everyone point to the ceiling right now — last person to raise their hand drinks.", type: "shot", enabled: true },
      { id: "kc8", text: "Make a Rule: Invent a rule everyone must follow for 3 rounds (e.g. no saying 'drink' or 'no pointing').", type: "wildcard", enabled: true },
      { id: "kc9", text: "What's one house rule from a past party that went completely off the rails?", type: "truth", enabled: true }
    ]
  },
  {
    id: "pub-6",
    categoryName: "Never Have I Ever",
    author: "PartyDeck",
    isPublic: true,
    intensity: "Drinking",
    source: "community",
    dares: [
      { id: "nh1", text: "Never have I ever stalked an ex so deep I accidentally liked a photo from 3 years ago. Drink if you have!", type: "shot", enabled: true },
      { id: "nh2", text: "Never have I ever googled my own name to see what comes up. Take a sip if guilty.", type: "shot", enabled: true },
      { id: "nh3", text: "Never have I ever blamed a fart on a pet, a chair, or an appliance. Drink if you have!", type: "shot", enabled: true },
      { id: "nh4", text: "Never have I ever pretended to be sick to get out of work or social plans. Take a sip!", type: "shot", enabled: true },
      { id: "nh5", text: "Never have I ever fallen asleep on transit and missed my stop. Drink if guilty!", type: "shot", enabled: true },
      { id: "nh6", text: "Confess the pettiest reason you've ever stopped talking to someone.", type: "truth", enabled: true },
      { id: "nh7", text: "Act out your worst 'caught red-handed' moment in 15 seconds without speaking.", type: "dare", enabled: true },
      { id: "nh8", text: "Everyone who has eaten an entire family-sized bag of chips alone in one sitting takes a sip!", type: "wildcard", enabled: true }
    ]
  },
  {
    id: "pub-7",
    categoryName: "Most Likely To",
    author: "GroupVote",
    isPublic: true,
    intensity: "Lite",
    source: "community",
    dares: [
      { id: "ml1", text: "On 3, everyone points: Who's most likely to accidentally set their kitchen on fire making toast? Most votes sips!", type: "wildcard", enabled: true },
      { id: "ml2", text: "On 3, everyone points: Who's most likely to text a screenshot back to the person they were talking about?", type: "wildcard", enabled: true },
      { id: "ml3", text: "On 3, everyone points: Who's most likely to lose their phone, wallet, or keys on a night out?", type: "wildcard", enabled: true },
      { id: "ml4", text: "On 3, everyone points: Who's most likely to show up fashionably late to their own wedding?", type: "wildcard", enabled: true },
      { id: "ml5", text: "Who in this room is most likely to end up on a reality dating show, and what's their tagline?", type: "truth", enabled: true },
      { id: "ml6", text: "Do an impression of the person sitting to your right ordering food at 2 AM.", type: "dare", enabled: true },
      { id: "ml7", text: "Take a sip if you've ever slept through three or more consecutive alarms.", type: "shot", enabled: true },
      { id: "ml8", text: "What's the most absurd thing you've ever ordered on a delivery app after midnight?", type: "truth", enabled: true }
    ]
  },
  {
    id: "pub-8",
    categoryName: "Truth or Drink",
    author: "LateNight",
    isPublic: true,
    intensity: "Extreme",
    source: "community",
    dares: [
      { id: "td1", text: "Answer truthfully or take 2 sips: What's a secret opinion you hold that would get you judged by this group?", type: "truth", enabled: true },
      { id: "td2", text: "Answer truthfully or drink: If you had to swap lives with someone in this room for 24 hours, who and why?", type: "truth", enabled: true },
      { id: "td3", text: "Answer truthfully or take 2 sips: What's the biggest white lie you've told someone at this party?", type: "truth", enabled: true },
      { id: "td4", text: "Answer truthfully or drink: Who here gave the best first impression — and who gave the worst?", type: "truth", enabled: true },
      { id: "td5", text: "Let the player across from you send one harmless emoji to the 3rd person in your recent texts.", type: "dare", enabled: true },
      { id: "td6", text: "Take a sip and rate everyone's outfit tonight on a 10-second red-carpet commentary.", type: "shot", enabled: true },
      { id: "td7", text: "Reverse Uno: Whoever suggested the last prompt must answer this round's truth or take a sip instead!", type: "wildcard", enabled: true },
      { id: "td8", text: "Staring Contest: Pick two people to lock eyes right now. First to blink or laugh takes 2 sips.", type: "wildcard", enabled: true }
    ]
  },
  {
    id: "pub-9",
    categoryName: "Chaos Wildcards",
    author: "AfterHours",
    isPublic: true,
    intensity: "Extreme",
    source: "community",
    dares: [
      { id: "cw1", text: "The Hydra: Everyone except you must stand up, spin around twice, and sit down. Last one sitting drinks!", type: "wildcard", enabled: true },
      { id: "cw2", text: "Body Swap: For the next 2 rounds, swap seats with the person across from you and play as each other.", type: "wildcard", enabled: true },
      { id: "cw3", text: "The Statue: Pick a trigger word. For the next 5 minutes, anyone who says it makes you freeze for 5 seconds.", type: "wildcard", enabled: true },
      { id: "cw4", text: "Speak in a completely different accent until your next turn — break character and take a sip.", type: "dare", enabled: true },
      { id: "cw5", text: "Take a sip if you're currently holding your phone or checked it in the last 2 minutes.", type: "shot", enabled: true },
      { id: "cw6", text: "What's the most chaotic group chat message you've sent this month?", type: "truth", enabled: true },
      { id: "cw7", text: "Do 10 squats while naming 5 movies — fail and take a sip.", type: "dare", enabled: true },
      { id: "cw8", text: "Rule Maker: Nobody can say anyone's first name for the next 2 rounds. Slip up = 1 sip.", type: "wildcard", enabled: true }
    ]
  }
];

export const seedLibraryPacks = [
  {
    id: "my-1",
    categoryName: "Friends Only",
    author: "You",
    isPublic: false,
    intensity: "Lite",
    source: "local",
    dares: [
      { id: "m1", text: "Swap phones with someone for one selfie.", type: "dare", enabled: true },
      { id: "m2", text: "Who was your very first crush?", type: "truth", enabled: true },
      { id: "m3", text: "Take a sip of your drink and make a dramatic toast to the group.", type: "shot", enabled: true },
      { id: "m4", text: "Who in this group would you call first to help hide a terrible haircut?", type: "truth", enabled: true },
      { id: "m5", text: "Let the group pick your phone wallpaper for the next 10 minutes.", type: "dare", enabled: true },
      { id: "m6", text: "Take a sip if you've ever ghosted someone and blamed 'busy week'.", type: "shot", enabled: true },
      { id: "m7", text: "Group Vote: Everyone points to who takes the best selfies — winner gives a 5-second pose.", type: "wildcard", enabled: true },
      { id: "m8", text: "Show your screen time report for today to the table.", type: "dare", enabled: true }
    ]
  }
];

// Fix #4: expanded inferType with richer keyword matching
export function inferType(text) {
  const lower = text.toLowerCase();
  const shotWords = ["shot", "sip", "drink", "chug", "take a", "bottoms up", "down your"];
  const truthWords = [
    "truth", "who ", "what ", "when ", "where ", "why ", "how ",
    "reveal", "confess", "admit", "tell ", "have you", "have you ever",
    "would you", "do you", "did you", "your biggest", "your most",
    "your worst", "your best", "your last"
  ];
  if (shotWords.some((w) => lower.includes(w))) return "shot";
  if (truthWords.some((w) => lower.includes(w))) return "truth";
  return "dare";
}

export function normalizeState(nextState) {
  const libraryPacks = dedupePacksById(
    nextState.libraryPacks?.length ? nextState.libraryPacks : structuredClone(seedLibraryPacks)
  );
  const publicPacks = dedupePacksByIdentity(
    nextState.publicPacks?.length ? nextState.publicPacks : structuredClone(seedPublicPacks)
  );
  const availableCategoryIds = new Set(libraryPacks.map((p) => p.id));
  const selectedCategoryIds = (
    nextState.selectedCategoryIds?.length ? nextState.selectedCategoryIds : ["my-1", "pub-1"]
  ).filter((id, i, ids) => availableCategoryIds.has(id) && ids.indexOf(id) === i);

  return {
    ...nextState,
    libraryPacks,
    publicPacks,
    selectedCategoryIds: selectedCategoryIds.length ? selectedCategoryIds : ["my-1", "pub-1"]
  };
}

export function dedupePacksById(packs) {
  const deduped = new Map();
  packs.forEach((pack) => {
    if (!pack?.id) return;
    deduped.set(pack.id, normalizePack(pack));
  });
  return Array.from(deduped.values());
}

export function dedupePacksByIdentity(packs) {
  const deduped = new Map();
  packs.forEach((pack) => {
    if (!pack) return;
    deduped.set(getPackIdentity(pack), normalizePack(pack));
  });
  return Array.from(deduped.values());
}

export function normalizePack(pack) {
  return {
    ...pack,
    categoryName: String(pack.categoryName || "Untitled Pack").trim(),
    author: String(pack.author || "Anonymous").trim(),
    source: pack.source || (pack.isPublic ? "community" : "local"),
    dares: Array.isArray(pack.dares)
      ? pack.dares
          .map((dare, index) => ({
            id: dare.id || `${pack.id || "pack"}-dare-${index}`,
            text: String(dare.text || "").trim(),
            type: dare.type || inferType(String(dare.text || "")),
            enabled: dare.enabled !== false
          }))
          .filter((dare) => dare.text)
      : []
  };
}

export function getPackIdentity(pack) {
  const name = String(pack?.categoryName || "").trim().toLowerCase();
  return name || String(pack?.id || "").trim().toLowerCase();
}

export function countEnabled(pack) {
  return pack.dares.filter((d) => d.enabled).length;
}

export function nextGuestPlayerName(players) {
  let i = 1;
  const names = new Set(players);
  while (names.has(`Player ${i}`)) i++;
  return `Player ${i}`;
}

export function capitalize(value) {
  return value.charAt(0).toUpperCase() + value.slice(1);
}

export function escapeHtml(value) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

export function loadState(defaults = {}) {
  const raw = localStorage.getItem(STORAGE_KEY);
  if (raw) {
    try {
      const parsed = JSON.parse(raw);
      return normalizeState({
        currentView: parsed.currentView || "home",
        playStep: parsed.playStep || "setup",
        playerMode: parsed.playerMode || "rotation",
        libraryPacks: parsed.libraryPacks || structuredClone(seedLibraryPacks),
        publicPacks: parsed.publicPacks || structuredClone(seedPublicPacks),
        selectedCategoryIds: parsed.selectedCategoryIds || ["my-1", "pub-1"],
        players: parsed.players || ["Alex", "Jamie", "Taylor"],
        selectedPlayer: parsed.selectedPlayer || "",
        selectedOutcome: parsed.selectedOutcome || "",
        selectedDare: parsed.selectedDare || "",
        currentPlayerIndex: parsed.currentPlayerIndex || 0,
        roundCount: parsed.roundCount || 0,
        playerTurnCounts: parsed.playerTurnCounts || {},
        ...defaults
      });
    } catch (_) {
      localStorage.removeItem(STORAGE_KEY);
    }
  }

  return normalizeState({
    currentView: "home",
    playStep: "setup",
    playerMode: "rotation",
    libraryPacks: structuredClone(seedLibraryPacks),
    publicPacks: structuredClone(seedPublicPacks),
    selectedCategoryIds: ["my-1", "pub-1"],
    players: ["Alex", "Jamie", "Taylor"],
    selectedPlayer: "",
    selectedOutcome: "",
    selectedDare: "",
    currentPlayerIndex: 0,
    roundCount: 0,
    playerTurnCounts: {},
    ...defaults
  });
}

export function saveStateToStorage(state) {
  const normalized = normalizeState(state);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(normalized));
  return normalized;
}