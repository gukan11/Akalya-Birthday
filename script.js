/* ============================================================
   Akalya's Birthday Adventure — Vanilla JS
   ============================================================ */

// ── Lucide Icon SVGs ─────────────────────────────────────────
const ICONS = {
  settings: '<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z"/><circle cx="12" cy="12" r="3"/></svg>',
  heart: '<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/></svg>',
  x: '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>',
  refresh: '<svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8"/><path d="M21 3v5h-5"/><path d="M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16"/><path d="M8 16H3v5"/></svg>',
  upload: '<svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" x2="12" y1="3" y2="15"/></svg>',
  image: '<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="18" height="18" x="3" y="3" rx="2" ry="2"/><circle cx="9" cy="9" r="2"/><path d="m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21"/></svg>',
  music: '<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/></svg>',
  volume2: '<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/><path d="M19.07 4.93a10 10 0 0 1 0 14.14"/></svg>',
  play: '<svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="6 3 20 12 6 21 6 3"/></svg>',
  pause: '<svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="14" y="4" width="4" height="16" rx="1"/><rect x="6" y="4" width="4" height="16" rx="1"/></svg>',
  chevronDown: '<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m6 9 6 6 6-6"/></svg>',
  zoomIn: '<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"/><line x1="21" x2="16.65" y1="21" y2="16.65"/><line x1="11" x2="11" y1="8" y2="14"/><line x1="8" x2="14" y1="11" y2="11"/></svg>',
  info: '<svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><path d="M12 16v-4"/><path d="M12 8h.01"/></svg>',
  sparkles: '<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z"/><path d="M20 3v4"/><path d="M22 5h-4"/><path d="M4 17v2"/><path d="M5 18H3"/></svg>',
  ship: '<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2 21c.6.5 1.2 1 2.5 1 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1 .6.5 1.2 1 2.5 1 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1"/><path d="M19.38 20A11.6 11.6 0 0 0 21 14l-9-4-9 4c0 2.9.94 5.34 2.81 7.76"/><path d="M19 13V7a2 2 0 0 0-2-2H7a2 2 0 0 0-2 2v6"/><path d="M12 10v4"/><path d="M12 2v3"/></svg>',
  shieldAlert: '<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/><path d="M12 8v4"/><path d="M12 16h.01"/></svg>',
  flame: '<svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z"/></svg>',
  heartFill: '<svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/></svg>',
};

function injectIcons() {
  const map = {
    'icon-settings': 'settings',
    'icon-heart-drawer': 'heart',
    'icon-x-drawer': 'x',
    'icon-refresh': 'refresh',
    'icon-chevron-down': 'chevronDown',
    'icon-x-lightbox': 'x',
    'icon-sparkles-wall': 'sparkles',
    'icon-sparkles-celebration': 'sparkles',
  };
  for (const [id, key] of Object.entries(map)) {
    const el = document.getElementById(id);
    if (el) el.innerHTML = ICONS[key];
  }
}

// ── Default Data ─────────────────────────────────────────────
const DEFAULT_PHOTOS = [
  { id: "photo1", url: "DSC_3815.JPG", label: "Papa Kutty🐣", isCustom: false },
  { id: "photo2", url: "IMG_20200726_101458.jpg", label: "Pattukutty 🎀", isCustom: false },
  { id: "photo3", url: "IMG_20210726_201846.JPG", label: "Teddy 🧸", isCustom: false },
  { id: "photo4", url: "IMG-20260705-WA0020.jpg", label: "Angel 😇", isCustom: false },
  { id: "photo5", url: "download.jpg", label: "Straw Hats👒", isCustom: false },
  { id: "photo6", url: "IMG-20260705-WA0010.jpg", label: "Princess 👑", isCustom: false },
  { id: "photo7", url: "ChatGPT Image Jul 8, 2026, 10_06_09 AM.png", label: "Kuttyma 🌸", isCustom: false },
];

const DEFAULT_FRAME_PHOTO = "Screenshot 2026-07-15 231519.jpg";

const DEFAULT_WISHES = [
  "Luffy 🏴‍☠️ : Oii Akalya! Happy Birthday! Nalla saapdu, nalla sirichu iru! Un dream-a yaarukkagavum vidaadha. Nee dhaan un story-oda Captain! ❤️",
  "Zoro ⚔️ : Happy Birthday Akalya! Life-la evlo obstacles vandhaalum strong-aa nillu. Direction tholanjaalum dream mattum tholaikkaadha! 💚",
  "Nami 🧭 : Happy Birthday Akalya! Un life full-a happiness, love, and treasure-oda irukkanum. Every day oru pudhu adventure-aa enjoy pannu! 🧡",
  "Sanji 👨‍🍳 : Happy Birthday, Princess Akalya! Un smile paatha world-ey azhaga theriyudhu. Nee eppovum santhoshama irukkanum. Today unakku special feast ready! 💙",
  "Chopper 🦌 : Happy Birthday Akalya! Eppovum healthy-aa iru, romba sirichu iru! Tears vandhaalum, adutha nimisham smile panna marandhudaadha! 💖",
  "Robin 📚 : Happy Birthday Akalya! Every new age is another beautiful chapter in your life's story. May your journey be filled with wonderful memories and endless knowledge. 🌸",
  "Usopp 🎯 : Happy Birthday Akalya! Naan sollren... Inniku un birthday-ku 10,000 fireworks ready! 😆 Always believe in yourself. Nee nenacha edhayum achieve pannalaam! 💛",
  "Franky 🔧 : SUPERRRR Happy Birthday Akalya!! 💥 Un life Super-aa irukkanum! Every dream build panni reality aakku! 🚢",
  "Brook 🎻 : Yohohoho! 🎶 Happy Birthday Akalya! Un laugh eppovum music maari ellaroda heart-a happy pannattum! Skull joke later... Birthday first! 💀🎂",
  "Jinbe 🌊 : Happy Birthday Akalya! Calm-aa iru, kind-aa iru. Sea maari deep heart-oda un life peaceful-aa, successful-aa irukkanum. 🌊",
];

const MEMORY_WALL_LAYOUTS = [
  { colSpan: "col-span-12 md:col-span-6 lg:col-span-4", height: "h-64" },
  { colSpan: "col-span-12 md:col-span-6 lg:col-span-4", height: "h-80" },
  { colSpan: "col-span-12 md:col-span-12 lg:col-span-4", height: "h-72" },
  { colSpan: "col-span-12 md:col-span-6 lg:col-span-5", height: "h-[340px]" },
  { colSpan: "col-span-12 md:col-span-6 lg:col-span-7", height: "h-[300px]" },
  { colSpan: "col-span-12 md:col-span-6 lg:col-span-6", height: "h-80" },
  { colSpan: "col-span-12 md:col-span-6 lg:col-span-6", height: "h-72" },
];

// ── Audio Engine ─────────────────────────────────────────────
class AudioEngine {
  constructor() {
    this.ctx = null;
    this.isPlaying = false;
    this.notesTimeout = [];
    this.mainGainNode = null;
    this.customAudio = null;
    this.customAudioUrl = null;
  }

  init() {
    if (this.ctx) return;
    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    if (AudioContextClass) {
      this.ctx = new AudioContextClass();
      this.mainGainNode = this.ctx.createGain();
      this.mainGainNode.gain.setValueAtTime(0.8, this.ctx.currentTime);
      this.mainGainNode.connect(this.ctx.destination);
    }
  }

  setCustomAudio(url) {
    this.customAudioUrl = url;
    if (this.customAudio) {
      this.customAudio.pause();
      this.customAudio = null;
    }
  }

  playSparkleChime() {
    this.init();
    if (!this.ctx || this.ctx.state === "suspended") return;
    const now = this.ctx.currentTime;
    const pitches = [523.25, 659.25, 783.99, 1046.50];
    pitches.forEach((freq, index) => {
      const osc = this.ctx.createOscillator();
      const gainNode = this.ctx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(freq, now + index * 0.06);
      gainNode.gain.setValueAtTime(0, now);
      gainNode.gain.linearRampToValueAtTime(0.15, now + index * 0.06 + 0.02);
      gainNode.gain.exponentialRampToValueAtTime(0.0001, now + index * 0.06 + 0.6);
      osc.connect(gainNode);
      gainNode.connect(this.mainGainNode || this.ctx.destination);
      osc.start(now + index * 0.06);
      osc.stop(now + index * 0.06 + 0.7);
    });
  }

  playOceanAmbient() {
    this.init();
    if (this.ctx && this.ctx.state === "suspended") this.ctx.resume();
  }

  stopBirthdayMusic() {
    this.isPlaying = false;
    this.notesTimeout.forEach((id) => clearTimeout(id));
    this.notesTimeout = [];
    if (this.customAudio) {
      this.customAudio.pause();
      this.customAudio.currentTime = 0;
    }
  }

  playBirthdayMusic() {
    this.init();
    if (!this.ctx) return;
    if (this.ctx.state === "suspended") this.ctx.resume();
    this.stopBirthdayMusic();
    this.isPlaying = true;
    if (this.customAudioUrl) {
      this.customAudio = new Audio(this.customAudioUrl);
      this.customAudio.volume = this.mainGainNode ? this.mainGainNode.gain.value : 0.8;
      this.customAudio.loop = true;
      this.customAudio.play().catch(() => this.synthesizeHappyBirthday());
      return;
    }
    this.synthesizeHappyBirthday();
  }

