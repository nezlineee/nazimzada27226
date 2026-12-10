const journeyGame = document.querySelector(".journey-game");

if (journeyGame) {
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const gravity = 1180;
  const heldKeys = new Set();
  const progressLabel = document.querySelector("#journey-progress-label");
  const progressTrack = document.querySelector("#journey-progress-track");
  const progressFill = document.querySelector("#journey-progress-fill");
  const progressHint = document.querySelector("#journey-progress-hint");
  const celebration = document.querySelector("#journey-celebration");
  const fireworks = document.querySelector(".journey-fireworks");
  const characterDialog = document.querySelector("#journey-character-dialog");
  const characterError = document.querySelector("#journey-character-error");
  const characterConfirm = document.querySelector("#journey-character-confirm");

  const characters = {
    pippa: { body: "#e9a6c3", light: "#f9dbe8", belly: "#fff1f4", outfit: "#bba5db", outfitStyle: "skirt", accessory: "#ffe8a4", accessoryType: "star", ear: "long" },
    sol: { body: "#efd27e", light: "#fff0bd", belly: "#fff8e9", outfit: "#f3b4c9", outfitStyle: "trousers", accessory: "#e9a6c3", accessoryType: "flower", ear: "round" },
    mint: { body: "#a9d8c8", light: "#d9f1e8", belly: "#f5fff8", outfit: "#f1b3ca", outfitStyle: "skirt", accessory: "#86bfa7", accessoryType: "leaf", ear: "point" },
    mallow: { body: "#e8d9c7", light: "#fff3df", belly: "#fffaf0", outfit: "#a8d7c8", outfitStyle: "trousers", accessory: "#f4d7b8", accessoryType: "cloud", ear: "flop" },
    lumi: { body: "#c5addd", light: "#eadcf5", belly: "#fff8ff", outfit: "#fff0c1", outfitStyle: "skirt", accessory: "#9b7bb8", accessoryType: "moon", ear: "long" },
    berry: { body: "#e9a1ae", light: "#f9d6d9", belly: "#fff1ec", outfit: "#f2d27e", outfitStyle: "trousers", accessory: "#b77eae", accessoryType: "berry", ear: "point" }
  };
  const outfits = {
    "character-look": null,
    "pink-skirt": { style: "skirt", color: "#f2a6c4" },
    "blue-trousers": { style: "trousers", color: "#92c5e8" },
    "yellow-skirt": { style: "skirt", color: "#efd276" },
    "lavender-trousers": { style: "trousers", color: "#bea0dc" }
  };
  let selectedCharacter = "pippa";
  let selectedOutfit = "character-look";

  const levels = [
    {
      name: "The Beginning",
      hint: "Jump between village rooftops, avoid the crystals, and find all 3 stars.",
      collectibleName: "stars",
      theme: {
        sky: ["#f8dce8", "#ecc5da", "#c5a5d0"],
        farHill: "#d4a2bb",
        nearHill: "#ad7f9f",
        ground: "#996b8d",
        platform: "#c791b0",
        building: "#dfadc4",
        roof: "#956187",
        window: "#fff0bc",
        accent: "#ffe6a6",
        hazard: "#85647e",
        hazardLight: "#d9adc3"
      },
      platforms: [
        { x: 0, y: 0.84, width: 1 },
        { x: 0.12, y: 0.68, width: 0.21 },
        { x: 0.4, y: 0.54, width: 0.19 },
        { x: 0.72, y: 0.66, width: 0.17 },
        { x: 0.47, y: 0.28, width: 0.16 },
        { x: 0.82, y: 0.48, width: 0.13 }
      ],
      items: [
        { x: 0.26, platform: 1, type: "star" },
        { x: 0.55, platform: 4, type: "star" },
        { x: 0.88, platform: 5, type: "star" }
      ],
      obstacles: [
        { x: 0.37, platform: 0, width: 0.065, height: 0.085, kind: "thorn" },
        { x: 0.49, platform: 2, width: 0.06, height: 0.075, kind: "crystal" }
      ]
    },
    {
      name: "School Journey",
      hint: "Climb the academy ledges, dodge book piles, and find all 4 books.",
      collectibleName: "books",
      theme: {
        sky: ["#f8e0e9", "#d9c5e5", "#b8a5d0"],
        farHill: "#c5a4c9",
        nearHill: "#9b7fa8",
        ground: "#826b91",
        platform: "#b28eb9",
        building: "#e5c4db",
        roof: "#8a668e",
        window: "#fff0bd",
        accent: "#f8dfa2",
        hazard: "#735f81",
        hazardLight: "#cdb4d9"
      },
      platforms: [
        { x: 0, y: 0.84, width: 1 },
        { x: 0.1, y: 0.68, width: 0.17 },
        { x: 0.36, y: 0.53, width: 0.16 },
        { x: 0.59, y: 0.66, width: 0.15 },
        { x: 0.79, y: 0.49, width: 0.16 },
        { x: 0.48, y: 0.28, width: 0.14 },
        { x: 0.17, y: 0.48, width: 0.12 }
      ],
      items: [
        { x: 0.2, platform: 1, type: "book" },
        { x: 0.23, platform: 6, type: "book" },
        { x: 0.55, platform: 5, type: "book" },
        { x: 0.87, platform: 4, type: "book" }
      ],
      obstacles: [
        { x: 0.31, platform: 0, width: 0.075, height: 0.09, kind: "books" },
        { x: 0.68, platform: 3, width: 0.065, height: 0.08, kind: "books" }
      ]
    },
    {
      name: "The Next Destination",
      hint: "Explore the university's high ledges, avoid the gears, and find all 3 keepsakes.",
      collectibleName: "keepsakes",
      theme: {
        sky: ["#f8dce9", "#e7c2df", "#b5a2cf"],
        farHill: "#c59cc0",
        nearHill: "#92789e",
        ground: "#775f86",
        platform: "#b18bb2",
        building: "#edc9dc",
        roof: "#865f8b",
        window: "#fff0b5",
        accent: "#ffe4a0",
        hazard: "#6f557d",
        hazardLight: "#caa7d1"
      },
      platforms: [
        { x: 0, y: 0.84, width: 1 },
        { x: 0.1, y: 0.69, width: 0.18 },
        { x: 0.36, y: 0.54, width: 0.17 },
        { x: 0.64, y: 0.68, width: 0.17 },
        { x: 0.81, y: 0.49, width: 0.14 },
        { x: 0.47, y: 0.28, width: 0.14 },
        { x: 0.12, y: 0.48, width: 0.13 }
      ],
      items: [
        { x: 0.19, platform: 6, type: "book" },
        { x: 0.55, platform: 5, type: "cap" },
        { x: 0.88, platform: 4, type: "star" }
      ],
      obstacles: [
        { x: 0.32, platform: 0, width: 0.07, height: 0.095, kind: "gear" },
        { x: 0.73, platform: 3, width: 0.065, height: 0.085, kind: "gear" }
      ]
    }
  ];

  const stages = levels.map((level, index) => {
    const canvas = document.querySelector(`#journey-canvas-${index + 1}`);
    return {
      ...level,
      canvas,
      context: canvas ? canvas.getContext("2d") : null,
      card: document.querySelector(`[data-journey-level="${index}"]`),
      count: document.querySelectorAll("[data-collectible-count]")[index],
      collected: new Set(),
      width: 0,
      height: 0,
      pixelRatio: 1
    };
  });

  const player = {
    x: 0,
    y: 0,
    width: 23,
    height: 37,
    vx: 0,
    vy: 0,
    grounded: false,
    facing: 1,
    walk: 0,
    jumpQueued: false
  };

  let activeLevel = 0;
  let unlockedThrough = 0;
  let completedCount = 0;
  let gameStarted = false;
  let previousFrame = 0;
  let transitionTimer = 0;

  function setProgress() {
    const displayLevel = Math.min(activeLevel + 1, levels.length);
    progressLabel.textContent = `Level ${displayLevel}/3`;
    progressTrack.setAttribute("aria-valuenow", String(displayLevel));
    progressFill.style.width = `${(displayLevel / levels.length) * 100}%`;
    progressHint.textContent = completedCount === levels.length
      ? "All three chapters complete. The adventure continues..."
      : levels[activeLevel].hint;
  }

  function updateLevelStates() {
    stages.forEach((stage, index) => {
      const locked = index > unlockedThrough;
      const complete = stage.collected.size === stage.items.length && completedCount > index;
      const isActive = index === activeLevel;
      const start = stage.card.querySelector("[data-journey-start]");
      const lock = stage.card.querySelector("[data-journey-lock]");
      const result = stage.card.querySelector("[data-journey-result]");
      const status = stage.card.querySelector("[data-journey-status]");

      stage.card.dataset.locked = String(locked);
      stage.card.classList.toggle("is-locked", locked);
      stage.card.classList.toggle("is-complete", complete);
      stage.card.classList.toggle("is-current", isActive && !complete);
      stage.card.setAttribute("aria-disabled", String(locked));
      stage.canvas.tabIndex = locked || !isActive || complete ? -1 : 0;
      lock.hidden = !locked;
      start.hidden = locked || complete || (isActive && gameStarted);
      result.hidden = !complete;
      status.textContent = complete ? "COMPLETE" : locked ? "LOCKED" : isActive && gameStarted ? "IN PROGRESS" : "READY";

      stage.card.querySelectorAll("[data-journey-control]").forEach((button) => {
        button.disabled = locked || complete || !isActive || !gameStarted;
      });

      stage.count.textContent = `${stage.collected.size}/${stage.items.length} ${stage.collectibleName}`;
    });
  }

  function placePlayerAtStart() {
    const stage = stages[activeLevel];
    if (!stage.width || !stage.height) return;
    const ground = stage.platforms[0];
    player.width = Math.max(20, Math.min(31, stage.width * 0.035));
    player.height = player.width * (37 / 23);
    player.x = stage.width * 0.08;
    player.y = ground.y * stage.height - player.height;
    player.vx = 0;
    player.vy = 0;
    player.grounded = true;
    player.facing = 1;
    player.walk = 0;
    player.jumpQueued = false;
  }

  function resizeStages() {
    stages.forEach((stage) => {
      if (!stage.canvas || !stage.context) return;
      const bounds = stage.canvas.getBoundingClientRect();
      if (!bounds.width || !bounds.height) return;
      stage.width = bounds.width;
      stage.height = bounds.height;
      stage.pixelRatio = Math.min(window.devicePixelRatio || 1, 1.75);
      stage.canvas.width = Math.round(stage.width * stage.pixelRatio);
      stage.canvas.height = Math.round(stage.height * stage.pixelRatio);
      stage.context.setTransform(stage.pixelRatio, 0, 0, stage.pixelRatio, 0, 0);
      drawStage(stage, 0, false);
    });
    placePlayerAtStart();
    drawStage(stages[activeLevel], 0, true);
  }

  function roundedRect(context, x, y, width, height, radius) {
    const r = Math.min(radius, width / 2, height / 2);
    context.beginPath();
    context.moveTo(x + r, y);
    context.lineTo(x + width - r, y);
    context.quadraticCurveTo(x + width, y, x + width, y + r);
    context.lineTo(x + width, y + height - r);
    context.quadraticCurveTo(x + width, y + height, x + width - r, y + height);
    context.lineTo(x + r, y + height);
    context.quadraticCurveTo(x, y + height, x, y + height - r);
    context.lineTo(x, y + r);
    context.quadraticCurveTo(x, y, x + r, y);
    context.closePath();
  }

  function drawCloud(context, x, y, scale, alpha) {
    context.save();
    context.globalAlpha = alpha;
    context.fillStyle = "rgba(255, 249, 253, 0.82)";
    context.beginPath();
    context.ellipse(x, y, 34 * scale, 10 * scale, 0, 0, Math.PI * 2);
    context.ellipse(x - 15 * scale, y - 5 * scale, 15 * scale, 12 * scale, 0, 0, Math.PI * 2);
    context.ellipse(x + 2 * scale, y - 10 * scale, 19 * scale, 17 * scale, 0, 0, Math.PI * 2);
    context.ellipse(x + 20 * scale, y - 4 * scale, 15 * scale, 12 * scale, 0, 0, Math.PI * 2);
    context.fill();
    context.restore();
  }

  function drawTower(context, x, base, towerWidth, towerHeight, palette) {
    const top = base - towerHeight;
    roundedRect(context, x, top + 13, towerWidth, towerHeight - 13, 4);
    context.fillStyle = palette.building;
    context.fill();
    context.fillStyle = "rgba(255, 241, 249, 0.44)";
    context.fillRect(x + 4, top + 16, 3, towerHeight - 22);
    context.beginPath();
    context.moveTo(x - 5, top + 15);
    context.lineTo(x + towerWidth / 2, top - 8);
    context.lineTo(x + towerWidth + 5, top + 15);
    context.closePath();
    context.fillStyle = palette.roof;
    context.fill();
    context.fillStyle = palette.window;
    context.beginPath();
    context.arc(x + towerWidth / 2, top + towerHeight * 0.55, Math.max(3, towerWidth * 0.12), Math.PI, 0);
    context.lineTo(x + towerWidth / 2 + Math.max(3, towerWidth * 0.12), top + towerHeight * 0.55 + 9);
    context.lineTo(x + towerWidth / 2 - Math.max(3, towerWidth * 0.12), top + towerHeight * 0.55 + 9);
    context.closePath();
    context.fill();
  }

  function drawCastle(context, width, base, palette, university) {
    const center = width * (university ? 0.65 : 0.74);
    const bodyWidth = width * (university ? 0.31 : 0.26);
    const bodyHeight = base * (university ? 0.39 : 0.32);
    const bodyX = center - bodyWidth / 2;
    const bodyY = base - bodyHeight;

    context.fillStyle = "rgba(88, 55, 87, 0.14)";
    context.beginPath();
    context.ellipse(center, base + 3, bodyWidth * 0.75, 7, 0, 0, Math.PI * 2);
    context.fill();

    roundedRect(context, bodyX, bodyY, bodyWidth, bodyHeight, 5);
    context.fillStyle = palette.building;
    context.fill();
    context.fillStyle = "rgba(255, 245, 249, 0.3)";
    context.fillRect(bodyX + 7, bodyY + 9, 5, bodyHeight - 14);

    context.beginPath();
    context.moveTo(bodyX - 7, bodyY + 8);
    context.lineTo(center, bodyY - 19);
    context.lineTo(bodyX + bodyWidth + 7, bodyY + 8);
    context.closePath();
    context.fillStyle = palette.roof;
    context.fill();

    const towerWidth = width * (university ? 0.065 : 0.058);
    const towerHeight = bodyHeight * 0.83;
    drawTower(context, bodyX - towerWidth * 0.45, base, towerWidth, towerHeight, palette);
    drawTower(context, bodyX + bodyWidth - towerWidth * 0.55, base, towerWidth, towerHeight * 1.08, palette);
    if (university) {
      drawTower(context, center - towerWidth / 2, base, towerWidth, towerHeight * 1.4, palette);
    }

    context.fillStyle = palette.roof;
    roundedRect(context, center - bodyWidth * 0.09, base - bodyHeight * 0.38, bodyWidth * 0.18, bodyHeight * 0.38, 12);
    context.fill();
    context.fillStyle = palette.window;
    context.beginPath();
    context.arc(center, base - bodyHeight * 0.38, bodyWidth * 0.09, Math.PI, 0);
    context.lineTo(center + bodyWidth * 0.09, base - bodyHeight * 0.2);
    context.lineTo(center - bodyWidth * 0.09, base - bodyHeight * 0.2);
    context.closePath();
    context.fill();

    context.strokeStyle = palette.roof;
    context.lineWidth = 2;
    context.beginPath();
    context.moveTo(center, bodyY - 19);
    context.lineTo(center, bodyY - 39);
    context.stroke();
    context.fillStyle = palette.accent;
    context.beginPath();
    context.moveTo(center, bodyY - 39);
    context.lineTo(center + 17, bodyY - 34);
    context.lineTo(center, bodyY - 29);
    context.closePath();
    context.fill();
  }

  function drawAcademy(context, width, base, palette) {
    const x = width * 0.46;
    const buildingWidth = width * 0.25;
    const buildingHeight = base * 0.31;
    const y = base - buildingHeight;

    roundedRect(context, x, y, buildingWidth, buildingHeight, 5);
    context.fillStyle = palette.building;
    context.fill();
    context.fillStyle = palette.roof;
    context.beginPath();
    context.moveTo(x - 10, y + 6);
    context.lineTo(x + buildingWidth / 2, y - 19);
    context.lineTo(x + buildingWidth + 10, y + 6);
    context.closePath();
    context.fill();

    for (let column = 0; column < 4; column += 1) {
      const windowX = x + 12 + column * (buildingWidth - 24) / 3;
      roundedRect(context, windowX, y + 22, 10, 21, 5);
      context.fillStyle = palette.window;
      context.fill();
    }

    drawTower(context, x + buildingWidth * 0.44, base - buildingHeight, buildingWidth * 0.16, buildingHeight * 1.6, palette);

    for (let book = 0; book < 4; book += 1) {
      const bookX = width * 0.18 + book * 12;
      const bookY = base - 25 - (book % 2) * 5;
      roundedRect(context, bookX, bookY, 8, 24 + (book % 2) * 5, 2);
      context.fillStyle = ["#f7d8aa", "#f0a9c7", "#c7b1df", "#fff1bd"][book];
      context.fill();
      context.fillStyle = "rgba(113, 73, 104, 0.3)";
      context.fillRect(bookX + 2, bookY + 5, 1, 13);
    }
  }

  function drawEnvironment(stage, timestamp) {
    const context = stage.context;
    const width = stage.width;
    const height = stage.height;
    const palette = stage.theme;
    const groundY = height * stage.platforms[0].y;
    const gradient = context.createLinearGradient(0, 0, 0, height);
    gradient.addColorStop(0, palette.sky[0]);
    gradient.addColorStop(0.55, palette.sky[1]);
    gradient.addColorStop(1, palette.sky[2]);
    context.fillStyle = gradient;
    context.fillRect(0, 0, width, height);

    const glow = context.createRadialGradient(width * 0.27, height * 0.25, 2, width * 0.27, height * 0.25, width * 0.42);
    glow.addColorStop(0, "rgba(255, 249, 235, 0.38)");
    glow.addColorStop(1, "rgba(255, 249, 235, 0)");
    context.fillStyle = glow;
    context.fillRect(0, 0, width, height);

    for (let i = 0; i < 13; i += 1) {
      const x = (i * 83 + 31) % width;
      const y = (i * 37 + 23) % Math.max(1, groundY * 0.63);
      const twinkle = 0.5 + Math.sin(timestamp / 460 + i) * 0.2;
      context.globalAlpha = twinkle;
      context.fillStyle = i % 3 === 0 ? palette.accent : "#fff8fc";
      context.beginPath();
      context.arc(x, y, i % 4 === 0 ? 2 : 1.2, 0, Math.PI * 2);
      context.fill();
    }
    context.globalAlpha = 1;

    const drift = (timestamp / 80) % (width + 120);
    drawCloud(context, (drift + 45) % (width + 80) - 40, height * 0.18, 0.8, 0.56);
    drawCloud(context, (width - drift * 0.55 + width + 60) % (width + 120) - 60, height * 0.31, 0.58, 0.38);

    context.fillStyle = palette.farHill;
    context.beginPath();
    context.moveTo(0, groundY - 35);
    context.quadraticCurveTo(width * 0.2, groundY - 105, width * 0.43, groundY - 38);
    context.quadraticCurveTo(width * 0.72, groundY - 115, width, groundY - 42);
    context.lineTo(width, height);
    context.lineTo(0, height);
    context.closePath();
    context.fill();

    context.fillStyle = palette.nearHill;
    context.beginPath();
    context.moveTo(0, groundY - 7);
    context.quadraticCurveTo(width * 0.24, groundY - 55, width * 0.5, groundY - 12);
    context.quadraticCurveTo(width * 0.78, groundY - 74, width, groundY - 10);
    context.lineTo(width, height);
    context.lineTo(0, height);
    context.closePath();
    context.fill();

    if (stage.name === "School Journey") {
      drawAcademy(context, width, groundY, palette);
    } else {
      drawCastle(context, width, groundY, palette, stage.name === "The Next Destination");
    }

    if (stage.name === "The Beginning") {
      for (let flower = 0; flower < 9; flower += 1) {
        const x = width * (0.04 + flower * 0.046);
        const y = groundY - 7 - (flower % 3) * 3;
        context.strokeStyle = "rgba(88, 122, 91, 0.7)";
        context.lineWidth = 1.4;
        context.beginPath();
        context.moveTo(x, y + 7);
        context.lineTo(x, y - 1);
        context.stroke();
        context.fillStyle = flower % 2 ? "#f8d3e2" : "#ffe7ad";
        context.beginPath();
        context.arc(x, y - 3, 3, 0, Math.PI * 2);
        context.fill();
      }
    }

    context.fillStyle = palette.ground;
    context.fillRect(0, groundY, width, height - groundY);
    context.fillStyle = "rgba(255, 230, 245, 0.22)";
    context.fillRect(0, groundY, width, 3);
  }

  function drawPlatforms(stage) {
    const context = stage.context;
    const height = stage.height;
    const width = stage.width;

    stage.platforms.slice(1).forEach((platform) => {
      const x = platform.x * width;
      const y = platform.y * height;
      const platformWidth = platform.width * width;
      roundedRect(context, x, y, platformWidth, 13, 6);
      context.fillStyle = stage.theme.platform;
      context.fill();
      context.fillStyle = "rgba(255, 246, 251, 0.58)";
      roundedRect(context, x + 4, y + 2, Math.max(0, platformWidth - 8), 3, 2);
      context.fill();
      context.fillStyle = "rgba(82, 51, 82, 0.15)";
      context.fillRect(x + 8, y + 13, Math.max(0, platformWidth - 16), 3);
    });
  }

  function drawObstacles(stage) {
    const context = stage.context;

    stage.obstacles.forEach((obstacle) => {
      const platform = stage.platforms[obstacle.platform];
      const x = obstacle.x * stage.width;
      const width = obstacle.width * stage.width;
      const height = obstacle.height * stage.height;
      const base = platform.y * stage.height;
      const top = base - height;

      context.save();
      context.shadowColor = "rgba(77, 51, 82, 0.2)";
      context.shadowBlur = 5;

      if (obstacle.kind === "books") {
        const colors = ["#d987a9", "#c5a5d0", "#e7bb78"];
        for (let book = 0; book < 3; book += 1) {
          const bookWidth = width * (0.78 - book * 0.08);
          const bookHeight = height * 0.3;
          const bookX = x - bookWidth / 2 + (book % 2 ? width * 0.06 : 0);
          const bookY = base - bookHeight * (book + 1);
          roundedRect(context, bookX, bookY, bookWidth, bookHeight - 2, 3);
          context.fillStyle = colors[book];
          context.fill();
          context.fillStyle = "rgba(255, 247, 250, 0.7)";
          context.fillRect(bookX + 4, bookY + 3, 2, Math.max(3, bookHeight - 8));
        }
      } else if (obstacle.kind === "gear") {
        const centerY = top + height * 0.53;
        const radius = Math.min(width * 0.34, height * 0.35);
        context.fillStyle = stage.theme.hazard;
        for (let tooth = 0; tooth < 8; tooth += 1) {
          context.save();
          context.translate(x, centerY);
          context.rotate(tooth * Math.PI / 4);
          roundedRect(context, -width * 0.1, -height * 0.52, width * 0.2, height * 0.22, 2);
          context.fill();
          context.restore();
        }
        context.beginPath();
        context.arc(x, centerY, radius, 0, Math.PI * 2);
        context.fill();
        context.fillStyle = stage.theme.hazardLight;
        context.beginPath();
        context.arc(x, centerY, radius * 0.38, 0, Math.PI * 2);
        context.fill();
      } else if (obstacle.kind === "thorn") {
        context.fillStyle = stage.theme.hazard;
        context.beginPath();
        context.ellipse(x, base - height * 0.18, width * 0.48, height * 0.2, 0, 0, Math.PI * 2);
        context.fill();
        for (let spike = 0; spike < 3; spike += 1) {
          const spikeX = x + (spike - 1) * width * 0.28;
          context.beginPath();
          context.moveTo(spikeX - width * 0.19, base - height * 0.14);
          context.lineTo(spikeX, top + (spike % 2) * height * 0.17);
          context.lineTo(spikeX + width * 0.19, base - height * 0.14);
          context.closePath();
          context.fill();
        }
        context.fillStyle = stage.theme.hazardLight;
        context.beginPath();
        context.arc(x - width * 0.2, base - height * 0.22, Math.max(1.5, width * 0.035), 0, Math.PI * 2);
        context.arc(x + width * 0.22, base - height * 0.2, Math.max(1.5, width * 0.035), 0, Math.PI * 2);
        context.fill();
      } else {
        context.fillStyle = stage.theme.hazard;
        context.beginPath();
        context.moveTo(x - width * 0.48, base);
        context.lineTo(x - width * 0.3, top + height * 0.45);
        context.lineTo(x - width * 0.12, top);
        context.lineTo(x + width * 0.08, top + height * 0.4);
        context.lineTo(x + width * 0.3, top + height * 0.08);
        context.lineTo(x + width * 0.48, base);
        context.closePath();
        context.fill();
        context.fillStyle = stage.theme.hazardLight;
        context.beginPath();
        context.moveTo(x - width * 0.12, top + height * 0.08);
        context.lineTo(x + width * 0.08, top + height * 0.4);
        context.lineTo(x - width * 0.06, base - height * 0.1);
        context.closePath();
        context.fill();
      }

      context.restore();
    });
  }

  function drawStar(context, x, y, radius, rotation, color) {
    context.save();
    context.translate(x, y);
    context.rotate(rotation);
    context.beginPath();
    for (let point = 0; point < 10; point += 1) {
      const angle = point * Math.PI / 5 - Math.PI / 2;
      const distance = point % 2 === 0 ? radius : radius * 0.45;
      const px = Math.cos(angle) * distance;
      const py = Math.sin(angle) * distance;
      if (point === 0) context.moveTo(px, py);
      else context.lineTo(px, py);
    }
    context.closePath();
    context.fillStyle = color;
    context.shadowColor = color;
    context.shadowBlur = 12;
    context.fill();
    context.restore();
  }

  function drawCollectible(stage, item, index, timestamp) {
    const context = stage.context;
    const platform = stage.platforms[item.platform];
    const x = item.x * stage.width;
    const float = Math.sin(timestamp / 370 + index * 1.7) * 4;
    const y = platform.y * stage.height - 22 + float;

    if (item.type === "star") {
      drawStar(context, x, y, 10, timestamp / 1400 + index, stage.theme.accent);
      return;
    }

    context.save();
    context.shadowColor = "rgba(255, 229, 171, 0.8)";
    context.shadowBlur = 11;
    if (item.type === "book") {
      roundedRect(context, x - 9, y - 11, 18, 22, 3);
      context.fillStyle = index % 2 ? "#f5d6a5" : "#efb4cf";
      context.fill();
      context.shadowBlur = 0;
      context.strokeStyle = "rgba(110, 75, 104, 0.55)";
      context.lineWidth = 1;
      context.beginPath();
      context.moveTo(x, y - 9);
      context.lineTo(x, y + 9);
      context.stroke();
      context.fillStyle = "rgba(255, 250, 244, 0.88)";
      context.fillRect(x - 6, y - 6, 4, 1);
      context.fillRect(x + 2, y - 6, 4, 1);
    } else {
      context.beginPath();
      context.moveTo(x - 13, y - 3);
      context.lineTo(x, y - 12);
      context.lineTo(x + 13, y - 3);
      context.lineTo(x, y + 5);
      context.closePath();
      context.fillStyle = "#d5b6eb";
      context.fill();
      context.fillStyle = "#8b668f";
      context.fillRect(x - 8, y + 5, 16, 3);
      context.strokeStyle = "#ffe5a0";
      context.lineWidth = 1.5;
      context.beginPath();
      context.moveTo(x + 10, y - 2);
      context.lineTo(x + 13, y + 8);
      context.stroke();
      context.beginPath();
      context.arc(x + 13, y + 9, 2.4, 0, Math.PI * 2);
      context.fillStyle = "#ffe5a0";
      context.fill();
    }
    context.restore();
  }

  function drawCharacter(context, centerX, topY, width, height, timestamp, characterId, pose) {
    const character = characters[characterId];
    if (!character) return;
    const outfit = outfits[selectedOutfit] || { style: character.outfitStyle, color: character.outfit };

    const scaleX = width / 64;
    const scaleY = height / 82;
    const idleBob = pose.idle ? Math.sin(timestamp / 300) * 1.3 : 0;
    const stride = pose.walk ? Math.sin(pose.walk) * 3.2 : 0;
    const blink = Math.sin(timestamp / 1900 + characterId.length) > 0.985;
    context.save();
    context.translate(centerX, topY + idleBob);
    context.scale(pose.facing * scaleX, scaleY);

    const softFill = (color, light) => {
      const gradient = context.createLinearGradient(-18, 8, 18, 70);
      gradient.addColorStop(0, light);
      gradient.addColorStop(1, color);
      return gradient;
    };

    context.fillStyle = "rgba(78, 50, 77, 0.19)";
    context.beginPath();
    context.ellipse(0, 80 - idleBob, 16, 3.4, 0, 0, Math.PI * 2);
    context.fill();

    [-1, 1].forEach((side) => {
      context.save();
      context.translate(side * 17, 21);
      context.rotate(character.ear === "flop" ? side * 0.5 : side * 0.18);
      context.fillStyle = softFill(character.body, character.light);
      context.beginPath();
      if (character.ear === "point") {
        context.moveTo(0, 9);
        context.quadraticCurveTo(-15, 2, -8, -14);
        context.quadraticCurveTo(-3, -9, 0, -5);
        context.quadraticCurveTo(8, -15, 11, -9);
        context.quadraticCurveTo(17, 5, 0, 9);
      } else {
        context.ellipse(side * -3, 0, character.ear === "round" ? 9 : 8, character.ear === "long" ? 18 : 14, 0, 0, Math.PI * 2);
      }
      context.fill();
      context.fillStyle = character.accessory;
      context.beginPath();
      context.ellipse(side * -3, 1, 3, character.ear === "point" ? 6 : 8, 0, 0, Math.PI * 2);
      context.fill();
      context.restore();
    });

    context.fillStyle = "#80677d";
    roundedRect(context, -10 + stride * 0.35, 69, 8, 10, 4);
    context.fill();
    roundedRect(context, 2 - stride * 0.35, 69, 8, 10, 4);
    context.fill();
    context.fillStyle = softFill(character.body, character.light);
    context.beginPath();
    context.ellipse(0, 58, 12, 14, 0, 0, Math.PI * 2);
    context.fill();
    context.fillStyle = outfit.color;
    if (outfit.style === "skirt") {
      context.beginPath();
      context.moveTo(-10, 57);
      context.lineTo(10, 57);
      context.lineTo(14, 70);
      context.lineTo(-14, 70);
      context.closePath();
      context.fill();
    } else {
      roundedRect(context, -11, 57, 9, 14, 4);
      context.fill();
      roundedRect(context, 2, 57, 9, 14, 4);
      context.fill();
    }
    context.fillStyle = character.belly;
    context.beginPath();
    context.ellipse(0, 61, 7, 9, 0, 0, Math.PI * 2);
    context.fill();

    const pawLift = pose.airborne ? -5 : stride * 0.65;
    context.fillStyle = softFill(character.body, character.light);
    context.beginPath();
    context.ellipse(-14, 51 + pawLift, 6, 8, -0.35, 0, Math.PI * 2);
    context.ellipse(14, 51 - pawLift, 6, 8, 0.35, 0, Math.PI * 2);
    context.fill();

    context.fillStyle = softFill(character.body, character.light);
    context.beginPath();
    context.ellipse(0, 29, 21, 22, 0, 0, Math.PI * 2);
    context.fill();
    context.strokeStyle = "rgba(255,255,255,0.42)";
    context.lineWidth = 1.2;
    context.beginPath();
    context.arc(-1, 29, 17.5, 3.65, 5.2);
    context.stroke();

    context.fillStyle = "rgba(233, 142, 167, 0.42)";
    context.beginPath();
    context.ellipse(-12, 39, 3.5, 2, 0, 0, Math.PI * 2);
    context.ellipse(12, 39, 3.5, 2, 0, 0, Math.PI * 2);
    context.fill();

    [-7, 7].forEach((eyeX) => {
      context.fillStyle = "#fffdfd";
      context.beginPath();
      context.ellipse(eyeX, 31, 5.1, blink ? 0.9 : 7, 0, 0, Math.PI * 2);
      context.fill();
      if (!blink) {
        context.fillStyle = "#493849";
        context.beginPath();
        context.ellipse(eyeX + 0.8, 32, 2.8, 4.3, 0, 0, Math.PI * 2);
        context.fill();
        context.fillStyle = "#ffffff";
        context.beginPath();
        context.arc(eyeX + 1.7, 30, 1.1, 0, Math.PI * 2);
        context.fill();
      }
    });

    context.fillStyle = character.accessory;
    context.beginPath();
    context.ellipse(0, 40, 2.3, 1.6, 0, 0, Math.PI * 2);
    context.fill();
    context.strokeStyle = "#795766";
    context.lineWidth = 1;
    context.beginPath();
    context.arc(0, 43, 2.8, 0.2, 1.2);
    context.stroke();

    context.fillStyle = character.accessory;
    if (character.accessoryType === "star") {
      drawStar(context, 0, 5, 7, timestamp / 2200, character.accessory);
    } else if (character.accessoryType === "flower") {
      for (let petal = 0; petal < 5; petal += 1) {
        const angle = petal * Math.PI * 2 / 5;
        context.beginPath();
        context.arc(-2 + Math.cos(angle) * 4, 7 + Math.sin(angle) * 4, 2.4, 0, Math.PI * 2);
        context.fill();
      }
      context.fillStyle = "#fff1bd";
      context.beginPath();
      context.arc(-2, 7, 2, 0, Math.PI * 2);
      context.fill();
    } else if (character.accessoryType === "leaf") {
      context.save();
      context.translate(0, 8);
      context.rotate(-0.55);
      context.beginPath();
      context.ellipse(0, 0, 5, 8, 0, 0, Math.PI * 2);
      context.fill();
      context.strokeStyle = "rgba(255,255,255,0.8)";
      context.beginPath();
      context.moveTo(0, 6);
      context.lineTo(0, -5);
      context.stroke();
      context.restore();
    } else if (character.accessoryType === "cloud") {
      [-4, 0, 4].forEach((cloudX, index) => {
        context.beginPath();
        context.arc(cloudX, 8 - (index === 1 ? 2 : 0), 3.2, 0, Math.PI * 2);
        context.fill();
      });
    } else if (character.accessoryType === "moon") {
      context.beginPath();
      context.arc(0, 7, 7, -1.2, 1.2);
      context.arc(3.2, 5.2, 5.5, 1.3, -1.2, true);
      context.fill();
    } else {
      context.beginPath();
      context.arc(-3, 7, 4, 0, Math.PI * 2);
      context.arc(3, 7, 4, 0, Math.PI * 2);
      context.fill();
      context.fillStyle = "#fff1bd";
      context.beginPath();
      context.arc(0, 12, 1.8, 0, Math.PI * 2);
      context.fill();
    }

    context.restore();
  }

  function renderCharacterPreviews() {
    document.querySelectorAll("[data-character-preview]").forEach((canvas) => {
      const context = canvas.getContext("2d");
      if (!context) return;
      drawCharacter(context, canvas.width / 2, 7, 74, 95, 0, canvas.dataset.characterPreview, {
        facing: 1,
        idle: true,
        walk: 0,
        airborne: false
      });
    });
  }

  function drawPlayer(stage, timestamp) {
    const context = stage.context;
    const isMoving = Math.abs(player.vx) > 2;
    drawCharacter(context, player.x, player.y, player.height * (64 / 82), player.height, timestamp, selectedCharacter, {
      facing: player.facing,
      idle: player.grounded && !isMoving,
      walk: isMoving ? player.walk : 0,
      airborne: !player.grounded
    });
  }

  function drawStage(stage, timestamp, includePlayer) {
    if (!stage || !stage.context || !stage.width || !stage.height) return;
    stage.context.clearRect(0, 0, stage.width, stage.height);
    drawEnvironment(stage, timestamp);
    drawPlatforms(stage);
    drawObstacles(stage);

    stage.items.forEach((item, index) => {
      if (!stage.collected.has(index)) drawCollectible(stage, item, index, timestamp);
    });

    if (includePlayer && stage === stages[activeLevel]) {
      drawPlayer(stage, timestamp);
    }
  }

  function collectNearbyItems(stage) {
    stage.items.forEach((item, index) => {
      if (stage.collected.has(index)) return;
      const platform = stage.platforms[item.platform];
      const itemX = item.x * stage.width;
      const itemY = platform.y * stage.height - 22;
      const itemHalfWidth = item.type === "cap" ? 14 : item.type === "book" ? 11 : 12;
      const itemHalfHeight = item.type === "book" ? 13 : 12;
      const touchesItem = player.x + player.width / 2 >= itemX - itemHalfWidth
        && player.x - player.width / 2 <= itemX + itemHalfWidth
        && player.y <= itemY + itemHalfHeight + 4
        && player.y + player.height >= itemY - itemHalfHeight - 4;
      if (touchesItem) {
        stage.collected.add(index);
      }
    });

    stage.count.textContent = `${stage.collected.size}/${stage.items.length} ${stage.collectibleName}`;
    if (stage.collected.size === stage.items.length) completeLevel(activeLevel);
  }

  function resolveObstacleCollisions(stage, previousX, previousY) {
    const halfWidth = player.width / 2;
    stage.obstacles.forEach((obstacle) => {
      const platform = stage.platforms[obstacle.platform];
      const obstacleWidth = obstacle.width * stage.width;
      const obstacleHeight = obstacle.height * stage.height;
      const left = obstacle.x * stage.width - obstacleWidth / 2;
      const right = left + obstacleWidth;
      const bottom = platform.y * stage.height;
      const top = bottom - obstacleHeight;
      const overlapsX = player.x + halfWidth > left && player.x - halfWidth < right;
      const overlapsY = player.y + player.height > top && player.y < bottom;
      if (!overlapsX || !overlapsY) return;

      const previousBottom = previousY + player.height;
      if (previousBottom <= top + 3 && player.vy >= 0) {
        player.y = top - player.height;
        player.vy = 0;
        player.grounded = true;
      } else if (previousY >= bottom - 3 && player.vy < 0) {
        player.y = bottom;
        player.vy = 0;
      } else if (previousX + halfWidth <= left) {
        player.x = left - halfWidth;
        player.vx = 0;
      } else if (previousX - halfWidth >= right) {
        player.x = right + halfWidth;
        player.vx = 0;
      } else {
        const pushLeft = player.x + halfWidth - left;
        const pushRight = right - (player.x - halfWidth);
        player.x += pushLeft < pushRight ? -pushLeft : pushRight;
        player.vx = 0;
      }
    });
  }

  function updatePlayer(delta) {
    const stage = stages[activeLevel];
    const left = heldKeys.has("left");
    const right = heldKeys.has("right");
    const direction = (right ? 1 : 0) - (left ? 1 : 0);

    player.vx = direction * Math.max(200, stage.width * 0.42);
    if (direction) {
      player.facing = direction;
      player.walk += delta * 11;
    }

    if (player.jumpQueued && player.grounded) {
      player.vy = -Math.sqrt(2 * gravity * stage.height * 0.42);
      player.grounded = false;
      player.jumpQueued = false;
    }

    const previousX = player.x;
    const previousY = player.y;
    player.vy += gravity * delta;
    const previousBottom = player.y + player.height;
    player.x += player.vx * delta;
    player.y += player.vy * delta;
    player.grounded = false;

    const halfWidth = player.width / 2;
    stage.platforms.forEach((platform) => {
      const platformX = platform.x * stage.width;
      const platformY = platform.y * stage.height;
      const overlaps = player.x + halfWidth > platformX && player.x - halfWidth < platformX + platform.width * stage.width;
      const currentBottom = player.y + player.height;
      if (overlaps && player.vy >= 0 && previousBottom <= platformY + 7 && currentBottom >= platformY) {
        player.y = platformY - player.height;
        player.vy = 0;
        player.grounded = true;
      }
    });

    resolveObstacleCollisions(stage, previousX, previousY);
    player.x = Math.max(player.width / 2, Math.min(stage.width - player.width / 2, player.x));
    if (player.y > stage.height + 45) placePlayerAtStart();
    collectNearbyItems(stage);
  }

  function revealCelebration() {
    celebration.hidden = false;
    stages[2].card.scrollIntoView({ behavior: reducedMotion ? "auto" : "smooth", block: "center" });
  }

  function createCelebrationEffects() {
    fireworks.replaceChildren();
    for (let index = 0; index < 24; index += 1) {
      const confetti = document.createElement("span");
      confetti.className = "journey-confetti";
      confetti.style.setProperty("--confetti-x", `${(index * 47 + 11) % 100}%`);
      confetti.style.setProperty("--confetti-drift", `${(index % 2 ? 1 : -1) * (18 + index % 5 * 9)}px`);
      confetti.style.setProperty("--confetti-delay", `${(index % 8) * -0.31}s`);
      confetti.style.setProperty("--confetti-duration", `${3.2 + index % 4 * 0.45}s`);
      confetti.style.setProperty("--confetti-color", ["#df8eb0", "#b899d2", "#ffe4a0", "#f4bad0"][index % 4]);
      fireworks.append(confetti);
    }

    [[18, 30, "0s"], [78, 38, "0.55s"], [49, 18, "1s"]].forEach(([x, y, delay]) => {
      const burst = document.createElement("span");
      burst.className = "journey-firework-burst";
      burst.style.setProperty("--burst-x", `${x}%`);
      burst.style.setProperty("--burst-y", `${y}%`);
      burst.style.setProperty("--burst-delay", delay);
      fireworks.append(burst);
    });
  }

  function completeLevel(index) {
    if (index !== activeLevel || stages[index].collected.size !== stages[index].items.length) return;

    gameStarted = false;
    heldKeys.clear();
    completedCount = Math.max(completedCount, index + 1);
    if (index < levels.length - 1) {
      unlockedThrough = Math.max(unlockedThrough, index + 1);
      progressHint.textContent = `Level ${index + 2} unlocked. Your next chapter is ready.`;
      window.clearTimeout(transitionTimer);
      transitionTimer = window.setTimeout(() => {
        transitionTimer = 0;
        activateLevel(index + 1, true);
      }, 2800);
    } else {
      createCelebrationEffects();
      celebration.hidden = false;
      revealCelebration();
    }

    updateLevelStates();
    setProgress();
  }

  function activateLevel(index, shouldScroll) {
    if (index > unlockedThrough || index < 0 || index >= levels.length || completedCount > index) return;
    window.clearTimeout(transitionTimer);
    transitionTimer = 0;
    gameStarted = false;
    heldKeys.clear();
    activeLevel = index;
    placePlayerAtStart();
    updateLevelStates();
    setProgress();
    drawStage(stages[activeLevel], 0, true);

    if (shouldScroll) {
      stages[index].card.scrollIntoView({ behavior: reducedMotion ? "auto" : "smooth", block: "center" });
      window.setTimeout(() => stages[index].canvas.focus({ preventScroll: true }), reducedMotion ? 0 : 450);
    }
  }

  function startLevel(index) {
    if (index > unlockedThrough || completedCount > index) return;
    activateLevel(index, false);
    gameStarted = true;
    updateLevelStates();
    stages[index].canvas.focus({ preventScroll: true });
  }

  characterDialog.addEventListener("cancel", (event) => event.preventDefault());
  characterConfirm.addEventListener("click", () => {
    const choice = journeyGame.querySelector('input[name="journey-character"]:checked');
    if (!choice || !Object.prototype.hasOwnProperty.call(characters, choice.value)) {
      characterError.textContent = "Please choose one of the characters to begin.";
      return;
    }

    const outfitChoice = journeyGame.querySelector('input[name="journey-outfit"]:checked');
    if (!outfitChoice || !Object.prototype.hasOwnProperty.call(outfits, outfitChoice.value)) {
      characterError.textContent = "Please choose an outfit for your character.";
      return;
    }

    selectedCharacter = choice.value;
    selectedOutfit = outfitChoice.value;
    characterError.textContent = "";
    characterDialog.close();
    startLevel(0);
  });

  function requestJump() {
    if (gameStarted) player.jumpQueued = true;
  }

  function frame(timestamp) {
    const delta = previousFrame ? Math.min((timestamp - previousFrame) / 1000, 0.032) : 0;
    previousFrame = timestamp;
    if (gameStarted && completedCount <= activeLevel) updatePlayer(delta);
    drawStage(stages[activeLevel], timestamp, true);
    window.requestAnimationFrame(frame);
  }

  stages.forEach((stage, index) => {
    stage.card.querySelector("[data-start-level]").addEventListener("click", () => startLevel(index));
    stage.card.querySelector("[data-continue-level]")?.addEventListener("click", (event) => {
      const next = Number(event.currentTarget.dataset.continueLevel);
      window.clearTimeout(transitionTimer);
      transitionTimer = 0;
      activateLevel(next, true);
    });
  });

  document.querySelector("[data-play-again]").addEventListener("click", () => {
    window.clearTimeout(transitionTimer);
    completedCount = 0;
    unlockedThrough = 0;
    activeLevel = 0;
    gameStarted = false;
    heldKeys.clear();
    stages.forEach((stage) => {
      stage.collected.clear();
      stage.count.textContent = `0/${stage.items.length} ${stage.collectibleName}`;
      stage.card.querySelector("[data-journey-result]").hidden = true;
    });
    celebration.hidden = true;
    fireworks.replaceChildren();
    placePlayerAtStart();
    updateLevelStates();
    setProgress();
    stages.forEach((stage) => drawStage(stage, 0, false));
    drawStage(stages[0], 0, true);
    stages[0].card.scrollIntoView({ behavior: reducedMotion ? "auto" : "smooth", block: "center" });
    window.setTimeout(() => stages[0].canvas.focus({ preventScroll: true }), reducedMotion ? 0 : 450);
  });

  stages.forEach((stage, index) => {
    stage.canvas.addEventListener("pointerdown", () => {
      if (index === activeLevel && !stage.card.dataset.locked) stage.canvas.focus({ preventScroll: true });
    });
  });

  journeyGame.querySelectorAll("[data-journey-control]").forEach((button) => {
    const control = button.dataset.journeyControl;
    const levelIndex = Number(button.dataset.controlLevel);
    const release = () => {
      heldKeys.delete(control);
      button.setAttribute("aria-pressed", "false");
      if (gameStarted) stages[activeLevel].canvas.focus({ preventScroll: true });
    };

    button.addEventListener("pointerdown", (event) => {
      if (levelIndex !== activeLevel || button.disabled || !gameStarted) return;
      event.preventDefault();
      heldKeys.add(control);
      if (control === "jump") requestJump();
      button.setAttribute("aria-pressed", "true");
      button.setPointerCapture(event.pointerId);
    });
    button.addEventListener("pointerup", release);
    button.addEventListener("pointercancel", release);
    button.addEventListener("lostpointercapture", release);
  });

  window.addEventListener("keydown", (event) => {
    if (document.activeElement !== stages[activeLevel].canvas || !gameStarted) return;
    if (event.code === "ArrowLeft" || event.code === "KeyA") heldKeys.add("left");
    if (event.code === "ArrowRight" || event.code === "KeyD") heldKeys.add("right");
    if (event.code === "ArrowUp" || event.code === "KeyW" || event.code === "Space") {
      if (!heldKeys.has("jump")) requestJump();
      heldKeys.add("jump");
    }
    if (["ArrowLeft", "ArrowRight", "ArrowUp", "Space"].includes(event.code)) event.preventDefault();
  });

  window.addEventListener("keyup", (event) => {
    if (event.code === "ArrowLeft" || event.code === "KeyA") heldKeys.delete("left");
    if (event.code === "ArrowRight" || event.code === "KeyD") heldKeys.delete("right");
    if (event.code === "ArrowUp" || event.code === "KeyW" || event.code === "Space") heldKeys.delete("jump");
  });

  window.addEventListener("blur", () => heldKeys.clear());
  window.addEventListener("resize", resizeStages);

  if (stages.some((stage) => !stage.context)) {
    progressHint.textContent = "Your browser could not start the illustrated game. The chapter memories and controls remain available below.";
  }

  resizeStages();
  placePlayerAtStart();
  renderCharacterPreviews();
  updateLevelStates();
  setProgress();
  characterDialog.showModal();
  window.requestAnimationFrame(frame);
}
