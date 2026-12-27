(() => {

  "use strict";

 

  const canvas = document.querySelector("#game-canvas");

  const context = canvas.getContext("2d");

  const gameFrame = document.querySelector(".game-frame");

  const overlay = document.querySelector("#game-overlay");

  const screenPanels = Array.from(document.querySelectorAll(".screen-panel"));

  const titleStartButton = document.querySelector("#title-start-button");

  const howToButton = document.querySelector("#how-to-button");

  const levelSelectOpenButton = document.querySelector("#level-select-open");

  const statisticsOpenButton = document.querySelector("#statistics-open");

  const achievementsOpenButton = document.querySelector("#achievements-open");

  const achievementsBackButton = document.querySelector("#achievements-back");

  const missionsOpenButton = document.querySelector("#missions-open");

  const missionsBackButton = document.querySelector("#missions-back");

  const missionList = document.querySelector("#mission-list");

  const statisticsBackButton = document.querySelector("#statistics-back");

  const statisticsResetButton = document.querySelector("#statistics-reset");

  const instructionsBackButton = document.querySelector("#instructions-back");

  const levelSelectBackButton = document.querySelector("#level-select-back");

  const selectLevelOneButton = document.querySelector("#select-level-one");

  const selectLevelTwoButton = document.querySelector("#select-level-two");
  const levelSelectButtons = Array.from(document.querySelectorAll(".level-card"));

  const beginLevelButton = document.querySelector("#begin-level-button");

  const introMenuButton = document.querySelector("#intro-menu-button");

  const resumeButton = document.querySelector("#resume-button");

  const pauseRestartButton = document.querySelector("#pause-restart-button");

  const pauseMenuButton = document.querySelector("#pause-menu-button");

  const nextLevelButton = document.querySelector("#next-level-button");

  const winReplayButton = document.querySelector("#win-replay-button");

  const winMenuButton = document.querySelector("#win-menu-button");

  const retryButton = document.querySelector("#retry-button");

  const gameoverMenuButton = document.querySelector("#gameover-menu-button");

  const muteButton = document.querySelector("#mute-button");

  const settingsOpenButton = document.querySelector("#settings-open");
  const settingsBackButton = document.querySelector("#settings-back");
  const settingsSoundToggle = document.querySelector("#settings-sound-toggle");
  const settingsVolumeSlider = document.querySelector("#settings-volume-slider");

  const volumeSlider = document.querySelector("#volume-slider");

  const pauseButton = document.querySelector("#pause-button");

  const rescuedCount = document.querySelector("#rescued-count");

  const healthCount = document.querySelector("#health-count");

  const scoreCount = document.querySelector("#score-count");

  const timerCount = document.querySelector("#timer-count");

  const activeMissionName = document.querySelector("#active-mission-name");

  const progressLabel = document.querySelector("#progress-label");

  const progressBar = document.querySelector("#progress-bar");

  const missionStatus = document.querySelector("#mission-status");

  const objectiveRescue = document.querySelector("#objective-rescue");

  const objectiveRescueStatus = document.querySelector("#objective-rescue-status");

  const objectiveLand = document.querySelector("#objective-land");

  const objectiveLandStatus = document.querySelector("#objective-land-status");

  const healthChip = document.querySelector("#health-chip");

  const scoreChip = document.querySelector("#score-chip");

  const timerChip = document.querySelector("#timer-chip");

  const levelLabel = document.querySelector("#level-label");

  const captionLevel = document.querySelector("#caption-level");

  const captionObjective = document.querySelector("#caption-objective");

  const missionEyebrow = document.querySelector("#mission-eyebrow");

  const missionHeading = document.querySelector("#mission-heading");

  const missionCopy = document.querySelector("#mission-copy");

  const objectiveDetail = document.querySelector("#objective-detail");

  const safetyNote = document.querySelector("#safety-note");

  const introEyebrow = document.querySelector("#intro-eyebrow");

  const introTitle = document.querySelector("#intro-title");

  const introMessage = document.querySelector("#intro-message");

  const introHazard = document.querySelector("#intro-hazard");

  const winEyebrow = document.querySelector("#win-eyebrow");

  const winTitle = document.querySelector("#win-title");

  const winMessage = document.querySelector("#win-message");

  const winScore = document.querySelector("#win-score");

  const winSurvivors = document.querySelector("#win-survivors");

  const winLanding = document.querySelector("#win-landing");

  const gameoverTitle = document.querySelector("#gameover-title");

  const gameoverMessage = document.querySelector("#gameover-message");

  const gameoverScore = document.querySelector("#gameover-score");

  const gameoverSurvivors = document.querySelector("#gameover-survivors");

  const gameoverProgress = document.querySelector("#gameover-progress");

  const statMissions = document.querySelector("#stat-missions");

  const statRescued = document.querySelector("#stat-rescued");

  const statLandings = document.querySelector("#stat-landings");

  const statBestTime = document.querySelector("#stat-best-time");

  const statBestLevel1 = document.querySelector("#stat-best-level-1");

  const statBestLevel2 = document.querySelector("#stat-best-level-2");

  const statTimeLevel1 = document.querySelector("#stat-time-level-1");

  const statTimeLevel2 = document.querySelector("#stat-time-level-2");
  const statBestLevel3 = document.querySelector("#stat-best-level-3");
  const statBestLevel4 = document.querySelector("#stat-best-level-4");
  const statBestLevel5 = document.querySelector("#stat-best-level-5");
  const statTimeLevel3 = document.querySelector("#stat-time-level-3");
  const statTimeLevel4 = document.querySelector("#stat-time-level-4");
  const statTimeLevel5 = document.querySelector("#stat-time-level-5");

  const achievementGrid = document.querySelector("#achievement-grid");

  const achievementCount = document.querySelector("#achievement-count");

  const achievementProgressBar = document.querySelector("#achievement-progress-bar");

  const achievementNotification = document.querySelector("#achievement-notification");

 

  const GROUND_HEIGHT = 62;

  const MAX_HEALTH = 3;

  const RESCUE_RANGE = 34;

  const RESCUE_ATTACHMENT_OFFSET = 24;

  const MAX_WINCH_LENGTH = 270;

  const HELICOPTER_HALF_WIDTH = 64;

  const HELICOPTER_HALF_HEIGHT = 28;

  const HELICOPTER_SKID_OFFSET = 22;

  const MAX_DESCENT_SPEED = 54;

  const RESCUE_POINTS = 100;

  const SAFE_LANDING_POINTS = 50;

  const COLLISION_PENALTY = 50;

  const COMPLETION_POINTS = 250;

  const TIME_BONUS_PER_SECOND = 2;

  const LEVELS = {

    1: {

      name: "TRAINING VALLEY", theme: "sunrise-valley",

      environment: "valley",

      worldWidth: 2600,

      timeLimit: 300,

      survivorStarts: [280, 690, 1115, 1510, 1975],

      pads: [

        { x: 110, label: "BASE", safeRadius: 27, platformHalfWidth: 48 },

        { x: 830, label: "RIDGE", safeRadius: 27, platformHalfWidth: 48 },

        { x: 1610, label: "MEADOW", safeRadius: 27, platformHalfWidth: 48 },

        { x: 2430, label: "EAST", safeRadius: 27, platformHalfWidth: 48 }

      ],

      obstacles: [

        { x: 500, width: 64, height: 82 },

        { x: 1285, width: 68, height: 90 },

        { x: 2180, width: 70, height: 84 }

      ],

      birds: [

        { x: 760, y: 155, speed: 22, phase: 0 },

        { x: 1750, y: 185, speed: 25, phase: 2.4 }

      ]

    },

    2: {

      name: "MOUNTAIN RESCUE", theme: "frozen-peaks",

      environment: "mountain",

      worldWidth: 3300,

      timeLimit: 240,

      survivorStarts: [360, 820, 1510, 2210, 2870],

      pads: [

        { x: 120, label: "BASE", safeRadius: 34, platformHalfWidth: 64, surfaceOffset: -5 },

        { x: 990, label: "RIDGE", safeRadius: 34, platformHalfWidth: 64, surfaceOffset: -5 },

        { x: 2090, label: "LEDGE", safeRadius: 34, platformHalfWidth: 64, surfaceOffset: -5 },

        { x: 3170, label: "SUMMIT", safeRadius: 34, platformHalfWidth: 64, surfaceOffset: -5 }

      ],

      obstacles: [

        { x: 580, width: 106, height: 155 },

        { x: 1260, width: 128, height: 190 },

        { x: 1730, width: 112, height: 170 },

        { x: 2505, width: 134, height: 145 }

      ],

      birds: [

        { x: 1090, y: 126, speed: 43, phase: 0.7 },

        { x: 2630, y: 174, speed: 48, phase: 2.8 }

      ]

    },
    3: {
      name: "FOREST EMERGENCY", theme: "deep-forest", environment: "valley", worldWidth: 3600, timeLimit: 225,
      survivorStarts: [390, 980, 1580, 2310, 3100],
      pads: [
        { x: 120, label: "BASE", safeRadius: 30, platformHalfWidth: 54 },
        { x: 1120, label: "CAMP", safeRadius: 30, platformHalfWidth: 54 },
        { x: 2220, label: "CLEARING", safeRadius: 30, platformHalfWidth: 54 },
        { x: 3470, label: "EAST", safeRadius: 30, platformHalfWidth: 54 }
      ],
      obstacles: [
        { x: 690, width: 92, height: 128 }, { x: 1390, width: 105, height: 148 },
        { x: 1960, width: 100, height: 142 }, { x: 2780, width: 112, height: 158 }
      ],
      birds: [{ x: 850, y: 150, speed: 36, phase: 0.5 }, { x: 2450, y: 170, speed: 39, phase: 2.1 }]
    },
    4: {
      name: "STORM OPERATIONS", theme: "thunderstorm", environment: "mountain", worldWidth: 3900, timeLimit: 205,
      survivorStarts: [430, 1080, 1740, 2600, 3370],
      pads: [
        { x: 120, label: "BASE", safeRadius: 32, platformHalfWidth: 58, surfaceOffset: -5 },
        { x: 1280, label: "SHELTER", safeRadius: 32, platformHalfWidth: 58, surfaceOffset: -5 },
        { x: 2460, label: "RIDGE", safeRadius: 32, platformHalfWidth: 58, surfaceOffset: -5 },
        { x: 3770, label: "SUMMIT", safeRadius: 32, platformHalfWidth: 58, surfaceOffset: -5 }
      ],
      obstacles: [
        { x: 700, width: 118, height: 168 }, { x: 1450, width: 130, height: 190 },
        { x: 2110, width: 124, height: 182 }, { x: 2940, width: 138, height: 196 }
      ],
      birds: [
        { x: 900, y: 126, speed: 48, phase: 0.9 }, { x: 2050, y: 154, speed: 52, phase: 2.4 },
        { x: 3260, y: 132, speed: 50, phase: 4.1 }
      ]
    },
    5: {
      name: "EXTREME SUMMIT", theme: "night-canyon", environment: "mountain", worldWidth: 4300, timeLimit: 190,
      survivorStarts: [470, 1190, 1950, 2850, 3760],
      pads: [
        { x: 120, label: "BASE", safeRadius: 34, platformHalfWidth: 62, surfaceOffset: -5 },
        { x: 1450, label: "CLIFF", safeRadius: 34, platformHalfWidth: 62, surfaceOffset: -5 },
        { x: 2780, label: "PEAK", safeRadius: 34, platformHalfWidth: 62, surfaceOffset: -5 },
        { x: 4170, label: "SUMMIT", safeRadius: 34, platformHalfWidth: 62, surfaceOffset: -5 }
      ],
      obstacles: [
        { x: 760, width: 132, height: 190 }, { x: 1540, width: 142, height: 208 },
        { x: 2290, width: 138, height: 202 }, { x: 3180, width: 150, height: 218 },
        { x: 3860, width: 130, height: 188 }
      ],
      birds: [
        { x: 940, y: 118, speed: 56, phase: 0.6 }, { x: 2140, y: 142, speed: 60, phase: 2.2 },
        { x: 3370, y: 120, speed: 58, phase: 4.0 }
      ]
    }

  };

  const SURVIVOR_APPEARANCES = [

    { jacket: "#f06b4d", pants: "#354b64", skin: "#edbd91", hair: "#50372c", pack: "#bd3d39", scarf: "#f5c64c", hairStyle: "swept", expression: "scared" },

    { jacket: "#3d9b9d", pants: "#51466a", skin: "#e5aa80", hair: "#302d3d", pack: "#e4a249", scarf: "#f0d978", hairStyle: "bob", expression: "hopeful" },

    { jacket: "#efb63f", pants: "#426451", skin: "#9b5b3e", hair: "#312923", pack: "#4b8b68", scarf: "#e97455", hairStyle: "curly", expression: "scared" },

    { jacket: "#d95055", pants: "#37475a", skin: "#f0c39b", hair: "#80533a", pack: "#438ca0", scarf: "#f4d45b", hairStyle: "beanie", expression: "hopeful" },

    { jacket: "#8a6ab0", pants: "#554d46", skin: "#d99b72", hair: "#302b2a", pack: "#e4774f", scarf: "#80c6a1", hairStyle: "hood", expression: "scared" }

  ];

  const keys = new Set();

 

  let width = 800;

  let height = 500;

  let pixelRatio = 1;

  let cameraX = 0;

  let previousTime = 0;

  let elapsedTime = 0;

  let ambientTime = 0;

  let rotorSpinAngle = 0;

  let tailSpinAngle = 0;

  let rotorSpeed = 36;

  let weatherWind = 0.18;

  let weatherRain = 0.08;

  let weatherTransition = 0;

  let obstacleDifficulty = "medium";

  let obstacleSet = [];

  const weatherParticles = Array.from({ length: 72 }, (_, index) => ({

    x: (index * 79) % 900,

    y: (index * 53) % 500,

    speed: 18 + (index % 7) * 5,

    drift: 8 + (index % 5) * 3,

    length: 4 + (index % 4) * 2,

    alpha: 0.08 + (index % 5) * 0.018,

    type: index % 3

  }));

  let currentLevel = 1;

  let level = LEVELS[currentLevel];

  let survivors = createSurvivors();

  let birds = createBirds();

  let rescued = 0;

  let health = MAX_HEALTH;

  let score = 0;

  let missionTimeRemaining = level.timeLimit;

  let lastTimerDisplay = level.timeLimit;

  let gameState = "menu";
  let evacuationSequence = null;

  let player = createPlayer();

  let winch = createWinch();

  let rescueNotification = { text: "", tone: "success", time: 0 };

  let rescueParticles = [];

  let crashEffects = [];

  let scorePopups = [];

  let soundEnabled = false;

  let audioContext = null;

  let masterGain = null;

  let engineOscillator = null;

  let engineGain = null;

  let rotorOscillator = null;

  let rotorGain = null;

  let tailOscillator = null;

  let tailGain = null;

  let windGain = null;

  let ambienceGain = null;

  let ambienceOscillator = null;

  let noiseSource = null;

  let masterVolume = 0.45;

  let missionCompletionRecorded = false;

 

  const STATISTICS_STORAGE_KEY = "helicopterRescue.playerStatistics";

  const ACHIEVEMENTS_STORAGE_KEY = "helicopterRescue.achievements";

  const MISSIONS_STORAGE_KEY = "helicopterRescue.missions";

  const ACHIEVEMENTS = [

    { id: "first-rescue", icon: "🛟", title: "First Rescue", description: "Rescue your first survivor." },

    { id: "rescue-hero", icon: "🏅", title: "Rescue Hero", description: "Rescue 5 survivors in total." },

    { id: "perfect-landing", icon: "🎯", title: "Perfect Landing", description: "Complete a safe landing." },

    { id: "mountain-hero", icon: "🏔️", title: "Mountain Hero", description: "Complete Level 2 successfully." },

    { id: "speed-pilot", icon: "⚡", title: "Speed Pilot", description: "Finish a mission ahead of target time." },

    { id: "high-scorer", icon: "🏆", title: "High Scorer", description: "Achieve a score of 1,000 or more." },

    { id: "master-rescuer", icon: "👑", title: "Master Rescuer", description: "Complete all five levels successfully." }

  ];

  const MISSIONS = [

    { id: "emergency-rescue", title: "Emergency Rescue", level: 1, rating: "★☆☆", description: "Rescue all hikers and make a safe return.", primary: "Rescue 5 survivors", bonus: "Complete with no collision" },

    { id: "medical-evac", title: "Medical Evacuation", level: 1, rating: "★★☆", description: "Extract the final hiker before the emergency timer expires.", primary: "Rescue the mission team", bonus: "Land safely within the time limit" },

    { id: "time-challenge", title: "Time Challenge", level: 1, rating: "★★★", description: "Race through the valley and finish with time remaining.", primary: "Complete Level 1 quickly", bonus: "Keep helicopter health intact" },

    { id: "multiple-rescue", title: "Multiple Survivor Rescue", level: 2, rating: "★★★", description: "Plan a route across five mountain rescue points.", primary: "Rescue 5 climbers", bonus: "Avoid all moving obstacles" },

    { id: "danger-zone", title: "Dangerous Zone Rescue", level: 2, rating: "★★★★", description: "Extract the team through the obstacle course.", primary: "Complete Level 2 safely", bonus: "Finish in hard or extreme mode" }

  ];

 

  function createSurvivors() {

    return level.survivorStarts.map((x, index) => ({

      x,

      rescued: false,

      rescuing: false,

      liftY: 0,

      liftProgress: 0,

      phase: index * 1.7,

      appearance: SURVIVOR_APPEARANCES[index]

    }));

  }

 

  function createBirds() {

    return level.birds.map((bird) => ({ ...bird, baseX: bird.x }));

  }

 

  function createObstacleCourse() {
    const rank = { easy: 0, medium: 1, hard: 2, extreme: 3 }[obstacleDifficulty] ?? 1;
    const scale = 1 + rank * 0.12;
    const course = [];
    const barrier = (id, x, y, range, phase = 0) => course.push({ id, type: "barrier", baseX: x, baseY: y, width: 20, height: 112, axis: "vertical", range: range * scale, speed: 0.8 + rank * 0.13, phase });
    const bridge = (id, x, y, w, range, phase = 0) => course.push({ id, type: "bridge", baseX: x, baseY: y, width: w, height: 16, axis: "horizontal", range: range * scale, speed: 0.7 + rank * 0.1, phase });
    const wire = (id, x1, x2, y, sag) => course.push({ id, type: "powerline", x1, x2, y, sag });
    const rock = (id, x, y, radius, range, phase = 0) => course.push({ id, type: "falling-rock", baseX: x, baseY: y, radius, range: range * scale, speed: 0.8 + rank * 0.14, phase });
    if (currentLevel === 1) {
      barrier("valley-gate", 920, groundY() - 105, 24, 0.4);
      wire("valley-cable", 1370, 1500, 190, 18);
      if (rank >= 2) bridge("valley-bridge", 1810, groundY() - 172, 138, 22, 1.8);
    } else if (currentLevel === 2) {
      barrier("ice-gate", 720, groundY() - 142, 42, 0.7);
      bridge("ice-ledge", 1430, groundY() - 205, 178, 34, 2.1);
      rock("ice-fall-a", 2050, 86, 20, 132, 1.2);
      wire("ridge-cable", 2510, 2660, 172, 28);
      if (rank >= 2) rock("ice-fall-b", 2920, 72, 18, 150, 3.2);
    } else if (currentLevel === 3) {
      barrier("canopy-gate-a", 820, groundY() - 125, 36, 0.8);
      barrier("canopy-gate-b", 1880, groundY() - 138, 48, 2.4);
      bridge("forest-canopy", 2460, groundY() - 188, 210, 40, 1.1);
      wire("forest-wire", 2940, 3070, 206, 30);
    } else if (currentLevel === 4) {
      wire("storm-wire-a", 850, 1000, 155, 34);
      barrier("storm-gate", 1540, groundY() - 150, 62, 1.5);
      rock("storm-debris", 2180, 55, 22, 175, 0.6);
      bridge("storm-span", 2820, groundY() - 210, 205, 52, 2.8);
      wire("storm-wire-b", 3250, 3410, 145, 38);
    } else {
      barrier("canyon-gate-a", 900, groundY() - 158, 58, 0.5);
      wire("canyon-wire-a", 1330, 1485, 132, 32);
      rock("canyon-rock-a", 1840, 45, 23, 190, 1.4);
      bridge("canyon-span", 2450, groundY() - 220, 220, 58, 2.2);
      rock("canyon-rock-b", 3150, 60, 25, 210, 3.4);
      wire("canyon-wire-b", 3550, 3710, 158, 40);
      if (rank >= 2) barrier("canyon-gate-b", 3930, groundY() - 170, 68, 4.1);
    }
    return course;
  }

  function createDefaultStatistics() {

    return {

      missionsCompleted: 0,

      totalSurvivorsRescued: 0,

      successfulSafeLandings: 0,

      bestScores: { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0 },

      bestCompletionTimes: { 1: null, 2: null, 3: null, 4: null, 5: null },

      overallBestCompletionTime: null

    };

  }

 

  function loadStatistics() {

    const defaults = createDefaultStatistics();

    try {

      const stored = window.localStorage.getItem(STATISTICS_STORAGE_KEY);

      if (!stored) return defaults;

      const parsed = JSON.parse(stored);

      if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) return defaults;

 

      const safeInteger = (value) => Number.isInteger(value) && value >= 0 ? value : 0;

      const safeCompletionTime = (value) => Number.isFinite(value) && value >= 0 ? value : null;

      return {

        missionsCompleted: safeInteger(parsed.missionsCompleted),

        totalSurvivorsRescued: safeInteger(parsed.totalSurvivorsRescued),

        successfulSafeLandings: safeInteger(parsed.successfulSafeLandings),

        bestScores: {
          1: safeInteger(parsed.bestScores && parsed.bestScores[1]),
          2: safeInteger(parsed.bestScores && parsed.bestScores[2]),
          3: safeInteger(parsed.bestScores && parsed.bestScores[3]),
          4: safeInteger(parsed.bestScores && parsed.bestScores[4]),
          5: safeInteger(parsed.bestScores && parsed.bestScores[5])
        },
        bestCompletionTimes: {
          1: safeCompletionTime(parsed.bestCompletionTimes && parsed.bestCompletionTimes[1]),
          2: safeCompletionTime(parsed.bestCompletionTimes && parsed.bestCompletionTimes[2]),
          3: safeCompletionTime(parsed.bestCompletionTimes && parsed.bestCompletionTimes[3]),
          4: safeCompletionTime(parsed.bestCompletionTimes && parsed.bestCompletionTimes[4]),
          5: safeCompletionTime(parsed.bestCompletionTimes && parsed.bestCompletionTimes[5])
        },

        overallBestCompletionTime: safeCompletionTime(parsed.overallBestCompletionTime)

      };

    } catch (_error) {

      return defaults;

    }

  }

 

  let playerStatistics = loadStatistics();

 

  function createDefaultAchievements() {

    return { unlocked: {}, levelCompletions: { 1: false, 2: false, 3: false, 4: false, 5: false } };

  }

 

  function loadAchievements() {

    const defaults = createDefaultAchievements();

    try {

      const stored = window.localStorage.getItem(ACHIEVEMENTS_STORAGE_KEY);

      if (!stored) return defaults;

      const parsed = JSON.parse(stored);

      if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) return defaults;

 

      const unlocked = {};

      if (parsed.unlocked && typeof parsed.unlocked === "object" && !Array.isArray(parsed.unlocked)) {

        ACHIEVEMENTS.forEach((achievement) => {

          if (parsed.unlocked[achievement.id]) {

            unlocked[achievement.id] = String(parsed.unlocked[achievement.id]);

          }

        });

      }

      return {

        unlocked,

        levelCompletions: {

          1: Boolean(parsed.levelCompletions && parsed.levelCompletions[1]),
          2: Boolean(parsed.levelCompletions && parsed.levelCompletions[2]),
          3: Boolean(parsed.levelCompletions && parsed.levelCompletions[3]),
          4: Boolean(parsed.levelCompletions && parsed.levelCompletions[4]),
          5: Boolean(parsed.levelCompletions && parsed.levelCompletions[5])

        }

      };

    } catch (_error) {

      return defaults;

    }

  }

 

  let playerAchievements = loadAchievements();

  let achievementNotificationTimer = 0;

  let recentlyUnlockedAchievement = null;

 

  function loadMissionProgress() {

    try {

      const parsed = JSON.parse(window.localStorage.getItem(MISSIONS_STORAGE_KEY) || "{}");

      const completed = parsed.completed && typeof parsed.completed === "object"

        ? parsed.completed

        : {};

      return {

        completed: Object.fromEntries(

          MISSIONS.filter((mission) => Boolean(completed[mission.id])).map((mission) => [mission.id, true])

        ),

        selectedId: MISSIONS.some((mission) => mission.id === parsed.selectedId)

          ? parsed.selectedId

          : "emergency-rescue"

      };

    } catch (_error) {

      return { completed: {}, selectedId: "emergency-rescue" };

    }

  }

 

  let missionProgress = loadMissionProgress();

  let activeMissionId = missionProgress.selectedId;

  let missionRewardCollected = false;

 

  function saveMissionProgress() {

    try {

      window.localStorage.setItem(MISSIONS_STORAGE_KEY, JSON.stringify({

        completed: missionProgress.completed,

        selectedId: activeMissionId

      }));

    } catch (_error) {

      // Mission progress remains available for the current session if storage is unavailable.

    }

  }

 

  function isMissionUnlocked(mission, index) {

    if (index === 0) return true;

    return Boolean(missionProgress.completed[MISSIONS[index - 1].id]);

  }

 

  function updateMissionScreen() {

    missionList.replaceChildren();

    MISSIONS.forEach((mission, index) => {

      const unlocked = isMissionUnlocked(mission, index);

      const completed = Boolean(missionProgress.completed[mission.id]);

      const card = document.createElement("button");

      card.type = "button";

      card.className = `mission-card ${unlocked ? "" : "is-locked"} ${activeMissionId === mission.id ? "is-selected" : ""}`;

      card.disabled = !unlocked;

      card.innerHTML = `

        <strong>${completed ? "✓ " : ""}${mission.title}</strong>

        <span class="mission-rating">${mission.rating} · LEVEL ${mission.level}</span>

        <small>${mission.description}</small>

        <small>Primary: ${mission.primary}</small>

        <small>Bonus: ${mission.bonus}</small>`;

      card.addEventListener("click", () => {

        activeMissionId = mission.id;

        missionProgress.selectedId = mission.id;

        saveMissionProgress();

        updateMissionScreen();

      });

      missionList.appendChild(card);

    });

  }

 

  function saveAchievements() {

    try {

      window.localStorage.setItem(ACHIEVEMENTS_STORAGE_KEY, JSON.stringify(playerAchievements));

    } catch (_error) {

      // Achievements remain available for the current session if browser storage is unavailable.

    }

  }

 

  function showAchievementNotification(achievement) {

    achievementNotification.textContent = `${achievement.icon}  ACHIEVEMENT UNLOCKED · ${achievement.title}`;

    achievementNotification.setAttribute("aria-hidden", "false");

    achievementNotification.classList.add("is-visible");

    window.clearTimeout(achievementNotificationTimer);

    achievementNotificationTimer = window.setTimeout(() => {

      achievementNotification.classList.remove("is-visible");

      achievementNotification.setAttribute("aria-hidden", "true");

    }, 2800);

  }

 

  function unlockAchievement(achievementId) {

    const achievement = ACHIEVEMENTS.find((item) => item.id === achievementId);

    if (!achievement || playerAchievements.unlocked[achievementId]) return false;

    playerAchievements.unlocked[achievementId] = new Date().toISOString();

    recentlyUnlockedAchievement = achievementId;

    saveAchievements();

    showAchievementNotification(achievement);

    updateAchievementScreen();

    window.setTimeout(() => {

      recentlyUnlockedAchievement = null;

    }, 1000);

    return true;

  }

 

  function updateAchievementScreen() {

    const unlockedCount = ACHIEVEMENTS.filter((achievement) => (

      Boolean(playerAchievements.unlocked[achievement.id])

    )).length;

    achievementCount.textContent = `${unlockedCount} / ${ACHIEVEMENTS.length} UNLOCKED`;

    achievementProgressBar.style.width = `${Math.round(unlockedCount / ACHIEVEMENTS.length * 100)}%`;

    achievementGrid.replaceChildren();

 

    ACHIEVEMENTS.forEach((achievement) => {

      const unlocked = Boolean(playerAchievements.unlocked[achievement.id]);

      const card = document.createElement("article");

      card.className = `achievement-card ${unlocked ? "is-unlocked" : "is-locked"}`;

      if (achievement.id === recentlyUnlockedAchievement) card.classList.add("is-new");

      card.innerHTML = `

        <span class="achievement-icon" aria-hidden="true">${achievement.icon}</span>

        <span class="achievement-text">

          <strong>${achievement.title}</strong>

          <small>${unlocked ? "UNLOCKED" : "LOCKED"} • ${achievement.description}</small>

        </span>`;

      achievementGrid.appendChild(card);

    });

  }

 

  function saveStatistics() {

    try {

      window.localStorage.setItem(STATISTICS_STORAGE_KEY, JSON.stringify(playerStatistics));

    } catch (_error) {

      // Statistics remain available for the current session if browser storage is unavailable.

    }

  }

 

  function updatePersonalBestScore() {

    const levelBest = playerStatistics.bestScores[currentLevel] || 0;

    if (score <= levelBest) return;

    playerStatistics.bestScores[currentLevel] = score;

    saveStatistics();

  }

 

  function recordSurvivorRescue() {

    playerStatistics.totalSurvivorsRescued += 1;

    saveStatistics();

    if (rescued === 1) unlockAchievement("first-rescue");

    if (rescued === survivors.length) unlockAchievement("rescue-hero");

  }

 

  function recordSafeLanding() {

    playerStatistics.successfulSafeLandings += 1;

    saveStatistics();

    unlockAchievement("perfect-landing");

  }

 

  function recordMissionCompletion() {

    if (missionCompletionRecorded) return;

    missionCompletionRecorded = true;

    playerStatistics.missionsCompleted += 1;

    playerAchievements.levelCompletions[currentLevel] = true;

    saveAchievements();

    playerStatistics.bestScores[currentLevel] = Math.max(

      playerStatistics.bestScores[currentLevel] || 0,

      score

    );

 

    const completionTime = Math.max(0, level.timeLimit - missionTimeRemaining);

    const levelBest = playerStatistics.bestCompletionTimes[currentLevel];

    if (levelBest === null || completionTime < levelBest) {

      playerStatistics.bestCompletionTimes[currentLevel] = completionTime;

    }

    if (playerStatistics.overallBestCompletionTime === null

      || completionTime < playerStatistics.overallBestCompletionTime) {

      playerStatistics.overallBestCompletionTime = completionTime;

    }

 

    if (score >= 1000) unlockAchievement("high-scorer");

    if (currentLevel === 2) unlockAchievement("mountain-hero");

    const targetSeconds = Math.floor(level.timeLimit * 0.72);
    if (completionTime <= targetSeconds) unlockAchievement("speed-pilot");
    if ([1, 2, 3, 4, 5].every((levelNumber) => playerAchievements.levelCompletions[levelNumber])) {
      unlockAchievement("master-rescuer");
    }

    saveStatistics();

  }

 

  function updateStatisticsScreen() {

    statMissions.textContent = playerStatistics.missionsCompleted.toLocaleString("en-US");

    statRescued.textContent = playerStatistics.totalSurvivorsRescued.toLocaleString("en-US");

    statLandings.textContent = playerStatistics.successfulSafeLandings.toLocaleString("en-US");

    statBestTime.textContent = playerStatistics.overallBestCompletionTime === null

      ? "--:--"

      : formatTime(playerStatistics.overallBestCompletionTime);

    const levelStatElements = [
      [statBestLevel1, statTimeLevel1, 1], [statBestLevel2, statTimeLevel2, 2],
      [statBestLevel3, statTimeLevel3, 3], [statBestLevel4, statTimeLevel4, 4],
      [statBestLevel5, statTimeLevel5, 5]
    ];
    levelStatElements.forEach(([scoreElement, timeElement, levelNumber]) => {
      if (scoreElement) scoreElement.textContent = (playerStatistics.bestScores[levelNumber] || 0).toLocaleString("en-US");
      const bestTime = playerStatistics.bestCompletionTimes[levelNumber];
      if (timeElement) timeElement.textContent = bestTime === null || bestTime === undefined ? "--:--" : formatTime(bestTime);
    });

  }

 

  function resetStatistics() {

    if (!window.confirm("Reset all saved Helicopter Rescue statistics? This cannot be undone.")) return;

    playerStatistics = createDefaultStatistics();

    saveStatistics();

    updateStatisticsScreen();

  }

 

  function configureLevel() {

    level = LEVELS[currentLevel];

    survivors = createSurvivors();

    birds = createBirds();

    obstacleSet = createObstacleCourse();

  }

 

  function createWinch() {

    return { length: 0, state: "idle", target: null, pickupLength: 0 };

  }

 

  function createPlayer(takeoff = false) {

    return {

      x: level.pads[0].x,

      y: takeoff

        ? getPadSurfaceY(level.pads[0]) - HELICOPTER_SKID_OFFSET

        : 190,

      vx: 0,

      vy: takeoff ? -40 : 0,

      invulnerable: 0,

      tilt: 0,

      flightMode: takeoff ? "takeoff" : "flying",

      phaseTime: 0,

      padCooldown: takeoff ? 1.5 : 0,

      landingPad: null,

      landingStartX: level.pads[0].x,

      landingStartY: 0

    };

  }

 

  function resizeCanvas() {

    const bounds = canvas.getBoundingClientRect();

    if (!bounds.width || !bounds.height) return;

    width = bounds.width;

    height = bounds.height;

    pixelRatio = Math.min(window.devicePixelRatio || 1, 2);

    canvas.width = Math.round(width * pixelRatio);

    canvas.height = Math.round(height * pixelRatio);

    context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);

    player.y = player.flightMode === "landed"

      ? getPadSurfaceY(player.landingPad) - HELICOPTER_SKID_OFFSET

      : Math.min(player.y, groundY() - 150);

    render();

  }

 

  function groundY() {

    return height - GROUND_HEIGHT;

  }

 

  function getPadSurfaceY(pad) {

    return groundY() + (pad.surfaceOffset || 0);

  }

 

  function showScreen(screen) {

    overlay.dataset.screen = screen;

    gameFrame.classList.toggle("cinematic-frame", screen === "title");

    const screenLabels = {

      title: "Helicopter Rescue main menu",

      instructions: "How to play instructions",

      "level-select": "Choose a rescue level",

      statistics: "Player mission statistics",

      achievements: "Pilot achievements",

      missions: "Advanced mission selection",

      settings: "Game settings",

      "level-intro": `Level ${currentLevel} mission briefing`,

      pause: "Mission paused",

      win: "Mission complete",

      gameover: "Mission failed"

    };

    overlay.setAttribute("aria-label", screenLabels[screen] || "Helicopter Rescue");

    screenPanels.forEach((panel) => {

      panel.hidden = panel.dataset.panel !== screen;

    });

    overlay.classList.remove("is-hidden");

    overlay.classList.add("is-transitioning");

    requestAnimationFrame(() => overlay.classList.remove("is-transitioning"));

    const activePanel = screenPanels.find((panel) => panel.dataset.panel === screen);

    if (activePanel) {

      const heading = activePanel.querySelector("h1");

      if (heading) heading.focus({ preventScroll: true });

    }

  }

 

  function hideScreen() {

      overlay.classList.add("is-hidden");

 

      // Remove title screen cinematic effects

      gameFrame.classList.remove("cinematic-frame");

 

     // Resize canvas for gameplay

      resizeCanvas();

 }

 

  function updatePauseButton() {

    const canPause = gameState === "playing" || gameState === "paused";

    gameFrame.classList.toggle("is-paused", gameState === "paused");

    pauseButton.disabled = !canPause;

    pauseButton.textContent = gameState === "paused" ? "▶" : "Ⅱ";

    pauseButton.setAttribute("aria-label", gameState === "paused" ? "Resume game" : "Pause game");

  }

 

  function resetMission(takeoff) {

    configureLevel();

    keys.clear();

    missionCompletionRecorded = false;

    player = createPlayer(takeoff);

    winch = createWinch();

    rescueNotification = { text: "", tone: "success", time: 0 };

    rescueParticles = [];

    crashEffects = [];

    scorePopups = [];

    cameraX = 0;

    rescued = 0;

    health = MAX_HEALTH;

    score = 0;

    missionTimeRemaining = level.timeLimit;

    const activeMission = MISSIONS.find((mission) => mission.id === activeMissionId);

    if (activeMission && activeMission.level === currentLevel) {

      if (activeMissionId === "medical-evac" && currentLevel === 1) {

        missionTimeRemaining = Math.min(level.timeLimit, 240);

      } else if (activeMissionId === "time-challenge" && currentLevel === 1) {

        missionTimeRemaining = Math.min(level.timeLimit, 180);

      } else if (activeMissionId === "danger-zone" && currentLevel === 2) {

        missionTimeRemaining = Math.min(level.timeLimit, 210);

      }

    }

    lastTimerDisplay = missionTimeRemaining;

    elapsedTime = 0;

    missionRewardCollected = false;

  }

 

  function startGame() {

    if (soundEnabled && !audioContext) {

      initializeAudio();

      if (audioContext && audioContext.state === "suspended") audioContext.resume();

    }

    resetMission(true);

    gameState = "playing";

    updateHud();

    updatePauseButton();

    hideScreen();

    spawnLandingDust(player.x, getPadSurfaceY(level.pads[0]));

    playSound("takeoff");

  }

 

  function enterLevelTwoIntro() {
    selectLevel(2);
  }

  function isLevelUnlocked(levelNumber) {
    if (levelNumber === 1) return true;
    return Boolean(
      playerAchievements.levelCompletions[levelNumber - 1]
      || playerAchievements.levelCompletions[levelNumber]
    );
  }

  function updateLevelSelectCards() {
    const ids = { "select-level-one": 1, "select-level-two": 2, "select-level-three": 3, "select-level-four": 4, "select-level-five": 5 };
    levelSelectButtons.forEach((button) => {
      const number = Number(button.dataset.level) || ids[button.id];
      if (!number || !LEVELS[number]) return;
      const unlocked = isLevelUnlocked(number);
      const completed = Boolean(playerAchievements.levelCompletions[number]);
      button.disabled = !unlocked;
      button.classList.toggle("is-locked", !unlocked);
      button.classList.toggle("is-complete", completed);
      const numberLabel = button.querySelector(".level-number");
      const detail = button.querySelector("small");
      if (numberLabel) numberLabel.textContent = `${String(number).padStart(2, "0")}${completed ? " ✓" : unlocked ? "" : " 🔒"}`;
      if (detail) detail.textContent = completed ? "COMPLETED · PLAY AGAIN" : unlocked
        ? `${LEVELS[number].survivorStarts.length} survivors · ${formatTime(LEVELS[number].timeLimit)}`
        : `Complete Level ${number - 1} to unlock`;
    });
  }

  function selectLevel(levelNumber) {
    if (!Object.prototype.hasOwnProperty.call(LEVELS, levelNumber)) return;
    if (!isLevelUnlocked(levelNumber)) {
      updateLevelSelectCards();
      return;
    }

    currentLevel = levelNumber;

    resetMission(false);

    gameState = "level-intro";

    updateLevelPresentation();

    updateHud();

    showLevelIntro();

  }

 

  function showLevelIntro() {

    gameState = "level-intro";

    introEyebrow.textContent = `LEVEL ${currentLevel} · ${level.name}`;
    introTitle.textContent = currentLevel === 1 ? "Rescue Training" : level.name.toLowerCase().replace(/\b\w/g, (letter) => letter.toUpperCase());
    introMessage.textContent = `Rescue all five survivors in ${level.name.toLowerCase()}, then return to BASE and land safely before the ${formatTime(level.timeLimit)} countdown ends.`;
    introHazard.innerHTML = `<b>0${currentLevel}</b> ${currentLevel === 1 ? "Learn the controls at your own pace" : "Watch your route, hazards, and landing approach"}`;

    beginLevelButton.innerHTML = `BEGIN LEVEL ${currentLevel} <span aria-hidden="true">↗</span>`;

    showScreen("level-intro");

    updatePauseButton();

    render();

  }

 

  function startSelectedLevel() {
    if (!isLevelUnlocked(currentLevel)) currentLevel = 1;
    selectLevel(currentLevel);
  }

 

  function showMainMenu() {

    resetMission(false);

    gameState = "menu";

    updatePauseButton();

    updateHud();

    showScreen("title");

  }

 

  function resumeGame() {

    if (gameState !== "paused") return;

    keys.clear();

    gameState = "playing";

    hideScreen();

    updatePauseButton();

    pauseButton.focus({ preventScroll: true });

  }

 

  function loadAudioSettings() {

    try {

      const stored = JSON.parse(window.localStorage.getItem("helicopterRescue.audio") || "{}");

      if (Number.isFinite(stored.volume)) masterVolume = clamp(stored.volume, 0, 1);

      if (typeof stored.muted === "boolean") soundEnabled = !stored.muted;

    } catch (_error) {

      masterVolume = 0.45;

      soundEnabled = false;

    }

    volumeSlider.value = String(Math.round(masterVolume * 100));
    if (settingsVolumeSlider) settingsVolumeSlider.value = String(Math.round(masterVolume * 100));
    if (settingsSoundToggle) {
      settingsSoundToggle.textContent = soundEnabled ? "SOUND ON" : "SOUND OFF";
      settingsSoundToggle.setAttribute("aria-pressed", String(soundEnabled));
    }

    muteButton.textContent = soundEnabled ? "SOUND ON" : "SOUND OFF";

    muteButton.setAttribute("aria-pressed", String(soundEnabled));

    muteButton.setAttribute("aria-label", soundEnabled ? "Mute sound" : "Turn sound on");

  }

 

  function saveAudioSettings() {

    try {

      window.localStorage.setItem("helicopterRescue.audio", JSON.stringify({

        volume: masterVolume,

        muted: !soundEnabled

      }));

    } catch (_error) {

      // Audio preferences remain available for the current session if storage is unavailable.

    }

  }

 

  function toggleSound() {

    const AudioContextConstructor = window.AudioContext || window.webkitAudioContext;

    if (!AudioContextConstructor) {

      muteButton.disabled = true;

      muteButton.textContent = "AUDIO UNAVAILABLE";

      muteButton.setAttribute("aria-label", "Audio is not supported in this browser");

      return;

    }

    soundEnabled = !soundEnabled;

    if (soundEnabled) {

      if (!audioContext) initializeAudio();

      if (audioContext && audioContext.state === "suspended") audioContext.resume();

      if (masterGain) masterGain.gain.setTargetAtTime(masterVolume, audioContext.currentTime, 0.04);

    } else if (masterGain && audioContext) {

      masterGain.gain.setTargetAtTime(0, audioContext.currentTime, 0.04);

    }

    muteButton.textContent = soundEnabled ? "SOUND ON" : "SOUND OFF";

    muteButton.setAttribute("aria-pressed", String(soundEnabled));

    muteButton.setAttribute("aria-label", soundEnabled ? "Mute sound" : "Turn sound on");
    if (settingsSoundToggle) {
      settingsSoundToggle.textContent = soundEnabled ? "SOUND ON" : "SOUND OFF";
      settingsSoundToggle.setAttribute("aria-pressed", String(soundEnabled));
    }

    saveAudioSettings();

  }

 

  function initializeAudio() {

    const AudioContextConstructor = window.AudioContext || window.webkitAudioContext;

    if (!AudioContextConstructor) return;

    audioContext = new AudioContextConstructor();

 

    masterGain = audioContext.createGain();

    masterGain.gain.value = soundEnabled ? masterVolume : 0;

    masterGain.connect(audioContext.destination);

 

    engineGain = audioContext.createGain();

    engineGain.gain.value = 0;

    engineOscillator = audioContext.createOscillator();

    engineOscillator.type = "sawtooth";

    engineOscillator.frequency.value = 46;

    engineOscillator.connect(engineGain);

    engineGain.connect(masterGain);

    engineOscillator.start();

 

    rotorGain = audioContext.createGain();

    rotorGain.gain.value = 0;

    rotorOscillator = audioContext.createOscillator();

    rotorOscillator.type = "square";

    rotorOscillator.frequency.value = 11;

    rotorOscillator.connect(rotorGain);

    rotorGain.connect(masterGain);

    rotorOscillator.start();

 

    tailGain = audioContext.createGain();

    tailGain.gain.value = 0;

    tailOscillator = audioContext.createOscillator();

    tailOscillator.type = "triangle";

    tailOscillator.frequency.value = 31;

    tailOscillator.connect(tailGain);

    tailGain.connect(masterGain);

    tailOscillator.start();

 

    windGain = audioContext.createGain();

    windGain.gain.value = 0;

    const noiseBuffer = audioContext.createBuffer(1, audioContext.sampleRate * 2, audioContext.sampleRate);

    const noiseData = noiseBuffer.getChannelData(0);

    for (let index = 0; index < noiseData.length; index += 1) {

      noiseData[index] = (Math.random() * 2 - 1) * (0.45 + 0.55 * Math.sin(index * 0.0007));

    }

    noiseSource = audioContext.createBufferSource();

    noiseSource.buffer = noiseBuffer;

    noiseSource.loop = true;

    const windFilter = audioContext.createBiquadFilter();

    windFilter.type = "lowpass";

    windFilter.frequency.value = 420;

    windGain.gain.value = 0;

    noiseSource.connect(windFilter);

    windFilter.connect(windGain);

    windGain.connect(masterGain);

    noiseSource.start();

 

    ambienceGain = audioContext.createGain();

    ambienceGain.gain.value = 0.018;

    ambienceOscillator = audioContext.createOscillator();

    ambienceOscillator.type = "sine";

    ambienceOscillator.frequency.value = currentLevel === 2 ? 42 : 34;

    ambienceOscillator.connect(ambienceGain);

    ambienceGain.connect(masterGain);

    ambienceOscillator.start();

  }

 

  function setAudioTarget(gainNode, target, smoothing = 0.08) {

    if (!audioContext || !gainNode) return;

    gainNode.gain.setTargetAtTime(Math.max(0, target), audioContext.currentTime, smoothing);

  }

 

  function updateEngineAudio(delta) {

    if (!audioContext || !masterGain) return;

    const horizontalSpeed = Math.abs(player.vx);

    const verticalSpeed = Math.abs(player.vy);

    const speed = clamp((horizontalSpeed + verticalSpeed) / 260, 0, 1);

    let activity = 0;

    let rotorIntensity = 0.055;

 

    if (gameState === "playing" && player.flightMode !== "landed") {

      activity = player.flightMode === "takeoff" ? 0.11 : 0.075;

      activity += speed * 0.035;

      rotorIntensity = player.flightMode === "takeoff" ? 0.095 : 0.065 + speed * 0.02;

    } else if (gameState === "paused") {

      activity = 0.035;

      rotorIntensity = 0.025;

    } else if (gameState === "won") {

      activity = 0.018;

      rotorIntensity = 0.012;

    }

 

    const pitchMovement = horizontalSpeed / 230 * 9 + verticalSpeed / 205 * 5;

    setAudioTarget(engineGain, activity, 0.12);

    engineOscillator.frequency.setTargetAtTime(46 + pitchMovement + speed * 7, audioContext.currentTime, 0.16);

    rotorOscillator.frequency.setTargetAtTime(11 + rotorSpeed * 0.08 + speed * 2, audioContext.currentTime, 0.12);

    tailOscillator.frequency.setTargetAtTime(31 + rotorSpeed * 0.12 + speed * 4, audioContext.currentTime, 0.12);

    setAudioTarget(rotorGain, rotorIntensity, 0.1);

    setAudioTarget(tailGain, rotorIntensity * 0.32, 0.1);

 

    const distanceToGround = Math.max(0, groundY() - (player.y + HELICOPTER_SKID_OFFSET));

    const windIntensity = gameState === "playing"

      ? clamp(1 - distanceToGround / 180, 0, 1) * (player.flightMode === "landed" ? 0 : 0.055)

      : 0.012;

    setAudioTarget(windGain, windIntensity, 0.18);

    if (ambienceOscillator) {

      ambienceOscillator.frequency.setTargetAtTime(currentLevel === 2 ? 42 : 34, audioContext.currentTime, 0.5);

      setAudioTarget(ambienceGain, gameState === "paused" ? 0.006 : 0.018, 0.5);

    }

  }

 

  function playSound(effect) {

    if (!soundEnabled || !audioContext) return;

    const notes = {

      takeoff: [240, 360, 520, 620],

      rescue: [660, 880],

      landing: [440, 660, 880],

      warning: [300, 225],

      impact: [190, 130],

      complete: [660, 880, 1040, 1320]

    }[effect];

    if (!notes) return;

 

    notes.forEach((frequency, index) => {

      const oscillator = audioContext.createOscillator();

      const gain = audioContext.createGain();

      const startAt = audioContext.currentTime + index * 0.095;

      oscillator.type = effect === "impact" ? "triangle" : "sine";

      oscillator.frequency.setValueAtTime(frequency, startAt);

      gain.gain.setValueAtTime(0.0001, startAt);

      gain.gain.exponentialRampToValueAtTime(0.07, startAt + 0.014);

      gain.gain.exponentialRampToValueAtTime(0.0001, startAt + 0.13);

      oscillator.connect(gain);

      gain.connect(masterGain || audioContext.destination);

      oscillator.start(startAt);

      oscillator.stop(startAt + 0.14);

    });

  }

 

  function updateLevelPresentation() {
    const levelName = `LEVEL ${currentLevel} · ${level.name}`;
    const description = currentLevel === 1
      ? "Training flight: learn the controls, rescue five hikers, and return to BASE."
      : `Rescue five survivors through ${level.name.toLowerCase()} and return to BASE before time runs out.`;
    levelLabel.textContent = levelName;
    captionLevel.textContent = levelName;
    missionEyebrow.textContent = `LEVEL ${currentLevel} · ${level.name}`;
    missionHeading.textContent = currentLevel === 1 ? "Rescue survivors and land safely." : `Complete ${level.name.toLowerCase()}.`;
    missionCopy.textContent = description;
    objectiveDetail.textContent = `Extract all five survivors, then land safely at the marked BASE pad within ${formatTime(level.timeLimit)}.`;
    captionObjective.textContent = "RESCUE FIVE SURVIVORS. RETURN TO BASE.";
    safetyNote.innerHTML = currentLevel === 1
      ? "<strong>Training flight</strong><br>Learn the flight controls and make a gentle landing."
      : `<strong>${level.name}</strong><br>Watch moving hazards, terrain obstacles, and your landing approach.`;
  }

  function togglePause() {

    if (gameState === "playing") {

      gameState = "paused";

      keys.clear();

      showScreen("pause");

    } else if (gameState === "paused") {

      resumeGame();

    }

    updatePauseButton();

  }

 

  function updateHud() {

    rescuedCount.textContent = `${rescued} / ${survivors.length}`;

    const activeMission = MISSIONS.find((mission) => mission.id === activeMissionId) || MISSIONS[0];

    if (activeMissionName) activeMissionName.textContent = activeMission.title;

    healthCount.textContent = `${health} / ${MAX_HEALTH}`;

    scoreCount.textContent = score.toLocaleString("en-US");

    timerCount.textContent = formatTime(missionTimeRemaining);

    syncHudWarnings();

    const progress = gameState === "won"

      ? 100

      : Math.round(rescued / (survivors.length + 1) * 100);

    progressLabel.textContent = `${progress}%`;

    progressBar.style.width = `${progress}%`;

    const person = currentLevel === 1 ? "hiker" : "survivor";

    missionStatus.textContent = gameState === "won"

      ? `Level ${currentLevel} complete. Everyone is home safely.`

      : rescued === survivors.length

        ? `All ${currentLevel === 1 ? "survivors" : "climbers"} aboard. Land safely at the BASE pad.`

        : `${survivors.length - rescued} ${person}${survivors.length - rescued === 1 ? "" : "s"} waiting for help`;

    const rescueComplete = rescued === survivors.length;
    const landingComplete = gameState === "won";

    objectiveRescue.classList.toggle("is-complete", rescueComplete);
    objectiveRescue.querySelector(".objective-mark").textContent = rescueComplete ? "✓" : "○";

    objectiveRescueStatus.textContent = `${rescued} / ${survivors.length} rescued`;

    objectiveLand.classList.toggle("is-complete", landingComplete);
    objectiveLand.querySelector(".objective-mark").textContent = landingComplete ? "✓" : "○";

    objectiveLandStatus.textContent = gameState === "won"

      ? "Safe at BASE"

      : rescued === survivors.length

        ? "Return to BASE to finish"

        : "Complete after all rescues";

  }

 

  function syncHudWarnings() {

    const lowHealth = health <= 1 && gameState === "playing";

    const lowTime = missionTimeRemaining <= 60 && gameState === "playing";

    healthChip.classList.toggle("is-warning", lowHealth);

    timerChip.classList.toggle("is-warning", lowTime);

    timerChip.classList.toggle("is-critical", lowTime && missionTimeRemaining <= 15);

    healthChip.setAttribute("aria-label", lowHealth

      ? `Low helicopter health: ${health} of ${MAX_HEALTH}`

      : `Helicopter health: ${health} of ${MAX_HEALTH}`);

    timerChip.setAttribute("aria-label", lowTime

      ? `Warning: ${formatTime(missionTimeRemaining)} remaining`

      : `Time remaining: ${formatTime(missionTimeRemaining)}`);

  }

 

  function awardPoints(points, x, y, label, stackOffset = 0) {

    if (!points) return;

    const previousScore = score;

    score = Math.max(0, score + points);

    const scoreChange = score - previousScore;

    scorePopups.push({

      x,

      y: y - 22 - stackOffset,

      text: `${scoreChange === 0 ? "" : `${scoreChange > 0 ? "+" : ""}${scoreChange} `}${label}`,

      isPositive: scoreChange > 0,

      life: 1.15,

      maxLife: 1.15

    });

    if (scoreChange !== 0) {

      scoreChip.classList.remove("is-scoring");

      requestAnimationFrame(() => scoreChip.classList.add("is-scoring"));

    }

    if (score >= 1000) unlockAchievement("high-scorer");

    if (scoreChange > 0) updatePersonalBestScore();

    updateHud();

  }

 

  function formatTime(seconds) {

    const totalSeconds = Math.max(0, Math.ceil(seconds));

    const minutes = Math.floor(totalSeconds / 60);

    const remainingSeconds = totalSeconds % 60;

    return `${String(minutes).padStart(2, "0")}:${String(remainingSeconds).padStart(2, "0")}`;

  }

 

  function completeMission() {
    if (gameState !== "playing") return;
    const timeBonus = Math.floor(missionTimeRemaining) * TIME_BONUS_PER_SECOND;
    awardPoints(COMPLETION_POINTS, player.x, player.y - 36, "MISSION BONUS");
    if (timeBonus > 0) awardPoints(timeBonus, player.x, player.y - 36, "TIME BONUS", 22);
    if (!missionRewardCollected) {
      missionRewardCollected = true;
      const mission = MISSIONS.find((item) => item.id === activeMissionId) || MISSIONS[0];
      awardPoints(125, player.x, player.y - 36, "MISSION MEDAL", 44);
      missionProgress.completed[mission.id] = true;
      saveMissionProgress();
    }
    recordMissionCompletion();
    gameState = "evacuating";
    evacuationSequence = {
      time: 0,
      people: SURVIVOR_APPEARANCES.map((appearance, index) => ({
        x: player.x + 76 + index * 17,
        targetX: player.x + 130 + index * 25,
        progress: 0,
        phase: index * 1.4,
        appearance,
        rescued: false,
        rescuing: false,
        liftY: 0,
        liftProgress: 0
      }))
    };
    updateHud();
    updatePauseButton();
    playSound("complete");
  }

  function updateEvacuation(delta) {
    if (!evacuationSequence) return;
    evacuationSequence.time += delta;
    evacuationSequence.people.forEach((person, index) => {
      person.progress = clamp((evacuationSequence.time - 0.55 - index * 0.38) / 1.05, 0, 1);
      person.x = player.x + 76 + index * 17 + (person.targetX - (player.x + 76 + index * 17)) * person.progress;
    });
    if (evacuationSequence.time >= 4.8) {
      evacuationSequence = null;
      finishMissionScreen();
    }
  }

  function finishMissionScreen() {
    gameState = "won";
    updateHud();
    const allLevelsComplete = [1, 2, 3, 4, 5].every((levelNumber) => playerAchievements.levelCompletions[levelNumber]);
    winEyebrow.textContent = allLevelsComplete ? "ALL FIVE MISSIONS ACCOMPLISHED" : `LEVEL ${currentLevel} COMPLETE`;
    winTitle.textContent = allLevelsComplete ? "RESCUE CHAMPION!" : `${level.name} COMPLETE!`;
    winMessage.textContent = allLevelsComplete
      ? "All survivors have exited the aircraft and reached the medical team. Every mission is complete."
      : `All survivors have safely disembarked and reached the rescue team. Level ${currentLevel} is complete. ${currentLevel < 5 ? `Level ${currentLevel + 1} is now unlocked.` : "You have completed the final level."}`;
    nextLevelButton.hidden = currentLevel >= 5;
    nextLevelButton.textContent = currentLevel < 5 ? `CONTINUE TO LEVEL ${currentLevel + 1}` : "ALL LEVELS COMPLETE";
    updateLevelSelectCards();
    updateStatisticsScreen();
    updatePauseButton();
    showScreen("win");
  }

  function failMission(message) {

    if (gameState !== "playing") return;

    gameState = "lost";

    updateHud();

    gameoverTitle.textContent = health === 0 ? "Aircraft damaged" : "Time ran out";

    gameoverMessage.textContent = message;

    gameoverScore.textContent = score.toLocaleString("en-US");

    gameoverSurvivors.textContent = `${rescued} / ${survivors.length}`;

    gameoverProgress.textContent = progressLabel.textContent;

    retryButton.innerHTML = `RETRY LEVEL ${currentLevel} <span aria-hidden="true">↻</span>`;

    updatePauseButton();

    showScreen("gameover");

  }

 

  function showGameMessage(text, tone, duration) {

    rescueNotification = { text, tone, time: duration };

  }

 

  function updateRotorAnimation(delta) {

    const previewFlight = ["menu", "instructions", "level-select", "level-intro"].includes(gameState);

    let targetSpeed = previewFlight ? 28 : 36;

    if (gameState === "won" || gameState === "lost") targetSpeed = 8;

    if (gameState === "playing") {

      if (player.flightMode === "takeoff") targetSpeed = 58;

      else if (player.flightMode === "landing") targetSpeed = 24;

      else if (player.flightMode === "landed") targetSpeed = 8;

      else targetSpeed = 42;

    }

    rotorSpeed += (targetSpeed - rotorSpeed) * Math.min(delta * 4.5, 1);

    rotorSpinAngle += rotorSpeed * delta;

    tailSpinAngle = rotorSpinAngle * 1.72;

  }

 

  function updateWeather(delta) {

    if (level.environment === "mountain") {

      weatherWind += (0.58 - weatherWind) * Math.min(delta * 0.18, 1);

      weatherRain += (0.38 - weatherRain) * Math.min(delta * 0.12, 1);

    } else {

      weatherWind += (0.18 - weatherWind) * Math.min(delta * 0.15, 1);

      weatherRain += (0.08 - weatherRain) * Math.min(delta * 0.12, 1);

    }

    weatherTransition = (weatherTransition + delta) % 1000;

 

    weatherParticles.forEach((particle) => {

      particle.x += (particle.drift + weatherWind * 34) * delta;

      particle.y += particle.speed * weatherRain * 2.4 * delta;

      if (particle.x > width + 30) {

        particle.x = -30;

        particle.y = (particle.y + 137) % height;

      }

      if (particle.y > height + 20) {

        particle.y = -20;

        particle.x = (particle.x + 211) % (width + 40);

      }

    });

  }

 

  function animationLoop(timestamp) {

    const delta = previousTime ? Math.min((timestamp - previousTime) / 1000, 0.035) : 0;

    previousTime = timestamp;

    if (gameState !== "paused") {

      ambientTime += delta;

      updateRotorAnimation(delta);

      updateWeather(delta);

    }

    if (gameState === "playing") {

      elapsedTime += delta;

      update(delta);

    } else if (gameState === "evacuating") {

      // Advance the survivor disembarkation sequence after a successful landing.

      updateEvacuation(delta);

      updateTransientEffects(delta);

    } else if (gameState === "won" || gameState === "lost") {

      updateTransientEffects(delta);

    }

    updateEngineAudio(delta);

    render();

    requestAnimationFrame(animationLoop);

  }

 

  function update(delta) {

    const horizontal = Number(keys.has("ArrowRight") || keys.has("d")) - Number(keys.has("ArrowLeft") || keys.has("a"));

    const vertical = Number(keys.has("ArrowDown") || keys.has("s")) - Number(keys.has("ArrowUp") || keys.has("w"));

 

    missionTimeRemaining = Math.max(0, missionTimeRemaining - delta);

    const timerSecond = Math.ceil(missionTimeRemaining);

    if (timerSecond !== lastTimerDisplay) {

      const previousTimerDisplay = lastTimerDisplay;

      lastTimerDisplay = timerSecond;

      timerCount.textContent = formatTime(missionTimeRemaining);

      syncHudWarnings();

      if ((previousTimerDisplay >= 60 && timerSecond < 60)

        || (previousTimerDisplay > 15 && timerSecond <= 15)) {

        playSound("warning");

      }

    }

    if (missionTimeRemaining === 0) {

      failMission(`Time is up. Restart Level ${currentLevel} and try again.`);

      return;

    }

 

    player.padCooldown = Math.max(0, player.padCooldown - delta);

 

    if (player.flightMode === "landing") {

      if (horizontal !== 0 || vertical < 0) {

        const pad = player.landingPad || level.pads[0];

        player.flightMode = "takeoff";

        player.phaseTime = 0;

        player.padCooldown = 1.5;

        player.vy = -40;

        player.landingPad = null;

      } else {

        const pad = player.landingPad || level.pads[0];

        player.phaseTime += delta;

        player.x = clamp(player.x, pad.x - pad.safeRadius, pad.x + pad.safeRadius);

        player.y = getPadSurfaceY(pad) - HELICOPTER_SKID_OFFSET;

        player.vx = 0;

        player.vy = 0;

        player.tilt = 0;

        if (player.phaseTime >= 0.28) player.flightMode = "landed";

        updateWorld(delta);

        return;

      }

    }

 

    if (player.flightMode === "landed") {

      if (horizontal !== 0 || vertical < 0) {

        const pad = player.landingPad || level.pads[0];

        player.x = pad.x;

        player.flightMode = "takeoff";

        player.phaseTime = 0;

        player.padCooldown = 1.5;

        player.vy = -40;

        player.landingPad = null;

      } else {

        const pad = player.landingPad || level.pads[0];

        player.x = pad.x;

        player.y = getPadSurfaceY(pad) - HELICOPTER_SKID_OFFSET;

        player.vx = 0;

        player.vy = 0;

        player.tilt = 0;

        if (gameState === "playing" && isBasePad(pad) && rescued >= survivors.length && winch.state === "idle") {
          completeMission();
          return;
        }

        updateWorld(delta);

        return;

      }

    }

 

    const previousX = player.x;

    const previousY = player.y;

    // Realistic flight feel: the aircraft builds momentum instead of moving instantly.

    // Wind gusts apply a small continuous force, strongest in the mountain environment.

    const acceleration = player.flightMode === "takeoff" ? 520 : 430;

    const drag = Math.pow(0.18, delta);

    const windStrength = level.environment === "mountain" ? 34 : 17;

    const windGust = Math.sin(ambientTime * 0.72) * 0.62

      + Math.sin(ambientTime * 1.91 + 1.4) * 0.38;

    const windForce = windGust * weatherWind * windStrength;

    const turbulence = level.environment === "mountain"

      ? Math.sin(ambientTime * 2.7 + player.x * 0.004) * weatherWind * 7

      : 0;

 

    player.vx = (player.vx + (horizontal * acceleration + windForce) * delta) * drag;

    player.vy = (player.vy + vertical * acceleration * delta + turbulence * delta) * drag;

    if (player.flightMode === "takeoff") {

      player.phaseTime += delta;

      player.vy -= 760 * delta;

      if (player.phaseTime >= 1.15) {

        player.flightMode = "flying";

        player.phaseTime = 0;

      }

    }

    player.vx = clamp(player.vx, -190, 190);

    player.vy = clamp(player.vy, -205, MAX_DESCENT_SPEED);

    player.x = clamp(player.x + player.vx * delta, 62, level.worldWidth - 60);

    const attemptedY = player.y + player.vy * delta;

    const contact = getGroundContact(player.x);

    const contactCenterY = contact.surfaceY - HELICOPTER_SKID_OFFSET;

    player.y = clamp(attemptedY, 72, contactCenterY);

    player.tilt = clamp(player.vx / 190, -1, 1) * 0.16;

    player.invulnerable = Math.max(0, player.invulnerable - delta);

 

    resolveObstacleCollisions(previousX, previousY);

    if (gameState === "playing"

      && player.flightMode === "flying"

      && player.padCooldown === 0

      && player.vy >= 0

      && attemptedY >= contactCenterY

      && player.y >= contactCenterY - 0.5) {

      handleGroundContact(contact);

    }

 

    updateWorld(delta);

  }

 

  function getGroundContact(x) {

    const pad = level.pads.find((candidate) => (

      Math.abs(candidate.x - x) <= candidate.platformHalfWidth

    ));

    return {

      pad: pad || null,

      surfaceY: pad ? getPadSurfaceY(pad) : groundY()

    };

  }


  // Use the BASE label as the source of truth instead of relying only on
  // object identity. This keeps mission completion reliable if pad data is
  // recreated while a level is running.
  function isBasePad(pad) {
    return Boolean(pad) && (
      String(pad.label || "").trim().toUpperCase() === "BASE"
      || pad === level.pads[0]
    );
  }

 

  function handleGroundContact(contact) {

    const pad = contact.pad;

    const offset = pad ? Math.abs(pad.x - player.x) : Infinity;

    const safeToLand = Boolean(pad)

      && offset <= pad.safeRadius

      && Math.abs(player.vx) <= 52

      && player.vy >= 0

      && player.vy <= 58

      && winch.state === "idle";

 

    if (safeToLand) {

      player.flightMode = "landing";

      player.landingPad = pad;

      player.phaseTime = 0;

      player.y = contact.surfaceY - HELICOPTER_SKID_OFFSET;

      player.vx = 0;

      player.vy = 0;

      player.tilt = 0;

      spawnLandingDust(player.x, contact.surfaceY);

      showGameMessage("SAFE LANDING", "success", 1.8);

      awardPoints(SAFE_LANDING_POINTS, player.x, player.y, "SAFE LANDING");

      recordSafeLanding();

      playSound("landing");

      if (isBasePad(pad) && rescued >= survivors.length) {

        completeMission();

      } else if (rescued >= survivors.length) {

        showGameMessage("RETURN TO BASE PAD", "neutral", 2.2);

      }

    } else {

      player.y = contact.surfaceY - HELICOPTER_SKID_OFFSET - 2;

      player.padCooldown = 0.25;

      if (player.invulnerable > 0) {

        player.vy = -80;

        player.vx = player.x < (pad ? pad.x : player.x) ? -55 : 55;

        showGameMessage("LANDING FAILED", "danger", 1.4);

      } else {

        damagePlayer("LANDING FAILED", player.x, contact.surfaceY);

      }

    }

  }

 

  function updateWorld(delta) {

    const targetCamera = clamp(player.x - width * 0.38, 0, level.worldWidth - width);

    cameraX += (targetCamera - cameraX) * Math.min(delta * 4, 1);

    updateTransientEffects(delta);

    updateWinch(delta);

    updateBirds(delta);

    checkCollisions();

  }

 

  function updateTransientEffects(delta) {

    rescueNotification.time = Math.max(0, rescueNotification.time - delta);

    rescueParticles.forEach((particle) => {

      particle.x += particle.vx * delta;

      particle.y += particle.vy * delta;

      particle.vy += 34 * delta;

      particle.life -= delta;

    });

    rescueParticles = rescueParticles.filter((particle) => particle.life > 0);

    crashEffects.forEach((effect) => {

      effect.life -= delta;

    });

    crashEffects = crashEffects.filter((effect) => effect.life > 0);

    scorePopups.forEach((popup) => {

      popup.y -= 28 * delta;

      popup.life -= delta;

    });

    scorePopups = scorePopups.filter((popup) => popup.life > 0);

  }

 

  function getRescueCandidate() {

    const requiredLength = groundY() - RESCUE_ATTACHMENT_OFFSET - (player.y + 12);

    if (requiredLength < 18 || requiredLength > MAX_WINCH_LENGTH) return null;

    return survivors.find((survivor) => !survivor.rescued

      && !survivor.rescuing

      && Math.abs(survivor.x - player.x) < RESCUE_RANGE);

  }

 

  function updateWinch(delta) {

    const pressingSpace = keys.has(" ") || keys.has("Space");

    if (winch.state === "idle" && pressingSpace) {

      const candidate = getRescueCandidate();

      if (candidate) {

        winch.state = "lowering";

        winch.target = candidate;

        winch.length = 0;

      }

    }

 

    if (winch.state === "lowering") {

      const requiredLength = groundY() - RESCUE_ATTACHMENT_OFFSET - (player.y + 12);

      if (!pressingSpace

        || !winch.target

        || winch.target.rescued

        || Math.abs(winch.target.x - player.x) >= RESCUE_RANGE

        || requiredLength > MAX_WINCH_LENGTH) {

        winch.state = "retracting";

        winch.target = null;

      } else {

        winch.length = Math.min(requiredLength, winch.length + 250 * delta);

        if (winch.length >= requiredLength - 0.1) {

          winch.state = "lifting";

          winch.target.rescuing = true;

          winch.target.liftY = groundY();

          winch.target.liftProgress = 0;

          winch.pickupLength = winch.length;

          showGameMessage("SURVIVOR SECURED", "success", 1.1);

        }

      }

    } else if (winch.state === "lifting") {

      const target = winch.target;

      winch.length = Math.max(0, winch.length - 175 * delta);

      if (target) {

        target.liftY = groundY() - (winch.pickupLength - winch.length);

        target.liftProgress = 1 - winch.length / winch.pickupLength;

      }

      if (winch.length === 0 && target) {

        target.rescuing = false;

        target.liftProgress = 0;

        if (!target.rescued) {

          target.rescued = true;

          rescued += 1;

          const rescuedChip = rescuedCount.closest(".hud-chip");

          if (rescuedChip) {

            rescuedChip.classList.remove("is-rescued");

            requestAnimationFrame(() => rescuedChip.classList.add("is-rescued"));

          }

          recordSurvivorRescue();

          awardPoints(RESCUE_POINTS, player.x, player.y, "RESCUE");

          playSound("rescue");

          spawnRescueBurst();

          showGameMessage(

            rescued === survivors.length ? "RESCUE COMPLETE" : "SURVIVOR RESCUED!",

            "success",

            2.2

          );

        }

        winch = createWinch();

        updateHud();

      }

    } else if (winch.state === "retracting") {

      winch.length = Math.max(0, winch.length - 340 * delta);

      if (winch.length === 0) winch = createWinch();

    }

 

  }

 

  function spawnRescueBurst() {

    const colors = ["#ffe36b", "#fff8d8", "#8ce3c2", "#ff8c68"];

    for (let index = 0; index < 14; index += 1) {

      const angle = index / 14 * Math.PI * 2;

      const speed = 34 + (index % 4) * 13;

      rescueParticles.push({

        x: player.x,

        y: player.y - 7,

        vx: Math.cos(angle) * speed,

        vy: Math.sin(angle) * speed - 16,

        life: 0.68 + (index % 3) * 0.08,

        maxLife: 0.84,

        color: colors[index % colors.length]

      });

    }

  }

 

  function spawnLandingDust(x, y) {

    const colors = ["rgba(250,248,229,.78)", "rgba(211,224,208,.72)", "rgba(171,190,173,.58)"];

    for (let index = 0; index < 14; index += 1) {

      const side = index % 2 === 0 ? -1 : 1;

      const speed = 26 + (index % 5) * 8;

      rescueParticles.push({

        x,

        y: y - 3,

        vx: side * speed,

        vy: -18 - (index % 4) * 7,

        life: 0.42 + (index % 3) * 0.07,

        maxLife: 0.56,

        color: colors[index % colors.length]

      });

    }

  }

 

  function spawnCrashBurst(x, y) {

    crashEffects.push({ x, y, life: 0.58, maxLife: 0.58 });

    const colors = ["#ff604c", "#ffb343", "#fff1bd", "#d93d3a"];

    for (let index = 0; index < 20; index += 1) {

      const angle = index / 20 * Math.PI * 2;

      const speed = 48 + (index % 5) * 17;

      rescueParticles.push({

        x,

        y,

        vx: Math.cos(angle) * speed,

        vy: Math.sin(angle) * speed - 22,

        life: 0.48 + (index % 4) * 0.08,

        maxLife: 0.72,

        color: colors[index % colors.length]

      });

    }

  }

 

  function updateBirds(delta) {

    birds.forEach((bird) => {

      bird.phase += delta * 4;

      bird.x = bird.baseX + Math.sin(elapsedTime * 0.8 + bird.phase) * bird.speed * 0.55;

    });

  }

 

  function getObstaclePosition(obstacle) {

    if (obstacle.type === "barrier") {

      return {

        x: obstacle.baseX,

        y: obstacle.baseY + Math.sin(elapsedTime * obstacle.speed + obstacle.phase) * obstacle.range

      };

    }

    if (obstacle.type === "bridge") {

      return {

        x: obstacle.baseX + Math.sin(elapsedTime * obstacle.speed + obstacle.phase) * obstacle.range,

        y: obstacle.baseY

      };

    }

    if (obstacle.type === "falling-rock") {

      const cycle = (elapsedTime * obstacle.speed + obstacle.phase) % (Math.PI * 2);

      return {

        x: obstacle.baseX + Math.sin(cycle) * 38,

        y: obstacle.baseY + Math.pow((Math.sin(cycle) + 1) * 0.5, 1.45) * obstacle.range

      };

    }

    return { x: 0, y: 0 };

  }

 

  function getObstacleCollision() {

    for (const obstacle of obstacleSet) {

      if (obstacle.type === "barrier") {

        const position = getObstaclePosition(obstacle);

        if (Math.abs(player.x - position.x) < HELICOPTER_HALF_WIDTH + obstacle.width / 2

          && Math.abs(player.y - (position.y - obstacle.height / 2)) < HELICOPTER_HALF_HEIGHT + obstacle.height / 2) {

          return position;

        }

      }

      if (obstacle.type === "bridge") {

        const position = getObstaclePosition(obstacle);

        if (Math.abs(player.x - position.x) < HELICOPTER_HALF_WIDTH + obstacle.width / 2

          && Math.abs(player.y - position.y) < HELICOPTER_HALF_HEIGHT + obstacle.height / 2) {

          return position;

        }

      }

      if (obstacle.type === "falling-rock") {

        const position = getObstaclePosition(obstacle);

        if (Math.hypot(player.x - position.x, player.y - position.y) < HELICOPTER_HALF_WIDTH * 0.58 + obstacle.radius) {

          return position;

        }

      }

      if (obstacle.type === "powerline") {

        const left = Math.min(obstacle.x1, obstacle.x2);

        const right = Math.max(obstacle.x1, obstacle.x2);

        if (player.x + HELICOPTER_HALF_WIDTH > left && player.x - HELICOPTER_HALF_WIDTH < right) {

          const cableY = obstacle.y + obstacle.sag

            - Math.abs(player.x - (left + (right - left) / 2)) / ((right - left) / 2) * obstacle.sag * 0.7;

          if (Math.abs(player.y - cableY) < HELICOPTER_HALF_HEIGHT * 0.45 + 5) return { x: player.x, y: cableY };

        }

      }

    }

    return null;

  }

 

  function checkCollisions() {

    if (gameState !== "playing" || player.invulnerable > 0) return;

    const obstacleCollision = getObstacleCollision();

    if (obstacleCollision) {

      damagePlayer(

        "OBSTACLE COLLISION",

        obstacleCollision.x,

        obstacleCollision.y

      );

      return;

    }

    const bird = birds.find((hazard) => Math.hypot(

      player.x - hazard.x,

      player.y - (hazard.y + Math.sin(hazard.phase) * 7)

    ) < 50);

    if (!bird) return;

 

    damagePlayer(

      "COLLISION DETECTED",

      bird.x,

      bird.y + Math.sin(bird.phase) * 7

    );

  }

 

  function resolveObstacleCollisions(previousX, previousY) {

    const heightScale = clamp(height / 500, 0.8, 1.15);

    for (const obstacle of level.obstacles) {

      const bounds = {

        left: obstacle.x - obstacle.width / 2,

        right: obstacle.x + obstacle.width / 2,

        top: groundY() - obstacle.height * heightScale

      };

      const overlapsX = player.x + HELICOPTER_HALF_WIDTH > bounds.left

        && player.x - HELICOPTER_HALF_WIDTH < bounds.right;

      const overlapsY = player.y + HELICOPTER_HALF_HEIGHT > bounds.top

        && player.y - HELICOPTER_HALF_HEIGHT < groundY();

      if (!overlapsX || !overlapsY) continue;

 

      if (previousX + HELICOPTER_HALF_WIDTH <= bounds.left) {

        player.x = bounds.left - HELICOPTER_HALF_WIDTH;

      } else if (previousX - HELICOPTER_HALF_WIDTH >= bounds.right) {

        player.x = bounds.right + HELICOPTER_HALF_WIDTH;

      } else if (previousY + HELICOPTER_HALF_HEIGHT <= bounds.top) {

        player.y = bounds.top - HELICOPTER_HALF_HEIGHT;

      } else {

        player.x = player.x < obstacle.x

          ? bounds.left - HELICOPTER_HALF_WIDTH

          : bounds.right + HELICOPTER_HALF_WIDTH;

      }

 

      damagePlayer("COLLISION DETECTED", obstacle.x, player.y);

    }

  }

 

  function damagePlayer(message, impactX, impactY) {

    if (player.invulnerable > 0 || gameState !== "playing") return;

    health = Math.max(0, health - 1);

    awardPoints(-COLLISION_PENALTY, impactX, impactY, "COLLISION");

    updateHud();

    playSound("impact");

    player.invulnerable = 1.7;

    player.vx = player.x <= impactX ? -120 : 120;

    player.vy = -95;

    if (player.flightMode === "landing" || player.flightMode === "landed") {

      player.flightMode = "flying";

      player.landingPad = null;

    }

    spawnCrashBurst(impactX, impactY);

    showGameMessage(message, "danger", 1.8);

    if (health === 0) {

      failMission(`The helicopter is too badly damaged. Restart Level ${currentLevel} and try again.`);

    }

  }

 

  function render() {

    drawSky();

    drawMountains();

    drawHills();

    drawForestBand();

    context.save();

    context.translate(-cameraX, 0);

    drawGround();

    drawRockObstacles();

    drawObstacleCourse();

    drawHelicopterShadow();

    drawRescueZone();

    drawRescueSites();

    drawBirds();

    drawHelicopter();

    drawRescueParticles();

    drawCrashEffects();

    drawScorePopups();

    context.restore();

    if (evacuationSequence) drawEvacuationSequence();
    drawWeatherParticles();
    drawCinematicThemeEffects();

    const vignette = context.createRadialGradient(

      width * 0.5,

      height * 0.48,

      Math.min(width, height) * 0.22,

      width * 0.5,

      height * 0.48,

      Math.max(width, height) * 0.68

    );

    vignette.addColorStop(0, "rgba(4, 19, 30, 0)");

    vignette.addColorStop(0.72, "rgba(4, 19, 30, 0)");

    vignette.addColorStop(1, level.environment === "mountain"

      ? "rgba(12, 26, 42, .18)"

      : "rgba(12, 32, 42, .1)");

    context.fillStyle = vignette;

    context.fillRect(0, 0, width, height);

    drawRescueNotification();

  }

 

  function drawEvacuationSequence() {
    if (!evacuationSequence) return;
    const elapsed = evacuationSequence.time;
    context.save();
    context.fillStyle = "rgba(5, 15, 25, .28)";
    context.fillRect(0, height - 104, width, 104);
    context.fillStyle = "rgba(255, 230, 170, .95)";
    context.font = "700 12px Consolas, monospace";
    context.textAlign = "center";
    context.fillText("RESCUE BASE · MEDICAL TEAM STANDING BY", width / 2, height - 82);
    context.fillStyle = "rgba(170, 238, 208, .96)";
    context.font = "700 16px Arial, sans-serif";
    context.fillText("SURVIVORS DISEMBARKING", width / 2, 38);
    context.textAlign = "left";
    evacuationSequence.people.forEach((person, index) => {
      if (person.progress <= 0) return;
      const screenX = width * 0.5 + (person.x - player.x) - cameraX * 0.0;
      const walk = Math.sin(ambientTime * 8 + index) * 1.5;
      drawPerson({ ...person, x: screenX + walk }, groundY());
    });
    const exited = evacuationSequence.people.filter((person) => person.progress >= 1).length;
    context.fillStyle = "rgba(255,255,255,.9)";
    context.font = "600 11px Arial, sans-serif";
    context.textAlign = "center";
    context.fillText(`${exited} / ${evacuationSequence.people.length} PEOPLE SAFE`, width / 2, height - 58);
    context.restore();
  }

  function drawCinematicThemeEffects() {
    context.save();
    if (level.theme === "sunrise-valley") {
      context.save();
      context.globalAlpha = 0.10;
      context.translate(width * 0.78, height * 0.12);
      context.rotate(0.34);
      const ray = context.createLinearGradient(0, 0, 0, height * 0.95);
      ray.addColorStop(0, "rgba(255, 239, 190, .9)");
      ray.addColorStop(1, "rgba(255, 239, 190, 0)");
      context.fillStyle = ray;
      for (let i = -2; i <= 2; i += 1) context.fillRect(i * 46, 0, 22, height * 1.2);
      context.restore();
    } else if (level.theme === "deep-forest") {
      for (let i = 0; i < 24; i += 1) {
        const x = ((i * 97 + ambientTime * (8 + (i % 4) * 3)) % (width + 20)) - 10;
        const y = height * (0.34 + ((i * 31) % 48) / 100);
        const pulse = 0.25 + (Math.sin(ambientTime * 2.1 + i) + 1) * 0.22;
        context.fillStyle = `rgba(205, 245, 139, ${pulse})`;
        context.shadowColor = "#c9f58a"; context.shadowBlur = 10;
        context.beginPath(); context.arc(x, y, 1.3 + pulse, 0, Math.PI * 2); context.fill();
      }
      context.shadowBlur = 0; context.fillStyle = "rgba(4, 24, 22, .16)"; context.fillRect(0, 0, width, height);
      for (let i = 0; i < 4; i += 1) {
        const fogX = ((ambientTime * (7 + i * 3) + i * width * 0.31) % (width + 260)) - 130;
        const fog = context.createRadialGradient(fogX, height * (0.72 + i * 0.035), 4, fogX, height * (0.72 + i * 0.035), 170);
        fog.addColorStop(0, "rgba(193, 220, 190, .12)");
        fog.addColorStop(1, "rgba(193, 220, 190, 0)");
        context.fillStyle = fog;
        context.fillRect(0, height * 0.5, width, height * 0.42);
      }
    } else if (level.theme === "thunderstorm") {
      const flash = Math.max(0, Math.sin(ambientTime * 0.73 + 1.8) - 0.985) * 18;
      if (flash > 0) { context.fillStyle = `rgba(220, 235, 255, ${Math.min(0.28, flash)})`; context.fillRect(0, 0, width, height); }
      context.fillStyle = "rgba(8, 17, 34, .18)"; context.fillRect(0, 0, width, height);
    } else if (level.theme === "night-canyon") {
      for (let i = 0; i < 46; i += 1) {
        const x = (i * 83 + 17) % width; const y = (i * 47 + 13) % Math.max(1, Math.floor(height * 0.58));
        const alpha = 0.28 + (Math.sin(ambientTime * 1.6 + i) + 1) * 0.22;
        context.fillStyle = `rgba(255, 221, 190, ${alpha})`; context.fillRect(x, y, 1.5, 1.5);
      }
      context.fillStyle = "rgba(16, 10, 31, .2)"; context.fillRect(0, 0, width, height);
    } else if (level.theme === "frozen-peaks") {
      context.fillStyle = "rgba(202, 233, 245, .08)"; context.fillRect(0, 0, width, height);
    }
    context.restore();
  }

  function drawWeatherParticles() {

    context.save();

    context.lineWidth = 1;

    weatherParticles.forEach((particle) => {

      if (level.theme === "frozen-peaks") {
        const snowX = (particle.x + ambientTime * (particle.drift * 0.7 + 7)) % (width + 24);
        const snowY = (particle.y + ambientTime * (particle.speed * 0.42)) % (height + 18);
        context.fillStyle = `rgba(244, 251, 255, ${0.24 + particle.alpha})`;
        context.beginPath();
        context.arc(snowX, snowY, 1.1 + (particle.type * 0.45), 0, Math.PI * 2);
        context.fill();
        return;
      }

      if (particle.type !== 0 && weatherRain < 0.15) return;

      const rainActive = level.theme === "thunderstorm" || (level.environment === "mountain" && weatherRain > 0.18);

      if (rainActive && particle.type !== 2) {

        const streak = 10 + particle.length * 1.8;

        context.strokeStyle = `rgba(205, 223, 229, ${particle.alpha * weatherRain})`;

        context.beginPath();

        context.moveTo(particle.x, particle.y);

        context.lineTo(particle.x - streak * 0.28, particle.y + streak);

        context.stroke();

      } else {

        context.strokeStyle = level.environment === "mountain"

          ? `rgba(223, 237, 236, ${particle.alpha * weatherWind})`

          : `rgba(247, 244, 209, ${particle.alpha * weatherWind})`;

        context.beginPath();

        context.moveTo(particle.x, particle.y);

        context.lineTo(particle.x + particle.length * (weatherWind * 2.8 + 0.8), particle.y);

        context.stroke();

      }

    });

 

    const indicatorX = width - 76;

    const indicatorY = height - 29;

    const direction = weatherWind > 0.35 ? 1 : 1;

    context.strokeStyle = "rgba(232, 244, 238, .58)";

    context.fillStyle = "rgba(232, 244, 238, .58)";

    context.lineWidth = 1.4;

    context.beginPath();

    context.moveTo(indicatorX - 18, indicatorY);

    context.lineTo(indicatorX + 18 * direction, indicatorY);

    context.stroke();

    context.beginPath();

    context.moveTo(indicatorX + 18 * direction, indicatorY);

    context.lineTo(indicatorX + 11 * direction, indicatorY - 4);

    context.moveTo(indicatorX + 18 * direction, indicatorY);

    context.lineTo(indicatorX + 11 * direction, indicatorY + 4);

    context.stroke();

    context.restore();

  }

 

  function drawSky() {

    const sky = context.createLinearGradient(0, 0, 0, height);

    const skyPalettes = {
      "sunrise-valley": ["#23618c", "#65afd0", "#e7c99c", "#f8dfb2"],
      "frozen-peaks": ["#142d50", "#527b9b", "#b8d2dc", "#e7f1f1"],
      "deep-forest": ["#102d35", "#28605a", "#80a18a", "#c3c79b"],
      "thunderstorm": ["#101b32", "#34465e", "#687b88", "#a5a9a2"],
      "night-canyon": ["#100f27", "#30254b", "#75445a", "#d07b58"]
    };
    const palette = skyPalettes[level.theme] || skyPalettes["sunrise-valley"];
    sky.addColorStop(0, palette[0]);
    sky.addColorStop(0.34, palette[1]);
    sky.addColorStop(0.72, palette[2]);
    sky.addColorStop(1, palette[3]);

    context.fillStyle = sky;

    context.fillRect(0, 0, width, height);

 

    if (level.environment === "mountain") {

      context.fillStyle = "rgba(75, 92, 111, .11)";

      context.fillRect(0, height * 0.18, width, height * 0.48);

    }

 

    const atmospherePulse = 0.018 + Math.sin(ambientTime * 0.18) * 0.006;

    context.fillStyle = level.environment === "mountain"

      ? `rgba(173, 205, 224, ${atmospherePulse})`

      : `rgba(255, 234, 186, ${atmospherePulse})`;

    context.fillRect(0, 0, width, height);

 

    const sunX = width * 0.79;

    const sunY = height * 0.24;

    const sunRadius = clamp(Math.min(width, height) * 0.065, 24, 39);

    const glow = context.createRadialGradient(sunX, sunY, sunRadius * 0.35, sunX, sunY, sunRadius * 4.8);

    glow.addColorStop(0, level.environment === "mountain" ? "rgba(215, 232, 241, .32)" : "rgba(255, 244, 202, .43)");

    glow.addColorStop(0.22, level.environment === "mountain" ? "rgba(194, 215, 230, .17)" : "rgba(255, 228, 177, .2)");

    glow.addColorStop(0.58, level.environment === "mountain" ? "rgba(174, 202, 220, .06)" : "rgba(255, 220, 174, .07)");

    glow.addColorStop(1, "rgba(255, 220, 174, 0)");

    context.fillStyle = glow;

    context.fillRect(0, 0, width, height);

 

    const sunPulse = 1 + Math.sin(ambientTime * 0.45) * 0.018;

    const sun = context.createRadialGradient(

      sunX - sunRadius * 0.25,

      sunY - sunRadius * 0.3,

      sunRadius * 0.08,

      sunX,

      sunY,

      sunRadius * sunPulse

    );

    sun.addColorStop(0, level.environment === "mountain" ? "#f5fbff" : "#fffdf1");

    sun.addColorStop(0.68, level.environment === "mountain" ? "#d6e5ec" : "#fff2cc");

    sun.addColorStop(1, level.environment === "mountain" ? "rgba(180, 207, 225, .8)" : "rgba(255, 224, 172, .9)");

    context.fillStyle = sun;

    context.beginPath();

    context.arc(sunX, sunY, sunRadius * sunPulse, 0, Math.PI * 2);

    context.fill();

 

    const horizonHaze = context.createLinearGradient(0, height * 0.36, 0, height * 0.75);

    horizonHaze.addColorStop(0, "rgba(255, 245, 220, 0)");

    horizonHaze.addColorStop(0.65, "rgba(255, 245, 220, .12)");

    horizonHaze.addColorStop(1, "rgba(255, 245, 220, 0)");

    context.fillStyle = horizonHaze;

    context.fillRect(0, height * 0.36, width, height * 0.39);

 

    const cloudSpan = width + 180;

    for (let i = 0; i < 11; i += 1) {

      const baseX = i * cloudSpan / 11 + 12;

      const speed = (5 + (i % 4) * 1.4) * (0.7 + weatherWind * 1.25);

      const cloudX = ((baseX + ambientTime * speed - cameraX * 0.08 + 70) % cloudSpan + cloudSpan) % cloudSpan - 70;

      const cloudY = height * (0.105 + (i % 4) * 0.075);

      const scale = 0.62 + (i % 4) * 0.15;

      drawCloud(cloudX, cloudY, scale, level.environment === "mountain"

        ? 0.68 + (i % 3) * 0.08

        : 0.62 + (i % 3) * 0.09);

    }

  }

 

  function drawCloud(x, y, scale, opacity) {

    context.save();

    context.globalAlpha = opacity;

    context.shadowColor = "rgba(255, 252, 235, .3)";

    context.shadowBlur = 12 * scale;

    const cloudGradient = context.createLinearGradient(x, y - 16 * scale, x, y + 15 * scale);

    cloudGradient.addColorStop(0, level.environment === "mountain" ? "#e5edf0" : "#fffef5");

    cloudGradient.addColorStop(0.62, level.environment === "mountain" ? "#b9c9d0" : "#f5f6eb");

    cloudGradient.addColorStop(1, level.environment === "mountain" ? "#899eaa" : "#dbe6e1");

    context.fillStyle = cloudGradient;

    context.beginPath();

    context.ellipse(x, y + 8 * scale, 37 * scale, 11 * scale, 0, 0, Math.PI * 2);

    context.ellipse(x - 19 * scale, y + 4 * scale, 17 * scale, 12 * scale, 0, 0, Math.PI * 2);

    context.ellipse(x - 5 * scale, y - 2 * scale, 20 * scale, 17 * scale, 0, 0, Math.PI * 2);

    context.ellipse(x + 14 * scale, y - 1 * scale, 18 * scale, 15 * scale, 0, 0, Math.PI * 2);

    context.ellipse(x + 30 * scale, y + 5 * scale, 15 * scale, 10 * scale, 0, 0, Math.PI * 2);

    context.fill();

    context.restore();

  }

 

  function drawMountains() {

    if (level.environment === "mountain") {

      drawAlpineRidge("#9eb6c1", height * 0.68, height * 0.62, 0.1, 1, true);

      drawAlpineRidge("#657f91", height * 0.77, height * 0.68, 0.2, 2, true);

      drawAlpineRidge("#3b586e", height * 0.84, height * 0.52, 0.34, 3, false);

      return;

    }

    drawRidge("#a9cad2", height * 0.65, height * 0.42, 0.1, 0.8);

    drawRidge("#829f9f", height * 0.72, height * 0.38, 0.18, 2.3);

    drawRidge("#698c83", height * 0.79, height * 0.28, 0.28, 4.1);

  }

 

  function drawAlpineRidge(color, baseline, peak, parallax, seed, snow) {

    const offset = cameraX * parallax;

    const segmentWidth = 170;

    const firstSegment = Math.floor(offset / segmentWidth) - 1;

    const lastSegment = firstSegment + Math.ceil(width / segmentWidth) + 3;

    const snowCaps = [];

    context.fillStyle = color;

    context.beginPath();

    context.moveTo(firstSegment * segmentWidth - offset, height);

    context.lineTo(firstSegment * segmentWidth - offset, baseline);

    for (let segment = firstSegment; segment <= lastSegment; segment += 1) {

      const worldX = segment * segmentWidth;

      const noise = Math.abs(Math.sin((segment + seed * 31) * 127.1) * 43758.5453) % 1;

      const peakHeight = peak * (0.52 + noise * 0.46);

      const peakX = worldX + segmentWidth * (0.42 + noise * 0.16);

      const peakY = baseline - peakHeight;

      const screenPeakX = peakX - offset;

      context.lineTo(screenPeakX, peakY);

      context.lineTo((worldX + segmentWidth - offset), baseline + (noise - 0.5) * 16);

      if (snow && peakHeight > peak * 0.72) {

        snowCaps.push({ x: screenPeakX, y: peakY });

      }

    }

    context.lineTo(lastSegment * segmentWidth - offset, height);

    context.closePath();

    context.fill();

    context.fillStyle = "rgba(238, 246, 245, .88)";

    snowCaps.forEach((cap) => {

      context.beginPath();

      context.moveTo(cap.x - 23, cap.y + 28);

      context.lineTo(cap.x, cap.y);

      context.lineTo(cap.x + 21, cap.y + 27);

      context.lineTo(cap.x + 9, cap.y + 22);

      context.lineTo(cap.x + 1, cap.y + 31);

      context.lineTo(cap.x - 8, cap.y + 20);

      context.closePath();

      context.fill();

    });

  }

 

  function drawRidge(color, baseline, peak, parallax, seed) {

    const offset = cameraX * parallax;

    context.fillStyle = color;

    context.beginPath();

    context.moveTo(0, height);

    context.lineTo(0, baseline);

    for (let x = 0; x <= width + 20; x += 18) {

      const worldX = x + offset;

      const peaks = Math.pow(Math.max(0, Math.sin(worldX * 0.004 + seed)), 1.7);

      const ridges = Math.sin(worldX * 0.009 + seed * 2) * peak * 0.08;

      const y = baseline - peaks * peak * 0.62 + ridges;

      context.lineTo(x, y);

    }

    context.lineTo(width, height);

    context.closePath();

    context.fill();

  }

 

  function drawHills() {

    if (level.environment === "mountain") {

      drawAlpineRidge("#536e7b", height * 0.88, height * 0.33, 0.53, 5, false);

      drawAlpineRidge("#384e5b", height * 0.93, height * 0.22, 0.72, 7, false);

      return;

    }

    drawHill("#9cc77d", height * 0.82, height * 0.045, 0.39, 0.7);

    drawHill("#77ad68", height * 0.87, height * 0.035, 0.58, 2.1);

  }

 

  function drawHill(color, baseline, amplitude, parallax, seed) {

    context.fillStyle = color;

    context.beginPath();

    context.moveTo(0, height);

    context.lineTo(0, baseline);

    for (let x = 0; x <= width + 20; x += 12) {

      const worldX = x + cameraX * parallax;

      const curve = Math.sin(worldX * 0.004 + seed) * amplitude

        + Math.sin(worldX * 0.009 + seed * 1.8) * amplitude * 0.26;

      context.lineTo(x, baseline + curve);

    }

    context.lineTo(width, height);

    context.closePath();

    context.fill();

  }

 

  function drawForestBand() {

    if (level.environment === "mountain") return;

    const parallax = 0.72;

    const spacing = 37;

    const firstTree = Math.floor(cameraX * parallax / spacing) - 2;

    const lastTree = firstTree + Math.ceil(width / spacing) + 4;

    for (let index = firstTree; index <= lastTree; index += 1) {

      const worldX = index * spacing;

      const screenX = worldX - cameraX * parallax;

      const variation = ((index % 5) + 5) % 5;

      const scale = 0.48 + variation * 0.075;

      const baseY = height * 0.885 + Math.sin(worldX * 0.009) * height * 0.012;

      drawPine(screenX, baseY, scale, variation);

    }

  }

 

  function drawGround() {

    const terrain = context.createLinearGradient(0, groundY(), 0, height);

    const groundPalettes = {
      "sunrise-valley": ["#86a95c", "#557d45", "#294b39"],
      "frozen-peaks": ["#b9c9c7", "#687f89", "#293e50"],
      "deep-forest": ["#416f4e", "#234c3d", "#102d2b"],
      "thunderstorm": ["#68777a", "#3b4c58", "#1b2939"],
      "night-canyon": ["#9a5949", "#57364a", "#211e36"]
    };
    const groundPalette = groundPalettes[level.theme] || groundPalettes["sunrise-valley"];
    terrain.addColorStop(0, groundPalette[0]);
    terrain.addColorStop(0.24, groundPalette[1]);
    terrain.addColorStop(1, groundPalette[2]);

    context.fillStyle = terrain;

    context.fillRect(0, groundY(), level.worldWidth, height - groundY());

    context.fillStyle = level.environment === "mountain" ? "#a5b7b2" : "#9bbd68";

    context.fillRect(0, groundY(), level.worldWidth, 5);

 

    if (level.environment === "mountain") {

      context.strokeStyle = "rgba(215, 230, 225, .18)";

      context.lineWidth = 1;

      for (let x = 25; x < level.worldWidth; x += 71) {

        const offset = Math.sin(x * 0.034) * 7;

        const windSway = Math.sin(ambientTime * (2.4 + weatherWind) + x * 0.02) * (2.2 + weatherWind * 5);

        context.beginPath();

        context.moveTo(x, groundY() + 12 + offset);

        context.lineTo(x + 14 + windSway, groundY() + 19 + offset);

        context.lineTo(x + 26, groundY() + 13 + offset);

        context.stroke();

      }

    } else {

      context.fillStyle = "rgba(222, 232, 161, .52)";

      for (let x = 14; x < level.worldWidth; x += 29) {

        const y = groundY() + 13 + (Math.sin(x * 12.4) + 1) * 7;

        const sway = Math.sin(ambientTime * (2.8 + weatherWind) + x * 0.035) * (2.3 + weatherWind * 3.5);

        context.fillRect(x + sway, y, 2 + (x % 3), 2);

      }

    }

 

    level.pads.forEach((pad) => drawHelipad(pad.x, getPadSurfaceY(pad), pad.label));

 

    if (level.environment === "valley") {

      for (let x = 35; x < level.worldWidth; x += 92) {

        const landmarkNearby = level.pads.some((pad) => Math.abs(pad.x - x) < 92)

          || level.survivorStarts.some((siteX) => Math.abs(siteX - x) < 91);

        if (landmarkNearby) continue;

        const variation = Math.floor(x / 92) % 5;

        drawPine(x, groundY() + 3, 0.86 + variation * 0.075, variation);

      }

    }

  }

 

  function drawHelipad(x, y, label) {

    context.save();

    if (level.environment === "mountain") {

      context.fillStyle = "rgba(15, 30, 42, .42)";

      context.beginPath();

      context.roundRect(x - 68, y + 8, 136, 13, 4);

      context.fill();

      context.fillStyle = "#728b91";

      context.strokeStyle = "#d5e0dc";

      context.lineWidth = 2;

      context.beginPath();

      context.roundRect(x - 64, y, 128, 12, 3);

      context.fill();

      context.stroke();

      context.strokeStyle = "rgba(246, 191, 94, .9)";

      context.lineWidth = 2;

      context.beginPath();

      context.moveTo(x - 40, y + 4);

      context.lineTo(x - 24, y + 4);

      context.moveTo(x + 24, y + 4);

      context.lineTo(x + 40, y + 4);

      context.stroke();

      context.fillStyle = "#f3d16b";

      context.font = "bold 12px Arial, sans-serif";

      context.textAlign = "center";

      context.textBaseline = "middle";

      context.fillText("H", x, y + 5);

      context.fillStyle = "#f2f0d7";

      context.font = "bold 7px Consolas, monospace";

      context.textBaseline = "top";

      context.fillText(label, x, y + 13);

      context.restore();

      return;

    }

    context.fillStyle = "#405c58";

    context.strokeStyle = "#dce6c8";

    context.lineWidth = 2;

    context.beginPath();

    context.ellipse(x, y + 3, 43, 13, 0, 0, Math.PI * 2);

    context.fill();

    context.stroke();

    context.fillStyle = "#f4d45b";

    context.font = "bold 13px Arial, sans-serif";

    context.textAlign = "center";

    context.textBaseline = "middle";

    context.fillText("H", x, y + 3);

    context.strokeStyle = "rgba(243, 224, 124, .75)";

    context.lineWidth = 1;

    context.beginPath();

    context.moveTo(x - 31, y + 3);

    context.lineTo(x - 24, y + 3);

    context.moveTo(x + 24, y + 3);

    context.lineTo(x + 31, y + 3);

    context.stroke();

    context.fillStyle = "#f2f0d7";

    context.font = "bold 7px Consolas, monospace";

    context.textBaseline = "top";

    context.fillText(label, x, y + 15);

    context.restore();

  }

 

  function drawHelicopterShadow() {

    if (player.flightMode === "landed") return;

    const skidY = player.y + HELICOPTER_SKID_OFFSET;

    const altitude = Math.max(0, groundY() - skidY);

    const heightFactor = clamp(altitude / 220, 0, 1);

    const shadowWidth = 44 - heightFactor * 20;

    const shadowHeight = 7 - heightFactor * 3.2;

    const offsetX = clamp(player.vx / 230, -1, 1) * altitude * 0.045;

    const opacity = 0.28 - heightFactor * 0.17;

    context.save();

    context.fillStyle = `rgba(12, 30, 38, ${Math.max(0.08, opacity)})`;

    context.beginPath();

    context.ellipse(

      player.x + offsetX,

      groundY() + 2,

      shadowWidth,

      shadowHeight,

      player.tilt * 0.35,

      0,

      Math.PI * 2

    );

    context.fill();

    context.restore();

  }

 

  function drawObstacleCourse() {

    let warningObstacle = null;

    let warningDistance = 150;

 

    obstacleSet.forEach((obstacle) => {

      if (obstacle.type === "barrier") {

        const position = getObstaclePosition(obstacle);

        const warning = Math.abs(player.x - position.x);

        if (warning < warningDistance) {

          warningDistance = warning;

          warningObstacle = position;

        }

        context.save();

        context.translate(position.x, position.y);

        context.fillStyle = "rgba(20, 30, 38, .22)";

        context.beginPath();

        context.ellipse(5, obstacle.height / 2 + 5, obstacle.width, 5, 0, 0, Math.PI * 2);

        context.fill();

        context.fillStyle = "#5f7078";

        context.strokeStyle = "#263b49";

        context.lineWidth = 2;

        context.beginPath();

        context.roundRect(-obstacle.width / 2, -obstacle.height / 2, obstacle.width, obstacle.height, 3);

        context.fill();

        context.stroke();

        context.strokeStyle = "#f0b94a";

        context.lineWidth = 4;

        for (let y = -obstacle.height / 2 + 8; y < obstacle.height / 2; y += 20) {

          context.beginPath();

          context.moveTo(-obstacle.width / 2 - 1, y);

          context.lineTo(obstacle.width / 2 + 1, y - 10);

          context.stroke();

        }

        context.restore();

      }

      if (obstacle.type === "bridge") {

        const position = getObstaclePosition(obstacle);

        const warning = Math.abs(player.x - position.x);

        if (warning < warningDistance) {

          warningDistance = warning;

          warningObstacle = position;

        }

        context.save();

        context.translate(position.x, position.y);

        context.fillStyle = "#4d5c62";

        context.strokeStyle = "#263b49";

        context.lineWidth = 2;

        context.beginPath();

        context.roundRect(-obstacle.width / 2, -obstacle.height / 2, obstacle.width, obstacle.height, 4);

        context.fill();

        context.stroke();

        context.strokeStyle = "rgba(235, 205, 126, .7)";

        context.lineWidth = 2;

        context.beginPath();

        context.moveTo(-obstacle.width / 2 + 8, 0);

        context.lineTo(obstacle.width / 2 - 8, 0);

        context.stroke();

        context.restore();

      }

      if (obstacle.type === "powerline") {

        const distance = Math.abs(player.x - (obstacle.x1 + obstacle.x2) / 2);

        if (distance < warningDistance) {

          warningDistance = distance;

          warningObstacle = { x: (obstacle.x1 + obstacle.x2) / 2, y: obstacle.y };

        }

        const sagPoint = obstacle.y + obstacle.sag;

        context.strokeStyle = "#263b49";

        context.lineWidth = 3;

        [obstacle.x1, obstacle.x2].forEach((towerX) => {

          context.beginPath();

          context.moveTo(towerX - 16, groundY());

          context.lineTo(towerX, obstacle.y - 30);

          context.lineTo(towerX + 16, groundY());

          context.stroke();

        });

        context.strokeStyle = "#202f3b";

        context.lineWidth = 2.2;

        context.beginPath();

        context.moveTo(obstacle.x1, obstacle.y);

        context.quadraticCurveTo((obstacle.x1 + obstacle.x2) / 2, sagPoint, obstacle.x2, obstacle.y);

        context.stroke();

        context.strokeStyle = "rgba(255, 202, 94, .34)";

        context.lineWidth = 1;

        context.beginPath();

        context.moveTo(obstacle.x1, obstacle.y);

        context.quadraticCurveTo((obstacle.x1 + obstacle.x2) / 2, sagPoint, obstacle.x2, obstacle.y);

        context.stroke();

      }

      if (obstacle.type === "falling-rock") {

        const position = getObstaclePosition(obstacle);

        const warning = Math.abs(player.x - position.x);

        if (warning < warningDistance) {

          warningDistance = warning;

          warningObstacle = position;

        }

        context.save();

        context.translate(position.x, position.y);

        context.fillStyle = "#71848a";

        context.strokeStyle = "#354d58";

        context.lineWidth = 2;

        context.beginPath();

        context.moveTo(-obstacle.radius, 4);

        context.lineTo(-11, -10);

        context.lineTo(5, -14);

        context.lineTo(obstacle.radius, 2);

        context.lineTo(8, obstacle.radius);

        context.lineTo(-9, obstacle.radius);

        context.closePath();

        context.fill();

        context.stroke();

        context.restore();

      }

    });

 

    if (warningObstacle && warningDistance < 125) {

      const pulse = 0.25 + Math.sin(elapsedTime * 7) * 0.12;

      context.fillStyle = `rgba(255, 170, 88, ${pulse})`;

      context.beginPath();

      context.arc(warningObstacle.x, warningObstacle.y, 18, 0, Math.PI * 2);

      context.fill();

      context.strokeStyle = "rgba(255, 204, 112, .72)";

      context.lineWidth = 1.2;

      context.beginPath();

      context.arc(warningObstacle.x, warningObstacle.y, 24, 0, Math.PI * 2);

      context.stroke();

    }

  }

 

  function drawRockObstacles() {

    const heightScale = clamp(height / 500, 0.8, 1.15);

    level.obstacles.forEach((obstacle, index) => {

      const rockHeight = obstacle.height * heightScale;

      const top = groundY() - rockHeight;

      const halfWidth = obstacle.width / 2;

      const gradient = context.createLinearGradient(

        obstacle.x - halfWidth,

        top,

        obstacle.x + halfWidth,

        groundY()

      );

      gradient.addColorStop(0, level.environment === "mountain" ? "#a5b9c0" : "#a9b5a7");

      gradient.addColorStop(0.42, level.environment === "mountain" ? "#718b99" : "#778982");

      gradient.addColorStop(1, level.environment === "mountain" ? "#3d586c" : "#475e59");

      context.fillStyle = gradient;

      context.strokeStyle = level.environment === "mountain" ? "#334d61" : "#3e5954";

      context.lineWidth = 2;

      context.beginPath();

      context.moveTo(obstacle.x - halfWidth, groundY());

      context.lineTo(obstacle.x - halfWidth * 0.86, top + rockHeight * 0.3);

      context.lineTo(obstacle.x - halfWidth * 0.34, top + rockHeight * 0.11);

      context.lineTo(obstacle.x + halfWidth * 0.08, top + rockHeight * 0.2);

      context.lineTo(obstacle.x + halfWidth * 0.48, top);

      context.lineTo(obstacle.x + halfWidth * 0.9, top + rockHeight * 0.25);

      context.lineTo(obstacle.x + halfWidth, groundY());

      context.closePath();

      context.fill();

      context.stroke();

 

      context.strokeStyle = level.environment === "mountain"

        ? "rgba(237, 247, 246, .78)"

        : "rgba(228, 231, 207, .62)";

      context.lineWidth = 1.4;

      context.beginPath();

      context.moveTo(obstacle.x - halfWidth * 0.34, top + rockHeight * 0.13);

      context.lineTo(obstacle.x - halfWidth * 0.06, top + rockHeight * (0.25 + (index % 2) * 0.06));

      context.lineTo(obstacle.x - halfWidth * 0.16, top + rockHeight * 0.39);

      context.moveTo(obstacle.x + halfWidth * 0.5, top + rockHeight * 0.05);

      context.lineTo(obstacle.x + halfWidth * 0.27, top + rockHeight * 0.22);

      context.stroke();

      if (level.environment === "mountain") {

        context.fillStyle = "rgba(235, 244, 241, .82)";

        context.beginPath();

        context.moveTo(obstacle.x - halfWidth * 0.34, top + rockHeight * 0.13);

        context.lineTo(obstacle.x + halfWidth * 0.08, top + rockHeight * 0.2);

        context.lineTo(obstacle.x + halfWidth * 0.48, top);

        context.lineTo(obstacle.x + halfWidth * 0.2, top + rockHeight * 0.15);

        context.lineTo(obstacle.x - halfWidth * 0.08, top + rockHeight * 0.19);

        context.closePath();

        context.fill();

      }

    });

  }

 

  function drawPine(x, y, scale, variation = 0) {

    const shades = ["#326b58", "#39775a", "#2f634f", "#43805c", "#355f50"];

    const foliage = shades[((variation % shades.length) + shades.length) % shades.length];

    const heightScale = 62 * scale;

    const crownGradient = context.createLinearGradient(x - 24 * scale, y - heightScale, x + 24 * scale, y);

    crownGradient.addColorStop(0, "#78a96c");

    crownGradient.addColorStop(0.28, foliage);

    crownGradient.addColorStop(1, "#244e48");

 

    context.fillStyle = "rgba(35, 67, 45, .2)";

    context.beginPath();

    context.ellipse(x + 3 * scale, y, 20 * scale, 4 * scale, 0, 0, Math.PI * 2);

    context.fill();

    context.fillStyle = "#765c43";

    context.fillRect(x - 2 * scale, y - 16 * scale, 4 * scale, 17 * scale);

 

    context.fillStyle = crownGradient;

    context.beginPath();

    context.moveTo(x, y - heightScale);

    context.lineTo(x - 17 * scale, y - heightScale * 0.55);

    context.lineTo(x - 10 * scale, y - heightScale * 0.57);

    context.lineTo(x - 24 * scale, y - heightScale * 0.24);

    context.lineTo(x - 12 * scale, y - heightScale * 0.28);

    context.lineTo(x - 28 * scale, y - heightScale * 0.04);

    context.lineTo(x + 28 * scale, y - heightScale * 0.04);

    context.lineTo(x + 12 * scale, y - heightScale * 0.28);

    context.lineTo(x + 24 * scale, y - heightScale * 0.24);

    context.lineTo(x + 10 * scale, y - heightScale * 0.57);

    context.lineTo(x + 17 * scale, y - heightScale * 0.55);

    context.closePath();

    context.fill();

 

    context.strokeStyle = "rgba(171, 209, 127, .46)";

    context.lineWidth = Math.max(1, 1.2 * scale);

    context.beginPath();

    context.moveTo(x, y - heightScale * 0.84);

    context.lineTo(x - 9 * scale, y - heightScale * 0.59);

    context.moveTo(x - 1 * scale, y - heightScale * 0.48);

    context.lineTo(x - 15 * scale, y - heightScale * 0.26);

    context.moveTo(x + 2 * scale, y - heightScale * 0.32);

    context.lineTo(x + 16 * scale, y - heightScale * 0.12);

    context.stroke();

  }

 

  function drawRescueSites() {

    const candidate = getRescueCandidate();

    const activeTarget = winch.target;

    survivors.forEach((survivor) => {

      if (survivor.rescued) return;

      const y = groundY();

      drawPine(survivor.x - 57, y - 3, 0.62);

      drawPine(survivor.x + 64, y - 4, 0.83);

      context.fillStyle = "rgba(28, 47, 51, .18)";

      context.beginPath();

      context.ellipse(survivor.x, y - 1, 26, 6, 0, 0, Math.PI * 2);

      context.fill();

      const horizontalDistance = Math.abs(survivor.x - player.x);

      if (candidate === survivor || activeTarget === survivor) {

        const pulse = 0.6 + Math.sin(ambientTime * 5) * 0.15;

        context.strokeStyle = `rgba(255, 231, 125, ${pulse})`;

        context.lineWidth = 2;

        context.beginPath();

        context.ellipse(survivor.x, y - 3, 24, 6, 0, 0, Math.PI * 2);

        context.stroke();

        context.save();

        context.setLineDash([4, 5]);

        context.lineDashOffset = -ambientTime * 10;

        context.globalAlpha = 0.62;

        context.strokeStyle = "#ffe58a";

        context.beginPath();

        context.arc(survivor.x, y - 24, 31 + Math.sin(ambientTime * 4) * 3, 0, Math.PI * 2);

        context.stroke();

        context.restore();

      } else if (horizontalDistance < 78) {

        const approach = 1 - horizontalDistance / 78;

        context.fillStyle = `rgba(255, 224, 118, ${0.07 + approach * 0.1})`;

        context.beginPath();

        context.ellipse(survivor.x, y - 3, 24 + approach * 8, 7 + approach * 3, 0, 0, Math.PI * 2);

        context.fill();

      }

      drawPerson(survivor, survivor.rescuing ? survivor.liftY : y);

      let prompt = "";

      if (survivor.rescuing) {

        prompt = "LIFTING TO SAFETY";

      } else if (activeTarget === survivor && winch.state === "lowering") {

        prompt = "WINCH LOWERING";

      } else if (candidate === survivor) {

        prompt = "HOLD SPACE";

      } else if (horizontalDistance < 78) {

        prompt = horizontalDistance < RESCUE_RANGE ? "DESCEND TO RESCUE" : "MOVE CLOSER";

      }

      if (prompt) {

        context.font = "8px Consolas, monospace";

        const labelWidth = Math.max(82, context.measureText(prompt).width + 18);

        context.fillStyle = "rgba(22, 43, 46, .82)";

        context.beginPath();

        context.roundRect(survivor.x - labelWidth / 2, y - 68, labelWidth, 19, 5);

        context.fill();

        context.fillStyle = "#f4f3d9";

        context.textAlign = "center";

        context.fillText(prompt, survivor.x, y - 55);

      }

    });

  }

 

  function drawRescueZone() {

    const ready = Boolean(getRescueCandidate() || winch.target);

    const zoneY = groundY() - 5;

    const pulse = 0.5 + Math.sin(ambientTime * 4) * 0.12;

    const glow = context.createRadialGradient(player.x, zoneY, 2, player.x, zoneY, 48);

    glow.addColorStop(0, ready ? `rgba(255, 226, 115, ${pulse * 0.3})` : "rgba(172, 234, 224, .16)");

    glow.addColorStop(1, "rgba(172, 234, 224, 0)");

    context.fillStyle = glow;

    context.beginPath();

    context.ellipse(player.x, zoneY, 48, 14, 0, 0, Math.PI * 2);

    context.fill();

 

    const activationPhase = (ambientTime * 1.15) % 1;

    context.strokeStyle = ready

      ? `rgba(255, 231, 125, ${0.32 * (1 - activationPhase)})`

      : "rgba(172, 234, 224, .12)";

    context.lineWidth = 1.2;

    context.beginPath();

    context.ellipse(player.x, zoneY, 18 + activationPhase * 42, 5 + activationPhase * 12, 0, 0, Math.PI * 2);

    context.stroke();

 

    context.save();

    context.setLineDash([5, 5]);

    context.lineDashOffset = -ambientTime * 8;

    context.strokeStyle = ready ? "rgba(255, 235, 153, .86)" : "rgba(236, 250, 243, .42)";

    context.lineWidth = 1.5;

    context.beginPath();

    context.ellipse(player.x, zoneY, 36, 10, 0, 0, Math.PI * 2);

    context.stroke();

    context.setLineDash([]);

 

    if (winch.state === "lowering" || winch.state === "lifting") {

      context.strokeStyle = "rgba(255, 241, 178, .35)";

      context.lineWidth = 1;

      context.beginPath();

      context.moveTo(player.x, player.y + 23);

      context.lineTo(player.x, zoneY - 11);

      context.stroke();

    }

    context.restore();

  }

 

  function drawRescueParticles() {

    rescueParticles.forEach((particle) => {

      const alpha = clamp(particle.life / particle.maxLife, 0, 1);

      const radius = 1.5 + alpha * 1.8;

      context.globalAlpha = alpha;

      context.fillStyle = particle.color;

      context.beginPath();

      context.arc(particle.x, particle.y, radius, 0, Math.PI * 2);

      context.fill();

      context.beginPath();

      context.moveTo(particle.x, particle.y - radius * 2);

      context.lineTo(particle.x + radius * 0.6, particle.y);

      context.lineTo(particle.x, particle.y + radius * 2);

      context.lineTo(particle.x - radius * 0.6, particle.y);

      context.closePath();

      context.fill();

      context.fillStyle = "rgba(255, 247, 205, .32)";

      context.beginPath();

      context.arc(particle.x - radius * 0.35, particle.y - radius * 0.45, radius * 0.28, 0, Math.PI * 2);

      context.fill();

    });

    context.globalAlpha = 1;

  }

 

  function drawCrashEffects() {

    crashEffects.forEach((effect) => {

      const progress = 1 - effect.life / effect.maxLife;

      const alpha = effect.life / effect.maxLife;

      const radius = 8 + progress * 34;

      context.save();

      context.globalAlpha = alpha;

      context.fillStyle = "rgba(255, 95, 62, .18)";

      context.strokeStyle = "#ffb14d";

      context.lineWidth = Math.max(1, 4 * (1 - progress));

      context.beginPath();

      context.arc(effect.x, effect.y, radius, 0, Math.PI * 2);

      context.fill();

      context.stroke();

      context.restore();

    });

  }

 

  function drawScorePopups() {

    scorePopups.forEach((popup) => {

      const alpha = clamp(popup.life / 0.28, 0, 1);

      context.save();

      context.globalAlpha = alpha;

      context.font = "bold 11px Consolas, monospace";

      context.textAlign = "center";

      context.textBaseline = "middle";

      context.lineWidth = 3.5;

      context.lineJoin = "round";

      context.strokeStyle = "rgba(18, 35, 44, .9)";

      context.fillStyle = popup.isPositive ? "#a8f0d0" : "#ff9f91";

      context.shadowColor = "rgba(8, 20, 28, .5)";

      context.shadowBlur = 5;

      context.strokeText(popup.text, popup.x, popup.y);

      context.fillText(popup.text, popup.x, popup.y);

      context.restore();

    });

  }

 

  function drawRescueNotification() {

    if (rescueNotification.time <= 0) return;

    const alpha = Math.min(1, rescueNotification.time / 0.28);

    const y = 76 - Math.min(1, rescueNotification.time / 0.25) * 5;

    context.save();

    context.globalAlpha = alpha;

    context.fillStyle = "rgba(18, 43, 49, .88)";

    const danger = rescueNotification.tone === "danger";

    const neutral = rescueNotification.tone === "neutral";

    context.strokeStyle = danger

      ? "rgba(255, 137, 112, .92)"

      : neutral

        ? "rgba(255, 221, 130, .86)"

        : "rgba(151, 237, 199, .88)";

    context.lineWidth = 1;

    context.beginPath();

    context.roundRect(width / 2 - 112, y, 224, 34, 8);

    context.fill();

    context.stroke();

    context.fillStyle = danger ? "#ffc1ad" : neutral ? "#ffe39b" : "#a9f0cf";

    context.font = "bold 11px Consolas, monospace";

    context.textAlign = "center";

    context.textBaseline = "middle";

    context.fillText(rescueNotification.text, width / 2, y + 17);

    context.restore();

  }

 

  function drawPerson(survivor, ground) {

    const { x, phase, appearance } = survivor;

    const horizontalDistance = Math.abs(survivor.x - player.x);

    const approaching = survivor.rescuing ? 1 : clamp(1 - horizontalDistance / 78, 0, 1);

    const bob = survivor.rescuing

      ? Math.sin(ambientTime * 7) * 0.25

      : Math.sin(ambientTime * (2.8 + approaching * 1.4) + phase) * (1.2 + approaching * 0.8);

    const wave = Math.sin(ambientTime * (4.5 + approaching * 2) + phase) * (0.42 + approaching * 0.38);

    const step = Math.sin(ambientTime * 2.8 + phase) * 0.7;

    const outline = "#293b4b";

 

    context.save();

    context.translate(x, ground + bob);

    if (survivor.rescuing) context.scale(1 - survivor.liftProgress * 0.28, 1 - survivor.liftProgress * 0.28);

    context.lineCap = "round";

    context.lineJoin = "round";

 

    context.fillStyle = "rgba(35, 54, 51, .24)";

    context.beginPath();

    context.ellipse(0, -1, 13, 3.5, 0, 0, Math.PI * 2);

    context.fill();

 

    context.fillStyle = appearance.pack;

    context.strokeStyle = outline;

    context.lineWidth = 1.7;

    context.beginPath();

    context.roundRect(-12, -32, 9, 15, 3);

    context.fill();

    context.stroke();

 

    context.strokeStyle = outline;

    context.lineWidth = 7.5;

    context.beginPath();

    context.moveTo(-3, -15);

    context.lineTo(-4 + step, -5);

    context.moveTo(3, -15);

    context.lineTo(4 - step, -5);

    context.stroke();

    context.strokeStyle = appearance.pants;

    context.lineWidth = 4.8;

    context.stroke();

 

    context.fillStyle = "#493b35";

    context.strokeStyle = outline;

    context.lineWidth = 1.5;

    context.beginPath();

    context.roundRect(-8 + step, -6, 7, 4, 2);

    context.roundRect(1 - step, -6, 7, 4, 2);

    context.fill();

    context.stroke();

 

    context.fillStyle = appearance.jacket;

    context.strokeStyle = outline;

    context.lineWidth = 1.9;

    context.beginPath();

    context.roundRect(-8, -31, 16, 19, 5);

    context.fill();

    context.stroke();

    context.strokeStyle = "rgba(255,255,255,.82)";

    context.lineWidth = 2;

    context.beginPath();

    context.moveTo(-6, -17);

    context.lineTo(6, -17);

    context.stroke();

    context.strokeStyle = appearance.scarf;

    context.lineWidth = 4;

    context.beginPath();

    context.moveTo(-4, -29);

    context.lineTo(4, -29);

    context.lineTo(6, -25);

    context.stroke();

 

    context.save();

    context.translate(7, -28);

    context.rotate(-0.88 + wave);

    context.strokeStyle = outline;

    context.lineWidth = 5.5;

    context.beginPath();

    context.moveTo(0, 0);

    context.lineTo(0, -6);

    context.stroke();

    context.strokeStyle = appearance.jacket;

    context.lineWidth = 3.5;

    context.stroke();

    context.strokeStyle = appearance.skin;

    context.lineWidth = 3.6;

    context.beginPath();

    context.moveTo(0, -5);

    context.lineTo(0, -10);

    context.stroke();

    context.fillStyle = appearance.skin;

    context.beginPath();

    context.arc(0, -11, 2.2, 0, Math.PI * 2);

    context.fill();

    context.restore();

 

    context.strokeStyle = outline;

    context.lineWidth = 5.3;

    context.beginPath();

    context.moveTo(-7, -28);

    context.lineTo(-11, -21);

    context.lineTo(-8, -17);

    context.stroke();

    context.strokeStyle = appearance.jacket;

    context.lineWidth = 3.4;

    context.beginPath();

    context.moveTo(-7, -28);

    context.lineTo(-11, -21);

    context.stroke();

    context.strokeStyle = appearance.skin;

    context.lineWidth = 3;

    context.beginPath();

    context.moveTo(-11, -21);

    context.lineTo(-8, -17);

    context.stroke();

 

    if (appearance.hairStyle === "hood") {

      context.fillStyle = appearance.jacket;

      context.strokeStyle = outline;

      context.lineWidth = 2;

      context.beginPath();

      context.ellipse(0, -38, 10.5, 11, 0, Math.PI, Math.PI * 2);

      context.lineTo(10, -31);

      context.quadraticCurveTo(0, -26, -10, -31);

      context.closePath();

      context.fill();

      context.stroke();

    }

 

    context.fillStyle = appearance.skin;

    context.strokeStyle = outline;

    context.lineWidth = 1.8;

    context.beginPath();

    context.arc(0, -38, 7.8, 0, Math.PI * 2);

    context.fill();

    context.stroke();

 

    context.fillStyle = appearance.hair;

    if (appearance.hairStyle === "swept") {

      context.beginPath();

      context.moveTo(-7, -39);

      context.quadraticCurveTo(-9, -48, -1, -47);

      context.quadraticCurveTo(6, -48, 8, -42);

      context.lineTo(3, -41);

      context.lineTo(-2, -43);

      context.lineTo(-6, -39);

      context.closePath();

      context.fill();

    } else if (appearance.hairStyle === "bob") {

      context.beginPath();

      context.arc(0, -39, 8.5, Math.PI, Math.PI * 2);

      context.lineTo(8, -31);

      context.lineTo(5, -33);

      context.lineTo(-6, -33);

      context.lineTo(-9, -31);

      context.closePath();

      context.fill();

      context.fillRect(-8, -40, 3, 8);

    } else if (appearance.hairStyle === "curly") {

      [-6, -2, 2, 6].forEach((offset, index) => {

        context.beginPath();

        context.arc(offset, -44 + (index % 2) * 1.5, 3.2, 0, Math.PI * 2);

        context.fill();

      });

    } else if (appearance.hairStyle === "beanie") {

      context.fillStyle = appearance.scarf;

      context.strokeStyle = outline;

      context.lineWidth = 1.6;

      context.beginPath();

      context.roundRect(-8, -47, 16, 8, 3);

      context.fill();

      context.stroke();

      context.fillStyle = appearance.jacket;

      context.beginPath();

      context.arc(0, -47, 2, 0, Math.PI * 2);

      context.fill();

    }

 

    context.fillStyle = "rgba(211, 97, 88, .42)";

    context.beginPath();

    context.arc(-4.8, -36, 1.4, 0, Math.PI * 2);

    context.arc(4.8, -36, 1.4, 0, Math.PI * 2);

    context.fill();

 

    context.strokeStyle = outline;

    context.lineWidth = 1.4;

    context.beginPath();

    if (appearance.expression === "scared") {

      context.moveTo(-5, -41);

      context.lineTo(-2.2, -42);

      context.moveTo(2.2, -42);

      context.lineTo(5, -41);

    } else {

      context.moveTo(-5, -41);

      context.quadraticCurveTo(-3.5, -42, -2, -41);

      context.moveTo(2, -41);

      context.quadraticCurveTo(3.5, -42, 5, -41);

    }

    context.stroke();

 

    context.fillStyle = "#fffdf3";

    context.beginPath();

    context.ellipse(-2.6, -38.2, 1.45, appearance.expression === "scared" ? 1.8 : 1.35, 0, 0, Math.PI * 2);

    context.ellipse(2.6, -38.2, 1.45, appearance.expression === "scared" ? 1.8 : 1.35, 0, 0, Math.PI * 2);

    context.fill();

    context.fillStyle = outline;

    context.beginPath();

    context.arc(-2.3, -38, 0.75, 0, Math.PI * 2);

    context.arc(2.9, -38, 0.75, 0, Math.PI * 2);

    context.fill();

 

    if (approaching > 0.18 && !survivor.rescuing) {

      context.save();

      context.translate(-7, -28);

      context.rotate(0.88 - wave);

      context.strokeStyle = outline;

      context.lineWidth = 5.2;

      context.beginPath();

      context.moveTo(0, 0);

      context.lineTo(0, -7);

      context.stroke();

      context.strokeStyle = appearance.skin;

      context.lineWidth = 3.2;

      context.beginPath();

      context.moveTo(0, -5);

      context.lineTo(0, -11);

      context.stroke();

      context.fillStyle = appearance.skin;

      context.beginPath();

      context.arc(0, -12, 2.1, 0, Math.PI * 2);

      context.fill();

      context.restore();

    }

 

    context.strokeStyle = "#8b4039";

    context.lineWidth = 1.5;

    context.beginPath();

    if (appearance.expression === "scared") {

      context.ellipse(0, -33.8, 1.2, 1.8, 0, 0, Math.PI * 2);

    } else {

      context.moveTo(-2, -34);

      context.quadraticCurveTo(0, -32, 2, -34);

    }

    context.stroke();

    context.restore();

  }

 

  function drawBirds() {

    birds.forEach((bird) => {

      const phase = gameState === "playing" ? bird.phase : ambientTime * 4 + bird.phase;

      const y = bird.y + Math.sin(phase) * 7;

      const x = bird.x;

      context.strokeStyle = "#374856";

      context.lineWidth = 3;

      context.lineCap = "round";

      context.beginPath();

      context.moveTo(x - 12, y);

      context.quadraticCurveTo(x - 4, y - 9 - Math.sin(phase * 2) * 4, x, y);

      context.quadraticCurveTo(x + 5, y - 8 - Math.sin(phase * 2) * 4, x + 13, y + 1);

      context.stroke();

    });

  }

 

  function drawHelicopter() {

    if (player.invulnerable > 0 && Math.floor(elapsedTime * 12) % 2 === 0) return;

    context.save();

    const previewFlight = ["menu", "instructions", "level-select", "level-intro"].includes(gameState);

    const activeFlight = (gameState === "playing" && player.flightMode !== "landed") || previewFlight;

    const visualTime = gameState === "playing" ? elapsedTime : ambientTime;

    const speed = clamp((Math.abs(player.vx) + Math.abs(player.vy)) / 230, 0, 1);

    const vibration = activeFlight

      ? (Math.sin(visualTime * 47) + Math.sin(visualTime * 69) * 0.35) * (previewFlight ? 0.12 : 0.18 + speed * 0.2)

      : 0;

    const hover = activeFlight && player.flightMode === "flying"

      ? Math.sin(visualTime * 2.8) * 1.5

      : 0;

    context.translate(player.x + vibration * 0.45, player.y + hover + vibration);

    if (player.flightMode === "landing") {

      const progress = clamp(player.phaseTime / 0.28, 0, 1);

      context.scale(1, 1 - Math.sin(progress * Math.PI) * 0.045);

    }

    context.rotate(player.tilt);

 

    drawSearchlight();

    drawRotorWind();

 

    drawExhaust();

 

    context.fillStyle = "rgba(25, 45, 54, .24)";

    context.beginPath();

    context.ellipse(1, 23, 42, 6, 0, 0, Math.PI * 2);

    context.fill();

 

    if (winch.length > 1) {

      const hookX = 4 + (winch.target ? winch.target.x - player.x : 0);

      context.strokeStyle = "#263a49";

      context.lineWidth = 3;

      context.beginPath();

      context.moveTo(4, 12);

      context.lineTo(hookX, 12 + winch.length);

      context.stroke();

      context.strokeStyle = "#f4d36a";

      context.lineWidth = 1.2;

      context.beginPath();

      context.moveTo(4, 13);

      context.lineTo(hookX, 12 + winch.length);

      context.stroke();

      context.fillStyle = "#f4c84c";

      context.strokeStyle = "#263a49";

      context.lineWidth = 1.6;

      context.beginPath();

      context.arc(hookX, 12 + winch.length + 2, 3.2, Math.PI * 0.1, Math.PI * 1.8);

      context.lineTo(hookX, 12 + winch.length);

      context.closePath();

      context.fill();

      context.stroke();

    }

 

    drawLandingGear();

    drawTailBoom();

 

    const bodyGradient = context.createLinearGradient(0, -17, 0, 15);

    bodyGradient.addColorStop(0, "#fffef5");

    bodyGradient.addColorStop(0.52, "#f7f5e9");

    bodyGradient.addColorStop(1, "#d5d9d3");

    context.fillStyle = bodyGradient;

    context.strokeStyle = "#263b4a";

    context.lineWidth = 2.8;

    context.lineJoin = "round";

    context.beginPath();

    context.moveTo(-32, -5);

    context.quadraticCurveTo(-31, -15, -20, -16);

    context.lineTo(11, -16);

    context.quadraticCurveTo(25, -16, 34, -8);

    context.lineTo(40, -2);

    context.quadraticCurveTo(43, 1, 39, 5);

    context.lineTo(31, 10);

    context.quadraticCurveTo(25, 14, 13, 14);

    context.lineTo(-21, 12);

    context.quadraticCurveTo(-33, 11, -36, 5);

    context.lineTo(-36, 0);

    context.closePath();

    context.fill();

    context.stroke();

 

    const redPaint = context.createLinearGradient(0, -17, 0, -4);

    redPaint.addColorStop(0, "#ff6d55");

    redPaint.addColorStop(1, "#d9363f");

    context.fillStyle = redPaint;

    context.beginPath();

    context.moveTo(-27, -13);

    context.quadraticCurveTo(-23, -16, -18, -16);

    context.lineTo(11, -16);

    context.quadraticCurveTo(24, -16, 33, -8);

    context.lineTo(21, -6);

    context.lineTo(-25, -7);

    context.closePath();

    context.fill();

    context.strokeStyle = "#a92939";

    context.lineWidth = 1;

    context.stroke();

 

    context.fillStyle = "#f1bd39";

    context.beginPath();

    context.moveTo(-30, 5);

    context.lineTo(-23, 7);

    context.lineTo(26, 7);

    context.lineTo(32, 4);

    context.lineTo(29, 10);

    context.quadraticCurveTo(24, 13, 13, 13);

    context.lineTo(-21, 11);

    context.quadraticCurveTo(-28, 10, -30, 5);

    context.fill();

 

    context.strokeStyle = "rgba(255,255,255,.92)";

    context.lineWidth = 1.5;

    context.beginPath();

    context.moveTo(-24, -12);

    context.quadraticCurveTo(-13, -14, 0, -13);

    context.stroke();

 

    const reflection = context.createLinearGradient(-28, -10, 31, 9);

    reflection.addColorStop(0, "rgba(255,255,255,0)");

    reflection.addColorStop(0.48, "rgba(255,248,210,.26)");

    reflection.addColorStop(0.62, "rgba(255,255,255,.08)");

    reflection.addColorStop(1, "rgba(255,255,255,0)");

    context.fillStyle = reflection;

    context.beginPath();

    context.moveTo(-24, -8);

    context.quadraticCurveTo(4, -12, 27, -4);

    context.quadraticCurveTo(15, 1, -18, 2);

    context.closePath();

    context.fill();

 

    drawPilotAndWindows();

    drawRescueMarking();

 

    context.fillStyle = "#ffd44f";

    context.beginPath();

    context.arc(38, 2, 2.2, 0, Math.PI * 2);

    context.fill();

    context.fillStyle = "#ed5a4b";

    context.beginPath();

    context.arc(-34, 1, 1.7, 0, Math.PI * 2);

    context.fill();

 

    drawTailRotor();

    drawMainRotor();

    context.restore();

  }

 

  function drawSearchlight() {

    const previewFlight = ["menu", "instructions", "level-select", "level-intro"].includes(gameState);

    if (!previewFlight && gameState !== "playing") return;

    if (player.flightMode === "landed") return;

 

    const altitude = Math.max(0, groundY() - (player.y + HELICOPTER_SKID_OFFSET));

    if (altitude > 340) return;

    const beamLength = clamp(altitude + 92, 110, 270);

    const direction = clamp(player.vx / 230, -1, 1);

    const sourceX = 34;

    const sourceY = 7;

    const targetX = sourceX + direction * 28;

    const spread = 24 + beamLength * 0.11;

    const beam = context.createLinearGradient(sourceX, sourceY, targetX, sourceY + beamLength);

    beam.addColorStop(0, "rgba(255, 244, 186, .32)");

    beam.addColorStop(0.48, "rgba(255, 238, 170, .16)");

    beam.addColorStop(1, "rgba(255, 244, 186, 0)");

    context.save();

    context.fillStyle = beam;

    context.beginPath();

    context.moveTo(sourceX - 5, sourceY);

    context.lineTo(sourceX + 5, sourceY);

    context.lineTo(targetX + spread, sourceY + beamLength);

    context.quadraticCurveTo(targetX, sourceY + beamLength + 8, targetX - spread, sourceY + beamLength);

    context.closePath();

    context.fill();

 

    context.fillStyle = "rgba(255, 249, 205, .9)";

    context.strokeStyle = "rgba(255, 255, 220, .72)";

    context.lineWidth = 1;

    context.beginPath();

    context.arc(sourceX, sourceY - 1, 3.4, 0, Math.PI * 2);

    context.fill();

    context.stroke();

    context.restore();

  }

 

  function drawRotorWind() {

    const previewFlight = ["menu", "instructions", "level-select", "level-intro"].includes(gameState);

    const active = previewFlight || (gameState === "playing" && player.flightMode !== "landed");

    if (!active) return;

 

    const skidY = player.y + HELICOPTER_SKID_OFFSET;

    const distanceToGround = Math.max(0, groundY() - skidY);

    let intensity = clamp(1 - distanceToGround / 185, 0, 1);

    if (player.flightMode === "takeoff" || player.flightMode === "landing") intensity = Math.max(intensity, 0.72);

    if (intensity <= 0) return;

    const visualTimeInRotorWind = gameState === "playing" ? elapsedTime : ambientTime;

 

    context.save();

    context.lineWidth = 1;

    for (let index = 0; index < 5; index += 1) {

      const phase = (visualTimeInRotorWind * 1.8 + index * 0.21) % 1;

      const widthAtLayer = 18 + index * 12 + phase * 18;

      const y = 25 + index * 11 + phase * 10;

      const alpha = intensity * (0.16 - index * 0.018) * (1 - phase * 0.45);

      context.strokeStyle = level.environment === "mountain"

        ? `rgba(210, 225, 219, ${alpha})`

        : `rgba(240, 236, 194, ${alpha})`;

      context.beginPath();

      context.ellipse(0, y, widthAtLayer, 4.5 + intensity * 2.5, 0, 0.12 * Math.PI, 0.88 * Math.PI);

      context.stroke();

    }

 

    if (distanceToGround < 150) {

      context.fillStyle = level.environment === "mountain"

        ? `rgba(190, 205, 199, ${intensity * 0.12})`

        : `rgba(224, 220, 166, ${intensity * 0.15})`;

      for (let index = 0; index < 9; index += 1) {

        const phase = (visualTimeInRotorWind * (1.1 + index * 0.025) + index * 0.137) % 1;

        const side = index % 2 === 0 ? -1 : 1;

        const x = side * (12 + phase * 48);

        const y = 55 + Math.sin(phase * Math.PI) * 18;

        context.beginPath();

        context.ellipse(x, y, 2.5 + intensity * 3.5, 1.2 + intensity * 1.4, 0, 0, Math.PI * 2);

        context.fill();

      }

    }

    context.restore();

  }

 

  function drawExhaust() {

    const previewFlight = ["menu", "instructions", "level-select", "level-intro"].includes(gameState);

    if ((!previewFlight && gameState !== "playing") || player.flightMode === "landed") return;

    const visualTime = gameState === "playing" ? elapsedTime : ambientTime;

    for (let index = 0; index < 3; index += 1) {

      const phase = (visualTime * 1.35 + index / 3) % 1;

      const x = -34 - phase * 17;

      const y = 5 + Math.sin(visualTime * 8 + index * 2.1) * 1.8;

      const radius = 1.6 + phase * 2.7;

      const alpha = (1 - phase) * 0.32;

      const puff = context.createRadialGradient(x, y, 0, x, y, radius);

      puff.addColorStop(0, `rgba(255, 242, 213, ${alpha})`);

      puff.addColorStop(0.55, `rgba(235, 239, 223, ${alpha * 0.7})`);

      puff.addColorStop(1, "rgba(224, 234, 224, 0)");

      context.fillStyle = puff;

      context.beginPath();

      context.arc(x, y, radius, 0, Math.PI * 2);

      context.fill();

    }

 

    if (player.flightMode === "takeoff") {

      context.fillStyle = `rgba(255, 171, 83, ${0.35 + Math.sin(visualTime * 24) * 0.12})`;

      context.beginPath();

      context.arc(-35, 1, 1.5, 0, Math.PI * 2);

      context.fill();

    }

  }

 

  function drawLandingGear() {

    context.strokeStyle = "#263b4a";

    context.lineWidth = 3.2;

    context.lineCap = "round";

    context.beginPath();

    context.moveTo(-17, 9);

    context.lineTo(-20, 19);

    context.moveTo(17, 10);

    context.lineTo(20, 19);

    context.moveTo(-20, 19);

    context.quadraticCurveTo(-2, 22, 21, 19);

    context.stroke();

 

    context.strokeStyle = "#f5f2e7";

    context.lineWidth = 1;

    context.beginPath();

    context.moveTo(-18, 18);

    context.quadraticCurveTo(0, 20, 19, 18);

    context.stroke();

  }

 

  function drawTailBoom() {

    const boomGradient = context.createLinearGradient(0, -10, 0, 3);

    boomGradient.addColorStop(0, "#fa5c4c");

    boomGradient.addColorStop(1, "#bc293b");

    context.fillStyle = boomGradient;

    context.strokeStyle = "#263b4a";

    context.lineWidth = 2;

    context.beginPath();

    context.moveTo(-24, -8);

    context.lineTo(-60, -7);

    context.lineTo(-63, -3);

    context.lineTo(-59, 1);

    context.lineTo(-25, 3);

    context.closePath();

    context.fill();

    context.stroke();

 

    context.fillStyle = "#edc343";

    context.beginPath();

    context.moveTo(-48, -5);

    context.lineTo(-61, -4);

    context.lineTo(-59, -1);

    context.lineTo(-47, -1);

    context.closePath();

    context.fill();

 

    context.fillStyle = "#e44743";

    context.strokeStyle = "#263b4a";

    context.lineWidth = 2;

    context.beginPath();

    context.moveTo(-58, -5);

    context.lineTo(-61, -14);

    context.lineTo(-55, -14);

    context.lineTo(-52, -6);

    context.lineTo(-52, 0);

    context.closePath();

    context.fill();

    context.stroke();

  }

 

  function drawPilotAndWindows() {

    context.fillStyle = "#304b60";

    context.beginPath();

    context.ellipse(0, 1, 5.5, 8, -0.12, 0, Math.PI * 2);

    context.fill();

    context.fillStyle = "#ee5748";

    context.beginPath();

    context.moveTo(-4, 0);

    context.lineTo(4, -1);

    context.lineTo(5, 5);

    context.lineTo(-3, 5);

    context.closePath();

    context.fill();

    context.fillStyle = "#f2c641";

    context.beginPath();

    context.arc(0, -7, 4.5, 0, Math.PI * 2);

    context.fill();

    context.fillStyle = "#efb98a";

    context.beginPath();

    context.ellipse(1.7, -6.4, 2.6, 2.8, 0, 0, Math.PI * 2);

    context.fill();

    context.fillStyle = "#304b5c";

    context.beginPath();

    context.ellipse(3.2, -6.6, 1.7, 1, 0, 0, Math.PI * 2);

    context.fill();

    context.strokeStyle = "#d84b42";

    context.lineWidth = 1.2;

    context.beginPath();

    context.moveTo(-3, -9);

    context.lineTo(1, -11);

    context.stroke();

 

    const sideGlass = context.createLinearGradient(-5, -12, 8, 2);

    sideGlass.addColorStop(0, "rgba(141, 222, 241, .56)");

    sideGlass.addColorStop(0.55, "rgba(74, 160, 194, .48)");

    sideGlass.addColorStop(1, "rgba(34, 99, 139, .62)");

    context.fillStyle = sideGlass;

    context.strokeStyle = "#263b4a";

    context.lineWidth = 1.8;

    context.beginPath();

    context.moveTo(-9, -11);

    context.lineTo(2, -12);

    context.lineTo(10, -9);

    context.lineTo(10, 2);

    context.lineTo(-9, 1);

    context.closePath();

    context.fill();

    context.stroke();

 

    const frontGlass = context.createLinearGradient(13, -11, 34, 4);

    frontGlass.addColorStop(0, "rgba(158, 231, 245, .95)");

    frontGlass.addColorStop(0.45, "rgba(76, 174, 211, .9)");

    frontGlass.addColorStop(1, "rgba(34, 108, 151, .96)");

    context.fillStyle = frontGlass;

    context.beginPath();

    context.moveTo(12, -12);

    context.lineTo(21, -10);

    context.quadraticCurveTo(30, -8, 36, -1);

    context.lineTo(33, 4);

    context.lineTo(13, 2);

    context.closePath();

    context.fill();

    context.stroke();

 

    context.strokeStyle = "rgba(255,255,255,.8)";

    context.lineWidth = 1.2;

    context.beginPath();

    context.moveTo(15, -9);

    context.lineTo(22, -8);

    context.lineTo(28, -4);

    context.stroke();

    context.strokeStyle = "#283f50";

    context.lineWidth = 1.5;

    context.beginPath();

    context.moveTo(11, -11);

    context.lineTo(12, 3);

    context.stroke();

  }

 

  function drawRescueMarking() {

    context.fillStyle = "#d94343";

    context.beginPath();

    context.arc(-18, 1, 5.2, 0, Math.PI * 2);

    context.fill();

    context.fillStyle = "#fffdf2";

    context.fillRect(-19, -3.4, 2, 8.8);

    context.fillRect(-22.4, -0.1, 8.8, 2);

 

    context.fillStyle = "#253b4b";

    context.font = "bold 5px Arial, sans-serif";

    context.textAlign = "center";

    context.textBaseline = "middle";

    context.fillText("RESCUE", 4, 9);

  }

 

  function drawTailRotor() {

    context.save();

    context.translate(-59, -6);

    context.rotate(tailSpinAngle);

    context.fillStyle = "rgba(255,255,255,.85)";

    context.strokeStyle = "#263b4a";

    context.lineWidth = 1;

    context.beginPath();

    context.roundRect(-2, -10, 4, 20, 2);

    context.roundRect(-10, -2, 20, 4, 2);

    context.fill();

    context.stroke();

    context.fillStyle = "#f2c442";

    context.beginPath();

    context.arc(0, 0, 2.4, 0, Math.PI * 2);

    context.fill();

    context.restore();

  }

 

  function drawMainRotor() {

    context.strokeStyle = "rgba(34, 54, 67, .72)";

    context.lineWidth = 2.3;

    context.beginPath();

    context.moveTo(-1, -14);

    context.lineTo(-1, -22);

    context.stroke();

 

    context.save();

    context.translate(-1, -24);

    context.fillStyle = "rgba(224, 245, 248, .35)";

    context.beginPath();

    context.ellipse(0, 0, 49, 5.5, 0, 0, Math.PI * 2);

    context.fill();

    context.rotate(rotorSpinAngle);

    context.globalAlpha = 0.18;

    context.fillStyle = "#f7fbf7";

    context.beginPath();

    context.ellipse(0, 0, 50, 2.4, 0.04, 0, Math.PI * 2);

    context.fill();

    context.globalAlpha = 1;

    context.fillStyle = "#edf3ef";

    context.strokeStyle = "#354858";

    context.lineWidth = 1.2;

    context.beginPath();

    context.moveTo(-48, -2.6);

    context.lineTo(-36, -4);

    context.lineTo(34, -3);

    context.lineTo(48, -1.3);

    context.lineTo(48, 1.3);

    context.lineTo(34, 3);

    context.lineTo(-36, 4);

    context.lineTo(-48, 2.6);

    context.closePath();

    context.fill();

    context.stroke();

    context.fillStyle = "#e34943";

    context.fillRect(-47, -2, 5, 4);

    context.fillRect(42, -2, 5, 4);

 

    context.rotate(Math.PI / 2);

    context.globalAlpha = 0.26;

    context.fillStyle = "#ffffff";

    context.beginPath();

    context.ellipse(0, 0, 46, 2.2, 0, 0, Math.PI * 2);

    context.fill();

    context.globalAlpha = 1;

    context.fillStyle = "#f1c341";

    context.beginPath();

    context.arc(0, 0, 3.5, 0, Math.PI * 2);

    context.fill();

    context.strokeStyle = "#354858";

    context.lineWidth = 1;

    context.stroke();

    context.restore();

  }

 

  function clamp(value, minimum, maximum) {

    return Math.max(minimum, Math.min(maximum, value));

  }

 

  window.addEventListener("resize", resizeCanvas);

  window.addEventListener("keydown", (event) => {

    const key = event.key.length === 1 ? event.key.toLowerCase() : event.key;

    if (["ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight", " "].includes(event.key)) event.preventDefault();

    if (key === "p" && !event.repeat) togglePause();

    if (event.key === "Escape") {

      if (gameState === "playing") togglePause();

      else if (gameState === "paused") resumeGame();

      else if (gameState === "instructions" || gameState === "level-select" || gameState === "statistics" || gameState === "achievements" || gameState === "missions") showMainMenu();

    }

    keys.add(key);

  });

  window.addEventListener("keyup", (event) => {

    const key = event.key.length === 1 ? event.key.toLowerCase() : event.key;

    keys.delete(key);

  });

  window.addEventListener("blur", () => keys.clear());

  titleStartButton.addEventListener("click", startSelectedLevel);

  if (howToButton) {

  howToButton.addEventListener("click", () => {

    gameState = "instructions";

    keys.clear();

    updatePauseButton();

    showScreen("instructions");

  });

}

  levelSelectOpenButton.addEventListener("click", () => {

    gameState = "level-select";

    keys.clear();

    updatePauseButton();
    updateLevelSelectCards();

    showScreen("level-select");

  });

  statisticsOpenButton.addEventListener("click", () => {

    gameState = "statistics";

    keys.clear();

    updatePauseButton();

    updateStatisticsScreen();

    showScreen("statistics");

  });

  statisticsBackButton.addEventListener("click", showMainMenu);

  statisticsResetButton.addEventListener("click", resetStatistics);

  achievementsOpenButton.addEventListener("click", () => {

    gameState = "achievements";

    keys.clear();

    updatePauseButton();

    updateAchievementScreen();

    showScreen("achievements");

  });

  achievementsBackButton.addEventListener("click", showMainMenu);

  missionsOpenButton.addEventListener("click", () => {

    gameState = "missions";

    keys.clear();

    updatePauseButton();

    updateMissionScreen();

    showScreen("missions");

  });

  missionsBackButton.addEventListener("click", showMainMenu);

  instructionsBackButton.addEventListener("click", showMainMenu);

  levelSelectBackButton.addEventListener("click", showMainMenu);

  const difficultyButtons = Array.from(document.querySelectorAll(".difficulty-button"));

  function loadObstacleDifficulty() {

    try {

      const stored = window.localStorage.getItem("helicopterRescue.difficulty");

      if (["easy", "medium", "hard", "extreme"].includes(stored)) obstacleDifficulty = stored;

    } catch (_error) {

      obstacleDifficulty = "medium";

    }

    difficultyButtons.forEach((button) => {

      button.classList.toggle("is-active", button.dataset.difficulty === obstacleDifficulty);

      button.setAttribute("aria-pressed", String(button.dataset.difficulty === obstacleDifficulty));

    });

  }

  difficultyButtons.forEach((button) => {

    button.addEventListener("click", () => {

      obstacleDifficulty = button.dataset.difficulty;

      difficultyButtons.forEach((candidate) => {

        candidate.classList.toggle("is-active", candidate === button);

        candidate.setAttribute("aria-pressed", String(candidate === button));

      });

      try {

        window.localStorage.setItem("helicopterRescue.difficulty", obstacleDifficulty);

      } catch (_error) {

        // Difficulty remains active for the current session if storage is unavailable.

      }

      obstacleSet = createObstacleCourse();

    });

  });

  levelSelectButtons.forEach((button) => {
    button.addEventListener("click", () => {
      const ids = { "select-level-one": 1, "select-level-two": 2, "select-level-three": 3, "select-level-four": 4, "select-level-five": 5 };
      const levelNumber = Number(button.dataset.level) || ids[button.id];
      if (levelNumber) selectLevel(levelNumber);
    });
  });

  beginLevelButton.addEventListener("click", startGame);

  introMenuButton.addEventListener("click", showMainMenu);

  resumeButton.addEventListener("click", resumeGame);

  pauseRestartButton.addEventListener("click", startGame);

  pauseMenuButton.addEventListener("click", showMainMenu);

  nextLevelButton.addEventListener("click", () => selectLevel(Math.min(5, currentLevel + 1)));

  winReplayButton.addEventListener("click", startGame);

  winMenuButton.addEventListener("click", showMainMenu);

  retryButton.addEventListener("click", startGame);

  gameoverMenuButton.addEventListener("click", showMainMenu);

  muteButton.addEventListener("click", toggleSound);

  if (settingsOpenButton) settingsOpenButton.addEventListener("click", () => showScreen("settings"));
  if (settingsBackButton) settingsBackButton.addEventListener("click", showMainMenu);
  if (settingsSoundToggle) settingsSoundToggle.addEventListener("click", toggleSound);
  if (settingsVolumeSlider) settingsVolumeSlider.addEventListener("input", () => {
    masterVolume = clamp(Number(settingsVolumeSlider.value) / 100, 0, 1);
    volumeSlider.value = String(Math.round(masterVolume * 100));
    if (masterGain && audioContext && soundEnabled) {
      masterGain.gain.setTargetAtTime(masterVolume, audioContext.currentTime, 0.03);
    }
    saveAudioSettings();
  });

  volumeSlider.addEventListener("input", () => {

    masterVolume = clamp(Number(volumeSlider.value) / 100, 0, 1);
    if (settingsVolumeSlider) settingsVolumeSlider.value = String(Math.round(masterVolume * 100));

    if (masterGain && audioContext && soundEnabled) {

      masterGain.gain.setTargetAtTime(masterVolume, audioContext.currentTime, 0.03);

    }

    saveAudioSettings();

  });

  pauseButton.addEventListener("click", togglePause);

 

  loadAudioSettings();

  loadObstacleDifficulty();

  resizeCanvas();

  updateLevelPresentation();
  updateLevelSelectCards();

  updateHud();

  updateStatisticsScreen();

  updateAchievementScreen();

  updateMissionScreen();

  updatePauseButton();

  showScreen("title");

  requestAnimationFrame(animationLoop);

})();