  synthesizeHappyBirthday() {
    if (!this.ctx) return;
    const tempo = 110;
    const beatDuration = 60 / tempo;
    const melody = [
      { note: "C4", dur: 0.75, time: 0 }, { note: "C4", dur: 0.25, time: 0.75 },
      { note: "D4", dur: 1.0, time: 1.0 }, { note: "C4", dur: 1.0, time: 2.0 },
      { note: "F4", dur: 1.0, time: 3.0 }, { note: "E4", dur: 2.0, time: 4.0 },
      { note: "C4", dur: 0.75, time: 6.5 }, { note: "C4", dur: 0.25, time: 7.25 },
      { note: "D4", dur: 1.0, time: 7.5 }, { note: "C4", dur: 1.0, time: 8.5 },
      { note: "G4", dur: 1.0, time: 9.5 }, { note: "F4", dur: 2.0, time: 10.5 },
      { note: "C4", dur: 0.75, time: 13.0 }, { note: "C4", dur: 0.25, time: 13.75 },
      { note: "C5", dur: 1.0, time: 14.0 }, { note: "A4", dur: 1.0, time: 15.0 },
      { note: "F4", dur: 1.0, time: 16.0 }, { note: "E4", dur: 1.0, time: 17.0 },
      { note: "D4", dur: 2.0, time: 18.0 },
      { note: "A#4", dur: 0.75, time: 20.5 }, { note: "A#4", dur: 0.25, time: 21.25 },
      { note: "A4", dur: 1.0, time: 21.5 }, { note: "F4", dur: 1.0, time: 22.5 },
      { note: "G4", dur: 1.0, time: 23.5 }, { note: "F4", dur: 3.0, time: 24.5 },
    ];
    const chords = [
      { notes: ["F3", "A3", "C4"], time: 0 }, { notes: ["F3", "A3", "C4"], time: 2.0 },
      { notes: ["C3", "G3", "C4"], time: 4.0 }, { notes: ["C3", "E3", "G3"], time: 6.5 },
      { notes: ["C3", "E3", "G3"], time: 8.5 }, { notes: ["F3", "A3", "C4"], time: 10.5 },
      { notes: ["F3", "A3", "C4"], time: 13.0 }, { notes: ["F3", "A3", "C4"], time: 14.0 },
      { notes: ["A#3", "D4", "F4"], time: 16.0 }, { notes: ["A#3", "D4", "F4"], time: 18.0 },
      { notes: ["A#3", "D4", "F4"], time: 20.5 }, { notes: ["F3", "A3", "C4"], time: 21.5 },
      { notes: ["C3", "G3", "A#3"], time: 23.5 }, { notes: ["F3", "A3", "C4"], time: 24.5 },
    ];
    const freqMap = {
      C3: 130.81, E3: 164.81, F3: 174.61, G3: 196.00, A3: 220.00, "A#3": 233.08,
      C4: 261.63, D4: 293.66, E4: 329.63, F4: 349.23, G4: 392.00, A4: 440.00, "A#4": 466.16,
      C5: 523.25
    };
    const playTone = (freq, startTime, duration, isMelody) => {
      if (!this.ctx || !this.isPlaying) return;
      const osc = this.ctx.createOscillator();
      const subOsc = this.ctx.createOscillator();
      const gainNode = this.ctx.createGain();
      osc.type = isMelody ? "sine" : "triangle";
      osc.frequency.setValueAtTime(freq, startTime);
      subOsc.type = "sine";
      subOsc.frequency.setValueAtTime(freq * 2, startTime);
      const maxVol = isMelody ? 0.22 : 0.07;
      gainNode.gain.setValueAtTime(0, startTime);
      gainNode.gain.linearRampToValueAtTime(maxVol, startTime + 0.04);
      gainNode.gain.exponentialRampToValueAtTime(0.0001, startTime + duration);
      osc.connect(gainNode);
      subOsc.connect(gainNode);
      gainNode.connect(this.mainGainNode || this.ctx.destination);
      osc.start(startTime);
      subOsc.start(startTime);
      osc.stop(startTime + duration);
      subOsc.stop(startTime + duration);
    };
    const now = this.ctx.currentTime + 0.5;
    melody.forEach((item) => {
      const startTime = now + item.time * beatDuration;
      const duration = item.dur * beatDuration * 1.5;
      const freq = freqMap[item.note];
      if (freq) playTone(freq, startTime, duration, true);
    });
    chords.forEach((item) => {
      const startTime = now + item.time * beatDuration;
      const duration = 2.5 * beatDuration;
      item.notes.forEach((n) => {
        const freq = freqMap[n];
        if (freq) playTone(freq, startTime, duration, false);
      });
    });
    const songTotalTime = (24.5 + 4.0) * beatDuration * 1000;
    const timeoutId = window.setTimeout(() => {
      if (this.isPlaying) this.synthesizeHappyBirthday();
    }, songTotalTime);
    this.notesTimeout.push(timeoutId);
  }
}

const globalAudio = new AudioEngine();

// ── Canvas Particles ─────────────────────────────────────────
class CanvasParticles {
  constructor(canvas) {
    this.canvas = canvas;
    this.ctx = canvas.getContext("2d");
    this.particles = [];
    this.balloons = [];
    this.mouse = { x: -100, y: -100, isMoving: false };
    this.animationFrame = null;
    this.scene = "opening";
    this.tick = 0;
    this.GOLD_COLORS = ["#FFDF00", "#FFD700", "#FFC72C", "#F4C430", "#DAA520"];
    this.LUXURY_COLORS = ["#FFDF00", "#FFFFFF", "#4169E1", "#FFB6C1", "#FFD700", "#8A2BE2", "#FF69B4", "#00BFFF"];
    this._onResize = () => { this.canvas.width = window.innerWidth; this.canvas.height = window.innerHeight; };
    this._onMouseMove = (e) => {
      this.mouse.x = e.clientX; this.mouse.y = e.clientY; this.mouse.isMoving = true;
      if (Math.random() > 0.4) this._addSparkle(e.clientX, e.clientY);
    };
    this._onTouchMove = (e) => {
      if (e.touches[0]) {
        this.mouse.x = e.touches[0].clientX; this.mouse.y = e.touches[0].clientY; this.mouse.isMoving = true;
        this._addSparkle(e.touches[0].clientX, e.touches[0].clientY);
      }
    };
  }

  _addSparkle(x, y) {
    this.particles.push({
      x, y, vx: (Math.random() - 0.5) * 2, vy: (Math.random() - 0.5) * 2 - 0.5,
      size: 1 + Math.random() * 3, color: this.GOLD_COLORS[Math.floor(Math.random() * this.GOLD_COLORS.length)],
      alpha: 1, decay: 0.02 + Math.random() * 0.02, type: "sparkle", gravity: 0.01,
      rotation: Math.random() * Math.PI, rotationSpeed: 0.05,
    });
  }

  createFirework(centerX, centerY) {
    const burstColor = this.LUXURY_COLORS[Math.floor(Math.random() * this.LUXURY_COLORS.length)];
    const count = 60 + Math.floor(Math.random() * 40);
    for (let i = 0; i < count; i++) {
      const angle = Math.random() * Math.PI * 2;
      const speed = 2 + Math.random() * 6;
      this.particles.push({
        x: centerX, y: centerY, vx: Math.cos(angle) * speed, vy: Math.sin(angle) * speed - (0.5 + Math.random() * 2),
        size: 2 + Math.random() * 4,
        color: Math.random() > 0.4 ? burstColor : this.GOLD_COLORS[Math.floor(Math.random() * this.GOLD_COLORS.length)],
        alpha: 1, decay: 0.01 + Math.random() * 0.015, type: "fireworkSpark", gravity: 0.06,
        rotation: Math.random() * Math.PI, rotationSpeed: (Math.random() - 0.5) * 0.1,
      });
    }
  }

  createConfettiSpray() {
    const canvas = this.canvas;
    for (let side = 0; side < 2; side++) {
      for (let i = 0; i < 40; i++) {
        this.particles.push({
          x: side === 0 ? 0 : canvas.width, y: canvas.height * 0.8,
          vx: side === 0 ? 4 + Math.random() * 8 : -(4 + Math.random() * 8),
          vy: -(8 + Math.random() * 12), size: 5 + Math.random() * 8,
          color: this.LUXURY_COLORS[Math.floor(Math.random() * this.LUXURY_COLORS.length)],
          alpha: 1, decay: 0.005 + Math.random() * 0.008, type: "confetti", gravity: 0.15,
          rotation: Math.random() * Math.PI, rotationSpeed: (Math.random() - 0.5) * 0.2,
        });
      }
    }
  }

  triggerFireworks() {
    for (let k = 0; k < 3; k++) {
      setTimeout(() => {
        this.createFirework(
          this.canvas.width * 0.25 + Math.random() * this.canvas.width * 0.5,
          this.canvas.height * 0.2 + Math.random() * this.canvas.height * 0.3
        );
      }, k * 250);
    }
  }

  setScene(scene) {
    this.scene = scene;
    if (scene === "opening") {
      this.balloons = Array.from({ length: 28 }, () => {
        const isGold = Math.random() > 0.85;
        return {
          x: Math.random() * window.innerWidth, y: window.innerHeight + 50 + Math.random() * window.innerHeight,
          speedY: 1 + Math.random() * 1.5, radius: 15 + Math.random() * 15,
          color: isGold ? "radial-gradient" : this.LUXURY_COLORS[Math.floor(Math.random() * this.LUXURY_COLORS.length)],
          stringLength: 40 + Math.random() * 30, wiggleSpeed: 0.01 + Math.random() * 0.02, wiggleOffset: Math.random() * 100,
        };
      });
    } else {
      this.balloons = [];
    }
  }

  start() {
    this._onResize();
    window.addEventListener("resize", this._onResize);
    window.addEventListener("mousemove", this._onMouseMove);
    window.addEventListener("touchmove", this._onTouchMove);
    this.setScene("opening");
    this._run();
  }

