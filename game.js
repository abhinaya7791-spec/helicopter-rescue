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
      name: "TRAINING VALLEY",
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
      name: "MOUNTAIN RESCUE",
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
      name: "STORM FRONT RESCUE",
      environment: "mountain",
      worldWidth: 3900,
      timeLimit: 270,
      survivorStarts: [450, 980, 1650, 2700, 3350],
      pads: [
        { x: 120, label: "BASE", safeRadius: 34, platformHalfWidth: 64, surfaceOffset: -5 },
        { x: 1200, label: "SHELTER", safeRadius: 34, platformHalfWidth: 64, surfaceOffset: -5 },
        { x: 2400, label: "CLIFF", safeRadius: 34, platformHalfWidth: 64, surfaceOffset: -5 },
        { x: 3780, label: "BASE", safeRadius: 34, platformHalfWidth: 64, surfaceOffset: -5 }
      ],
      obstacles: [
        { x: 700, width: 118, height: 172 },
        { x: 1450, width: 142, height: 205 },
        { x: 2120, width: 126, height: 184 },
        { x: 2930, width: 150, height: 196 },
        { x: 3520, width: 112, height: 154 }
      ],
      birds: [
        { x: 820, y: 118, speed: 50, phase: 0.4 },
        { x: 2050, y: 142, speed: 58, phase: 2.1 },
        { x: 3160, y: 112, speed: 54, phase: 4.2 }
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
    { id: "first-rescue", icon: "✦", title: "First Rescue", description: "Rescue your first survivor." },
    { id: "rescue-hero", icon: "★", title: "Rescue Hero", description: "Rescue 5 survivors in total." },
    { id: "perfect-landing", icon: "H", title: "Perfect Landing", description: "Complete a safe landing." },
    { id: "mountain-hero", icon: "▲", title: "Mountain Hero", description: "Complete Level 2 successfully." },
    { id: "speed-pilot", icon: "»", title: "Speed Pilot", description: "Finish a mission ahead of target time." },
    { id: "high-scorer", icon: "◆", title: "High Scorer", description: "Achieve a score of 1,000 or more." },
    { id: "storm-responder", icon: "⚡", title: "Storm Responder", description: "Complete the storm-front rescue in Level 3." },
    { id: "master-rescuer", icon: "♛", title: "Master Rescuer", description: "Complete all three levels successfully." }
  ];

  const MISSIONS = [
    { id: "emergency-rescue", title: "Emergency Rescue", level: 1, rating: "★☆☆", description: "Rescue all hikers and make a safe return.", primary: "Rescue 5 survivors", bonus: "Complete with no collision" },
    { id: "medical-evac", title: "Medical Evacuation", level: 1, rating: "★★☆", description: "Extract the final hiker before the emergency timer expires.", primary: "Rescue the mission team", bonus: "Land safely within the time limit" },
    { id: "time-challenge", title: "Time Challenge", level: 1, rating: "★★★", description: "Race through the valley and finish with time remaining.", primary: "Complete Level 1 quickly", bonus: "Keep helicopter health intact" },
    { id: "multiple-rescue", title: "Multiple Survivor Rescue", level: 2, rating: "★★★", description: "Plan a route across five mountain rescue points.", primary: "Rescue 5 climbers", bonus: "Avoid all moving obstacles" },
    { id: "danger-zone", title: "Dangerous Zone Rescue", level: 2, rating: "★★★★", description: "Extract the team through the obstacle course.", primary: "Complete Level 2 safely", bonus: "Finish in hard or extreme mode" },
    { id: "storm-front", title: "Storm Front Evacuation", level: 3, rating: "★★★★★", description: "Rescue five stranded people in severe mountain weather and return to base.", primary: "Rescue all five survivors", bonus: "Land safely with the helicopter intact" }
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
    const rank = { easy: 0, medium: 1, hard: 2, extreme: 3 }[obstacleDifficulty] || 1;
    const course = [];

    if (rank >= 1) {
      course.push({
        id: "barrier-1",
        type: "barrier",
        baseX: currentLevel === 1 ? 930 : currentLevel === 2 ? 1180 : 1580,
        baseY: groundY() - 92,
        width: 18,
        height: 96,
        axis: "vertical",
        range: rank >= 3 ? 58 : rank >= 2 ? 44 : 28,
        speed: 0.72 + rank * 0.12,
        phase: 0.4
      });
    }

    if (rank >= 2) {
      course.push({
        id: "bridge-1",
        type: "bridge",
        baseX: currentLevel === 1 ? 1720 : currentLevel === 2 ? 1980 : 2580,
        baseY: groundY() - 164,
        width: 150,
        height: 14,
                axis: "horizontal",
        range: rank >= 3 ? 38 : 24,
        speed: 0.62 + rank * 0.08,
        phase: 2.1
      });
      course.push({
        id: "power-line-1",
        type: "powerline",
        x1: currentLevel === 1 ? 1380 : currentLevel === 2 ? 2660 : 3500,
        x2: currentLevel === 1 ? 1510 : currentLevel === 2 ? 2790 : 3635,
        y: currentLevel === 1 ? 180 : currentLevel === 2 ? 205 : 178,
        sag: currentLevel === 3 ? 28 : 24
      });
    }
    if (rank >= 3) {
      course.push({
        id: "falling-rock-1",
        type: "falling-rock",
        baseX: currentLevel === 1 ? 2050 : currentLevel === 2 ? 2870 : 3300,
        baseY: 105,
        radius: 16,
        range: 115,
        speed: 0.92,
        phase: 4.3
      });
    }

    if (currentLevel === 3) {
      course.push({
        id: "storm-barrier",
        type: "barrier",
        baseX: 1840,
        baseY: groundY() - 118,
        width: 22,
        height: 118,
        axis: "vertical",
        range: 34,
        speed: 0.9,
        phase: 1.2
      });
      course.push({
        id: "storm-bridge",
        type: "bridge",
        baseX: 3060,
        baseY: groundY() - 190,
        width: 180,
        height: 16,
        axis: "horizontal",
        range: 32,
        speed: 0.82,
        phase: 3.1
      });
    }

    return course;
  }

  function createDefaultStatistics() {
    return {
      missionsCompleted: 0,
      totalSurvivorsRescued: 0,
      successfulSafeLandings: 0,
      bestScores: { 1: 0, 2: 0, 3: 0 },
      bestCompletionTimes: { 1: null, 2: null, 3: null },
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
          3: safeInteger(parsed.bestScores && parsed.bestScores[3])
        },
        bestCompletionTimes: {
          1: safeCompletionTime(parsed.bestCompletionTimes && parsed.bestCompletionTimes[1]),
          2: safeCompletionTime(parsed.bestCompletionTimes && parsed.bestCompletionTimes[2]),
          3: safeCompletionTime(parsed.bestCompletionTimes && parsed.bestCompletionTimes[3])
        },
        overallBestCompletionTime: safeCompletionTime(parsed.overallBestCompletionTime)
      };
    } catch (_error) {
      return defaults;
    }
  }

  let playerStatistics = loadStatistics();

  function createDefaultAchievements() {
    return { unlocked: {}, levelCompletions: { 1: false, 2: false, 3: false } };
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
          3: Boolean(parsed.levelCompletions && parsed.levelCompletions[3])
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
      // Mission progress remains available for the current session.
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
      // Achievements remain available for this session.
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
          <small>${unlocked ? "UNLOCKED" : "LOCKED"} · ${achievement.description}</small>
        </span>`;

      achievementGrid.appendChild(card);
    });
  }

  function saveStatistics() {
    try {
      window.localStorage.setItem(STATISTICS_STORAGE_KEY, JSON.stringify(playerStatistics));
    } catch (_error) {
      // Statistics remain available for this session.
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

    if (levelBest === null || levelBest === undefined || completionTime < levelBest) {
      playerStatistics.bestCompletionTimes[currentLevel] = completionTime;
    }

    if (playerStatistics.overallBestCompletionTime === null
      || completionTime < playerStatistics.overallBestCompletionTime) {
      playerStatistics.overallBestCompletionTime = completionTime;
    }

    if (score >= 1000) unlockAchievement("high-scorer");
    if (currentLevel === 2) unlockAchievement("mountain-hero");
    if (currentLevel === 3) unlockAchievement("storm-responder");

    const targetSeconds = currentLevel === 1 ? 240 : currentLevel === 2 ? 180 : 210;
    if (completionTime <= targetSeconds) unlockAchievement("speed-pilot");

    if (
      playerAchievements.levelCompletions[1]
      && playerAchievements.levelCompletions[2]
      && playerAchievements.levelCompletions[3]
    ) {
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

    statBestLevel1.textContent = playerStatistics.bestScores[1].toLocaleString("en-US");
    statBestLevel2.textContent = playerStatistics.bestScores[2].toLocaleString("en-US");
    statTimeLevel1.textContent = playerStatistics.bestCompletionTimes[1] === null
      ? "--:--"
      : formatTime(playerStatistics.bestCompletionTimes[1]);
    statTimeLevel2.textContent = playerStatistics.bestCompletionTimes[2] === null
      ? "--:--"
      : formatTime(playerStatistics.bestCompletionTimes[2]);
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
  }

  function updatePauseButton() {
    const canPause = gameState === "playing" || gameState === "paused";

    gameFrame.classList.toggle("is-paused", gameState === "paused");
    pauseButton.disabled = !canPause;
    pauseButton.textContent = gameState === "paused" ? "▶" : "Ⅱ";
    pauseButton.setAttribute(
      "aria-label",
      gameState === "paused" ? "Resume game" : "Pause game"
    );
  }

  function resetMission(takeoff) {
    configureLevel();
    keys.clear();

    missionCompletionRecorded = false;
    player = createPlayer(takeoff);
    winch = createWinch();

    rescueNotification = {
      text: "",
      tone: "success",
      time: 0
    };

    rescueParticles = [];
    crashEffects = [];
    scorePopups = [];
    cameraX = 0;
    rescued = 0;
    health = MAX_HEALTH;
    score = 0;
    missionTimeRemaining = level.timeLimit;

    const activeMission = MISSIONS.find(
      (mission) => mission.id === activeMissionId
    );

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

      if (audioContext && audioContext.state === "suspended") {
        audioContext.resume();
      }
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
    currentLevel = 2;
    resetMission(false);
    gameState = "level-intro";

    updateLevelPresentation();
    updateHud();
    showLevelIntro();
  }

  function selectLevel(levelNumber) {
    if (!Object.prototype.hasOwnProperty.call(LEVELS, levelNumber)) {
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

    if (currentLevel === 1) {
      introEyebrow.textContent = "LEVEL 1 · TRAINING MISSION";
      introTitle.textContent = "Rescue Training";
      introMessage.textContent =
        "Rescue five hikers, then return to BASE and land safely.";
      introHazard.innerHTML =
        "<b>03</b> Learn the controls at your own pace";
    } else if (currentLevel === 2) {
      introEyebrow.textContent = "LEVEL 2 · MOUNTAIN RESCUE";
      introTitle.textContent = "Mountain emergency";
      introMessage.textContent =
        "Rescue five climbers, navigate rock obstacles, and return to BASE before the four-minute countdown ends.";
      introHazard.innerHTML =
        "<b>03</b> Beat the four-minute countdown";
    } else {
      introEyebrow.textContent = "LEVEL 3 · STORM FRONT RESCUE";
      introTitle.textContent = "Storm front emergency";
      introMessage.textContent =
        "Fly through dangerous weather, rescue five stranded survivors, and return safely to BASE.";
      introHazard.innerHTML =
        "<b>05</b> Strong winds · Heavy rain · Mountain obstacles";
    }

    beginLevelButton.innerHTML =
      `BEGIN LEVEL ${currentLevel} <span aria-hidden="true">↗</span>`;

    showScreen("level-intro");
    updatePauseButton();
    render();
  }

  function startSelectedLevel() {
    if (currentLevel === 2 || currentLevel === 3) {
      resetMission(false);
      gameState = "level-intro";
      updateLevelPresentation();
      updateHud();
      showLevelIntro();
    } else {
      startGame();
    }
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
      const stored = JSON.parse(
        window.localStorage.getItem("helicopterRescue.audio") || "{}"
      );

      if (Number.isFinite(stored.volume)) {
        masterVolume = clamp(stored.volume, 0, 1);
      }

      if (typeof stored.muted === "boolean") {
        soundEnabled = !stored.muted;
      }
    } catch (_error) {
      masterVolume = 0.45;
      soundEnabled = false;
    }

    volumeSlider.value = String(Math.round(masterVolume * 100));
    muteButton.textContent = soundEnabled ? "SOUND ON" : "SOUND OFF";
    muteButton.setAttribute("aria-pressed", String(soundEnabled));
    muteButton.setAttribute(
      "aria-label",
      soundEnabled ? "Mute sound" : "Turn sound on"
    );
  }

  function saveAudioSettings() {
    try {
      window.localStorage.setItem(
        "helicopterRescue.audio",
        JSON.stringify({
          volume: masterVolume,
          muted: !soundEnabled
        })
      );
    } catch (_error) {
      // Audio preferences remain available during this session.
    }
  }

  function toggleSound() {
    const AudioContextConstructor =
      window.AudioContext || window.webkitAudioContext;

    if (!AudioContextConstructor) {
      muteButton.disabled = true;
      muteButton.textContent = "AUDIO UNAVAILABLE";
      muteButton.setAttribute(
        "aria-label",
        "Audio is not supported in this browser"
      );
      return;
    }

    soundEnabled = !soundEnabled;

    if (soundEnabled) {
      if (!audioContext) initializeAudio();

      if (audioContext && audioContext.state === "suspended") {
        audioContext.resume();
      }

      if (masterGain) {
        masterGain.gain.setTargetAtTime(
          masterVolume,
          audioContext.currentTime,
          0.04
        );
      }
    } else if (masterGain && audioContext) {
      masterGain.gain.setTargetAtTime(
        0,
        audioContext.currentTime,
        0.04
      );
    }

    muteButton.textContent = soundEnabled ? "SOUND ON" : "SOUND OFF";
    muteButton.setAttribute("aria-pressed", String(soundEnabled));
    muteButton.setAttribute(
      "aria-label",
      soundEnabled ? "Mute sound" : "Turn sound on"
    );

    saveAudioSettings();
  }

  function initializeAudio() {
    const AudioContextConstructor =
      window.AudioContext || window.webkitAudioContext;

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

    const noiseBuffer = audioContext.createBuffer(
      1,
      audioContext.sampleRate * 2,
      audioContext.sampleRate
    );

    const noiseData = noiseBuffer.getChannelData(0);

    for (let index = 0; index < noiseData.length; index += 1) {
      noiseData[index] =
        (Math.random() * 2 - 1) *
        (0.45 + 0.55 * Math.sin(index * 0.0007));
    }

    noiseSource = audioContext.createBufferSource();
    noiseSource.buffer = noiseBuffer;
    noiseSource.loop = true;

    const windFilter = audioContext.createBiquadFilter();
    windFilter.type = "lowpass";
    windFilter.frequency.value = 420;

    noiseSource.connect(windFilter);
    windFilter.connect(windGain);
    windGain.connect(masterGain);
    noiseSource.start();

    ambienceGain = audioContext.createGain();
    ambienceGain.gain.value = 0.018;

    ambienceOscillator = audioContext.createOscillator();
    ambienceOscillator.type = "sine";
    ambienceOscillator.frequency.value =
      currentLevel === 3 ? 28 : currentLevel === 2 ? 42 : 34;

    ambienceOscillator.connect(ambienceGain);
    ambienceGain.connect(masterGain);
    ambienceOscillator.start();
  }

  function setAudioTarget(gainNode, target, smoothing = 0.08) {
    if (!audioContext || !gainNode) return;

    gainNode.gain.setTargetAtTime(
      Math.max(0, target),
      audioContext.currentTime,
      smoothing
    );
  }

  function updateEngineAudio(delta) {
    if (!audioContext || !masterGain) return;

    const horizontalSpeed = Math.abs(player.vx);
    const verticalSpeed = Math.abs(player.vy);
    const speed = clamp(
      (horizontalSpeed + verticalSpeed) / 260,
      0,
      1
    );

    let activity = 0;
    let rotorIntensity = 0.055;

    if (gameState === "playing" && player.flightMode !== "landed") {
      activity = player.flightMode === "takeoff" ? 0.11 : 0.075;
      activity += speed * 0.035;

      rotorIntensity =
        player.flightMode === "takeoff" ? 0.095 : 0.065 + speed * 0.02;
    } else if (gameState === "paused") {
      activity = 0.035;
      rotorIntensity = 0.025;
    } else if (gameState === "won") {
      activity = 0.018;
      rotorIntensity = 0.012;
    }

    const pitchMovement =
      horizontalSpeed / 230 * 9 + verticalSpeed / 205 * 5;

    setAudioTarget(engineGain, activity, 0.12);

    engineOscillator.frequency.setTargetAtTime(
      46 + pitchMovement + speed * 7,
      audioContext.currentTime,
      0.16
    );

    rotorOscillator.frequency.setTargetAtTime(
      11 + rotorSpeed * 0.08 + speed * 2,
      audioContext.currentTime,
      0.12
    );

    tailOscillator.frequency.setTargetAtTime(
      31 + rotorSpeed * 0.12 + speed * 4,
      audioContext.currentTime,
      0.12
    );

    setAudioTarget(rotorGain, rotorIntensity, 0.1);
    setAudioTarget(tailGain, rotorIntensity * 0.32, 0.1);

    const distanceToGround = Math.max(
      0,
      groundY() - (player.y + HELICOPTER_SKID_OFFSET)
    );

    const windIntensity = gameState === "playing"
      ? clamp(1 - distanceToGround / 180, 0, 1) *
        (player.flightMode === "landed" ? 0 : 0.055)
      : 0.012;

    setAudioTarget(windGain, windIntensity, 0.18);

    if (ambienceOscillator) {
      ambienceOscillator.frequency.setTargetAtTime(
        currentLevel === 3 ? 28 : currentLevel === 2 ? 42 : 34,
        audioContext.currentTime,
        0.5
      );

      setAudioTarget(
        ambienceGain,
        gameState === "paused" ? 0.006 : 0.018,
        0.5
      );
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

    levelLabel.textContent = levelName;
    captionLevel.textContent = levelName;

    if (currentLevel === 1) {
      missionEyebrow.textContent = "LEVEL 1 · TRAINING MISSION";
      missionHeading.textContent = "Rescue survivors and land safely.";
      missionCopy.textContent = "Rescue survivors and land safely.";
      objectiveDetail.textContent =
        "Extract all five hikers, then return to the marked BASE pad for a gentle touchdown.";
      captionObjective.textContent =
        "RESCUE FIVE SURVIVORS. RETURN TO BASE.";
      safetyNote.innerHTML =
        "<strong>Training flight</strong><br>Only a few slow birds and low rock outcrops. Take your time.";
    } else if (currentLevel === 2) {
      missionEyebrow.textContent = "LEVEL 2 · MOUNTAIN RESCUE";
      missionHeading.textContent = "Rescue the climbers. Beat the storm.";
      missionCopy.textContent =
        "Five climbers are stranded across the high mountain pass.";
      objectiveDetail.textContent =
        "Navigate rock obstacles, extract all five climbers, then land safely at BASE before the four-minute timer expires.";
      captionObjective.textContent =
        "FIVE CLIMBERS. ROCK OBSTACLES. RETURN TO BASE.";
      safetyNote.innerHTML =
        "<strong>Mountain emergency</strong><br>Fast birds, narrow landing platforms, and rock outcrops.";
    } else {
      missionEyebrow.textContent = "LEVEL 3 · STORM FRONT RESCUE";
      missionHeading.textContent = "Survive the storm. Bring everyone home.";
      missionCopy.textContent =
        "Five survivors are stranded across a dangerous mountain storm zone.";
      objectiveDetail.textContent =
        "Fight strong winds and heavy rain, rescue all five survivors, and return to BASE for a safe landing.";
      captionObjective.textContent =
        "STORM RESCUE. FIVE SURVIVORS. SAFE BASE LANDING.";
      safetyNote.innerHTML =
        "<strong>Severe weather warning</strong><br>Strong crosswinds, heavy rain, and dangerous mountain obstacles.";
    }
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

    const activeMission =
      MISSIONS.find((mission) => mission.id === activeMissionId) || MISSIONS[0];

    if (activeMissionName) {
      activeMissionName.textContent = activeMission.title;
    }

    healthCount.textContent = `${health} / ${MAX_HEALTH}`;
    scoreCount.textContent = score.toLocaleString("en-US");
    timerCount.textContent = formatTime(missionTimeRemaining);

    syncHudWarnings();

    const progress = gameState === "won"
      ? 100
      : Math.round(rescued / (survivors.length + 1) * 100);

    progressLabel.textContent = `${progress}%`;
    progressBar.style.width = `${progress}%`;

    const person = currentLevel === 1
      ? "hiker"
      : currentLevel === 2
        ? "climber"
        : "survivor";

    missionStatus.textContent = gameState === "won"
      ? `Level ${currentLevel} complete. Everyone is home safely.`
      : rescued === survivors.length
        ? "Everyone aboard. Land safely at the BASE pad."
        : `${survivors.length - rescued} ${person}${survivors.length - rescued === 1 ? "" : "s"} waiting for help`;

    objectiveRescue.classList.toggle(
      "is-complete",
      rescued === survivors.length
    );

    objectiveRescueStatus.textContent =
      `${rescued} / ${survivors.length} rescued`;

    objectiveLand.classList.toggle("is-complete", gameState === "won");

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

    healthChip.setAttribute(
      "aria-label",
      lowHealth
        ? `Low helicopter health: ${health} of ${MAX_HEALTH}`
        : `Helicopter health: ${health} of ${MAX_HEALTH}`
    );

    timerChip.setAttribute(
      "aria-label",
      lowTime
        ? `Warning: ${formatTime(missionTimeRemaining)} remaining`
        : `Time remaining: ${formatTime(missionTimeRemaining)}`
    );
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

    const timeBonus =
      Math.floor(missionTimeRemaining) * TIME_BONUS_PER_SECOND;

    awardPoints(
      COMPLETION_POINTS,
      player.x,
      player.y - 36,
      "MISSION BONUS"
    );

    if (timeBonus > 0) {
      awardPoints(
        timeBonus,
        player.x,
        player.y - 36,
        "TIME BONUS",
        22
      );
    }

    if (!missionRewardCollected) {
      missionRewardCollected = true;

      const mission = MISSIONS.find(
        (item) => item.id === activeMissionId && item.level === currentLevel
      ) || MISSIONS.find((item) => item.level === currentLevel);

      if (mission) {
        awardPoints(
          125,
          player.x,
          player.y - 36,
          "MISSION MEDAL",
          44
        );

        missionProgress.completed[mission.id] = true;
        saveMissionProgress();
      }
    }

    recordMissionCompletion();

    gameState = "won";

    updateHud();

    winScore.textContent = score.toLocaleString("en-US");
    winSurvivors.textContent = `${rescued} / ${survivors.length}`;
    winLanding.textContent = "SAFE LANDING AT BASE";

    winEyebrow.textContent = currentLevel === 3
      ? "ALL MISSIONS ACCOMPLISHED"
      : currentLevel === 2
        ? "SUMMIT SECURED · MISSION ACCOMPLISHED"
        : "MISSION ACCOMPLISHED";

    winTitle.textContent = currentLevel === 3
      ? "ALL LEVELS COMPLETED!"
      : currentLevel === 2
        ? "Mountain rescue complete!"
        : "Everyone is safe!";

    winMessage.textContent = currentLevel === 3
      ? "Congratulations! You successfully completed all three rescue levels. You are a Helicopter Rescue Champion!"
      : currentLevel === 2
        ? "Every climber is home. You conquered the mountain rescue."
        : "A perfect rescue. Everyone is back at base.";

    nextLevelButton.hidden = currentLevel >= 3;
    winReplayButton.textContent = `REPLAY LEVEL ${currentLevel}`;

    updatePauseButton();
    showScreen("win");
    playSound("complete");
  }

  function failMission(message) {
    if (gameState !== "playing") return;

    gameState = "lost";

    updateHud();

    gameoverTitle.textContent =
      health === 0 ? "Aircraft damaged" : "Time ran out";

    gameoverMessage.textContent = message;
    gameoverScore.textContent = score.toLocaleString("en-US");
    gameoverSurvivors.textContent = `${rescued} / ${survivors.length}`;
    gameoverProgress.textContent = progressLabel.textContent;

    retryButton.innerHTML =
      `RETRY LEVEL ${currentLevel} <span aria-hidden="true">↻</span>`;

    updatePauseButton();
    showScreen("gameover");
  }

  function showGameMessage(text, tone, duration) {
    rescueNotification = {
      text,
      tone,
      time: duration
    };
  }

  function updateRotorAnimation(delta) {
    const previewFlight = [
      "menu",
      "instructions",
      "level-select",
      "level-intro"
    ].includes(gameState);

    let targetSpeed = previewFlight ? 28 : 36;

    if (gameState === "won" || gameState === "lost") {
      targetSpeed = 8;
    }

    if (gameState === "playing") {
      if (player.flightMode === "takeoff") {
        targetSpeed = 58;
      } else if (player.flightMode === "landing") {
        targetSpeed = 24;
      } else if (player.flightMode === "landed") {
        targetSpeed = 8;
      } else {
        targetSpeed = 42;
      }
    }

    rotorSpeed +=
      (targetSpeed - rotorSpeed) * Math.min(delta * 4.5, 1);

    rotorSpinAngle += rotorSpeed * delta;
    tailSpinAngle = rotorSpinAngle * 1.72;
  }

  function updateWeather(delta) {
    let targetWind;
    let targetRain;

    if (currentLevel === 3) {
      targetWind = 0.82;
      targetRain = 0.68;
    } else if (level.environment === "mountain") {
      targetWind = 0.58;
      targetRain = 0.38;
    } else {
      targetWind = 0.18;
      targetRain = 0.08;
    }

    weatherWind +=
      (targetWind - weatherWind) * Math.min(delta * 0.18, 1);

    weatherRain +=
      (targetRain - weatherRain) * Math.min(delta * 0.12, 1);

    weatherTransition = (weatherTransition + delta) % 1000;

    weatherParticles.forEach((particle) => {
      const stormDrift = currentLevel === 3 ? 75 : 34;

      particle.x +=
        (particle.drift + weatherWind * stormDrift) * delta;

      particle.y +=
        particle.speed * weatherRain * 2.4 * delta;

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
    const delta = previousTime
      ? Math.min((timestamp - previousTime) / 1000, 0.035)
      : 0;

    previousTime = timestamp;

    if (gameState !== "paused") {
      ambientTime += delta;
      updateRotorAnimation(delta);
      updateWeather(delta);
    }

    if (gameState === "playing") {
      elapsedTime += delta;
      update(delta);
    } else if (gameState === "won" || gameState === "lost") {
      updateTransientEffects(delta);
    }

    updateEngineAudio(delta);
    render();

    requestAnimationFrame(animationLoop);
  }

  function update(delta) {
    const horizontal =
      Number(keys.has("ArrowRight") || keys.has("d")) -
      Number(keys.has("ArrowLeft") || keys.has("a"));

    const vertical =
      Number(keys.has("ArrowDown") || keys.has("s")) -
      Number(keys.has("ArrowUp") || keys.has("w"));

    missionTimeRemaining = Math.max(
      0,
      missionTimeRemaining - delta
    );

    const timerSecond = Math.ceil(missionTimeRemaining);

    if (timerSecond !== lastTimerDisplay) {
      const previousTimerDisplay = lastTimerDisplay;
      lastTimerDisplay = timerSecond;

      timerCount.textContent = formatTime(missionTimeRemaining);
      syncHudWarnings();

      if (
        (previousTimerDisplay >= 60 && timerSecond < 60) ||
        (previousTimerDisplay > 15 && timerSecond <= 15)
      ) {
        playSound("warning");
      }
    }

    if (missionTimeRemaining === 0) {
      failMission(
        `Time is up. Restart Level ${currentLevel} and try again.`
      );
      return;
    }

    player.padCooldown = Math.max(
      0,
      player.padCooldown - delta
    );

    if (player.flightMode === "landing") {
      if (horizontal !== 0 || vertical < 0) {
        player.flightMode = "takeoff";
        player.phaseTime = 0;
        player.padCooldown = 1.5;
        player.vy = -40;
        player.landingPad = null;
      } else {
        const pad = player.landingPad || level.pads[0];

        player.phaseTime += delta;
        player.x = clamp(
          player.x,
          pad.x - pad.safeRadius,
          pad.x + pad.safeRadius
        );

        player.y =
          getPadSurfaceY(pad) - HELICOPTER_SKID_OFFSET;

        player.vx = 0;
        player.vy = 0;
        player.tilt = 0;

        if (player.phaseTime >= 0.28) {
          player.flightMode = "landed";
        }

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
        player.y =
          getPadSurfaceY(pad) - HELICOPTER_SKID_OFFSET;

        player.vx = 0;
        player.vy = 0;
        player.tilt = 0;

        updateWorld(delta);
        return;
      }
    }

    const previousX = player.x;
    const previousY = player.y;

    // Aircraft acceleration and momentum.
    const acceleration =
      player.flightMode === "takeoff" ? 520 : 430;

    const drag = Math.pow(0.18, delta);

    // Level 3 has stronger crosswinds and turbulence.
    const windStrength =
      currentLevel === 3
        ? 52
        : level.environment === "mountain"
          ? 34
          : 17;

    const windGust =
      Math.sin(ambientTime * 0.72) * 0.62 +
      Math.sin(ambientTime * 1.91 + 1.4) * 0.38;

    const windForce =
      windGust * weatherWind * windStrength;

    const turbulence =
      currentLevel === 3
        ? Math.sin(
            ambientTime * 3.4 + player.x * 0.006
          ) * weatherWind * 12
        : level.environment === "mountain"
          ? Math.sin(
              ambientTime * 2.7 + player.x * 0.004
            ) * weatherWind * 7
          : 0;

    player.vx =
      (player.vx + (horizontal * acceleration + windForce) * delta) *
      drag;

    player.vy =
      (player.vy + vertical * acceleration * delta + turbulence * delta) *
      drag;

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

    player.x = clamp(
      player.x + player.vx * delta,
      62,
      level.worldWidth - 60
    );

    const attemptedY = player.y + player.vy * delta;
    const contact = getGroundContact(player.x);

    const contactCenterY =
      contact.surfaceY - HELICOPTER_SKID_OFFSET;

    player.y = clamp(
      attemptedY,
      72,
      contactCenterY
    );

    player.tilt = clamp(player.vx / 190, -1, 1) * 0.16;

    player.invulnerable = Math.max(
      0,
      player.invulnerable - delta
    );

    resolveObstacleCollisions(previousX, previousY);

    if (
      gameState === "playing" &&
      player.flightMode === "flying" &&
      player.padCooldown === 0 &&
      player.vy >= 0 &&
      attemptedY >= contactCenterY &&
      player.y >= contactCenterY - 0.5
    ) {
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

      awardPoints(
        SAFE_LANDING_POINTS,
        player.x,
        player.y,
        "SAFE LANDING"
      );

      recordSafeLanding();
      playSound("landing");

      if (pad === level.pads[0] && rescued === survivors.length) {
        completeMission();
      } else if (rescued === survivors.length) {
        showGameMessage("RETURN TO BASE PAD", "neutral", 2.2);
      }
    } else {
      player.y =
        contact.surfaceY - HELICOPTER_SKID_OFFSET - 2;

      player.padCooldown = 0.25;

      if (player.invulnerable > 0) {
        player.vy = -80;
        player.vx = player.x < (pad ? pad.x : player.x) ? -55 : 55;

        showGameMessage("LANDING FAILED", "danger", 1.4);
      } else {
        damagePlayer(
          "LANDING FAILED",
          player.x,
          contact.surfaceY
        );
      }
    }
  }

  function updateWorld(delta) {
    const targetCamera = clamp(
      player.x - width * 0.38,
      0,
      level.worldWidth - width
    );

    cameraX +=
      (targetCamera - cameraX) * Math.min(delta * 4, 1);

    updateTransientEffects(delta);
    updateWinch(delta);
    updateBirds(delta);
    checkCollisions();
  }

  function updateTransientEffects(delta) {
    rescueNotification.time = Math.max(
      0,
      rescueNotification.time - delta
    );

    rescueParticles.forEach((particle) => {
      particle.x += particle.vx * delta;
      particle.y += particle.vy * delta;
      particle.vy += 34 * delta;
      particle.life -= delta;
    });

    rescueParticles = rescueParticles.filter(
      (particle) => particle.life > 0
    );

    crashEffects.forEach((effect) => {
      effect.life -= delta;
    });

    crashEffects = crashEffects.filter(
      (effect) => effect.life > 0
    );

    scorePopups.forEach((popup) => {
      popup.y -= 28 * delta;
      popup.life -= delta;
    });

    scorePopups = scorePopups.filter(
      (popup) => popup.life > 0
    );
  }

  function getRescueCandidate() {
    const requiredLength =
      groundY() -
      RESCUE_ATTACHMENT_OFFSET -
      (player.y + 12);

    if (
      requiredLength < 18 ||
      requiredLength > MAX_WINCH_LENGTH
    ) {
      return null;
    }

    return survivors.find((survivor) =>
      !survivor.rescued &&
      !survivor.rescuing &&
      Math.abs(survivor.x - player.x) < RESCUE_RANGE
    );
  }

  function updateWinch(delta) {
    const pressingSpace =
      keys.has(" ") || keys.has("Space");

    if (winch.state === "idle" && pressingSpace) {
      const candidate = getRescueCandidate();

      if (candidate) {
        winch.state = "lowering";
        winch.target = candidate;
        winch.length = 0;
      }
    }

    if (winch.state === "lowering") {
      const requiredLength =
        groundY() -
        RESCUE_ATTACHMENT_OFFSET -
        (player.y + 12);

      if (
        !pressingSpace ||
        !winch.target ||
        winch.target.rescued ||
        Math.abs(winch.target.x - player.x) >= RESCUE_RANGE ||
        requiredLength > MAX_WINCH_LENGTH
      ) {
        winch.state = "retracting";
        winch.target = null;
      } else {
        winch.length = Math.min(
          requiredLength,
          winch.length + 250 * delta
        );

        if (winch.length >= requiredLength - 0.1) {
          winch.state = "lifting";
          winch.target.rescuing = true;
          winch.target.liftY = groundY();
          winch.target.liftProgress = 0;
          winch.pickupLength = winch.length;

          showGameMessage(
            "SURVIVOR SECURED",
            "success",
            1.1
          );
        }
      }
    } else if (winch.state === "lifting") {
      const target = winch.target;

      winch.length = Math.max(
        0,
        winch.length - 175 * delta
      );

      if (target) {
        target.liftY =
          groundY() - (winch.pickupLength - winch.length);

        target.liftProgress =
          1 - winch.length / winch.pickupLength;
      }

      if (winch.length === 0 && target) {
        target.rescuing = false;
        target.liftProgress = 0;

        if (!target.rescued) {
          target.rescued = true;
          rescued += 1;

          const rescuedChip =
            rescuedCount.closest(".hud-chip");

          if (rescuedChip) {
            rescuedChip.classList.remove("is-rescued");

            requestAnimationFrame(() =>
              rescuedChip.classList.add("is-rescued")
            );
          }

          recordSurvivorRescue();

          awardPoints(
            RESCUE_POINTS,
            player.x,
            player.y,
            "RESCUE"
          );

          playSound("rescue");
          spawnRescueBurst();

          showGameMessage(
            rescued === survivors.length
              ? "RESCUE COMPLETE"
              : "SURVIVOR RESCUED!",
            "success",
            2.2
          );
        }

        winch = createWinch();
        updateHud();
      }
    } else if (winch.state === "retracting") {
      winch.length = Math.max(
        0,
        winch.length - 340 * delta
      );

      if (winch.length === 0) {
        winch = createWinch();
      }
    }
  }

  function spawnRescueBurst() {
    const colors = [
      "#ffe36b",
      "#fff8d8",
      "#8ce3c2",
      "#ff8c68"
    ];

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
    const colors = [
      "rgba(250,248,229,.78)",
      "rgba(211,224,208,.72)",
      "rgba(171,190,173,.58)"
    ];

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
    crashEffects.push({
      x,
      y,
      life: 0.58,
      maxLife: 0.58
    });

    const colors = [
      "#ff604c",
      "#ffb343",
      "#fff1bd",
      "#d93d3a"
    ];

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

      bird.x =
        bird.baseX +
        Math.sin(elapsedTime * 0.8 + bird.phase) *
        bird.speed * 0.55;
    });
  }

  function getObstaclePosition(obstacle) {
    if (obstacle.type === "barrier") {
      return {
        x: obstacle.baseX,
        y:
          obstacle.baseY +
          Math.sin(
            elapsedTime * obstacle.speed + obstacle.phase
          ) * obstacle.range
      };
    }

    if (obstacle.type === "bridge") {
      return {
        x:
          obstacle.baseX +
          Math.sin(
            elapsedTime * obstacle.speed + obstacle.phase
          ) * obstacle.range,
        y: obstacle.baseY
      };
    }

    if (obstacle.type === "falling-rock") {
      const cycle =
        (elapsedTime * obstacle.speed + obstacle.phase) %
        (Math.PI * 2);

      return {
        x: obstacle.baseX + Math.sin(cycle) * 38,
        y:
          obstacle.baseY +
          Math.pow(
            (Math.sin(cycle) + 1) * 0.5,
            1.45
          ) * obstacle.range
      };
    }

    return { x: 0, y: 0 };
  }

  function getObstacleCollision() {
    for (const obstacle of obstacleSet) {
      if (obstacle.type === "barrier") {
        const position = getObstaclePosition(obstacle);

        if (
          Math.abs(player.x - position.x) <
            HELICOPTER_HALF_WIDTH + obstacle.width / 2 &&
          Math.abs(
            player.y - (position.y - obstacle.height / 2)
          ) <
            HELICOPTER_HALF_HEIGHT + obstacle.height / 2
        ) {
          return position;
        }
      }

      if (obstacle.type === "bridge") {
        const position = getObstaclePosition(obstacle);

        if (
          Math.abs(player.x - position.x) <
            HELICOPTER_HALF_WIDTH + obstacle.width / 2 &&
          Math.abs(player.y - position.y) <
            HELICOPTER_HALF_HEIGHT + obstacle.height / 2
        ) {
          return position;
        }
      }

      if (obstacle.type === "falling-rock") {
        const position = getObstaclePosition(obstacle);

        if (
          Math.hypot(
            player.x - position.x,
            player.y - position.y
          ) <
          HELICOPTER_HALF_WIDTH * 0.58 + obstacle.radius
        ) {
          return position;
        }
      }

      if (obstacle.type === "powerline") {
        const left = Math.min(obstacle.x1, obstacle.x2);
        const right = Math.max(obstacle.x1, obstacle.x2);

        if (
          player.x + HELICOPTER_HALF_WIDTH > left &&
          player.x - HELICOPTER_HALF_WIDTH < right
        ) {
          const cableY =
            obstacle.y +
            obstacle.sag -
            Math.abs(
              player.x - (left + (right - left) / 2)
            ) /
              ((right - left) / 2) *
              obstacle.sag * 0.7;

          if (
            Math.abs(player.y - cableY) <
            HELICOPTER_HALF_HEIGHT * 0.45 + 5
          ) {
            return {
              x: player.x,
              y: cableY
            };
          }
        }
      }
    }

    return null;
  }

  function checkCollisions() {
    if (
      gameState !== "playing" ||
      player.invulnerable > 0
    ) {
      return;
    }

    const obstacleCollision = getObstacleCollision();

    if (obstacleCollision) {
      damagePlayer(
        "OBSTACLE COLLISION",
        obstacleCollision.x,
        obstacleCollision.y
      );
      return;
    }

    const bird = birds.find((hazard) =>
      Math.hypot(
        player.x - hazard.x,
        player.y - (
          hazard.y + Math.sin(hazard.phase) * 7
        )
      ) < 50
    );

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

      const overlapsX =
        player.x + HELICOPTER_HALF_WIDTH > bounds.left &&
        player.x - HELICOPTER_HALF_WIDTH < bounds.right;

      const overlapsY =
        player.y + HELICOPTER_HALF_HEIGHT > bounds.top &&
        player.y - HELICOPTER_HALF_HEIGHT < groundY();

      if (!overlapsX || !overlapsY) continue;

      if (
        previousX + HELICOPTER_HALF_WIDTH <= bounds.left
      ) {
        player.x =
          bounds.left - HELICOPTER_HALF_WIDTH;
      } else if (
        previousX - HELICOPTER_HALF_WIDTH >= bounds.right
      ) {
        player.x =
          bounds.right + HELICOPTER_HALF_WIDTH;
      } else if (
        previousY + HELICOPTER_HALF_HEIGHT <= bounds.top
      ) {
        player.y =
          bounds.top - HELICOPTER_HALF_HEIGHT;
      } else {
        player.x = player.x < obstacle.x
          ? bounds.left - HELICOPTER_HALF_WIDTH
          : bounds.right + HELICOPTER_HALF_WIDTH;
      }

      damagePlayer(
        "COLLISION DETECTED",
        obstacle.x,
        player.y
      );
    }
  }

  function damagePlayer(message, impactX, impactY) {
    if (
      player.invulnerable > 0 ||
      gameState !== "playing"
    ) {
      return;
    }

    health = Math.max(0, health - 1);

    awardPoints(
      -COLLISION_PENALTY,
      impactX,
      impactY,
      "COLLISION"
    );

    updateHud();
    playSound("impact");

    player.invulnerable = 1.7;
    player.vx = player.x <= impactX ? -120 : 120;
    player.vy = -95;

    if (
      player.flightMode === "landing" ||
      player.flightMode === "landed"
    ) {
      player.flightMode = "flying";
      player.landingPad = null;
    }

    spawnCrashBurst(impactX, impactY);

    showGameMessage(
      message,
      "danger",
      1.8
    );

    if (health === 0) {
      failMission(
        `The helicopter is too badly damaged. Restart Level ${currentLevel} and try again.`
      );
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

    drawWeatherParticles();

    if (currentLevel === 3) {
      const stormOverlay = context.createLinearGradient(
        0, 0, 0, height
      );

      stormOverlay.addColorStop(0, "rgba(8, 20, 38, .22)");
      stormOverlay.addColorStop(0.55, "rgba(13, 29, 43, .08)");
      stormOverlay.addColorStop(1, "rgba(4, 17, 28, .30)");

      context.fillStyle = stormOverlay;
      context.fillRect(0, 0, width, height);
    }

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
    vignette.addColorStop(
      1,
      currentLevel === 3
        ? "rgba(3, 12, 26, .42)"
        : level.environment === "mountain"
          ? "rgba(12, 26, 42, .18)"
          : "rgba(12, 32, 42, .1)"
    );

    context.fillStyle = vignette;
    context.fillRect(0, 0, width, height);

    drawRescueNotification();
  }

  function drawWeatherParticles() {
    context.save();
    context.lineWidth = currentLevel === 3 ? 1.4 : 1;

    weatherParticles.forEach((particle) => {
      if (currentLevel === 3) {
        const streak = 12 + particle.length * 2.2;

        context.strokeStyle =
          `rgba(211, 229, 242, ${particle.alpha * weatherRain * 1.5})`;

        context.beginPath();
        context.moveTo(particle.x, particle.y);
        context.lineTo(
          particle.x - streak * 0.62,
          particle.y + streak
        );
        context.stroke();

        return;
      }

      if (particle.type !== 0 && weatherRain < 0.15) return;

      const rainActive =
        level.environment === "mountain" &&
        weatherRain > 0.18;

      if (rainActive && particle.type !== 2) {
        const streak = 10 + particle.length * 1.8;

        context.strokeStyle =
          `rgba(205, 223, 229, ${particle.alpha * weatherRain})`;

        context.beginPath();
        context.moveTo(particle.x, particle.y);
        context.lineTo(
          particle.x - streak * 0.28,
          particle.y + streak
        );
        context.stroke();
      } else {
        context.strokeStyle =
          level.environment === "mountain"
            ? `rgba(223, 237, 236, ${particle.alpha * weatherWind})`
            : `rgba(247, 244, 209, ${particle.alpha * weatherWind})`;

        context.beginPath();
        context.moveTo(particle.x, particle.y);
        context.lineTo(
          particle.x +
            particle.length * (weatherWind * 2.8 + 0.8),
          particle.y
        );
        context.stroke();
      }
    });

    const indicatorX = width - 76;
    const indicatorY = height - 29;

    context.strokeStyle =
      currentLevel === 3
        ? "rgba(221, 235, 247, .72)"
        : "rgba(232, 244, 238, .58)";

    context.fillStyle = context.strokeStyle;
    context.lineWidth = 1.4;

    context.beginPath();
    context.moveTo(indicatorX - 18, indicatorY);
    context.lineTo(indicatorX + 18, indicatorY);
    context.stroke();

    context.beginPath();
    context.moveTo(indicatorX + 18, indicatorY);
    context.lineTo(indicatorX + 11, indicatorY - 4);
    context.moveTo(indicatorX + 18, indicatorY);
    context.lineTo(indicatorX + 11, indicatorY + 4);
    context.stroke();

    if (currentLevel === 3) {
      context.font = "700 9px sans-serif";
      context.fillStyle = "rgba(231, 241, 248, .8)";
      context.textAlign = "right";
      context.fillText("STORM WIND", width - 24, height - 42);
    }

    context.restore();
  }

  function drawSky() {
    const sky = context.createLinearGradient(
      0, 0, 0, height
    );

    if (currentLevel === 3) {
      sky.addColorStop(0, "#17283d");
      sky.addColorStop(0.28, "#34495e");
      sky.addColorStop(0.62, "#61717d");
      sky.addColorStop(1, "#899399");
    } else if (level.environment === "mountain") {
      sky.addColorStop(0, "#354f6d");
      sky.addColorStop(0.34, "#718ba0");
      sky.addColorStop(0.72, "#b0c0c1");
      sky.addColorStop(1, "#bdc5b8");
    } else {
      sky.addColorStop(0, "#4b9fd2");
      sky.addColorStop(0.34, "#83c2dc");
      sky.addColorStop(0.72, "#c8e1d9");
      sky.addColorStop(1, "#f5e2bd");
    }

    context.fillStyle = sky;
    context.fillRect(0, 0, width, height);

    if (currentLevel === 3) {
      context.fillStyle = "rgba(7, 17, 32, .23)";
      context.fillRect(0, 0, width, height * 0.48);
    } else if (level.environment === "mountain") {
      context.fillStyle = "rgba(75, 92, 111, .11)";
      context.fillRect(0, height * 0.18, width, height * 0.48);
    }

    const atmospherePulse =
      0.018 + Math.sin(ambientTime * 0.18) * 0.006;

    context.fillStyle =
      currentLevel === 3
        ? `rgba(165, 190, 211, ${atmospherePulse * 1.8})`
        : level.environment === "mountain"
          ? `rgba(173, 205, 224, ${atmospherePulse})`
          : `rgba(255, 234, 186, ${atmospherePulse})`;

    context.fillRect(0, 0, width, height);

    if (currentLevel !== 3) {
      const sunX = width * 0.79;
      const sunY = height * 0.24;

      const sunRadius = clamp(
        Math.min(width, height) * 0.065,
        24,
        39
      );

      const glow = context.createRadialGradient(
        sunX,
        sunY,
        sunRadius * 0.35,
        sunX,
        sunY,
        sunRadius * 4.8
      );

      glow.addColorStop(
        0,
        level.environment === "mountain"
          ? "rgba(215, 232, 241, .32)"
          : "rgba(255, 244, 202, .43)"
      );

      glow.addColorStop(
        0.22,
        level.environment === "mountain"
          ? "rgba(194, 215, 230, .17)"
          : "rgba(255, 228, 177, .2)"
      );

      glow.addColorStop(
        0.58,
        level.environment === "mountain"
          ? "rgba(174, 202, 220, .06)"
          : "rgba(255, 220, 174, .07)"
      );

      glow.addColorStop(1, "rgba(255, 220, 174, 0)");

      context.fillStyle = glow;
      context.fillRect(0, 0, width, height);

      const sunPulse =
        1 + Math.sin(ambientTime * 0.45) * 0.018;

      const sun = context.createRadialGradient(
        sunX - sunRadius * 0.25,
        sunY - sunRadius * 0.3,
        sunRadius * 0.08,
        sunX,
        sunY,
        sunRadius * sunPulse
      );

      sun.addColorStop(
        0,
        level.environment === "mountain"
          ? "#f5fbff"
          : "#fffdf1"
      );

      sun.addColorStop(
        0.68,
        level.environment === "mountain"
          ? "#d6e5ec"
          : "#fff2cc"
      );

      sun.addColorStop(
        1,
        level.environment === "mountain"
          ? "rgba(180, 207, 225, .8)"
          : "rgba(255, 224, 172, .9)"
      );

      context.fillStyle = sun;
      context.beginPath();
      context.arc(
        sunX,
        sunY,
        sunRadius * sunPulse,
        0,
        Math.PI * 2
      );
      context.fill();
    }

    const cloudSpan = width + 180;

    for (let i = 0; i < 11; i += 1) {
      const baseX = i * cloudSpan / 11 + 12;

      const speed =
        (5 + (i % 4) * 1.4) *
        (0.7 + weatherWind * 1.25);

      const cloudX =
        (
          (
            baseX +
            ambientTime * speed -
            cameraX * 0.08 +
            70
          ) % cloudSpan +
          cloudSpan
        ) % cloudSpan - 70;

      const cloudY =
        height * (0.105 + (i % 4) * 0.075);

      const scale = 0.62 + (i % 4) * 0.15;

      drawCloud(
        cloudX,
        cloudY,
        scale * (currentLevel === 3 ? 1.35 : 1),
        currentLevel === 3
          ? 0.88
          : level.environment === "mountain"
            ? 0.68 + (i % 3) * 0.08
            : 0.62 + (i % 3) * 0.09
      );
    }
  }

  function drawCloud(x, y, scale, opacity) {
    context.save();

    context.globalAlpha = opacity;
    context.shadowColor = "rgba(255, 252, 235, .3)";
    context.shadowBlur = 12 * scale;

    const cloudGradient = context.createLinearGradient(
      x,
      y - 16 * scale,
      x,
      y + 15 * scale
    );

    if (currentLevel === 3) {
      cloudGradient.addColorStop(0, "#596b7c");
      cloudGradient.addColorStop(0.62, "#3b4c5d");
      cloudGradient.addColorStop(1, "#253748");
    } else if (level.environment === "mountain") {
      cloudGradient.addColorStop(0, "#e5edf0");
      cloudGradient.addColorStop(0.62, "#b9c9d0");
      cloudGradient.addColorStop(1, "#899eaa");
    } else {
      cloudGradient.addColorStop(0, "#fffef5");
      cloudGradient.addColorStop(0.62, "#f5f6eb");
      cloudGradient.addColorStop(1, "#dbe6e1");
    }

    context.fillStyle = cloudGradient;
    context.beginPath();

    context.ellipse(
      x,
      y + 8 * scale,
      37 * scale,
      11 * scale,
      0,
      0,
      Math.PI * 2
    );

    context.ellipse(
      x - 19 * scale,
      y + 4 * scale,
      17 * scale,
      12 * scale,
      0,
      0,
      Math.PI * 2
    );

    context.ellipse(
      x - 5 * scale,
      y - 2 * scale,
      20 * scale,
      17 * scale,
      0,
      0,
      Math.PI * 2
    );

    context.ellipse(
      x + 14 * scale,
      y - 1 * scale,
      18 * scale,
      15 * scale,
      0,
      0,
      Math.PI * 2
    );

    context.ellipse(
      x + 30 * scale,
      y + 5 * scale,
      15 * scale,
      10 * scale,
      0,
      0,
      Math.PI * 2
    );

    context.fill();
    context.restore();
  }

  function drawMountains() {
    if (currentLevel === 3) {
      drawAlpineRidge(
        "#778994",
        height * 0.68,
        height * 0.67,
        0.1,
        1,
        true
      );

      drawAlpineRidge(
        "#536775",
        height * 0.77,
        height * 0.72,
        0.2,
        2,
        true
      );

      drawAlpineRidge(
        "#344957",
        height * 0.84,
        height * 0.58,
        0.34,
        3,
        false
      );

      return;
    }

    if (level.environment === "mountain") {
      drawAlpineRidge(
        "#9eb6c1",
        height * 0.68,
        height * 0.62,
        0.1,
        1,
        true
      );

      drawAlpineRidge(
        "#657f91",
        height * 0.77,
        height * 0.68,
        0.2,
        2,
        true
      );

      drawAlpineRidge(
        "#3b586e",
        height * 0.84,
        height * 0.52,
        0.34,
        3,
        false
      );

      return;
    }

    drawRidge("#a9cad2", height * 0.65, height * 0.42, 0.1, 0.8);
    drawRidge("#829f9f", height * 0.72, height * 0.38, 0.18, 2.3);
    drawRidge("#698c83", height * 0.79, height * 0.28, 0.28, 4.1);
  }

  function drawAlpineRidge(
    color,
    baseline,
    peak,
    parallax,
    seed,
    snow
  ) {
    const offset = cameraX * parallax;
    const segmentWidth = 170;

    const firstSegment =
      Math.floor(offset / segmentWidth) - 1;

    const lastSegment =
      firstSegment +
      Math.ceil(width / segmentWidth) +
      3;

    const snowCaps = [];

    context.fillStyle = color;
    context.beginPath();

    context.moveTo(
      firstSegment * segmentWidth - offset,
      height
    );

    context.lineTo(
      firstSegment * segmentWidth - offset,
      baseline
    );

    for (
      let segment = firstSegment;
      segment <= lastSegment;
      segment += 1
    ) {
      const worldX = segment * segmentWidth;

      const noise =
        Math.abs(
          Math.sin(
            (segment + seed * 31) * 127.1
          ) * 43758.5453
        ) % 1;

      const peakHeight =
        peak * (0.52 + noise * 0.46);

      const peakX =
        worldX + segmentWidth * (0.42 + noise * 0.16);

      const peakY = baseline - peakHeight;
      const screenPeakX = peakX - offset;

      context.lineTo(screenPeakX, peakY);

      context.lineTo(
        worldX + segmentWidth - offset,
        baseline + (noise - 0.5) * 16
      );

      if (snow && peakHeight > peak * 0.72) {
        snowCaps.push({
          x: screenPeakX,
          y: peakY
        });
      }
    }

    context.lineTo(
      lastSegment * segmentWidth - offset,
      height
    );

    context.closePath();
    context.fill();

    context.fillStyle =
      currentLevel === 3
        ? "rgba(211, 224, 228, .68)"
        : "rgba(238, 246, 245, .88)";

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

      const peaks = Math.pow(
        Math.max(
          0,
          Math.sin(worldX * 0.004 + seed)
        ),
        1.7
      );

      const ridges =
        Math.sin(worldX * 0.009 + seed * 2) *
        peak * 0.08;

      const y =
        baseline - peaks * peak * 0.62 + ridges;

      context.lineTo(x, y);
    }

    context.lineTo(width, height);
    context.closePath();
    context.fill();
  }

  function drawHills() {
    if (currentLevel === 3) {
      drawAlpineRidge(
        "#405766",
        height * 0.88,
        height * 0.36,
        0.53,
        5,
        false
      );

      drawAlpineRidge(
        "#293d4b",
        height * 0.93,
        height * 0.25,
        0.72,
        7,
        false
      );

      return;
    }

    if (level.environment === "mountain") {
      drawAlpineRidge(
        "#536e7b",
        height * 0.88,
        height * 0.33,
        0.53,
        5,
        false
      );

      drawAlpineRidge(
        "#384e5b",
        height * 0.93,
        height * 0.22,
        0.72,
        7,
        false
      );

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

      const curve =
        Math.sin(worldX * 0.004 + seed) * amplitude +
        Math.sin(worldX * 0.009 + seed * 1.8) *
          amplitude * 0.26;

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

    const firstTree =
      Math.floor(cameraX * parallax / spacing) - 2;

    const lastTree =
      firstTree + Math.ceil(width / spacing) + 4;

    for (
      let index = firstTree;
      index <= lastTree;
      index += 1
    ) {
      const worldX = index * spacing;
      const screenX = worldX - cameraX * parallax;

      const variation =
        ((index % 5) + 5) % 5;

      const scale =
        0.48 + variation * 0.075;

      const baseY =
        height * 0.885 +
        Math.sin(worldX * 0.009) * height * 0.012;

      drawPine(
        screenX,
        baseY,
        scale,
        variation
      );
    }
  }
    function drawGround() {
    const terrain = context.createLinearGradient(
      0,
      groundY(),
      0,
      height
    );

    if (currentLevel === 3) {
      terrain.addColorStop(0, "#536875");
      terrain.addColorStop(0.24, "#354c5b");
      terrain.addColorStop(1, "#1b303d");
    } else if (level.environment === "mountain") {
      terrain.addColorStop(0, "#65777a");
      terrain.addColorStop(0.24, "#485b64");
      terrain.addColorStop(1, "#293d4b");
    } else {
      terrain.addColorStop(0, "#689353");
      terrain.addColorStop(0.22, "#557e48");
      terrain.addColorStop(1, "#385d42");
    }

    context.fillStyle = terrain;
    context.fillRect(
      0,
      groundY(),
      level.worldWidth,
      height - groundY()
    );

    context.fillStyle =
      currentLevel === 3
        ? "#82939a"
        : level.environment === "mountain"
          ? "#a5b7b2"
          : "#9bbd68";

    context.fillRect(
      0,
      groundY(),
      level.worldWidth,
      5
    );

    if (level.environment === "mountain") {
      context.strokeStyle =
        currentLevel === 3
          ? "rgba(207, 224, 231, .22)"
          : "rgba(215, 230, 225, .18)";

      context.lineWidth = 1;

      for (
        let x = 25;
        x < level.worldWidth;
        x += 71
      ) {
        const offset = Math.sin(x * 0.034) * 7;

        const windSway =
          Math.sin(
            ambientTime * (2.4 + weatherWind) +
            x * 0.02
          ) *
          (2.2 + weatherWind * 5);

        context.beginPath();

        context.moveTo(
          x,
          groundY() + 12 + offset
        );

        context.lineTo(
          x + 14 + windSway,
          groundY() + 19 + offset
        );

        context.lineTo(
          x + 26,
          groundY() + 13 + offset
        );

        context.stroke();
      }
    } else {
      context.fillStyle = "rgba(222, 232, 161, .52)";

      for (
        let x = 14;
        x < level.worldWidth;
        x += 29
      ) {
        const y =
          groundY() +
          13 +
          (Math.sin(x * 12.4) + 1) * 7;

        const sway =
          Math.sin(
            ambientTime * (2.8 + weatherWind) +
            x * 0.035
          ) *
          (2.3 + weatherWind * 3.5);

        context.fillRect(
          x + sway,
          y,
          2 + (x % 3),
          2
        );
      }
    }

    level.pads.forEach((pad) => {
      drawHelipad(
        pad.x,
        getPadSurfaceY(pad),
        pad.label
      );
    });

    if (level.environment === "valley") {
      for (
        let x = 35;
        x < level.worldWidth;
        x += 92
      ) {
        const landmarkNearby =
          level.pads.some(
            (pad) => Math.abs(pad.x - x) < 92
          ) ||
          level.survivorStarts.some(
            (siteX) => Math.abs(siteX - x) < 91
          );

        if (landmarkNearby) continue;

        const variation = Math.floor(x / 92) % 5;

        drawPine(
          x,
          groundY() + 3,
          0.86 + variation * 0.075,
          variation
        );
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

      context.fillStyle =
        currentLevel === 3 ? "#657b85" : "#728b91";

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
    context.ellipse(
      x,
      y + 3,
      43,
      13,
      0,
      0,
      Math.PI * 2
    );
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

    const skidY =
      player.y + HELICOPTER_SKID_OFFSET;

    const altitude = Math.max(
      0,
      groundY() - skidY
    );

    const heightFactor = clamp(
      altitude / 220,
      0,
      1
    );

    const shadowWidth = 44 - heightFactor * 20;
    const shadowHeight = 7 - heightFactor * 3.2;

    const offsetX =
      clamp(player.vx / 230, -1, 1) *
      altitude *
      0.045;

    const opacity = 0.28 - heightFactor * 0.17;

    context.save();

    context.fillStyle =
      `rgba(12, 30, 38, ${Math.max(0.08, opacity)})`;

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
        context.ellipse(
          5,
          obstacle.height / 2 + 5,
          obstacle.width,
          5,
          0,
          0,
          Math.PI * 2
        );
        context.fill();

        context.fillStyle =
          currentLevel === 3 ? "#536976" : "#5f7078";

        context.strokeStyle = "#263b49";
        context.lineWidth = 2;

        context.beginPath();
        context.roundRect(
          -obstacle.width / 2,
          -obstacle.height / 2,
          obstacle.width,
          obstacle.height,
          3
        );
        context.fill();
        context.stroke();

        context.strokeStyle = "#f0b94a";
        context.lineWidth = 4;

        for (
          let y = -obstacle.height / 2 + 8;
          y < obstacle.height / 2;
          y += 20
        ) {
          context.beginPath();
          context.moveTo(-obstacle.width / 2 - 1, y);
          context.lineTo(
            obstacle.width / 2 + 1,
            y - 10
          );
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
        context.roundRect(
          -obstacle.width / 2,
          -obstacle.height / 2,
          obstacle.width,
          obstacle.height,
          4
        );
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
        const distance = Math.abs(
          player.x - (obstacle.x1 + obstacle.x2) / 2
        );

        if (distance < warningDistance) {
          warningDistance = distance;

          warningObstacle = {
            x: (obstacle.x1 + obstacle.x2) / 2,
            y: obstacle.y
          };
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
        context.quadraticCurveTo(
          (obstacle.x1 + obstacle.x2) / 2,
          sagPoint,
          obstacle.x2,
          obstacle.y
        );
        context.stroke();

        context.strokeStyle = "rgba(255, 202, 94, .34)";
        context.lineWidth = 1;

        context.beginPath();
        context.moveTo(obstacle.x1, obstacle.y);
        context.quadraticCurveTo(
          (obstacle.x1 + obstacle.x2) / 2,
          sagPoint,
          obstacle.x2,
          obstacle.y
        );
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
      const pulse =
        0.25 + Math.sin(elapsedTime * 7) * 0.12;

      context.fillStyle =
        `rgba(255, 170, 88, ${pulse})`;

      context.beginPath();
      context.arc(
        warningObstacle.x,
        warningObstacle.y,
        18,
        0,
        Math.PI * 2
      );
      context.fill();

      context.strokeStyle = "rgba(255, 204, 112, .72)";
      context.lineWidth = 1.2;

      context.beginPath();
      context.arc(
        warningObstacle.x,
        warningObstacle.y,
        24,
        0,
        Math.PI * 2
      );
      context.stroke();
    }
  }

  function drawRockObstacles() {
    const heightScale = clamp(
      height / 500,
      0.8,
      1.15
    );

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

      gradient.addColorStop(
        0,
        currentLevel === 3
          ? "#91a2a8"
          : level.environment === "mountain"
            ? "#a5b9c0"
            : "#a9b5a7"
      );

      gradient.addColorStop(
        0.42,
        currentLevel === 3
          ? "#637985"
          : level.environment === "mountain"
            ? "#718b99"
            : "#778982"
      );

      gradient.addColorStop(
        1,
        currentLevel === 3
          ? "#2d4656"
          : level.environment === "mountain"
            ? "#3d586c"
            : "#475e59"
      );

      context.fillStyle = gradient;
      context.strokeStyle =
        currentLevel === 3 ? "#293f4d" : "#334d61";

      context.lineWidth = 2;

      context.beginPath();
      context.moveTo(
        obstacle.x - halfWidth,
        groundY()
      );

      context.lineTo(
        obstacle.x - halfWidth * 0.86,
        top + rockHeight * 0.3
      );

      context.lineTo(
        obstacle.x - halfWidth * 0.34,
        top + rockHeight * 0.11
      );

      context.lineTo(
        obstacle.x + halfWidth * 0.08,
        top + rockHeight * 0.2
      );

      context.lineTo(
        obstacle.x + halfWidth * 0.48,
        top
      );

      context.lineTo(
        obstacle.x + halfWidth * 0.9,
        top + rockHeight * 0.25
      );

      context.lineTo(
        obstacle.x + halfWidth,
        groundY()
      );

      context.closePath();
      context.fill();
      context.stroke();

      context.strokeStyle =
        "rgba(237, 247, 246, .58)";

      context.lineWidth = 1.4;

      context.beginPath();

      context.moveTo(
        obstacle.x - halfWidth * 0.34,
        top + rockHeight * 0.13
      );

      context.lineTo(
        obstacle.x - halfWidth * 0.06,
        top + rockHeight * (0.25 + (index % 2) * 0.06)
      );

      context.lineTo(
        obstacle.x - halfWidth * 0.16,
        top + rockHeight * 0.39
      );

      context.moveTo(
        obstacle.x + halfWidth * 0.5,
        top + rockHeight * 0.05
      );

      context.lineTo(
        obstacle.x + halfWidth * 0.27,
        top + rockHeight * 0.22
      );

      context.stroke();

      if (level.environment === "mountain") {
        context.fillStyle =
          currentLevel === 3
            ? "rgba(205, 222, 228, .68)"
            : "rgba(235, 244, 241, .82)";

        context.beginPath();

        context.moveTo(
          obstacle.x - halfWidth * 0.34,
          top + rockHeight * 0.13
        );

        context.lineTo(
          obstacle.x + halfWidth * 0.08,
          top + rockHeight * 0.2
        );

        context.lineTo(
          obstacle.x + halfWidth * 0.48,
          top
        );

        context.lineTo(
          obstacle.x + halfWidth * 0.2,
          top + rockHeight * 0.15
        );

        context.lineTo(
          obstacle.x - halfWidth * 0.08,
          top + rockHeight * 0.19
        );

        context.closePath();
        context.fill();
      }
    });
  }

  function drawPine(x, y, scale, variation = 0) {
    const shades = [
      "#326b58",
      "#39775a",
      "#2f634f",
      "#43805c",
      "#355f50"
    ];

    const foliage =
      shades[
        ((variation % shades.length) + shades.length) %
          shades.length
      ];

    const heightScale = 62 * scale;

    const crownGradient = context.createLinearGradient(
      x - 24 * scale,
      y - heightScale,
      x + 24 * scale,
      y
    );

    crownGradient.addColorStop(0, "#78a96c");
    crownGradient.addColorStop(0.28, foliage);
    crownGradient.addColorStop(1, "#244e48");

    context.fillStyle = "rgba(35, 67, 45, .2)";
    context.beginPath();
    context.ellipse(
      x + 3 * scale,
      y,
      20 * scale,
      4 * scale,
      0,
      0,
      Math.PI * 2
    );
    context.fill();

    context.fillStyle = "#765c43";
    context.fillRect(
      x - 2 * scale,
      y - 16 * scale,
      4 * scale,
      17 * scale
    );

    context.fillStyle = crownGradient;
    context.beginPath();

    context.moveTo(x, y - heightScale);
    context.lineTo(
      x - 17 * scale,
      y - heightScale * 0.55
    );

    context.lineTo(
      x - 10 * scale,
      y - heightScale * 0.57
    );

    context.lineTo(
      x - 24 * scale,
      y - heightScale * 0.24
    );

    context.lineTo(
      x - 12 * scale,
      y - heightScale * 0.28
    );

    context.lineTo(
      x - 28 * scale,
      y - heightScale * 0.04
    );

    context.lineTo(
      x + 28 * scale,
      y - heightScale * 0.04
    );

    context.lineTo(
      x + 12 * scale,
      y - heightScale * 0.28
    );

    context.lineTo(
      x + 24 * scale,
      y - heightScale * 0.24
    );

    context.lineTo(
      x + 10 * scale,
      y - heightScale * 0.57
    );

    context.lineTo(
      x + 17 * scale,
      y - heightScale * 0.55
    );

    context.closePath();
    context.fill();

    context.strokeStyle = "rgba(171, 209, 127, .46)";
    context.lineWidth = Math.max(1, 1.2 * scale);

    context.beginPath();

    context.moveTo(
      x,
      y - heightScale * 0.84
    );

    context.lineTo(
      x - 9 * scale,
      y - heightScale * 0.59
    );

    context.moveTo(
      x - 1 * scale,
      y - heightScale * 0.48
    );

    context.lineTo(
      x - 15 * scale,
      y - heightScale * 0.26
    );

    context.moveTo(
      x + 2 * scale,
      y - heightScale * 0.32
    );

    context.lineTo(
      x + 16 * scale,
      y - heightScale * 0.12
    );

    context.stroke();
  }
    function drawRescueZone() {
    if (!survivors.length) return;

    survivors.forEach((survivor) => {
      if (survivor.rescued || survivor.rescuing) return;

      const pulse =
        1 + Math.sin(ambientTime * 3 + survivor.x * 0.02) * 0.08;

      context.save();
      context.translate(survivor.x, groundY());

      context.strokeStyle = "rgba(255, 218, 112, .48)";
      context.lineWidth = 1.5;

      context.beginPath();
      context.ellipse(
        0,
        -5,
        RESCUE_RANGE * 0.75 * pulse,
        12 * pulse,
        0,
        0,
        Math.PI * 2
      );
      context.stroke();

      context.restore();
    });
  }

  function drawRescueSites() {
    survivors.forEach((survivor, index) => {
      if (survivor.rescued) return;

      const isBeingRescued = survivor.rescuing;

      const survivorY = isBeingRescued
        ? survivor.liftY
        : groundY() - 4;

      context.save();
      context.translate(survivor.x, survivorY);

      if (isBeingRescued) {
        context.globalAlpha = 0.92;
      }

      // Small emergency marker.
      if (!isBeingRescued) {
        context.fillStyle =
          currentLevel === 3
            ? "rgba(255, 177, 105, .22)"
            : "rgba(255, 220, 112, .2)";

        context.beginPath();
        context.arc(0, -20, 19, 0, Math.PI * 2);
        context.fill();

        context.strokeStyle = "#f5d276";
        context.lineWidth = 1.5;

        context.beginPath();
        context.arc(0, -20, 13, 0, Math.PI * 2);
        context.stroke();
      }

      drawSurvivor(survivor, index);

      if (!isBeingRescued) {
        context.fillStyle = "#fff4d5";
        context.font = "bold 8px Arial, sans-serif";
        context.textAlign = "center";
        context.textBaseline = "bottom";

        context.fillText(
          currentLevel === 1
            ? "HIKER"
            : currentLevel === 2
              ? "CLIMBER"
              : "SURVIVOR",
          0,
          -35
        );
      }

      context.restore();
    });
  }

  function drawSurvivor(survivor, index) {
    const clothingColors =
      currentLevel === 3
        ? ["#e6a35e", "#d9dce2", "#d86d57", "#e5c66c", "#a8c7d5"]
        : currentLevel === 2
          ? ["#e3a25b", "#d76e56", "#e2d06d", "#80a8b5", "#d6e0db"]
          : ["#e5a75d", "#d36d4e", "#e5d06a", "#76a58b", "#d9e0d6"];

    const clothing = clothingColors[index % clothingColors.length];

    context.fillStyle = "rgba(10, 20, 25, .22)";
    context.beginPath();
    context.ellipse(0, 1, 8, 3, 0, 0, Math.PI * 2);
    context.fill();

    // Legs.
    context.strokeStyle = "#293d47";
    context.lineWidth = 3;
    context.lineCap = "round";

    context.beginPath();
    context.moveTo(-3, -8);
    context.lineTo(-4, -1);
    context.moveTo(3, -8);
    context.lineTo(4, -1);
    context.stroke();

    // Body.
    const bodyGradient = context.createLinearGradient(
      -7, -24, 7, -7
    );

    bodyGradient.addColorStop(0, "#fff0ce");
    bodyGradient.addColorStop(0.2, clothing);
    bodyGradient.addColorStop(1, "#715c4b");

    context.fillStyle = bodyGradient;
    context.beginPath();
    context.roundRect(-6, -23, 12, 15, 4);
    context.fill();

    // Arms.
    context.strokeStyle = clothing;
    context.lineWidth = 3.5;

    const armWave =
      Math.sin(ambientTime * 4 + index) * 2.5;

    context.beginPath();
    context.moveTo(-5, -19);
    context.lineTo(-10, -13 + armWave);
    context.moveTo(5, -19);
    context.lineTo(10, -13 - armWave);
    context.stroke();

    // Head.
    context.fillStyle = "#dcae88";
    context.beginPath();
    context.arc(0, -28, 5.5, 0, Math.PI * 2);
    context.fill();

    // Hair or helmet.
    context.fillStyle =
      currentLevel === 2
        ? "#4c5154"
        : currentLevel === 3
          ? "#4c5964"
          : "#57483e";

    context.beginPath();
    context.arc(
      0,
      -30,
      5.7,
      Math.PI,
      Math.PI * 2
    );
    context.fill();

    // Small reflective safety strip.
    context.strokeStyle = "rgba(255, 247, 207, .8)";
    context.lineWidth = 1.2;

    context.beginPath();
    context.moveTo(-3, -17);
    context.lineTo(3, -17);
    context.stroke();
  }

  function drawBirds() {
    birds.forEach((bird, index) => {
      const flap =
        Math.sin(bird.phase * 2.2) * 7;

      const birdY =
        bird.y + Math.sin(bird.phase) * 7;

      context.save();
      context.translate(bird.x, birdY);

      if (bird.speed < 0) {
        context.scale(-1, 1);
      }

      context.fillStyle =
        currentLevel === 3 ? "#263c4c" : "#334b53";

      context.beginPath();
      context.ellipse(0, 0, 9, 3.5, 0, 0, Math.PI * 2);
      context.fill();

      context.strokeStyle =
        currentLevel === 3 ? "#1b2e3b" : "#263c45";

      context.lineWidth = 2.4;
      context.lineCap = "round";

      context.beginPath();
      context.moveTo(-3, 0);
      context.quadraticCurveTo(
        -12,
        -10 - flap,
        -20,
        -4 - flap
      );

      context.moveTo(3, 0);
      context.quadraticCurveTo(
        12,
        -10 - flap,
        20,
        -4 - flap
      );

      context.stroke();

      context.strokeStyle = "rgba(231, 238, 229, .65)";
      context.lineWidth = 0.8;

      context.beginPath();
      context.moveTo(-5, -1);
      context.lineTo(-16, -5 - flap * 0.6);
      context.moveTo(5, -1);
      context.lineTo(16, -5 - flap * 0.6);
      context.stroke();

      context.restore();
    });
  }

  function drawHelicopter() {
    context.save();

    context.translate(player.x, player.y);

    if (player.invulnerable > 0) {
      const blink =
        Math.floor(ambientTime * 15) % 2 === 0;

      if (blink) {
        context.globalAlpha = 0.38;
      }
    }

    context.rotate(player.tilt);

    const bodyGradient = context.createLinearGradient(
      -42,
      -20,
      42,
      19
    );

    if (currentLevel === 3) {
      bodyGradient.addColorStop(0, "#e7e9e5");
      bodyGradient.addColorStop(0.35, "#aebdc0");
      bodyGradient.addColorStop(0.72, "#71868f");
      bodyGradient.addColorStop(1, "#394f5c");
    } else {
      bodyGradient.addColorStop(0, "#fff1bd");
      bodyGradient.addColorStop(0.35, "#d8c16f");
      bodyGradient.addColorStop(0.72, "#879c82");
      bodyGradient.addColorStop(1, "#435e5b");
    }

    // Tail boom.
    context.fillStyle =
      currentLevel === 3 ? "#a9b7ba" : "#b6c4a4";

    context.beginPath();
    context.moveTo(-27, -4);
    context.lineTo(-61, -10);
    context.lineTo(-64, -6);
    context.lineTo(-29, 4);
    context.closePath();
    context.fill();

    // Tail stabilizer.
    context.fillStyle =
      currentLevel === 3 ? "#718894" : "#738d77";

    context.beginPath();
    context.moveTo(-54, -8);
    context.lineTo(-64, -16);
    context.lineTo(-67, -14);
    context.lineTo(-61, -4);
    context.closePath();
    context.fill();

    // Main body.
    context.fillStyle = bodyGradient;
    context.strokeStyle =
      currentLevel === 3 ? "#293e4b" : "#344e4c";

    context.lineWidth = 1.6;

    context.beginPath();
    context.moveTo(-36, 0);
    context.quadraticCurveTo(-34, -15, -15, -18);
    context.lineTo(18, -17);
    context.quadraticCurveTo(40, -13, 43, 0);
    context.quadraticCurveTo(35, 15, 10, 17);
    context.lineTo(-22, 14);
    context.quadraticCurveTo(-38, 12, -36, 0);
    context.closePath();
    context.fill();
    context.stroke();

    // Cockpit glass.
    const glassGradient = context.createLinearGradient(
      8, -15, 37, 9
    );

    glassGradient.addColorStop(0, "#c7e4e9");
    glassGradient.addColorStop(0.42, "#76a9b7");
    glassGradient.addColorStop(1, "#385f72");

    context.fillStyle = glassGradient;

    context.beginPath();
    context.moveTo(10, -14);
    context.lineTo(26, -12);
    context.quadraticCurveTo(38, -9, 39, 0);
    context.lineTo(11, 0);
    context.closePath();
    context.fill();

    context.strokeStyle = "rgba(255,255,255,.62)";
    context.lineWidth = 1;

    context.beginPath();
    context.moveTo(15, -12);
    context.lineTo(23, -2);
    context.stroke();

    // Cabin door.
    context.strokeStyle =
      currentLevel === 3
        ? "rgba(37, 58, 70, .8)"
        : "rgba(52, 76, 68, .75)";

    context.lineWidth = 1.1;

    context.beginPath();
    context.moveTo(-11, -14);
    context.lineTo(-11, 11);
    context.moveTo(5, -14);
    context.lineTo(5, 12);
    context.stroke();

    // Rescue marking.
    context.fillStyle =
      currentLevel === 3 ? "#d95d4c" : "#d95c46";

    context.beginPath();
    context.arc(-19, -2, 4.3, 0, Math.PI * 2);
    context.fill();

    context.fillStyle = "#fff1d1";
    context.font = "bold 5px Arial";
    context.textAlign = "center";
    context.textBaseline = "middle";
    context.fillText("+", -19, -2);

    // Landing skids.
    context.strokeStyle = "#293d47";
    context.lineWidth = 2.5;
    context.lineCap = "round";

    context.beginPath();
    context.moveTo(-24, 14);
    context.lineTo(-19, 22);
    context.lineTo(23, 22);
    context.lineTo(29, 14);
    context.stroke();

    context.beginPath();
    context.moveTo(-17, 16);
    context.lineTo(-17, 21);
    context.moveTo(20, 16);
    context.lineTo(20, 21);
    context.stroke();

    // Rotor mast.
    context.strokeStyle = "#293b44";
    context.lineWidth = 2;

    context.beginPath();
    context.moveTo(-2, -16);
    context.lineTo(-2, -25);
    context.stroke();

    // Main rotor.
    context.save();
    context.translate(-2, -26);
    context.rotate(rotorSpinAngle);

    context.strokeStyle = "#283a42";
    context.lineWidth = 3.2;
    context.lineCap = "round";

    context.beginPath();
    context.moveTo(-51, 0);
    context.lineTo(51, 0);
    context.stroke();

    context.strokeStyle = "rgba(230, 239, 233, .7)";
    context.lineWidth = 1;

    context.beginPath();
    context.moveTo(-48, -1);
    context.lineTo(48, -1);
    context.stroke();

    context.restore();

    // Tail rotor.
    context.save();
    context.translate(-63, -12);
    context.rotate(tailSpinAngle);

    context.strokeStyle = "#283a42";
    context.lineWidth = 2.2;

    context.beginPath();
    context.moveTo(0, -9);
    context.lineTo(0, 9);
    context.moveTo(-9, 0);
    context.lineTo(9, 0);
    context.stroke();

    context.restore();

    // Rescue winch cable.
    if (winch.state !== "idle") {
      context.strokeStyle = "#263d49";
      context.lineWidth = 1.5;

      context.beginPath();
      context.moveTo(0, 10);
      context.lineTo(
        0,
        10 + winch.length
      );
      context.stroke();

      context.fillStyle = "#e5c56d";

      context.beginPath();
      context.arc(
        0,
        10 + winch.length,
        2.8,
        0,
        Math.PI * 2
      );
      context.fill();
    }

    context.restore();

    if (
      winch.state === "lifting" &&
      winch.target
    ) {
      context.save();

      context.translate(
        winch.target.x,
        winch.target.liftY
      );

      drawSurvivor(
        winch.target,
        survivors.indexOf(winch.target)
      );

      context.restore();
    }
  }

  function drawRescueParticles() {
    rescueParticles.forEach((particle) => {
      const alpha = clamp(
        particle.life / particle.maxLife,
        0,
        1
      );

      context.save();
      context.globalAlpha = alpha;
      context.fillStyle = particle.color;

      context.beginPath();
      context.arc(
        particle.x,
        particle.y,
        2.2 * alpha + 0.4,
        0,
        Math.PI * 2
      );
      context.fill();

      context.restore();
    });
  }

  function drawCrashEffects() {
    crashEffects.forEach((effect) => {
      const progress =
        1 - effect.life / effect.maxLife;

      const radius = 12 + progress * 42;

      context.save();
      context.globalAlpha = 1 - progress;

      context.strokeStyle = "#ffb34f";
      context.lineWidth = 4 * (1 - progress);

      context.beginPath();
      context.arc(
        effect.x,
        effect.y,
        radius,
        0,
        Math.PI * 2
      );
      context.stroke();

      context.strokeStyle = "#f45b45";
      context.lineWidth = 2;

      context.beginPath();
      context.arc(
        effect.x,
        effect.y,
        radius * 0.62,
        0,
        Math.PI * 2
      );
      context.stroke();

      context.restore();
    });
  }

  function drawScorePopups() {
    scorePopups.forEach((popup) => {
      const alpha = clamp(
        popup.life / popup.maxLife,
        0,
        1
      );

      context.save();

      context.globalAlpha = alpha;
      context.textAlign = "center";
      context.font = "bold 11px Arial, sans-serif";

      context.fillStyle = popup.isPositive
        ? "#fff1a8"
        : "#ff9c83";

      context.shadowColor = "rgba(13, 28, 35, .8)";
      context.shadowBlur = 4;

      context.fillText(
        popup.text,
        popup.x,
        popup.y
      );

      context.restore();
    });
  }

  function drawRescueNotification() {
    if (rescueNotification.time <= 0) return;

    const alpha = clamp(
      rescueNotification.time / 0.35,
      0,
      1
    );

    const text = rescueNotification.text;

    context.save();

    context.globalAlpha = alpha;

    context.font = "bold 11px Arial, sans-serif";
    context.textAlign = "center";
    context.textBaseline = "middle";

    const textWidth = context.measureText(text).width;
    const boxWidth = Math.min(
      width - 40,
      textWidth + 36
    );

    const x = width / 2;
    const y = height * 0.18;

    context.fillStyle =
      rescueNotification.tone === "danger"
        ? "rgba(116, 42, 39, .9)"
        : rescueNotification.tone === "success"
          ? "rgba(29, 82, 66, .9)"
          : "rgba(30, 54, 68, .88)";

    context.beginPath();
    context.roundRect(
      x - boxWidth / 2,
      y - 16,
      boxWidth,
      32,
      8
    );
    context.fill();

    context.strokeStyle =
      rescueNotification.tone === "danger"
        ? "rgba(255, 160, 130, .65)"
        : "rgba(238, 231, 194, .48)";

    context.lineWidth = 1;

    context.stroke();

    context.fillStyle = "#fff7df";
    context.fillText(text, x, y + 0.5);

    context.restore();
  }
    function drawMissionProgress() {
    const total = survivors.length;
    const rescued = survivors.filter(
      (survivor) => survivor.rescued
    ).length;

    const remaining = total - rescued;

    context.save();

    const panelWidth = 174;
    const panelHeight = 54;
    const x = 14;
    const y = 14;

    context.fillStyle = "rgba(14, 30, 39, .78)";
    context.beginPath();
    context.roundRect(
      x,
      y,
      panelWidth,
      panelHeight,
      9
    );
    context.fill();

    context.strokeStyle = "rgba(224, 231, 214, .25)";
    context.lineWidth = 1;
    context.stroke();

    context.textAlign = "left";
    context.textBaseline = "middle";

    context.fillStyle = "#f4e8c9";
    context.font = "bold 10px Arial";
    context.fillText("RESCUE PROGRESS", x + 11, y + 13);

    context.fillStyle = "#ffffff";
    context.font = "bold 15px Arial";
    context.fillText(
      `${rescued} / ${total}`,
      x + 11,
      y + 34
    );

    const barX = x + 67;
    const barY = y + 29;
    const barWidth = 94;

    context.fillStyle = "rgba(255,255,255,.16)";
    context.beginPath();
    context.roundRect(barX, barY, barWidth, 7, 4);
    context.fill();

    context.fillStyle = "#80c6a1";
    context.beginPath();
    context.roundRect(
      barX,
      barY,
      barWidth * (total ? rescued / total : 0),
      7,
      4
    );
    context.fill();

    context.fillStyle = "#d5e1d7";
    context.font = "9px Arial";
    context.fillText(
      `${remaining} remaining`,
      barX,
      y + 43
    );

    context.restore();
  }

  function drawFlightStatus() {
    context.save();

    const panelWidth = 145;
    const panelHeight = 66;
    const x = width - panelWidth - 14;
    const y = 14;

    context.fillStyle = "rgba(14, 30, 39, .78)";
    context.beginPath();
    context.roundRect(
      x,
      y,
      panelWidth,
      panelHeight,
      9
    );
    context.fill();

    context.strokeStyle = "rgba(224, 231, 214, .25)";
    context.lineWidth = 1;
    context.stroke();

    context.textAlign = "left";
    context.textBaseline = "middle";

    context.fillStyle = "#f4e8c9";
    context.font = "bold 9px Arial";
    context.fillText("AIRCRAFT STATUS", x + 10, y + 13);

    let status = "IN FLIGHT";
    let statusColor = "#8ed5ad";

    if (player.flightMode === "landed") {
      status = "LANDED";
      statusColor = "#a8e6a4";
    } else if (player.flightMode === "landing") {
      status = "LANDING";
      statusColor = "#f4d27b";
    } else if (player.flightMode === "takeoff") {
      status = "TAKEOFF";
      statusColor = "#a8d7ef";
    } else if (player.flightMode === "crashed") {
      status = "DAMAGED";
      statusColor = "#ff927d";
    }

    context.fillStyle = statusColor;
    context.font = "bold 13px Arial";
    context.fillText(status, x + 10, y + 32);

    const speed = Math.round(
      Math.sqrt(
        player.vx * player.vx +
        player.vy * player.vy
      )
    );

    context.fillStyle = "#d4dedb";
    context.font = "9px Arial";
    context.fillText(
      `SPEED  ${speed} km/h`,
      x + 10,
      y + 51
    );

    context.restore();
  }

  function drawLevelLabel() {
    context.save();

    const label =
      currentLevel === 1
        ? "LEVEL 1  ·  TRAINING RESCUE"
        : currentLevel === 2
          ? "LEVEL 2  ·  MOUNTAIN RESCUE"
          : "LEVEL 3  ·  STORM FRONT RESCUE";

    context.font = "bold 10px Arial";
    context.textAlign = "center";
    context.textBaseline = "middle";

    const labelWidth =
      context.measureText(label).width + 26;

    const x = width / 2;
    const y = 25;

    context.fillStyle = "rgba(15, 31, 39, .72)";
    context.beginPath();
    context.roundRect(
      x - labelWidth / 2,
      y - 11,
      labelWidth,
      22,
      7
    );
    context.fill();

    context.fillStyle =
      currentLevel === 3 ? "#ffd29d" : "#f1e8cb";

    context.fillText(label, x, y);

    context.restore();
  }

  function drawWindIndicator() {
    if (currentLevel !== 3) return;

    context.save();

    const x = width / 2;
    const y = 54;

    context.textAlign = "center";
    context.textBaseline = "middle";

    context.fillStyle = "rgba(17, 33, 45, .72)";
    context.beginPath();
    context.roundRect(x - 68, y - 11, 136, 22, 6);
    context.fill();

    context.fillStyle = "#f3c9a3";
    context.font = "bold 9px Arial";

    context.fillText(
      "STORM WIND  ·  STRONG",
      x,
      y
    );

    context.restore();
  }

  function drawLandingGuidance() {
    if (
      player.flightMode === "landed" ||
      player.flightMode === "crashed"
    ) {
      return;
    }

    const basePad = level.pads.find(
      (pad) => pad.id === "BASE"
    );

    if (!basePad) return;

    const distance = Math.round(
      Math.abs(basePad.x - player.x)
    );

    if (distance < 100) return;

    context.save();

    context.fillStyle = "rgba(16, 32, 40, .68)";
    context.beginPath();
    context.roundRect(
      width / 2 - 91,
      height - 43,
      182,
      27,
      7
    );
    context.fill();

    context.fillStyle = "#f3e5bd";
    context.font = "bold 10px Arial";
    context.textAlign = "center";
    context.textBaseline = "middle";

    context.fillText(
      `BASE LANDING ZONE  ·  ${distance} m`,
      width / 2,
      height - 29
    );

    context.restore();
  }

  function drawGameOverlay() {
    drawMissionProgress();
    drawFlightStatus();
    drawLevelLabel();
    drawWindIndicator();
    drawLandingGuidance();
  }
    function completeMission() {
    if (gameState !== "playing") return;

    const totalSurvivors = survivors.length;
    const rescuedCount = survivors.filter(
      (survivor) => survivor.rescued
    ).length;

    if (rescuedCount !== totalSurvivors) {
      showNotification(
        "Rescue every survivor before returning to BASE.",
        "warning"
      );
      return;
    }

    if (player.flightMode !== "landed") {
      showNotification(
        "Land the helicopter safely at BASE.",
        "warning"
      );
      return;
    }

    gameState = "won";

    const landingBonus = Math.max(
      0,
      Math.round(500 - Math.abs(player.vx) * 10)
    );

    const timeBonus = Math.max(
      0,
      Math.round(timeRemaining * 5)
    );

    score += landingBonus + timeBonus;

    winScore = score;
    winSurvivors = rescuedCount;
    winLanding = true;

    recordLevelCompletion(currentLevel, score);

    if (currentLevel === 1) {
      showWinScreen(
        "LEVEL 1 COMPLETE",
        "All survivors rescued. Helicopter safely landed."
      );
    } else if (currentLevel === 2) {
      showWinScreen(
        "LEVEL 2 COMPLETE",
        "Mountain rescue successful. Aircraft safely returned."
      );
    } else {
      showWinScreen(
        "ALL LEVELS COMPLETE",
        "Storm rescue successful. Every survivor is safe."
      );
    }
  }

  function recordLevelCompletion(levelNumber, finalScore) {
    const key = `helicopter-rescue-level-${levelNumber}`;

    try {
      const previous = Number(
        localStorage.getItem(key) || 0
      );

      if (finalScore > previous) {
        localStorage.setItem(key, String(finalScore));
      }

      const completed = JSON.parse(
        localStorage.getItem("helicopter-rescue-completed") ||
        "[]"
      );

      if (!completed.includes(levelNumber)) {
        completed.push(levelNumber);
      }

      localStorage.setItem(
        "helicopter-rescue-completed",
        JSON.stringify(completed)
      );
    } catch (error) {
      console.warn("Progress could not be saved.", error);
    }

    checkAchievements();
  }

  function showWinScreen(title, message) {
    const winTitle = document.getElementById("win-title");
    const winMessage = document.getElementById("win-message");
    const winScoreElement = document.getElementById("win-score");
    const winSurvivorsElement =
      document.getElementById("win-survivors");

    if (winTitle) winTitle.textContent = title;
    if (winMessage) winMessage.textContent = message;

    if (winScoreElement) {
      winScoreElement.textContent = String(winScore);
    }

    if (winSurvivorsElement) {
      winSurvivorsElement.textContent =
        `${winSurvivors} / ${survivors.length}`;
    }

    const nextButton =
      document.getElementById("next-level-button");

    if (nextButton) {
      if (currentLevel >= 3) {
        nextButton.hidden = true;
        nextButton.textContent = "ALL LEVELS COMPLETED";
      } else {
        nextButton.hidden = false;
        nextButton.textContent =
          `PLAY LEVEL ${currentLevel + 1}`;
      }
    }

    const winScreen =
      document.getElementById("win-screen");

    if (winScreen) {
      winScreen.hidden = false;
      winScreen.classList.add("active");
    }
  }

  function selectLevel(levelNumber) {
    if (![1, 2, 3].includes(levelNumber)) return;

    currentLevel = levelNumber;
    level = LEVELS[currentLevel];

    resetGame();
    hideAllScreens();
    startGame();
  }

  function goToNextLevel() {
    if (currentLevel >= 3) {
      showNotification(
        "Congratulations! You completed every level.",
        "success"
      );
      return;
    }

    selectLevel(currentLevel + 1);
  }

  function hideAllScreens() {
    [
      "start-screen",
      "pause-screen",
      "game-over-screen",
      "win-screen",
      "instructions-screen"
    ].forEach((id) => {
      const element = document.getElementById(id);

      if (element) {
        element.hidden = true;
        element.classList.remove("active");
      }
    });
  }

  function resetGame() {
    score = 0;
    timeRemaining = level.timeLimit;
    gameState = "ready";

    player = createPlayer(false);

    survivors = level.survivors.map((survivor) => ({
      ...survivor,
      rescued: false,
      rescuing: false,
      liftY: groundY() - 4
    }));

    obstacles = createObstacleCourse();
    birds = createBirds();

    rescueParticles = [];
    crashEffects = [];
    scorePopups = [];

    winScore = 0;
    winSurvivors = 0;
    winLanding = false;

    rotorSpinAngle = 0;
    tailSpinAngle = 0;

    cameraX = 0;
    ambientTime = 0;

    winch.state = "idle";
    winch.length = 0;
    winch.target = null;

    updateHud();
    render();
  }

  function startGame() {
    if (gameState === "playing") return;

    gameState = "playing";
    lastFrameTime = performance.now();

    hideAllScreens();

    if (animationFrameId) {
      cancelAnimationFrame(animationFrameId);
    }

    animationFrameId = requestAnimationFrame(gameLoop);
  }

  function pauseGame() {
    if (gameState !== "playing") return;

    gameState = "paused";

    const pauseScreen =
      document.getElementById("pause-screen");

    if (pauseScreen) {
      pauseScreen.hidden = false;
      pauseScreen.classList.add("active");
    }
  }

  function resumeGame() {
    if (gameState !== "paused") return;

    gameState = "playing";
    lastFrameTime = performance.now();

    const pauseScreen =
      document.getElementById("pause-screen");

    if (pauseScreen) {
      pauseScreen.hidden = true;
      pauseScreen.classList.remove("active");
    }

    animationFrameId = requestAnimationFrame(gameLoop);
  }

  function endGame(reason) {
    if (
      gameState === "gameover" ||
      gameState === "won"
    ) {
      return;
    }

    gameState = "gameover";

    const title =
      document.getElementById("game-over-title");

    const message =
      document.getElementById("game-over-message");

    if (title) {
      title.textContent = "MISSION FAILED";
    }

    if (message) {
      message.textContent =
        reason || "The rescue mission could not be completed.";
    }

    const finalScore =
      document.getElementById("final-score");

    if (finalScore) {
      finalScore.textContent = String(score);
    }

    const gameOverScreen =
      document.getElementById("game-over-screen");

    if (gameOverScreen) {
      gameOverScreen.hidden = false;
      gameOverScreen.classList.add("active");
    }
  }
    function updateHud() {
    const scoreElement = document.getElementById("score");
    const timerElement = document.getElementById("timer");
    const rescuedElement = document.getElementById("rescued-count");
    const levelElement = document.getElementById("level-number");
    const healthElement = document.getElementById("health");

    const rescuedCount = survivors.filter(
      (survivor) => survivor.rescued
    ).length;

    if (scoreElement) {
      scoreElement.textContent = String(score);
    }

    if (timerElement) {
      const minutes = Math.floor(timeRemaining / 60);
      const seconds = Math.floor(timeRemaining % 60);

      timerElement.textContent =
        `${minutes}:${String(seconds).padStart(2, "0")}`;
    }

    if (rescuedElement) {
      rescuedElement.textContent =
        `${rescuedCount}/${survivors.length}`;
    }

    if (levelElement) {
      levelElement.textContent = String(currentLevel);
    }

    if (healthElement) {
      healthElement.textContent =
        `${Math.max(0, Math.round(player.health ?? 100))}%`;
    }

    const progressElement =
      document.getElementById("rescue-progress");

    if (progressElement) {
      progressElement.style.width =
        `${survivors.length
          ? rescuedCount / survivors.length * 100
          : 0}%`;
    }
  }

  function checkAchievements() {
    const completed = getCompletedLevels();

    if (completed.includes(1)) {
      unlockAchievement("first-rescue");
    }

    if (completed.includes(2)) {
      unlockAchievement("mountain-rescuer");
    }

    if (completed.includes(3)) {
      unlockAchievement("storm-responder");
    }

    if ([1, 2, 3].every((number) =>
      completed.includes(number)
    )) {
      unlockAchievement("master-rescuer");
    }
  }

  function getCompletedLevels() {
    try {
      return JSON.parse(
        localStorage.getItem("helicopter-rescue-completed") ||
        "[]"
      );
    } catch (error) {
      return [];
    }
  }

  function unlockAchievement(achievementId) {
    try {
      const storageKey = "helicopter-rescue-achievements";

      const unlocked = JSON.parse(
        localStorage.getItem(storageKey) || "[]"
      );

      if (unlocked.includes(achievementId)) return;

      unlocked.push(achievementId);

      localStorage.setItem(
        storageKey,
        JSON.stringify(unlocked)
      );

      showNotification(
        `ACHIEVEMENT UNLOCKED: ${achievementId.replaceAll("-", " ").toUpperCase()}`,
        "success"
      );
    } catch (error) {
      console.warn("Achievement could not be saved.", error);
    }
  }

  function showNotification(message, tone = "info") {
    rescueNotification.text = message;
    rescueNotification.message = message;
    rescueNotification.text = message;
    rescueNotification.time = 2.8;
    rescueNotification.tone = tone;

    const notificationElement =
      document.getElementById("notification");

    if (notificationElement) {
      notificationElement.textContent = message;
      notificationElement.className = `notification ${tone}`;
      notificationElement.hidden = false;
    }
  }

  function hideNotification() {
    const notificationElement =
      document.getElementById("notification");

    if (notificationElement) {
      notificationElement.hidden = true;
    }
  }

  function handleKeyDown(event) {
    const key = event.key.toLowerCase();

    if (
      ["arrowup", "arrowdown", "arrowleft", "arrowright", " "]
        .includes(key)
    ) {
      event.preventDefault();
    }

    if (key === "escape" || key === "p") {
      if (gameState === "playing") {
        pauseGame();
      } else if (gameState === "paused") {
        resumeGame();
      }

      return;
    }

    if (gameState !== "playing") return;

    keys[key] = true;
  }

  function handleKeyUp(event) {
    keys[event.key.toLowerCase()] = false;
  }

  function bindButton(id, callback) {
    const element = document.getElementById(id);

    if (!element) return;

    element.addEventListener("click", (event) => {
      event.preventDefault();
      callback();
    });
  }

  function bindControls() {
    bindButton("start-button", startGame);
    bindButton("restart-button", () => selectLevel(currentLevel));
    bindButton("pause-button", pauseGame);
    bindButton("resume-button", resumeGame);
    bindButton("next-level-button", goToNextLevel);

    bindButton("instructions-button", () => {
      const screen =
        document.getElementById("instructions-screen");

      if (screen) {
        screen.hidden = false;
        screen.classList.add("active");
      }
    });

    bindButton("close-instructions", hideAllScreens);

    const levelOneButton =
      document.getElementById("select-level-one");

    const levelTwoButton =
      document.getElementById("select-level-two");

    if (levelOneButton) {
      levelOneButton.addEventListener("click", () => {
        selectLevel(1);
      });
    }

    if (levelTwoButton) {
      levelTwoButton.addEventListener("click", () => {
        selectLevel(2);
      });
    }

    if (!document.getElementById("select-level-three") &&
        levelTwoButton) {
      const levelThreeButton =
        levelTwoButton.cloneNode(false);

      levelThreeButton.id = "select-level-three";
      levelThreeButton.textContent =
        "LEVEL 3 · STORM FRONT RESCUE";

      levelThreeButton.setAttribute(
        "aria-label",
        "Select Level 3 Storm Front Rescue"
      );

      levelTwoButton.insertAdjacentElement(
        "afterend",
        levelThreeButton
      );

      levelThreeButton.addEventListener("click", () => {
        selectLevel(3);
      });
    }

    window.addEventListener("keydown", handleKeyDown);
    window.addEventListener("keyup", handleKeyUp);
  }

  function bindTouchControls() {
    const controls = {
      "control-up": "arrowup",
      "control-down": "arrowdown",
      "control-left": "arrowleft",
      "control-right": "arrowright",
      "control-rescue": "e"
    };

    Object.entries(controls).forEach(([id, key]) => {
      const element = document.getElementById(id);

      if (!element) return;

      const press = (event) => {
        event.preventDefault();
        keys[key] = true;
      };

      const release = (event) => {
        event.preventDefault();
        keys[key] = false;
      };

      element.addEventListener("pointerdown", press);
      element.addEventListener("pointerup", release);
      element.addEventListener("pointerleave", release);
      element.addEventListener("pointercancel", release);
    });
  }
    function initializeGame() {
    if (!canvas) {
      console.error("Game canvas element not found.");
      return;
    }

    resizeCanvas();

    window.addEventListener("resize", resizeCanvas);

    bindControls();
    bindTouchControls();

    level = LEVELS[currentLevel];

    resetGame();

    hideAllScreens();

    const startScreen =
      document.getElementById("start-screen");

    if (startScreen) {
      startScreen.hidden = false;
      startScreen.classList.add("active");
    }

    if (typeof ResizeObserver !== "undefined") {
      const observer = new ResizeObserver(() => {
        resizeCanvas();
      });

      observer.observe(canvas);
    }

    console.log(
      "Helicopter Rescue initialized successfully."
    );
    console.log("Available levels:", Object.keys(LEVELS));
  }

  if (document.readyState === "loading") {
    document.addEventListener(
      "DOMContentLoaded",
      initializeGame,
      { once: true }
    );
  } else {
    initializeGame();
  }

})();