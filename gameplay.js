// gameplay.js — After Hours Prototype (improved)
// Fixes applied:
// #2  Wheel has visible SVG segment labels (TRUTH / DARE / SHOT / WILD)
// #3  Round counter tracked and displayed
// #6  currentPlayerIndex never reset in nextRound(), only in full reset
// #7  Skip / Pass button redraws a prompt without counting as a new turn
// #8  Guard banner shown if no game state / selectedCategoryIds found
// #9  button:disabled opacity handled in CSS; vibration on mobile spin

const STORAGE_KEY = "after-hours-prototype-state";
const POINTER_SPIN_DURATION = 2200;
const WHEEL_SPIN_DURATION = 2400;

// ─── Seed data (self-contained fallback) ──────────────────────────────────────

const seedPublicPacks = [
  {
    id: "pub-1", categoryName: "Warm Up Energy", author: "HouseHost",
    isPublic: true, intensity: "Lite", source: "community",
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
    id: "pub-2", categoryName: "Wild Night Out", author: "User123",
    isPublic: true, intensity: "Extreme", source: "community",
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
    id: "pub-3", categoryName: "After Dark", author: "NightShift",
    isPublic: true, intensity: "NSFW", source: "community",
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
    id: "pub-4", categoryName: "Bar Cart Roulette", author: "MixMaster",
    isPublic: true, intensity: "Drinking", source: "community",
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
    id: "pub-5", categoryName: "King's Cup Classics", author: "RingOfFire",
    isPublic: true, intensity: "Drinking", source: "community",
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
    id: "pub-6", categoryName: "Never Have I Ever", author: "PartyDeck",
    isPublic: true, intensity: "Drinking", source: "community",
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
    id: "pub-7", categoryName: "Most Likely To", author: "GroupVote",
    isPublic: true, intensity: "Lite", source: "community",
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
    id: "pub-8", categoryName: "Truth or Drink", author: "LateNight",
    isPublic: true, intensity: "Extreme", source: "community",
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
    id: "pub-9", categoryName: "Chaos Wildcards", author: "AfterHours",
    isPublic: true, intensity: "Extreme", source: "community",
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

const seedLibraryPacks = [
  {
    id: "my-1", categoryName: "Friends Only", author: "You",
    isPublic: false, intensity: "Lite", source: "local",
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
  },
  structuredClone(seedPublicPacks[0])
];

// ─── State ────────────────────────────────────────────────────────────────────

let state = loadState();
let pointerRotation = 0;
let wheelRotation = 0;
let playerSpinBusy = false;
let dareSpinBusy = false;
let playerSpinTimeout = null;
let dareSpinTimeout = null;

// ─── DOM refs ─────────────────────────────────────────────────────────────────

const els = {
  guardBanner: document.getElementById("guard-banner"),
  playerStage: document.getElementById("player-stage"),
  dareStage: document.getElementById("dare-stage"),
  gameplayStageTag: document.getElementById("gameplay-stage-tag"),
  focusPlayer: document.getElementById("focus-player"),
  nextRound: document.getElementById("next-round-link"),
  skipDare: document.getElementById("skip-dare"),
  spinPlayer: document.getElementById("spin-player"),
  spinDare: document.getElementById("spin-dare"),
  wheelCenterBtn: document.getElementById("wheel-center-btn"),
  changePlayerBtn: document.getElementById("change-player-btn"),
  turnStrip: document.getElementById("turn-strip"),
  playerRing: document.getElementById("player-ring"),
  pointerFinger: document.getElementById("pointer-finger"),
  dareWheel: document.getElementById("dare-wheel"),
  selectedPlayer: document.getElementById("selected-player"),
  selectedOutcome: document.getElementById("selected-outcome"),
  selectedDare: document.getElementById("selected-dare"),
  roundCount: document.getElementById("round-count")
};

let currentGameplayPhase = "player";

initGameplay();

// ─── Boot ─────────────────────────────────────────────────────────────────────

function initGameplay() {
  // Fix #8: show guard banner if no setup state found
  const raw = localStorage.getItem(STORAGE_KEY);
  if (!raw || !JSON.parse(raw).selectedCategoryIds?.length) {
    els.guardBanner.classList.remove("hidden");
  }

  els.spinPlayer.addEventListener("click", spinPlayer);
  els.spinDare.addEventListener("click", spinDare);
  if (els.wheelCenterBtn) els.wheelCenterBtn.addEventListener("click", spinDare);
  if (els.changePlayerBtn) els.changePlayerBtn.addEventListener("click", () => setGameplayPhase("player"));
  els.nextRound.addEventListener("click", nextRound);
  // Fix #7: skip button redraws prompt, doesn't advance round counter
  els.skipDare.addEventListener("click", skipDare);

  document.addEventListener("keydown", (e) => {
    if (e.code === "Space" && !e.repeat && document.activeElement?.tagName !== "INPUT") {
      e.preventDefault();
      if (currentGameplayPhase === "player") spinPlayer();
      else if (!dareSpinBusy) spinDare();
    }
  });

  renderGameplay();
}

// ─── Render ───────────────────────────────────────────────────────────────────

function renderGameplay() {
  renderPlayerRing();
  setGameplayPhase("player");
  syncResults();
}

function renderPlayerRing() {
  els.playerRing.innerHTML = "";
  const players = state.players.length ? state.players : ["Closest Player"];
  const total = players.length;
  players.forEach((player, index) => {
    const angle = (index / total) * Math.PI * 2 - Math.PI / 2;
    const x = 50 + Math.cos(angle) * 39;
    const y = 50 + Math.sin(angle) * 39;
    const marker = document.createElement("div");
    marker.className = "player-marker";
    if (state.selectedPlayer === player) marker.classList.add("is-winner");
    marker.dataset.index = String(index);
    marker.style.left = `${x}%`;
    marker.style.top = `${y}%`;
    marker.textContent = player;
    els.playerRing.appendChild(marker);
  });
}

function renderTurnStrip() {
  if (!els.turnStrip) return;
  const players = state.players.length ? state.players : [];
  if (!players.length) {
    els.turnStrip.innerHTML = "";
    return;
  }
  const counts = state.playerTurnCounts || {};
  els.turnStrip.innerHTML = players.map((p) => {
    const active = state.selectedPlayer === p ? " is-active" : "";
    const turns = counts[p] || 0;
    return `<span class="turn-chip${active}">${escapeHtml(p)} <strong>${turns}</strong></span>`;
  }).join("");
}

function setGameplayPhase(phase) {
  currentGameplayPhase = phase;
  const playerActive = phase === "player";
  els.playerStage.classList.toggle("gameplay-stage-active", playerActive);
  els.dareStage.classList.toggle("gameplay-stage-active", !playerActive);
  els.gameplayStageTag.textContent = playerActive ? "Player Picker" : "Dare Reveal";
  renderTurnStrip();
}

// ─── Spin actions ─────────────────────────────────────────────────────────────

function spinPlayer() {
  if (playerSpinBusy) return;
  const players = state.players.length ? state.players : ["Closest Player"];
  const selectedIndex = getSelectedPlayerIndex(players);
  const player = players[selectedIndex];

  // Clear previous winner highlight
  els.playerRing.querySelectorAll(".player-marker").forEach((m) => m.classList.remove("is-winner"));

  // Arrow SVG points straight UP (12 o'clock) at rotate(0deg).
  // Player 0 is at 12 o'clock (0deg), Player i is at (i / total) * 360 deg clockwise.
  const sliceCenter = (selectedIndex / players.length) * 360;
  const currentNorm = ((pointerRotation % 360) + 360) % 360;
  let delta = (sliceCenter - currentNorm + 360) % 360;
  if (delta < 30) delta += 360; // always spin forward visibly
  const nextRotation = pointerRotation + 1440 + delta;

  playerSpinBusy = true;
  els.spinPlayer.disabled = true;
  if (navigator.vibrate) navigator.vibrate(60);
  els.pointerFinger.style.transform = `translate(-50%, -50%) rotate(${nextRotation}deg)`;

  window.clearTimeout(playerSpinTimeout);
  playerSpinTimeout = window.setTimeout(() => {
    pointerRotation = nextRotation;
    state.selectedPlayer = player;
    const winnerMarker = els.playerRing.querySelector(`.player-marker[data-index="${selectedIndex}"]`);
    if (winnerMarker) winnerMarker.classList.add("is-winner");
    syncResults();
    saveState();
    playerSpinBusy = false;
    els.spinPlayer.disabled = false;
    window.setTimeout(() => setGameplayPhase("dare"), 550);
  }, POINTER_SPIN_DURATION);
}

function spinDare() {
  if (dareSpinBusy) return;
  if (!state.selectedPlayer) { spinPlayer(); return; }

  // Conic-gradient segments (clockwise from 12 o'clock = 0deg):
  //   0–90deg:   Truth         (center 45deg)
  //   90–180deg: Dare          (center 135deg)
  //   180–270deg: Take a Shot  (center 225deg)
  //   270–360deg: Wildcard     (center 315deg)
  const options = ["Truth", "Dare", "Take a Shot", "Wildcard Dare"];
  const segmentCenters = [45, 135, 225, 315];

  const selectedIndex = Math.floor(Math.random() * options.length);
  // Add organic in-slice jitter (-26deg to +26deg) so it never lands robotically dead-center,
  // while staying at least 19deg clear of the ±45deg slice boundaries.
  const jitter = (Math.random() * 52) - 26;
  const targetWheelAngle = segmentCenters[selectedIndex] + jitter;

  // To bring wheel angle A under the top pointer (0deg), rotate clockwise by (360 - A).
  const targetDeg = (360 - targetWheelAngle + 360) % 360;
  const currentNormalized = ((wheelRotation % 360) + 360) % 360;
  let delta = (targetDeg - currentNormalized + 360) % 360;
  if (delta < 45) delta += 360;
  const spinAngle = wheelRotation + 1800 + delta;

  dareSpinBusy = true;
  els.spinDare.disabled = true;
  if (els.wheelCenterBtn) els.wheelCenterBtn.disabled = true;
  if (navigator.vibrate) navigator.vibrate(80);
  els.dareWheel.style.transform = `rotate(${spinAngle}deg)`;

  window.clearTimeout(dareSpinTimeout);
  dareSpinTimeout = window.setTimeout(() => {
    wheelRotation = spinAngle;

    // Back-calculate the exact angle of the wheel under the 12 o'clock pointer (0deg).
    const angleAtTop = (360 - (spinAngle % 360) + 360) % 360;
    const landedIndex = Math.floor(angleAtTop / 90) % 4;

    const selectedLabel = options[landedIndex];
    const dare = getPromptForOutcome(selectedLabel);

    state.selectedOutcome = selectedLabel;
    state.selectedDare = dare;
    state.roundCount = (state.roundCount || 0) + 1;
    if (state.selectedPlayer && state.selectedPlayer !== "Closest Player") {
      state.playerTurnCounts = state.playerTurnCounts || {};
      state.playerTurnCounts[state.selectedPlayer] = (state.playerTurnCounts[state.selectedPlayer] || 0) + 1;
    }
    syncResults();
    renderTurnStrip();
    saveState();
    dareSpinBusy = false;
    els.spinDare.disabled = false;
    if (els.wheelCenterBtn) els.wheelCenterBtn.disabled = false;
    els.nextRound.classList.remove("gameplay-hidden");
    els.skipDare.classList.remove("gameplay-hidden");
  }, WHEEL_SPIN_DURATION);
}

// Fix #7: skip redraws a new prompt without counting as a new round
function skipDare() {
  if (!state.selectedOutcome) return;
  const newDare = getPromptForOutcome(state.selectedOutcome);
  state.selectedDare = newDare;
  syncResults();
  saveState();
}

function nextRound() {
  state.selectedOutcome = "";
  state.selectedDare = "";
  // Fix #6: do NOT reset currentPlayerIndex here — only reset on full game reset
  playerSpinBusy = false;
  dareSpinBusy = false;
  window.clearTimeout(playerSpinTimeout);
  window.clearTimeout(dareSpinTimeout);
  playerSpinTimeout = null;
  dareSpinTimeout = null;
  els.spinPlayer.disabled = false;
  els.spinDare.disabled = false;
  if (els.wheelCenterBtn) els.wheelCenterBtn.disabled = false;
  els.nextRound.classList.add("gameplay-hidden");
  els.skipDare.classList.add("gameplay-hidden");
  // Keep pointerRotation & wheelRotation cumulative so wheels never animate backwards
  state.selectedPlayer = "";
  els.playerRing.querySelectorAll(".player-marker").forEach((m) => m.classList.remove("is-winner"));
  saveState();
  syncResults();
  setGameplayPhase("player");
}

function syncResults() {
  els.selectedPlayer.textContent = state.selectedPlayer || "Spin the arrow to choose the next player.";
  els.selectedOutcome.textContent = state.selectedOutcome || "Truth, Dare, or Shot will appear here.";
  els.selectedDare.textContent = state.selectedDare || "Spin the wheel when the next player is ready.";
  els.focusPlayer.textContent = state.selectedPlayer || "Waiting for a spin";
  // Fix #3: update round counter display
  if (els.roundCount) els.roundCount.textContent = state.roundCount || 0;
}

// ─── Prompt selection ─────────────────────────────────────────────────────────

function getPromptForOutcome(outcome) {
  const activePacks = getPlayablePacks().filter((p) => state.selectedCategoryIds.includes(p.id));
  const enabledDares = activePacks.flatMap((p) => p.dares.filter((d) => d.enabled));
  if (!enabledDares.length) return "No enabled prompts in the selected categories yet.";

  let matchingType = "dare";
  if (outcome === "Truth") matchingType = "truth";
  if (outcome === "Take a Shot") matchingType = "shot";
  if (outcome === "Wildcard Dare") matchingType = "wildcard";
  const matching = enabledDares.filter((d) => d.type === matchingType);
  const pool = matching.length ? matching : enabledDares;

  // Build a used-prompts set per type to avoid repeats.
  // Reset automatically when all prompts in the pool have been used.
  state.usedPromptIds = state.usedPromptIds || {};
  const usedKey = matchingType;
  const usedIds = new Set(state.usedPromptIds[usedKey] || []);

  let available = pool.filter(d => !usedIds.has(d.id));
  if (!available.length) {
    // All used — reset this type's history and start fresh
    state.usedPromptIds[usedKey] = [];
    available = pool;
  }

  const chosen = available[Math.floor(Math.random() * available.length)];
  state.usedPromptIds[usedKey] = [...(state.usedPromptIds[usedKey] || []), chosen.id];
  return chosen.text;
}

// ─── Player selection ─────────────────────────────────────────────────────────

// Fix #6: index advances correctly and is NOT reset between rounds
function getSelectedPlayerIndex(players) {
  if (!players.length) return 0;
  if (state.playerMode === "random") return Math.floor(Math.random() * players.length);
  const nextIndex = (state.currentPlayerIndex || 0) % players.length;
  // Advance for next time — persisted to state so it survives between rounds
  state.currentPlayerIndex = (nextIndex + 1) % players.length;
  return nextIndex;
}

// ─── Data helpers ─────────────────────────────────────────────────────────────

function getAllPublicPacks() {
  const deduped = new Map();
  [...state.publicPacks, ...state.libraryPacks.filter((p) => p.isPublic)].forEach((p) => {
    deduped.set(getPackIdentity(p), p);
  });
  return Array.from(deduped.values());
}

function getPlayablePacks() {
  return state.libraryPacks;
}

// ─── State persistence ────────────────────────────────────────────────────────

function loadState() {
  const raw = localStorage.getItem(STORAGE_KEY);
  if (raw) {
    try {
      const parsed = JSON.parse(raw);
      return normalizeState({
        currentView: "play",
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
        usedPromptIds: parsed.usedPromptIds || {}
      });
    } catch (_) { localStorage.removeItem(STORAGE_KEY); }
  }
  return normalizeState({
    currentView: "play", playerMode: "rotation",
    libraryPacks: structuredClone(seedLibraryPacks),
    publicPacks: structuredClone(seedPublicPacks),
    selectedCategoryIds: ["my-1", "pub-1"],
    players: ["Alex", "Jamie", "Taylor"],
    selectedPlayer: "", selectedOutcome: "", selectedDare: "",
    currentPlayerIndex: 0, roundCount: 0, playerTurnCounts: {}, usedPromptIds: {}
  });
}

function saveState() {
  state = normalizeState(state);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

// ─── Normalizers ──────────────────────────────────────────────────────────────

function normalizeState(nextState) {
  const rawLibrary = nextState.libraryPacks?.length ? nextState.libraryPacks : structuredClone(seedLibraryPacks);
  const libraryPacks = dedupePacksById(mergeSeedIntoPacks(rawLibrary, seedLibraryPacks));
  const rawPublic = nextState.publicPacks?.length ? nextState.publicPacks : structuredClone(seedPublicPacks);
  const publicPacks = dedupePacksByIdentity(mergeSeedIntoPacks(rawPublic, seedPublicPacks));
  const availableIds = new Set(libraryPacks.map((p) => p.id));
  const selectedCategoryIds = (nextState.selectedCategoryIds?.length ? nextState.selectedCategoryIds : ["my-1", "pub-1"])
    .filter((id, i, ids) => availableIds.has(id) && ids.indexOf(id) === i);
  return {
    ...nextState, libraryPacks, publicPacks,
    selectedCategoryIds: selectedCategoryIds.length ? selectedCategoryIds : [libraryPacks[0]?.id].filter(Boolean)
  };
}

function mergeSeedIntoPacks(existingPacks, seeds) {
  const byId = new Map(existingPacks.map((p) => [p.id, p]));
  seeds.forEach((seed) => {
    const existing = byId.get(seed.id);
    if (!existing) {
      byId.set(seed.id, structuredClone(seed));
    } else {
      const existingDareIds = new Set((existing.dares || []).map((d) => d.id));
      const newDares = (seed.dares || []).filter((d) => !existingDareIds.has(d.id));
      if (newDares.length) {
        existing.dares = [...(existing.dares || []), ...structuredClone(newDares)];
      }
    }
  });
  return Array.from(byId.values());
}

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;").replaceAll("'", "&#39;");
}

function dedupePacksById(packs) {
  const map = new Map();
  packs.forEach((p) => { if (p?.id) map.set(p.id, normalizePack(p)); });
  return Array.from(map.values());
}

function dedupePacksByIdentity(packs) {
  const map = new Map();
  packs.forEach((p) => { if (p) map.set(getPackIdentity(p), normalizePack(p)); });
  return Array.from(map.values());
}

function normalizePack(pack) {
  return {
    ...pack,
    categoryName: String(pack.categoryName || "Untitled Pack").trim(),
    author: String(pack.author || "Anonymous").trim(),
    source: pack.source || (pack.isPublic ? "community" : "local"),
    dares: Array.isArray(pack.dares) ? pack.dares.map((dare, i) => ({
      id: dare.id || `${pack.id || "pack"}-dare-${i}`,
      text: String(dare.text || "").trim(),
      type: dare.type || inferType(String(dare.text || "")),
      enabled: dare.enabled !== false
    })).filter((d) => d.text) : []
  };
}

function getPackIdentity(pack) {
  const name = String(pack?.categoryName || "").trim().toLowerCase();
  return name || String(pack?.id || "").trim().toLowerCase();
}

function inferType(text) {
  const lower = text.toLowerCase();
  const shotWords = ["shot", "sip", "drink", "chug", "take a ", "bottoms up", "down your"];
  const truthWords = [
    "truth", "who ", "what ", "when ", "where ", "why ", "how ",
    "reveal", "confess", "admit", "tell ", "have you", "would you",
    "do you", "did you", "your biggest", "your most", "your worst",
    "your best", "your last", "your least"
  ];
  if (shotWords.some((w) => lower.includes(w))) return "shot";
  if (truthWords.some((w) => lower.includes(w))) return "truth";
  return "dare";
}