  stop() {
    window.removeEventListener("resize", this._onResize);
    window.removeEventListener("mousemove", this._onMouseMove);
    window.removeEventListener("touchmove", this._onTouchMove);
    if (this.animationFrame) cancelAnimationFrame(this.animationFrame);
  }

  _run() {
    this.tick++;
    const ctx = this.ctx;
    const canvas = this.canvas;
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    if (this.scene === "room" || this.scene === "celebration") {
      const bottomGlow = ctx.createRadialGradient(canvas.width / 2, canvas.height, 0, canvas.width / 2, canvas.height, canvas.height * 0.8);
      bottomGlow.addColorStop(0, "rgba(218, 165, 32, 0.08)");
      bottomGlow.addColorStop(1, "rgba(0,0,0,0)");
      ctx.fillStyle = bottomGlow;
      ctx.fillRect(0, 0, canvas.width, canvas.height);
    }

    if (this.scene === "room" || this.scene === "celebration") {
      if (this.tick % 6 === 0 && this.particles.length < 150) {
        const typeRand = Math.random();
        let type = "fairy", color = "rgba(255,223,0,0.4)", size = 2 + Math.random() * 3;
        if (typeRand > 0.85) { type = "petal"; color = "rgba(255, 182, 193, 0.7)"; size = 4 + Math.random() * 4; }
        else if (typeRand > 0.75) { type = "goldCoin"; color = "#FFD700"; size = 5 + Math.random() * 3; }
        else { color = `rgba(255, ${200 + Math.floor(Math.random() * 55)}, ${100 + Math.floor(Math.random() * 100)}, ${0.4 + Math.random() * 0.4})`; }
        this.particles.push({
          x: Math.random() * canvas.width, y: canvas.height + 20,
          vx: (Math.random() - 0.5) * 1.0, vy: -(0.5 + Math.random() * 1.2), size, color,
          alpha: 0.2 + Math.random() * 0.6, decay: 0.001 + Math.random() * 0.003, type,
          gravity: -0.005, rotation: Math.random() * Math.PI, rotationSpeed: (Math.random() - 0.5) * 0.02,
        });
      }
    }

    if (this.scene === "opening") {
      this.balloons.forEach((balloon) => {
        balloon.y -= balloon.speedY;
        balloon.wiggleOffset += balloon.wiggleSpeed;
        const currentX = balloon.x + Math.sin(balloon.wiggleOffset) * 15;
        if (balloon.y < -balloon.radius * 2) {
          balloon.y = canvas.height + balloon.radius * 2;
          balloon.x = Math.random() * canvas.width;
        }
        ctx.beginPath();
        ctx.moveTo(currentX, balloon.y + balloon.radius);
        ctx.quadraticCurveTo(currentX + Math.sin(balloon.wiggleOffset * 2) * 8, balloon.y + balloon.radius + balloon.stringLength / 2, currentX, balloon.y + balloon.radius + balloon.stringLength);
        ctx.strokeStyle = "rgba(255, 255, 255, 0.4)"; ctx.lineWidth = 1.5; ctx.stroke();
        ctx.beginPath(); ctx.arc(currentX, balloon.y, balloon.radius, 0, Math.PI * 2);
        const grad = ctx.createRadialGradient(currentX - balloon.radius * 0.3, balloon.y - balloon.radius * 0.3, balloon.radius * 0.1, currentX, balloon.y, balloon.radius);
        if (balloon.color === "radial-gradient") {
          grad.addColorStop(0, "#FFF3A8"); grad.addColorStop(0.2, "#FFDF00"); grad.addColorStop(1, "#996515");
        } else {
          grad.addColorStop(0, "#FFFFFF"); grad.addColorStop(0.3, balloon.color); grad.addColorStop(1, "rgba(0,0,0,0.3)");
        }
        ctx.fillStyle = grad; ctx.fill();
        ctx.beginPath();
        ctx.moveTo(currentX, balloon.y + balloon.radius);
        ctx.lineTo(currentX - 5, balloon.y + balloon.radius + 6);
        ctx.lineTo(currentX + 5, balloon.y + balloon.radius + 6);
        ctx.closePath();
        ctx.fillStyle = balloon.color === "radial-gradient" ? "#DAA520" : balloon.color;
        ctx.fill();
      });
    }

    for (let idx = this.particles.length - 1; idx >= 0; idx--) {
      const p = this.particles[idx];
      p.alpha -= p.decay;
      if (p.gravity) p.vy += p.gravity;
      p.x += p.vx; p.y += p.vy;
      if (p.rotation !== undefined && p.rotationSpeed !== undefined) p.rotation += p.rotationSpeed;
      if (p.alpha <= 0 || p.x < -20 || p.x > canvas.width + 20) { this.particles.splice(idx, 1); continue; }
      ctx.save(); ctx.globalAlpha = p.alpha;
      if (p.type === "sparkle") {
        ctx.translate(p.x, p.y); ctx.rotate(p.rotation || 0); ctx.fillStyle = p.color;
        ctx.beginPath();
        for (let i = 0; i < 4; i++) { ctx.lineTo(0, -p.size * 2); ctx.lineTo(p.size * 0.4, -p.size * 0.4); ctx.rotate(Math.PI / 2); }
        ctx.closePath(); ctx.fill();
      } else if (p.type === "petal") {
        ctx.translate(p.x, p.y); ctx.rotate(p.rotation || 0); ctx.fillStyle = p.color;
        ctx.beginPath(); ctx.ellipse(0, 0, p.size, p.size * 1.5, 0, 0, Math.PI * 2); ctx.fill();
      } else if (p.type === "goldCoin") {
        ctx.translate(p.x, p.y); ctx.rotate(p.rotation || 0);
        ctx.beginPath(); ctx.arc(0, 0, p.size, 0, Math.PI * 2);
        ctx.fillStyle = "#FFD700"; ctx.strokeStyle = "#DAA520"; ctx.lineWidth = 1.5; ctx.fill(); ctx.stroke();
        ctx.beginPath(); ctx.rect(-p.size * 0.35, -p.size * 0.35, p.size * 0.7, p.size * 0.7);
        ctx.strokeStyle = "#996515"; ctx.lineWidth = 1; ctx.stroke();
      } else if (p.type === "fireworkSpark") {
        const grad = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.size * 2);
        grad.addColorStop(0, p.color); grad.addColorStop(0.5, p.color); grad.addColorStop(1, "rgba(0,0,0,0)");
        ctx.fillStyle = grad; ctx.beginPath(); ctx.arc(p.x, p.y, p.size * 2, 0, Math.PI * 2); ctx.fill();
      } else if (p.type === "confetti") {
        ctx.translate(p.x, p.y); ctx.rotate(p.rotation || 0);
        ctx.fillStyle = p.color; ctx.fillRect(-p.size / 2, -p.size / 3, p.size, p.size / 1.5);
      } else {
        const grad = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.size * 2.5);
        grad.addColorStop(0, p.color); grad.addColorStop(1, "rgba(0,0,0,0)");
        ctx.fillStyle = grad; ctx.beginPath(); ctx.arc(p.x, p.y, p.size * 2.5, 0, Math.PI * 2); ctx.fill();
      }
      ctx.restore();
    }

    if (this.mouse.isMoving) {
      ctx.save();
      const radGrad = ctx.createRadialGradient(this.mouse.x, this.mouse.y, 0, this.mouse.x, this.mouse.y, 45);
      radGrad.addColorStop(0, "rgba(255, 223, 0, 0.12)"); radGrad.addColorStop(1, "rgba(255, 223, 0, 0)");
      ctx.fillStyle = radGrad; ctx.beginPath(); ctx.arc(this.mouse.x, this.mouse.y, 45, 0, Math.PI * 2); ctx.fill();
      ctx.restore();
    }

    this.animationFrame = requestAnimationFrame(() => this._run());
  }
}

// ── App State ────────────────────────────────────────────────
const state = {
  scene: "opening",
  goldenBalloonState: "floating",
  isMusicPlaying: false,
  config: {
    sisterName: "AKALYA",
    customWishes: [...DEFAULT_WISHES],
    photos: JSON.parse(JSON.stringify(DEFAULT_PHOTOS)),
    framePhoto: DEFAULT_FRAME_PHOTO,
    customAudioUrl: "mix_51s (audio-joiner.com).mp3",
    customAudioName: "mix_51s (audio-joiner.com).mp3",
  },
  confettiKey: 0,
  fireworkKey: 0,
  customizerOpen: false,
  customizerTab: "photos",
  activePhoto: null,
  visibleMemoryIndexes: [],
  onePieceClickCount: {},
  candlesLit: [true, true, true],
  cakeCutState: "uncut",
  quoteIndex: 0,
  quoteDisplayedText: "",
  quoteIsDeleting: false,
  quoteTypingSpeed: 80,
  quoteTimer: null,
  hoveredOnePieceItem: null,
};

let canvasParticles = null;
let memoryWallObserver = null;

function show(el) { if (el) el.classList.remove("scene-hidden"); }
function hide(el) { if (el) el.classList.add("scene-hidden"); }
function playClickSound() { globalAudio.playSparkleChime(); }

