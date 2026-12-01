(() => {
  "use strict";

  const canvas = document.querySelector("#game-canvas");
  const context = canvas.getContext("2d");
  const overlay = document.querySelector("#game-overlay");
  const overlayTitle = document.querySelector("#overlay-title");
  const overlayMessage = document.querySelector("#overlay-message");
  const startButton = document.querySelector("#start-button");
  const pauseButton = document.querySelector("#pause-button");
  const rescuedCount = document.querySelector("#rescued-count");
  const livesCount = document.querySelector("#lives-count");
  const progressLabel = document.querySelector("#progress-label");
  const progressBar = document.querySelector("#progress-bar");
  const missionStatus = document.querySelector("#mission-status");

  const WORLD_WIDTH = 2600;
  const GROUND_HEIGHT = 62;
  const SURVIVOR_STARTS = [280, 690, 1115, 1510, 1975];
  const keys = new Set();
  const survivors = SURVIVOR_STARTS.map((x, index) => ({ x, rescued: false, phase: index * 1.7 }));
  const birds = [
    { x: 520, y: 190, speed: 48, phase: 0 },
    { x: 970, y: 145, speed: 62, phase: 2.4 },
    { x: 1390, y: 225, speed: 53, phase: 1.2 },
    { x: 1810, y: 164, speed: 59, phase: 3.6 },
    { x: 2240, y: 205, speed: 44, phase: 0.7 }
  ];

  let width = 800;
  let height = 500;
  let pixelRatio = 1;
  let cameraX = 0;
  let previousTime = 0;
  let elapsedTime = 0;
  let ambientTime = 0;
  let rescued = 0;
  let lives = 3;
  let gameState = "ready";
  let player = createPlayer();
  let winch = { length: 0, active: false, carrying: false };

  function createPlayer() {
    return { x: 110, y: 190, vx: 0, vy: 0, invulnerable: 0, tilt: 0 };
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
    player.y = Math.min(player.y, groundY() - 150);
    render();
  }

  function groundY() {
    return height - GROUND_HEIGHT;
  }

  function setOverlay(title, message, buttonText) {
    overlayTitle.textContent = title;
    overlayMessage.textContent = message;
    startButton.innerHTML = `${buttonText} <span aria-hidden="true">↗</span>`;
    overlay.classList.remove("is-hidden");
  }

  function startGame() {
    if (gameState === "paused") {
      gameState = "playing";
      overlay.classList.add("is-hidden");
      return;
    }
    survivors.forEach((survivor) => { survivor.rescued = false; });
    player = createPlayer();
    winch = { length: 0, active: false, carrying: false };
    cameraX = 0;
    rescued = 0;
    lives = 3;
    elapsedTime = 0;
    updateHud();
    gameState = "playing";
    overlay.classList.add("is-hidden");
  }

  function togglePause() {
    if (gameState === "playing") {
      gameState = "paused";
      setOverlay("flight paused", "Take a breather. Your rescue mission will be right here.", "RESUME FLIGHT");
    } else if (gameState === "paused") {
      startGame();
    }
  }

  function updateHud() {
    rescuedCount.textContent = `${rescued} / ${survivors.length}`;
    livesCount.textContent = `${"♥ ".repeat(lives).trim()}${"♡ ".repeat(3 - lives).trim() ? ` ${"♡ ".repeat(3 - lives).trim()}` : ""}`;
    const progress = Math.round(rescued / survivors.length * 100);
    progressLabel.textContent = `${progress}%`;
    progressBar.style.width = `${progress}%`;
    missionStatus.textContent = rescued === survivors.length
      ? "Everyone is safe. Mission complete!"
      : `${survivors.length - rescued} ${survivors.length - rescued === 1 ? "hiker" : "hikers"} waiting for help`;
  }

  function animationLoop(timestamp) {
    const delta = previousTime ? Math.min((timestamp - previousTime) / 1000, 0.035) : 0;
    previousTime = timestamp;
    ambientTime += delta;
    if (gameState === "playing") {
      elapsedTime += delta;
      update(delta);
    }
    render();
    requestAnimationFrame(animationLoop);
  }

  function update(delta) {
    const horizontal = Number(keys.has("ArrowRight") || keys.has("d")) - Number(keys.has("ArrowLeft") || keys.has("a"));
    const vertical = Number(keys.has("ArrowDown") || keys.has("s")) - Number(keys.has("ArrowUp") || keys.has("w"));
    const acceleration = 660;
    const drag = Math.pow(0.06, delta);
    player.vx = (player.vx + horizontal * acceleration * delta) * drag;
    player.vy = (player.vy + vertical * acceleration * delta) * drag;
    player.vx = clamp(player.vx, -230, 230);
    player.vy = clamp(player.vy, -205, 205);
    player.x = clamp(player.x + player.vx * delta, 62, WORLD_WIDTH - 60);
    player.y = clamp(player.y + player.vy * delta, 72, groundY() - 65);
    player.tilt = clamp(player.vx / 230, -1, 1) * 0.12;
    player.invulnerable = Math.max(0, player.invulnerable - delta);

    const targetCamera = clamp(player.x - width * 0.38, 0, WORLD_WIDTH - width);
    cameraX += (targetCamera - cameraX) * Math.min(delta * 4, 1);
    updateWinch(delta);
    updateBirds(delta);
    checkCollisions();
  }

  function updateWinch(delta) {
    const pressingSpace = keys.has(" ") || keys.has("Space");
    if (pressingSpace && !winch.carrying) {
      winch.active = true;
      winch.length = Math.min(winch.length + 240 * delta, 198);
      const survivor = survivors.find((person) => !person.rescued
        && Math.abs(person.x - player.x) < 34
        && player.y + winch.length >= groundY() - 15);
      if (survivor) {
        survivor.rescued = true;
        rescued += 1;
        winch.carrying = true;
        updateHud();
      }
    } else {
      winch.active = false;
    }

    if (!winch.active || winch.carrying) {
      winch.length = Math.max(0, winch.length - 300 * delta);
      if (winch.length === 0) winch.carrying = false;
    }

    if (rescued === survivors.length) {
      gameState = "won";
      setOverlay("mission complete!", "Every hiker is safe. You are a valley rescue hero.", "FLY AGAIN");
    }
  }

  function updateBirds(delta) {
    birds.forEach((bird) => {
      bird.phase += delta * 4;
      bird.x += Math.sin(elapsedTime * 0.8 + bird.phase) * bird.speed * delta;
    });
  }

  function checkCollisions() {
    if (player.invulnerable > 0) return;
    const bird = birds.find((hazard) => Math.hypot(player.x - hazard.x, player.y - (hazard.y + Math.sin(hazard.phase) * 7)) < 36);
    if (!bird) return;
    lives -= 1;
    updateHud();
    player.invulnerable = 1.7;
    player.vx = player.x < bird.x ? -155 : 155;
    player.vy = -65;
    if (lives === 0) {
      gameState = "lost";
      setOverlay("helicopter down", "The birds got too close. Regroup and try the mission again.", "TRY AGAIN");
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
    drawRescueSites();
    drawBirds();
    drawHelicopter();
    context.restore();
  }

  function drawSky() {
    const sky = context.createLinearGradient(0, 0, 0, height);
    sky.addColorStop(0, "#4b9fd2");
    sky.addColorStop(0.34, "#83c2dc");
    sky.addColorStop(0.72, "#c8e1d9");
    sky.addColorStop(1, "#f5e2bd");
    context.fillStyle = sky;
    context.fillRect(0, 0, width, height);

    const sunX = width * 0.79;
    const sunY = height * 0.24;
    const sunRadius = clamp(Math.min(width, height) * 0.065, 24, 39);
    const glow = context.createRadialGradient(sunX, sunY, sunRadius * 0.35, sunX, sunY, sunRadius * 4.8);
    glow.addColorStop(0, "rgba(255, 244, 202, .43)");
    glow.addColorStop(0.22, "rgba(255, 228, 177, .2)");
    glow.addColorStop(0.58, "rgba(255, 220, 174, .07)");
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
    sun.addColorStop(0, "#fffdf1");
    sun.addColorStop(0.68, "#fff2cc");
    sun.addColorStop(1, "rgba(255, 224, 172, .9)");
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
      const speed = 5 + (i % 4) * 1.4;
      const cloudX = ((baseX + ambientTime * speed - cameraX * 0.08 + 70) % cloudSpan + cloudSpan) % cloudSpan - 70;
      const cloudY = height * (0.105 + (i % 4) * 0.075);
      const scale = 0.62 + (i % 4) * 0.15;
      drawCloud(cloudX, cloudY, scale, 0.62 + (i % 3) * 0.09);
    }
  }

  function drawCloud(x, y, scale, opacity) {
    context.save();
    context.globalAlpha = opacity;
    context.shadowColor = "rgba(255, 252, 235, .3)";
    context.shadowBlur = 12 * scale;
    const cloudGradient = context.createLinearGradient(x, y - 16 * scale, x, y + 15 * scale);
    cloudGradient.addColorStop(0, "#fffef5");
    cloudGradient.addColorStop(0.62, "#f5f6eb");
    cloudGradient.addColorStop(1, "#dbe6e1");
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
    drawRidge("#a9cad2", height * 0.65, height * 0.42, 0.1, 0.8);
    drawRidge("#829f9f", height * 0.72, height * 0.38, 0.18, 2.3);
    drawRidge("#698c83", height * 0.79, height * 0.28, 0.28, 4.1);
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
    const grass = context.createLinearGradient(0, groundY(), 0, height);
    grass.addColorStop(0, "#689353");
    grass.addColorStop(0.22, "#557e48");
    grass.addColorStop(1, "#385d42");
    context.fillStyle = grass;
    context.fillRect(0, groundY(), WORLD_WIDTH, height - groundY());
    context.fillStyle = "#9bbd68";
    context.fillRect(0, groundY(), WORLD_WIDTH, 5);
    context.fillStyle = "rgba(222, 232, 161, .52)";
    for (let x = 14; x < WORLD_WIDTH; x += 29) {
      const y = groundY() + 13 + (Math.sin(x * 12.4) + 1) * 7;
      context.fillRect(x, y, 2 + (x % 3), 2);
    }

    for (let x = 35; x < WORLD_WIDTH; x += 92) {
      const survivorNearby = SURVIVOR_STARTS.some((siteX) => Math.abs(siteX - x) < 91);
      if (survivorNearby) continue;
      const variation = Math.floor(x / 92) % 5;
      drawPine(x, groundY() + 3, 0.86 + variation * 0.075, variation);
    }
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
    survivors.forEach((survivor) => {
      if (survivor.rescued) return;
      const y = groundY();
      drawPine(survivor.x - 57, y - 3, 0.62);
      drawPine(survivor.x + 64, y - 4, 0.83);
      context.fillStyle = "rgba(28, 47, 51, .18)";
      context.beginPath();
      context.ellipse(survivor.x, y - 1, 26, 6, 0, 0, Math.PI * 2);
      context.fill();
      drawPerson(survivor.x, y - 9, survivor.phase);
      if (Math.abs(survivor.x - player.x) < 78) {
        context.fillStyle = "rgba(22, 43, 46, .78)";
        context.beginPath();
        context.roundRect(survivor.x - 47, y - 55, 94, 19, 5);
        context.fill();
        context.fillStyle = "#f4f3d9";
        context.font = "9px Consolas, monospace";
        context.textAlign = "center";
        context.fillText("HOLD SPACE", survivor.x, y - 42);
      }
    });
  }

  function drawPerson(x, y, phase) {
    const wave = Math.sin(elapsedTime * 5 + phase) * 3;
    context.strokeStyle = "#253949";
    context.lineWidth = 3;
    context.lineCap = "round";
    context.beginPath();
    context.moveTo(x, y - 4);
    context.lineTo(x, y + 7);
    context.moveTo(x, y + 1);
    context.lineTo(x - 6, y + 5);
    context.moveTo(x, y + 1);
    context.lineTo(x + 6 + wave, y - 4);
    context.moveTo(x, y + 7);
    context.lineTo(x - 5, y + 13);
    context.moveTo(x, y + 7);
    context.lineTo(x + 5, y + 13);
    context.stroke();
    context.fillStyle = "#f1b668";
    context.beginPath();
    context.arc(x, y - 8, 4, 0, Math.PI * 2);
    context.fill();
    context.fillStyle = "#e97955";
    context.fillRect(x - 3, y - 4, 6, 8);
  }

  function drawBirds() {
    birds.forEach((bird) => {
      const y = bird.y + Math.sin(bird.phase) * 7;
      const x = bird.x;
      context.strokeStyle = "#374856";
      context.lineWidth = 3;
      context.lineCap = "round";
      context.beginPath();
      context.moveTo(x - 12, y);
      context.quadraticCurveTo(x - 4, y - 9 - Math.sin(bird.phase * 2) * 4, x, y);
      context.quadraticCurveTo(x + 5, y - 8 - Math.sin(bird.phase * 2) * 4, x + 13, y + 1);
      context.stroke();
    });
  }

  function drawHelicopter() {
    if (player.invulnerable > 0 && Math.floor(elapsedTime * 12) % 2 === 0) return;
    context.save();
    context.translate(player.x, player.y);
    context.rotate(player.tilt);

    if (winch.length > 1) {
      context.strokeStyle = "rgba(35, 53, 56, .8)";
      context.lineWidth = 2;
      context.beginPath();
      context.moveTo(0, 14);
      context.lineTo(0, 14 + winch.length);
      context.stroke();
      context.fillStyle = "#344b4d";
      context.beginPath();
      context.arc(0, 14 + winch.length, 3, 0, Math.PI * 2);
      context.fill();
    }

    context.fillStyle = "rgba(29, 48, 47, .2)";
    context.beginPath();
    context.ellipse(0, 20, 37, 5, 0, 0, Math.PI * 2);
    context.fill();
    context.fillStyle = "#477565";
    context.beginPath();
    context.ellipse(-1, 0, 26, 12, 0, Math.PI, Math.PI * 2);
    context.lineTo(25, 7);
    context.lineTo(-18, 8);
    context.closePath();
    context.fill();
    context.fillStyle = "#8ee0c3";
    context.beginPath();
    context.ellipse(-3, 4, 15, 8, 0, 0, Math.PI * 2);
    context.fill();
    context.fillStyle = "#a9d8d1";
    context.beginPath();
    context.ellipse(5, 2, 8, 6, 0, 0, Math.PI * 2);
    context.fill();
    context.strokeStyle = "#294e47";
    context.lineWidth = 3;
    context.beginPath();
    context.moveTo(-25, 6);
    context.lineTo(-36, 10);
    context.lineTo(-39, 10);
    context.stroke();

    context.strokeStyle = "#33494b";
    context.lineWidth = 2;
    context.beginPath();
    context.moveTo(-13, 12);
    context.lineTo(-17, 18);
    context.moveTo(14, 12);
    context.lineTo(17, 18);
    context.moveTo(-20, 18);
    context.lineTo(21, 18);
    context.stroke();

    const rotorWobble = Math.sin(elapsedTime * 30) * 2;
    context.strokeStyle = "rgba(34, 54, 53, .85)";
    context.lineWidth = 3;
    context.beginPath();
    context.moveTo(0, -10);
    context.lineTo(0, -16);
    context.moveTo(-40 + rotorWobble, -17);
    context.lineTo(39 + rotorWobble, -17);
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
    if (event.key === "Enter" && gameState !== "playing") startGame();
    keys.add(key);
  });
  window.addEventListener("keyup", (event) => {
    const key = event.key.length === 1 ? event.key.toLowerCase() : event.key;
    keys.delete(key);
  });
  window.addEventListener("blur", () => keys.clear());
  startButton.addEventListener("click", startGame);
  pauseButton.addEventListener("click", togglePause);

  resizeCanvas();
  updateHud();
  requestAnimationFrame(animationLoop);
})();