// ── Config Persistence ───────────────────────────────────────
function loadConfig() {
  try {
    const saved = localStorage.getItem("akalya_birthday_config");
    if (saved) {
      const parsed = JSON.parse(saved);
      state.config = {
        sisterName: parsed.sisterName || "AKALYA",
        customWishes: parsed.customWishes || [...DEFAULT_WISHES],
        photos: parsed.photos || JSON.parse(JSON.stringify(DEFAULT_PHOTOS)),
        framePhoto: parsed.framePhoto || DEFAULT_FRAME_PHOTO,
        customAudioUrl: parsed.customAudioUrl !== undefined ? parsed.customAudioUrl : "mix_51s (audio-joiner.com).mp3",
        customAudioName: parsed.customAudioName !== undefined ? parsed.customAudioName : "mix_51s (audio-joiner.com).mp3",
      };
    } else {
      state.config.customAudioUrl = "mix_51s (audio-joiner.com).mp3";
      state.config.customAudioName = "mix_51s (audio-joiner.com).mp3";
    }
  } catch (err) {
    console.warn("Failed to load local storage config:", err);
    state.config.customAudioUrl = "mix_51s (audio-joiner.com).mp3";
    state.config.customAudioName = "mix_51s (audio-joiner.com).mp3";
  }
  globalAudio.setCustomAudio(state.config.customAudioUrl);
}

function saveConfig(newConfig) {
  state.config = newConfig;
  try {
    localStorage.setItem("akalya_birthday_config", JSON.stringify(newConfig));
  } catch (err) {
    console.warn("Failed to save config to local storage (quota exceeded):", err);
  }
  globalAudio.setCustomAudio(newConfig.customAudioUrl);
  updateSisterNameDisplays();
  renderPolaroidGallery();
  renderOnePieceGrid();
  renderMemoryWall();
  initMemoryWallObserver();
  updateFramePhoto();
}

function resetConfig() {
  state.config = {
    sisterName: "AKALYA",
    customWishes: [...DEFAULT_WISHES],
    photos: JSON.parse(JSON.stringify(DEFAULT_PHOTOS)),
    framePhoto: DEFAULT_FRAME_PHOTO,
    customAudioUrl: "mix_51s (audio-joiner.com).mp3",
    customAudioName: "mix_51s (audio-joiner.com).mp3",
  };
  try {
    localStorage.removeItem("akalya_birthday_config");
  } catch (err) {
    console.warn("Failed to remove config from local storage:", err);
  }
  globalAudio.setCustomAudio("mix_51s (audio-joiner.com).mp3");
  updateSisterNameDisplays();
  renderPolaroidGallery();
  renderOnePieceGrid();
  renderMemoryWall();
  initMemoryWallObserver();
  updateFramePhoto();
  renderCustomizerTab();
}

function updateSisterNameDisplays() {
  const name = state.config.sisterName;
  const els = {
    "popped-sister-name": name,
    "hero-sister-name": name,
    "hero-sister-name-cursive": name.toLowerCase(),
    "frame-plaque-name": name,
    "footer-sister-name": name,
  };
  for (const [id, text] of Object.entries(els)) {
    const el = document.getElementById(id);
    if (el) el.textContent = text;
  }
}

function updateFramePhoto() {
  const img = document.getElementById("frame-photo-img");
  if (img) img.src = state.config.framePhoto;
}

// ── Scene Management ─────────────────────────────────────────
function setScene(scene) {
  state.scene = scene;
  if (canvasParticles) canvasParticles.setScene(scene);

  const opening = document.getElementById("opening-canvas-scene");
  const room = document.getElementById("birthday-room-main");
  const customizer = document.getElementById("customizer-root");
  const music = document.getElementById("floating-music-controller");
  const hearts = document.getElementById("raining-hearts-container");
  const celebration = document.getElementById("room-final-celebration");

  if (scene === "opening") {
    show(opening);
    hide(room);
    hide(customizer);
    hide(music);
    hide(hearts);
  } else {
    hide(opening);
    show(room);
    show(customizer);
    show(music);
    if (scene === "celebration") {
      show(celebration);
      show(hearts);
      renderRainingHearts();
    } else {
      hide(celebration);
      hide(hearts);
    }
  }
  updateSceneUI();
}

function updateSceneUI() {
  const balloonBtn = document.getElementById("golden-balloon-btn");
  const poppedContent = document.getElementById("balloon-popped-content");
  const footerText = document.getElementById("opening-footer-text");

  if (state.goldenBalloonState === "floating") {
    show(balloonBtn);
    hide(poppedContent);
    if (balloonBtn) {
      balloonBtn.classList.remove("animate-shake");
      balloonBtn.classList.add("animate-float-slow");
    }
    if (footerText) footerText.textContent = "Touch the Golden Balloon 🎈";
  } else if (state.goldenBalloonState === "shaking") {
    show(balloonBtn);
    hide(poppedContent);
    if (balloonBtn) {
      balloonBtn.classList.remove("animate-float-slow");
      balloonBtn.classList.add("animate-shake");
    }
    if (footerText) footerText.textContent = "Prepare for impact...";
  } else if (state.goldenBalloonState === "popped") {
    hide(balloonBtn);
    show(poppedContent);
    if (footerText) footerText.textContent = "Transitioning to the celebration room...";
  }

  updateMusicUI();
  updateCakeUI();
}

function triggerConfetti() {
  state.confettiKey++;
  if (canvasParticles) canvasParticles.createConfettiSpray();
}

function triggerFireworks() {
  state.fireworkKey++;
  if (canvasParticles) canvasParticles.triggerFireworks();
}

// ── Balloon Interaction ──────────────────────────────────────
function handlePopGoldenBalloon() {
  if (state.goldenBalloonState !== "floating") return;
  state.goldenBalloonState = "shaking";
  globalAudio.playSparkleChime();
  updateSceneUI();

  setTimeout(() => {
    state.goldenBalloonState = "popped";
    triggerConfetti();
    triggerFireworks();
    globalAudio.playSparkleChime();
    updateSceneUI();

    setTimeout(() => triggerFireworks(), 400);
    setTimeout(() => triggerFireworks(), 800);

    setTimeout(() => {
      setScene("room");
      globalAudio.playOceanAmbient();
    }, 2500);
  }, 700);
}

// ── Music Controller ─────────────────────────────────────────
function handleToggleMusic() {
  if (state.isMusicPlaying) {
    globalAudio.stopBirthdayMusic();
    state.isMusicPlaying = false;
  } else {
    globalAudio.playBirthdayMusic();
    state.isMusicPlaying = true;
  }
  updateMusicUI();
}

function updateMusicUI() {
  const icon = document.getElementById("icon-music-play-pause");
  const label = document.getElementById("music-status-label");
  const eqBars = document.getElementById("equalizer-bars");
  const btn = document.getElementById("music-toggle-btn");

  if (icon) icon.innerHTML = state.isMusicPlaying ? ICONS.pause : ICONS.play;
  if (label) label.textContent = state.isMusicPlaying ? "NOW PLAYING" : "MUSIC STOPPED";
  if (eqBars) state.isMusicPlaying ? show(eqBars) : hide(eqBars);
  if (btn) {
    if (state.isMusicPlaying) btn.classList.add("animate-spin-slow");
    else btn.classList.remove("animate-spin-slow");
  }
}

// ── Garland Lights ───────────────────────────────────────────
function renderGarlandLights() {
  const container = document.getElementById("garland-lights");
  if (!container) return;
  container.innerHTML = Array.from({ length: 8 }, (_, i) => `
    <div class="flex flex-col items-center">
      <div class="w-[1px] h-12 bg-yellow-500/30"></div>
      <div class="w-3 h-3 rounded-full bg-yellow-400 animate-pulse shadow-md shadow-yellow-400"
           style="animation-delay:${i * 0.4}s;animation-duration:1.5s"></div>
    </div>
  `).join("");
}

// ── Polaroid Gallery ─────────────────────────────────────────
function renderPolaroidGallery() {
  const grid = document.getElementById("polaroid-grid");
  if (!grid) return;
  grid.innerHTML = state.config.photos.map((photo, index) => {
    const swingDuration = 4 + (index % 3) * 1.2;
    const delay = -index * 0.7;
    const ropeHeight = 40 + (index % 4) * 20;
    const rotation = (index % 2 === 0 ? 1 : -1) * (2 + (index % 3));
    return `
      <div class="relative flex flex-col items-center"
           style="animation:swing ${swingDuration}s ease-in-out infinite alternate;animation-delay:${delay}s;transform-origin:top center">
        <div class="w-[1.5px] bg-amber-900/60 shadow-sm relative" style="height:${ropeHeight}px">
          <div class="absolute -top-1 left-1/2 -translate-x-1/2 w-2 h-2 rounded-full bg-yellow-600 border border-slate-900 shadow"></div>
          <div class="absolute -bottom-1 left-1/2 -translate-x-1/2 w-2.5 h-2.5 rounded-full bg-amber-800 border border-amber-950 shadow"></div>
        </div>
        <button data-photo-id="${photo.id}"
                class="polaroid-btn group relative bg-white/95 p-2.5 pb-6 rounded shadow-xl hover:shadow-2xl border border-white/40 max-w-[140px] text-left cursor-pointer transition-all duration-300 hover:scale-110 hover:-translate-y-2 hover:rotate-3 hover:border-yellow-500/50 hover:shadow-yellow-500/15"
                style="transform:rotate(${rotation}deg)">
          <div class="relative aspect-square overflow-hidden bg-slate-900 rounded-sm">
            <img src="${photo.url}" alt="${photo.label}" referrerpolicy="no-referrer"
                 class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" loading="lazy" />
            <div class="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
              <span class="w-5 h-5 text-white drop-shadow-md animate-pulse">${ICONS.zoomIn}</span>
            </div>
          </div>
          <div class="mt-3 text-center">
            <p class="font-cursive text-slate-800 text-sm leading-none tracking-wide select-none">${photo.label}</p>
            <p class="text-[9px] text-slate-400 font-mono mt-1 leading-none select-none">Mem. 0${index + 1}</p>
          </div>
          <div class="absolute -top-2.5 left-1/2 -translate-x-1/2 text-pink-500 drop-shadow-sm select-none text-[10px]">❤️</div>
        </button>
      </div>`;
  }).join("");
}

function openLightbox(photo) {
  state.activePhoto = photo;
  const lightbox = document.getElementById("polaroid-lightbox");
  const content = document.getElementById("lightbox-content");
  if (!lightbox || !content) return;
  content.innerHTML = `
    <div class="relative w-full aspect-4/3 md:aspect-16/10 bg-slate-900 rounded overflow-hidden">
      <img src="${photo.url}" alt="${photo.label}" referrerpolicy="no-referrer" class="w-full h-full object-contain" />
    </div>
    <div class="mt-6 text-center">
      <h4 class="font-cursive text-2xl md:text-3xl text-slate-800">${photo.label}</h4>
      <p class="font-mono text-[10px] uppercase text-slate-400 mt-2 tracking-widest flex items-center justify-center gap-1">
        <span class="w-3 h-3">${ICONS.info}</span>
        CELEBRATING HER ADVENTURE
      </p>
    </div>
    <div class="absolute -top-4 left-1/2 -translate-x-1/2 w-28 h-8 bg-yellow-500/25 border-y border-yellow-500/20 backdrop-blur-sm -rotate-3 select-none"></div>`;
  lightbox.classList.remove("lightbox-hidden");
  playClickSound();
}

function closeLightbox() {
  state.activePhoto = null;
  const lightbox = document.getElementById("polaroid-lightbox");
  if (lightbox) lightbox.classList.add("lightbox-hidden");
  playClickSound();
}

// ── One Piece Decorations ────────────────────────────────────
function renderOnePieceGrid() {
  const grid = document.getElementById("one-piece-grid");
  if (!grid) return;
  const name = state.config.sisterName;
  grid.innerHTML = `
    <div data-item="straw_hat" class="one-piece-item bg-white/5 border border-white/10 hover:border-white/20 p-6 rounded-2xl flex flex-col items-center justify-center text-center cursor-pointer transition-all duration-300 relative overflow-hidden group backdrop-blur-md">
      <div class="absolute w-24 h-24 rounded-full bg-yellow-500/5 group-hover:bg-yellow-500/10 blur-xl transition-all"></div>
      <div class="w-32 h-20 relative flex items-center justify-center transform group-hover:scale-110 group-hover:rotate-6 transition-all duration-300">
        <div class="w-16 h-12 bg-amber-400 rounded-t-full border border-amber-500 shadow-inner z-10 relative">
          <div class="absolute bottom-0 w-full h-3 bg-red-600 border-y border-red-700"></div>
        </div>
        <div class="absolute bottom-4 w-28 h-4 bg-amber-300 rounded-full border border-amber-500 shadow"></div>
        <div id="straw-hat-cloud" class="absolute -top-4 w-12 h-6 border-2 border-dashed border-white/60 rounded-full animate-spin-slow opacity-85 z-20 scene-hidden"></div>
      </div>
      <div class="mt-6 space-y-2 z-10">
        <h4 class="text-sm font-mono tracking-wider text-yellow-100 uppercase group-hover:text-yellow-400 transition-colors">Luffy's Straw Hat</h4>
        <p class="text-xs text-gray-500 font-sans px-4">Inherited by those destined for grand adventures. It occasionally pulses with white clouds.</p>
      </div>
    </div>
    <div data-item="sunny" class="one-piece-item bg-white/5 border border-white/10 hover:border-white/20 p-6 rounded-2xl flex flex-col items-center justify-center text-center cursor-pointer transition-all duration-300 relative overflow-hidden group backdrop-blur-md">
      <div class="w-32 h-24 relative flex items-center justify-center transform group-hover:scale-105 transition-all duration-500 animate-rocking">
        <div class="w-14 h-14 bg-amber-700 rounded-full border-2 border-yellow-500 flex items-center justify-center shadow z-10 relative">
          <div class="absolute inset-0 border-4 border-dashed border-amber-500 rounded-full animate-spin-slow"></div>
          <div class="w-8 h-8 rounded-full bg-yellow-400 border border-yellow-500 flex items-center justify-center text-xs font-bold text-slate-800">🦁</div>
        </div>
        <div class="absolute bottom-2 w-24 h-4 bg-blue-500/20 rounded-full blur-sm"></div>
      </div>
      <div class="mt-6 space-y-2 z-10">
        <h4 class="text-sm font-mono tracking-wider text-yellow-100 uppercase group-hover:text-yellow-400 transition-colors flex items-center justify-center gap-1.5">
          <span class="w-4 h-4 text-yellow-500">${ICONS.ship}</span> Thousand Sunny Mini
        </h4>
        <p class="text-xs text-gray-500 font-sans px-4">Gently floating on a shelf, rocking to the rhythm of the Grand Line's golden tides.</p>
      </div>
    </div>
    <div data-item="poster" class="one-piece-item bg-white/5 border border-white/10 hover:border-white/20 p-6 rounded-2xl flex flex-col items-center justify-center text-center cursor-pointer transition-all duration-300 relative overflow-hidden group backdrop-blur-md">
      <div class="w-28 h-36 bg-orange-100 border-4 border-amber-900 p-2 text-slate-900 flex flex-col justify-between shadow-2xl relative transition-transform duration-500 group-hover:scale-110 group-hover:rotate-2 animate-poster-flutter"
           style="background-image:radial-gradient(ellipse at center,rgba(0,0,0,0) 0%,rgba(0,0,0,0.1) 100%)">
        <div class="text-center font-serif text-[8px] tracking-widest leading-none font-bold text-amber-950">WANTED</div>
        <div class="bg-amber-950/15 border border-amber-950/20 flex-1 my-1 flex flex-col items-center justify-center overflow-hidden">
          <div class="text-xl animate-pulse">👑</div>
          <span class="text-[6px] font-mono text-amber-950 font-bold mt-1">BEST SISTER</span>
        </div>
        <div class="text-center">
          <div class="font-serif text-[10px] tracking-wide font-black uppercase truncate text-amber-950">${name}</div>
          <div class="font-serif text-[8px] text-amber-900 font-bold mt-0.5">B 3,000,000,000-</div>
        </div>
        <div class="absolute top-1 left-1 text-[6px]">🏴‍☠️</div>
        <div class="absolute top-1 right-1 text-[6px]">⚓</div>
      </div>
      <div class="mt-6 space-y-2 z-10">
        <h4 class="text-sm font-mono tracking-wider text-yellow-100 uppercase group-hover:text-yellow-400 transition-colors flex items-center justify-center gap-1.5">
          <span class="w-4 h-4 text-yellow-500">${ICONS.shieldAlert}</span> Ultimate Bounty
        </h4>
        <p class="text-xs text-gray-500 font-sans px-4">Wanted alive for possessing an invaluable heart. Absolute reward: 3 Billion Berries!</p>
      </div>
    </div>
    <div data-item="fruit" class="one-piece-item bg-white/5 border border-white/10 hover:border-white/20 p-6 rounded-2xl flex flex-col items-center justify-center text-center cursor-pointer transition-all duration-300 relative overflow-hidden group backdrop-blur-md">
      <div class="w-24 h-24 relative flex items-center justify-center transform group-hover:scale-110 transition-all duration-300">
        <span class="text-5xl animate-pulse">🍇</span>
        <div class="absolute inset-0 rounded-full border border-purple-500/30 group-hover:border-purple-500/80 animate-ping opacity-25"></div>
      </div>
      <div class="mt-6 space-y-2">
        <h4 class="text-sm font-mono tracking-wider text-yellow-100 uppercase group-hover:text-yellow-400 transition-colors">Hito Hito no Mi (Gum-Gum)</h4>
        <p class="text-xs text-gray-500 font-sans px-4">Grants rubber-like laughter and ultimate freedom. Hovering releases purple sparks.</p>
      </div>
    </div>
    <div data-item="swords" class="one-piece-item bg-white/5 border border-white/10 hover:border-white/20 p-6 rounded-2xl flex flex-col items-center justify-center text-center cursor-pointer transition-all duration-300 relative overflow-hidden group backdrop-blur-md">
      <div class="w-28 h-24 relative flex items-center justify-center transform group-hover:rotate-12 transition-all duration-500 text-3xl">⚔️</div>
      <div class="mt-6 space-y-2">
        <h4 class="text-sm font-mono tracking-wider text-yellow-100 uppercase group-hover:text-yellow-400 transition-colors">Zoro's Crossed Swords</h4>
        <p class="text-xs text-gray-500 font-sans px-4">Representing absolute loyalty, strength, and unwavering devotion.</p>
      </div>
    </div>
    <div data-item="chopper" class="one-piece-item bg-white/5 border border-white/10 hover:border-white/20 p-6 rounded-2xl flex flex-col items-center justify-center text-center cursor-pointer transition-all duration-300 relative overflow-hidden group backdrop-blur-md">
      <div class="w-24 h-24 relative flex items-center justify-center transform group-hover:-translate-y-2 transition-all duration-300">
        <span class="text-5xl drop-shadow-lg">🦌</span>
        <div class="absolute -top-1 right-2 bg-pink-500 text-white rounded-full p-1 text-[8px] font-bold">+HP</div>
      </div>
      <div class="mt-6 space-y-2">
        <h4 class="text-sm font-mono tracking-wider text-yellow-100 uppercase group-hover:text-yellow-400 transition-colors">Chopper's Medicine Kit</h4>
        <p class="text-xs text-gray-500 font-sans px-4">Cures any sadness instantly with cherry blossom petals and warm hugs.</p>
      </div>
    </div>`;
  updateOnePieceClickLog();
}

function handleOnePieceInteraction(item) {
  playClickSound();
  state.onePieceClickCount[item] = (state.onePieceClickCount[item] || 0) + 1;
  updateOnePieceClickLog();
}

function handleOnePieceHover(item, isHovering) {
  state.hoveredOnePieceItem = isHovering ? item : null;
  const cloud = document.getElementById("straw-hat-cloud");
  if (cloud) {
    if (isHovering && item === "straw_hat") show(cloud);
    else hide(cloud);
  }
}

function updateOnePieceClickLog() {
  const log = document.getElementById("one-piece-click-log");
  if (!log) return;
  const keys = Object.keys(state.onePieceClickCount);
  if (keys.length === 0) { hide(log); return; }
  const total = keys.reduce((acc, key) => acc + (state.onePieceClickCount[key] || 0), 0);
  log.textContent = `🔍 Logged ${total} pirate interactions! Keep hunting treasures.`;
  show(log);
}

// ── Memory Wall ──────────────────────────────────────────────
const MEMORY_WALL_LAYOUTS_FULL = [
  { colSpan: "col-span-12 md:col-span-6 lg:col-span-4", height: "h-64" },
  { colSpan: "col-span-12 md:col-span-6 lg:col-span-4", height: "h-80" },
  { colSpan: "col-span-12 md:col-span-12 lg:col-span-4", height: "h-72" },
  { colSpan: "col-span-12 md:col-span-6 lg:col-span-5", height: "h-[340px]" },
  { colSpan: "col-span-12 md:col-span-6 lg:col-span-7", height: "h-[300px]" },
  { colSpan: "col-span-12 md:col-span-6 lg:col-span-6", height: "h-80" },
  { colSpan: "col-span-12 md:col-span-6 lg:col-span-6", height: "h-72" },
];

function renderMemoryWall() {
  const grid = document.getElementById("memory-wall-grid");
  if (!grid) return;
  grid.innerHTML = state.config.photos.map((photo, index) => {
    const config = MEMORY_WALL_LAYOUTS_FULL[index % MEMORY_WALL_LAYOUTS_FULL.length];
    const isVisible = state.visibleMemoryIndexes.includes(index);
    return `
      <div data-index="${index}" class="collage-item ${config.colSpan} relative group overflow-hidden rounded-2xl bg-white/5 border border-white/10 hover:border-white/20 shadow-lg hover:shadow-2xl transition-all duration-700 ease-out backdrop-blur-md ${isVisible ? "collage-item-visible" : "collage-item-hidden"}">
        <div class="w-full ${config.height} relative overflow-hidden">
          <img src="${photo.url}" alt="${photo.label}" referrerpolicy="no-referrer"
               class="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105" loading="lazy" />
          <div class="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/20 to-transparent opacity-60 group-hover:opacity-85 transition-opacity duration-300"></div>
          <div class="absolute inset-0 p-6 flex flex-col justify-end translate-y-2 group-hover:translate-y-0 transition-transform duration-300">
            <div class="space-y-1">
              <span class="text-[10px] font-mono text-yellow-400 uppercase tracking-widest flex items-center gap-1">
                <span class="w-3 h-3 text-pink-500">${ICONS.heartFill}</span> Moment ${index + 1}
              </span>
              <h4 class="text-lg font-serif text-white group-hover:text-yellow-100 transition-colors">${photo.label}</h4>
              <p class="text-xs text-gray-400 opacity-0 group-hover:opacity-100 transition-opacity duration-300 font-sans">சிமிட்டும் கண்ண பாக்க
குடுத்து வச்சேன் நா ஓ..</p>
            </div>
          </div>
          <div class="absolute top-4 left-4 w-4 h-4 border-t-2 border-l-2 border-yellow-500/40 group-hover:border-yellow-500 transition-colors"></div>
          <div class="absolute top-4 right-4 w-4 h-4 border-t-2 border-r-2 border-yellow-500/40 group-hover:border-yellow-500 transition-colors"></div>
          <div class="absolute bottom-4 left-4 w-4 h-4 border-b-2 border-l-2 border-yellow-500/40 group-hover:border-yellow-500 transition-colors"></div>
          <div class="absolute bottom-4 right-4 w-4 h-4 border-b-2 border-r-2 border-yellow-500/40 group-hover:border-yellow-500 transition-colors"></div>
        </div>
      </div>`;
  }).join("");
}

function initMemoryWallObserver() {
  if (memoryWallObserver) memoryWallObserver.disconnect();
  const grid = document.getElementById("memory-wall-grid");
  if (!grid) return;
  memoryWallObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const idx = parseInt(entry.target.getAttribute("data-index") || "0", 10);
        if (!state.visibleMemoryIndexes.includes(idx)) {
          state.visibleMemoryIndexes.push(idx);
          entry.target.classList.remove("collage-item-hidden");
          entry.target.classList.add("collage-item-visible");
          playClickSound();
        }
      }
    });
  }, { threshold: 0.15 });
  grid.querySelectorAll(".collage-item").forEach((item) => memoryWallObserver.observe(item));
}

// ── Customizer Drawer ────────────────────────────────────────
function toggleCustomizer(open) {
  state.customizerOpen = open !== undefined ? open : !state.customizerOpen;
  const panel = document.getElementById("customizer-panel");
  const backdrop = document.getElementById("customizer-backdrop");
  if (panel) {
    panel.classList.toggle("customizer-panel-open", state.customizerOpen);
    panel.classList.toggle("customizer-panel-closed", !state.customizerOpen);
  }
  if (backdrop) state.customizerOpen ? show(backdrop) : hide(backdrop);
  if (state.customizerOpen) renderCustomizerTab();
}

function setCustomizerTab(tab) {
  state.customizerTab = tab;
  document.querySelectorAll(".customizer-tab").forEach((btn) => {
    const isActive = btn.getAttribute("data-tab") === tab;
    btn.classList.toggle("border-yellow-500", isActive);
    btn.classList.toggle("text-yellow-400", isActive);
    btn.classList.toggle("border-transparent", !isActive);
    btn.classList.toggle("text-gray-400", !isActive);
  });
  renderCustomizerTab();
  playClickSound();
}

function renderCustomizerTab() {
  const content = document.getElementById("customizer-content");
  if (!content) return;
  const cfg = state.config;

  if (state.customizerTab === "photos") {
    content.innerHTML = `
      <div class="space-y-5 animate-fade-in">
        <p class="text-xs text-gray-400 leading-relaxed">Replace the default polaroids with your own real pictures of your sister! They will hang from ropes, swing in the breeze, and animate in the memory wall collage.</p>
        <div class="bg-yellow-500/5 border border-yellow-500/15 rounded-xl p-4 space-y-3">
          <div class="flex items-center gap-2">
            <span class="w-4 h-4 text-yellow-500">${ICONS.image}</span>
            <span class="text-xs font-mono font-medium text-yellow-400">SPECIAL TABLE FRAME (Beside Cake)</span>
          </div>
          <div class="flex items-center gap-4">
            <img src="${cfg.framePhoto}" alt="Frame Preview" referrerpolicy="no-referrer"
                 class="w-16 h-16 object-cover rounded border border-yellow-500/20 shadow-md" />
            <div class="flex-1">
              <label class="cursor-pointer bg-yellow-500 hover:bg-yellow-400 text-slate-950 text-xs font-semibold px-4 py-2 rounded-lg transition-colors flex items-center justify-center gap-1.5 w-full">
                <span class="w-3.5 h-3.5">${ICONS.upload}</span> Upload Portrait
                <input type="file" accept="image/*" class="hidden" id="frame-upload-input" />
              </label>
            </div>
          </div>
        </div>
        <div class="space-y-4">
          <span class="text-xs font-mono text-gray-400 uppercase tracking-wider block">Hanging Polaroid Photos (7 Slots)</span>
          <div class="grid grid-cols-1 gap-3">
            ${cfg.photos.map((photo, idx) => `
              <div class="flex items-center gap-4 bg-slate-900/60 border border-slate-800 rounded-xl p-3">
                <div class="relative">
                  <img src="${photo.url}" alt="${photo.label}" referrerpolicy="no-referrer"
                       class="w-14 h-14 object-cover rounded border border-white/15" />
                  <span class="absolute -top-1.5 -left-1.5 bg-yellow-500 text-slate-950 text-[10px] font-bold w-5 h-5 rounded-full flex items-center justify-center border border-slate-950">${idx + 1}</span>
                </div>
                <div class="flex-1 min-w-0">
                  <p class="text-xs font-mono text-yellow-100 truncate">${photo.label}</p>
                  <p class="text-[10px] text-gray-500 font-mono">${photo.isCustom ? "✅ Custom uploaded" : "✨ Default preset"}</p>
                </div>
                <label class="cursor-pointer bg-slate-800 hover:bg-slate-700 text-white text-xs px-3 py-1.5 rounded border border-slate-700 hover:border-slate-600 transition-all flex items-center gap-1">
                  <span class="w-3 h-3">${ICONS.upload}</span> Replace
                  <input type="file" accept="image/*" class="hidden photo-upload-input" data-photo-id="${photo.id}" />
                </label>
              </div>`).join("")}
          </div>
        </div>
      </div>`;
  } else if (state.customizerTab === "general") {
    content.innerHTML = `
      <div class="space-y-5 animate-fade-in">
        <div class="space-y-2">
          <label class="text-xs font-mono text-gray-400 block uppercase tracking-wider">Sister's Name</label>
          <input type="text" id="sister-name-input" value="${cfg.sisterName}"
                 class="w-full bg-slate-900 border border-slate-800 focus:border-yellow-500/50 rounded-xl px-4 py-3 text-sm text-yellow-100 font-mono focus:outline-none transition-all"
                 placeholder="e.g. AKALYA" />
        </div>
        <div class="space-y-4">
          <label class="text-xs font-mono text-gray-400 block uppercase tracking-wider">Magical Scrolling Quotes</label>
          <div class="space-y-3" id="wishes-container">
            ${cfg.customWishes.map((wish, index) => `
              <div class="space-y-1">
                <span class="text-[10px] font-mono text-yellow-500/60 uppercase">Quote #${index + 1}</span>
                <textarea data-wish-index="${index}" rows="2"
                  class="wish-textarea w-full bg-slate-900 border border-slate-800 focus:border-yellow-500/50 rounded-xl px-4 py-2.5 text-xs text-gray-300 focus:outline-none transition-all resize-none">${wish}</textarea>
              </div>`).join("")}
          </div>
        </div>
      </div>`;
  } else if (state.customizerTab === "music") {
    content.innerHTML = `
      <div class="space-y-5 animate-fade-in">
        <p class="text-xs text-gray-400 leading-relaxed">By default, the website uses our custom-synthesized music-box audio playing "Happy Birthday to You". If you have a specific audio file (e.g. <code>birthday.mp3</code>), upload it here to replace the synthesizer!</p>
        <div class="bg-slate-900 border border-slate-800 rounded-xl p-5 space-y-4">
          <div class="flex items-center gap-2">
            <span class="w-4 h-4 text-yellow-500">${ICONS.music}</span>
            <span class="text-xs font-mono font-medium text-yellow-400">UPLOAD CUSTOM MP3 FILE</span>
          </div>
          ${cfg.customAudioUrl ? `
            <div class="bg-yellow-500/5 border border-yellow-500/10 rounded-lg p-3 flex items-center justify-between">
              <div class="min-w-0 pr-2">
                <p class="text-xs font-mono text-yellow-100 truncate">🎵 ${cfg.customAudioName || "custom-birthday.mp3"}</p>
                <p class="text-[10px] text-gray-500 font-mono">Loaded into local storage</p>
              </div>
              <button id="remove-audio-btn" class="text-xs font-mono text-red-400 hover:text-red-300 underline">Reset to Synth</button>
            </div>` : `
            <label class="cursor-pointer border-2 border-dashed border-slate-700 hover:border-yellow-500/50 rounded-lg p-6 flex flex-col items-center justify-center gap-2 transition-all">
              <span class="w-6 h-6 text-gray-400 hover:text-yellow-400">${ICONS.upload}</span>
              <span class="text-xs font-mono text-gray-300">Select or Drag birthday.mp3</span>
              <span class="text-[10px] text-gray-500">Maximum recommended size: 8MB</span>
              <input type="file" accept="audio/mp3,audio/*" class="hidden" id="audio-upload-input" />
            </label>`}
        </div>
        <div class="space-y-3">
          <span class="text-xs font-mono text-gray-400 block uppercase tracking-wider">Test Audio System</span>
          <button id="test-chime-btn" class="w-full bg-slate-900 hover:bg-slate-800 text-yellow-100 border border-slate-800 px-4 py-3 rounded-xl text-xs font-mono flex items-center justify-center gap-2 transition-all">
            <span class="w-4 h-4 text-yellow-500 animate-pulse">${ICONS.volume2}</span> Play Test Sparkle Chime
          </button>
        </div>
      </div>`;
  }
  bindCustomizerInputs();
}

function bindCustomizerInputs() {
  const nameInput = document.getElementById("sister-name-input");
  if (nameInput) {
    nameInput.addEventListener("input", (e) => {
      saveConfig({ ...state.config, sisterName: e.target.value.toUpperCase() || "AKALYA" });
    });
  }

  document.querySelectorAll(".wish-textarea").forEach((ta) => {
    ta.addEventListener("input", (e) => {
      const idx = parseInt(e.target.getAttribute("data-wish-index"), 10);
      const updated = [...state.config.customWishes];
      updated[idx] = e.target.value;
      saveConfig({ ...state.config, customWishes: updated });
    });
  });

  const frameInput = document.getElementById("frame-upload-input");
  if (frameInput) {
    frameInput.addEventListener("change", (e) => handleFileUpload(e.target.files[0], (url) => {
      playClickSound();
      saveConfig({ ...state.config, framePhoto: url });
      renderCustomizerTab();
    }));
  }

  document.querySelectorAll(".photo-upload-input").forEach((input) => {
    input.addEventListener("change", (e) => {
      const id = e.target.getAttribute("data-photo-id");
      handleFileUpload(e.target.files[0], (url) => {
        playClickSound();
        const updated = state.config.photos.map((p) =>
          p.id === id ? { ...p, url, isCustom: true } : p
        );
        saveConfig({ ...state.config, photos: updated });
        renderCustomizerTab();
      });
    });
  });

  const audioInput = document.getElementById("audio-upload-input");
  if (audioInput) {
    audioInput.addEventListener("change", (e) => {
      const file = e.target.files[0];
      if (!file) return;
      handleFileUpload(file, (url) => {
        playClickSound();
        saveConfig({ ...state.config, customAudioUrl: url, customAudioName: file.name });
        renderCustomizerTab();
      });
    });
  }

  const removeAudio = document.getElementById("remove-audio-btn");
  if (removeAudio) {
    removeAudio.addEventListener("click", () => {
      playClickSound();
      saveConfig({ ...state.config, customAudioUrl: null, customAudioName: null });
      renderCustomizerTab();
    });
  }

  const testChime = document.getElementById("test-chime-btn");
  if (testChime) testChime.addEventListener("click", playClickSound);
}

function handleFileUpload(file, callback) {
  if (!file) return;
  const reader = new FileReader();
  reader.onloadend = () => callback(reader.result);
  reader.readAsDataURL(file);
}

// ── Quote Typewriter ─────────────────────────────────────────
function initQuoteTypewriter() {
  if (state.quoteTimer) clearTimeout(state.quoteTimer);
  state.quoteDisplayedText = "";
  state.quoteIsDeleting = false;
  state.quoteIndex = 0;
  tickQuoteTypewriter();
}

function tickQuoteTypewriter() {
  const quotes = state.config.customWishes;
  const quote = quotes[state.quoteIndex % quotes.length];
  const display = document.getElementById("quote-displayed-text");

  if (!state.quoteIsDeleting) {
    state.quoteDisplayedText = quote.substring(0, state.quoteDisplayedText.length + 1);
    state.quoteTypingSpeed = 70 + Math.random() * 40;
    if (state.quoteDisplayedText === quote) {
      state.quoteTimer = setTimeout(() => { state.quoteIsDeleting = true; tickQuoteTypewriter(); }, 3000);
      if (display) display.textContent = state.quoteDisplayedText;
      return;
    }
  } else {
    state.quoteDisplayedText = quote.substring(0, state.quoteDisplayedText.length - 1);
    state.quoteTypingSpeed = 30;
    if (state.quoteDisplayedText === "") {
      state.quoteIsDeleting = false;
      state.quoteIndex++;
      state.quoteTypingSpeed = 100;
      state.quoteTimer = setTimeout(tickQuoteTypewriter, state.quoteTypingSpeed);
      if (display) display.textContent = state.quoteDisplayedText;
      return;
    }
  }

  if (display) display.textContent = state.quoteDisplayedText;
  state.quoteTimer = setTimeout(tickQuoteTypewriter, state.quoteTypingSpeed);
}

// ── Cake Section ─────────────────────────────────────────────
function renderCandles() {
  const container = document.getElementById("candles-container");
  if (!container) return;
  container.innerHTML = state.candlesLit.map((isLit, idx) => `
    <button data-candle-idx="${idx}" ${!isLit ? "disabled" : ""}
            class="candle-btn relative w-3 h-12 bg-gradient-to-b from-purple-400 to-pink-500 rounded-sm cursor-pointer transition-opacity ${!isLit ? "opacity-75" : "hover:scale-105"}">
      ${isLit ? `<span class="absolute -top-5 left-1/2 -translate-x-1/2 w-4.5 h-6 bg-gradient-to-t from-red-500 via-yellow-400 to-yellow-100 rounded-full animate-pulse-slow shadow-lg shadow-yellow-400/50 flex items-center justify-center">
        <span class="w-3.5 h-4.5 text-yellow-300">${ICONS.flame}</span>
      </span>` : ""}
      <span class="absolute -top-1 left-1/2 -translate-x-1/2 w-0.5 h-1.5 bg-black"></span>
    </button>`).join("");
}

function extinguishCandle(index) {
  if (!state.candlesLit[index]) return;
  playClickSound();
  state.candlesLit[index] = false;
  renderCandles();
  triggerConfetti();
  updateCakeUI();
}

function cutCake() {
  if (state.cakeCutState !== "uncut") return;
  playClickSound();
  state.cakeCutState = "cutting";
  updateCakeUI();

  const knife = document.getElementById("knife-animation");
  if (knife) {
    show(knife);
    const knifeInner = knife.querySelector("div");
    if (knifeInner) {
      knifeInner.classList.add("animate-knife-slice");
    }
  }

  setTimeout(() => {
    state.cakeCutState = "cut";
    if (knife) {
      hide(knife);
      const knifeInner = knife.querySelector("div");
      if (knifeInner) {
        knifeInner.classList.remove("animate-knife-slice");
      }
    }
    setScene("celebration");
    globalAudio.playBirthdayMusic();
    state.isMusicPlaying = true;
    triggerConfetti();
    triggerFireworks();
    for (let j = 1; j <= 3; j++) {
      setTimeout(() => { triggerConfetti(); triggerFireworks(); }, j * 1000);
    }
    updateCakeUI();
    updateMusicUI();
  }, 1200);
}

function updateCakeUI() {
  const allBlown = state.candlesLit.every((lit) => !lit);
  const bubble = document.getElementById("cake-instruction-bubble");
  const cutBtn = document.getElementById("cut-cake-btn");
  const actionArea = document.getElementById("cake-action-area");
  const leftHalf = document.getElementById("cake-left-half");
  const rightHalf = document.getElementById("cake-right-half");
  const leftCut = document.getElementById("cake-left-cut-face");
  const rightCut = document.getElementById("cake-right-cut-face");
  const strawberries = document.getElementById("cake-strawberries");

  if (bubble) {
    bubble.textContent = !allBlown
      ? "Click candles to blow them out! 🕯️"
      : state.cakeCutState === "uncut"
        ? "Ready to cut the cake! 🎂"
        : "Perfect slice! 🎉";
  }

  if (leftHalf) {
    leftHalf.style.transform = state.cakeCutState === "cut" ? "translateX(-15px) rotate(-3deg)" : "translateX(0) rotate(0)";
  }
  if (rightHalf) {
    rightHalf.style.transform = state.cakeCutState === "cut" ? "translateX(15px) rotate(3deg)" : "translateX(0) rotate(0)";
  }
  if (leftCut) state.cakeCutState === "cut" ? show(leftCut) : hide(leftCut);
  if (rightCut) state.cakeCutState === "cut" ? show(rightCut) : hide(rightCut);
  if (strawberries) state.cakeCutState === "cut" ? hide(strawberries) : show(strawberries);

  if (!actionArea) return;

  if (state.cakeCutState === "uncut") {
    actionArea.innerHTML = `<button id="cut-cake-btn" ${!allBlown ? "disabled" : ""}
      class="w-full py-5 rounded-full font-bold uppercase tracking-[0.2em] text-sm transition-all flex items-center justify-center gap-2 border shadow-lg ${
        allBlown
          ? "bg-gradient-to-r from-yellow-500 to-amber-600 text-black border-yellow-400 shadow-[0_0_40px_rgba(245,158,11,0.4)] hover:scale-105 active:scale-95 cursor-pointer"
          : "bg-white/5 text-white/30 border-white/10 cursor-not-allowed"
      }">🎂 Cut the Cake</button>`;
    const btn = document.getElementById("cut-cake-btn");
    if (btn && allBlown) btn.addEventListener("click", cutCake);
  } else if (state.cakeCutState === "cutting") {
    actionArea.innerHTML = `<button disabled class="w-full py-5 rounded-full bg-white/5 border border-white/10 text-yellow-500 font-mono text-xs flex items-center justify-center gap-2 animate-pulse tracking-[0.2em] uppercase">Slicing the Cake...</button>`;
  } else {
    actionArea.innerHTML = `
      <div class="text-center p-4 border border-white/10 bg-white/5 rounded-2xl animate-fade-in flex flex-col items-center gap-2">
        <div class="flex items-center gap-2 justify-center">
          <span class="w-1.5 h-1.5 rounded-full bg-yellow-500 ${state.isMusicPlaying ? "animate-ping" : ""}"></span>
          <span class="text-xs font-mono text-yellow-400 tracking-widest uppercase block">${state.isMusicPlaying ? "🎵 NOW PLAYING 🎵" : "🔇 SONG STOPPED"}</span>
          <span class="w-1.5 h-1.5 rounded-full bg-yellow-500 ${state.isMusicPlaying ? "animate-ping" : ""}"></span>
        </div>
        <span class="text-xs text-yellow-100 font-sans font-medium">Happy Birthday, Akalya!</span>
        <button id="cake-music-toggle-btn" class="mt-2 px-5 py-2 rounded-full text-[10px] font-mono tracking-widest uppercase bg-yellow-500 text-black hover:bg-yellow-400 transition-all cursor-pointer flex items-center justify-center gap-1.5 font-bold shadow-lg shadow-yellow-500/10 active:scale-95">
          ${state.isMusicPlaying
            ? `<span class="w-3 h-3">${ICONS.pause}</span> Stop Song`
            : `<span class="w-3 h-3">${ICONS.play}</span> Play Song`}
        </button>
      </div>`;
    const cakeMusicBtn = document.getElementById("cake-music-toggle-btn");
    if (cakeMusicBtn) cakeMusicBtn.addEventListener("click", handleToggleMusic);
  }
}

// ── Raining Hearts ───────────────────────────────────────────
function renderRainingHearts() {
  const container = document.getElementById("raining-hearts-container");
  if (!container) return;
  const heartColors = [
    { fill: "#f43f5e", glow: "rgba(244, 63, 94, 0.6)" },
    { fill: "#ec4899", glow: "rgba(236, 72, 153, 0.6)" },
    { fill: "#d946ef", glow: "rgba(217, 70, 239, 0.6)" },
    { fill: "#e11d48", glow: "rgba(225, 29, 72, 0.6)" },
    { fill: "#f59e0b", glow: "rgba(245, 158, 11, 0.5)" },
  ];
  container.innerHTML = Array.from({ length: 45 }, (_, i) => {
    const colorSet = heartColors[Math.floor(Math.random() * heartColors.length)];
    const x = Math.random() * 100;
    const size = Math.floor(Math.random() * 16) + 10;
    const delay = Math.random() * 6;
    const duration = Math.random() * 4 + 4;
    const opacity = Math.random() * 0.5 + 0.5;
    const swayType = Math.floor(Math.random() * 3);
    return `<div class="absolute top-[-40px]" style="left:${x}%;width:${size}px;height:${size}px;opacity:${opacity};animation-name:fall-and-sway-${swayType};animation-duration:${duration}s;animation-delay:${delay}s;animation-iteration-count:infinite;animation-timing-function:linear;filter:drop-shadow(0 0 8px ${colorSet.glow})">
      <svg viewBox="0 0 24 24" fill="${colorSet.fill}" class="w-full h-full transform rotate-[-10deg]">
        <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/>
      </svg>
    </div>`;
  }).join("");
}

// ── Event Listeners ────────────────────────────────────────────
function bindEventListeners() {
  document.getElementById("golden-balloon-btn")?.addEventListener("click", handlePopGoldenBalloon);

  document.getElementById("customizer-toggle-btn")?.addEventListener("click", () => {
    playClickSound();
    toggleCustomizer();
  });
  document.getElementById("customizer-close-btn")?.addEventListener("click", () => {
    playClickSound();
    toggleCustomizer(false);
  });
  document.getElementById("customizer-backdrop")?.addEventListener("click", () => toggleCustomizer(false));
  document.getElementById("customizer-reset-btn")?.addEventListener("click", () => {
    resetConfig();
    playClickSound();
  });
  document.getElementById("customizer-apply-btn")?.addEventListener("click", () => {
    playClickSound();
    toggleCustomizer(false);
  });

  document.querySelectorAll(".customizer-tab").forEach((btn) => {
    btn.addEventListener("click", () => setCustomizerTab(btn.getAttribute("data-tab")));
  });

  document.getElementById("music-toggle-btn")?.addEventListener("click", handleToggleMusic);
  document.getElementById("lightbox-close-btn")?.addEventListener("click", closeLightbox);
  document.getElementById("polaroid-lightbox")?.addEventListener("click", (e) => {
    if (e.target.id === "polaroid-lightbox") closeLightbox();
  });

  document.getElementById("launch-fireworks-btn")?.addEventListener("click", () => {
    playClickSound();
    triggerConfetti();
    triggerFireworks();
  });

  document.getElementById("polaroid-grid")?.addEventListener("click", (e) => {
    const btn = e.target.closest(".polaroid-btn");
    if (!btn) return;
    const id = btn.getAttribute("data-photo-id");
    const photo = state.config.photos.find((p) => p.id === id);
    if (photo) openLightbox(photo);
  });

  document.getElementById("one-piece-grid")?.addEventListener("click", (e) => {
    const item = e.target.closest(".one-piece-item");
    if (!item) return;
    handleOnePieceInteraction(item.getAttribute("data-item"));
  });
  document.getElementById("one-piece-grid")?.addEventListener("mouseover", (e) => {
    const item = e.target.closest(".one-piece-item");
    if (item) handleOnePieceHover(item.getAttribute("data-item"), true);
  });
  document.getElementById("one-piece-grid")?.addEventListener("mouseout", (e) => {
    const item = e.target.closest(".one-piece-item");
    if (item && !item.contains(e.relatedTarget)) {
      handleOnePieceHover(item.getAttribute("data-item"), false);
    }
  });

  document.getElementById("candles-container")?.addEventListener("click", (e) => {
    const btn = e.target.closest(".candle-btn");
    if (!btn || btn.disabled) return;
    extinguishCandle(parseInt(btn.getAttribute("data-candle-idx"), 10));
  });

  const cutBtn = document.getElementById("cut-cake-btn");
  if (cutBtn && !cutBtn.disabled) cutBtn.addEventListener("click", cutCake);
}

// ── App Init ─────────────────────────────────────────────────
function initApp() {
  injectIcons();
  loadConfig();
  updateSisterNameDisplays();
  updateFramePhoto();

  const canvas = document.getElementById("main-canvas-particles");
  if (canvas) {
    canvasParticles = new CanvasParticles(canvas);
    canvasParticles.start();
  }

  renderGarlandLights();
  renderPolaroidGallery();
  renderOnePieceGrid();
  renderMemoryWall();
  initMemoryWallObserver();
  renderCandles();
  initQuoteTypewriter();
  bindEventListeners();
  setScene("opening");
}

document.addEventListener("DOMContentLoaded", initApp);
