const canvas = document.querySelector("#kingdom-canvas");

if (canvas) {
  const context = canvas.getContext("2d");
  const screen = document.querySelector("#game-screen");
  const gameLayout = document.querySelector(".game-layout");
  const popup = document.querySelector("#game-popup");
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const keys = new Set();
  const collectedStars = new Set();
  const starsTotal = 13;
  const gravity = 1200;

  const levels = [
    {
      name: "Welcome Village",
      caption: "A new adventure awaits",
      sky: ["#f9dce6", "#e7b6cf", "#ca9cbd"],
      hill: "#c58aaa",
      platform: "#a86e91",
      item: "#8d5c7c",
      platforms: [{ x: 0, y: 0.84, width: 1 }, { x: 0.08, y: 0.68, width: 0.2 }, { x: 0.4, y: 0.54, width: 0.21 }, { x: 0.72, y: 0.69, width: 0.2 }],
      stars: [{ x: 0.34, y: 0.42 }, { x: 0.92, y: 0.61 }],
      items: [{
        id: "welcome", label: "WELCOME", icon: "⌂", kind: "castle", x: 0.8, base: 0.69,
        title: "Welcome Village",
        description: "Welcome to Nazrin’s Journey! I’m Nazrin Azimzada, a second-year Computer Engineering student at ADA University.",
        link: "about.html", linkText: "Explore About"
      }]
    },
    {
      name: "Education Castle",
      caption: "A castle built on learning",
      sky: ["#f5d9e8", "#dbb9dc", "#b992c1"],
      hill: "#bc8caf",
      platform: "#9c6e9a",
      item: "#835a82",
      platforms: [{ x: 0, y: 0.84, width: 1 }, { x: 0.1, y: 0.7, width: 0.2 }, { x: 0.4, y: 0.55, width: 0.2 }, { x: 0.72, y: 0.69, width: 0.2 }],
      stars: [{ x: 0.34, y: 0.45 }, { x: 0.65, y: 0.42 }, { x: 0.93, y: 0.56 }],
      items: [
        { id: "ada", label: "ADA", icon: "A", kind: "school", x: 0.2, base: 0.7, title: "ADA University", description: "I study Computer Engineering at ADA University as a second-year student.", link: "about.html", linkText: "Read about me" },
        { id: "eapp", label: "EAPP", icon: "E", kind: "program", x: 0.5, base: 0.55, title: "English for Academic Purposes Program", description: "I completed the English for Academic Purposes Program (EAPP)." },
        { id: "dim", label: "DİM", icon: "★", kind: "score", x: 0.8, base: 0.69, title: "DİM entrance examination", description: "My DİM entrance examination score was 658.8/700." }
      ]
    },
    {
      name: "Hobby Garden",
      caption: "A garden of little curiosities",
      sky: ["#f8dce4", "#e8bfd5", "#c99fc2"],
      hill: "#c38cae",
      platform: "#a87598",
      item: "#875c7d",
      platforms: [{ x: 0, y: 0.84, width: 1 }, { x: 0.02, y: 0.71, width: 0.16 }, { x: 0.21, y: 0.59, width: 0.16 }, { x: 0.4, y: 0.47, width: 0.18 }, { x: 0.61, y: 0.59, width: 0.16 }, { x: 0.82, y: 0.71, width: 0.16 }],
      stars: [{ x: 0.2, y: 0.52 }, { x: 0.51, y: 0.38 }, { x: 0.8, y: 0.52 }],
      items: [
        { id: "chess", label: "CHESS", icon: "♞", kind: "hobby", x: 0.1, base: 0.71, title: "Chess", description: "Chess is one of my hobbies." },
        { id: "sudoku", label: "SUDOKU", icon: "▦", kind: "hobby", x: 0.29, base: 0.59, title: "Sudoku", description: "Sudoku is one of my hobbies." },
        { id: "reading", label: "BOOKS", icon: "⌑", kind: "hobby", x: 0.5, base: 0.47, title: "Reading books", description: "Reading books is one of my hobbies." },
        { id: "puzzles", label: "PUZZLES", icon: "◇", kind: "hobby", x: 0.7, base: 0.59, title: "Solving puzzles", description: "Solving puzzles is one of my hobbies." },
        { id: "lego", label: "LEGO", icon: "▧", kind: "hobby", x: 0.9, base: 0.71, title: "Building LEGO models", description: "Building LEGO models is one of my hobbies." }
      ]
    },
    {
      name: "Project Kingdom",
      caption: "Three places where ideas take shape",
      sky: ["#f8dce6", "#e2b9d1", "#c49bbf"],
      hill: "#bd8aae",
      platform: "#9d6f91",
      item: "#83587b",
      platforms: [{ x: 0, y: 0.84, width: 1 }, { x: 0.1, y: 0.69, width: 0.21 }, { x: 0.4, y: 0.54, width: 0.2 }, { x: 0.7, y: 0.69, width: 0.21 }],
      stars: [{ x: 0.34, y: 0.55 }, { x: 0.66, y: 0.55 }, { x: 0.92, y: 0.48 }],
      items: [
        { id: "logic-gates", label: "LOGIC GATES", icon: "⌁", kind: "circuit", x: 0.2, base: 0.69, title: "Logic Gates with Transistors", description: "Construct basic logic gates using transistors and other electronic components.", video: "https://youtu.be/oWGpAU7A4QU?si=RYqSFL_rCcz3eCNz" },
        { id: "hour-of-code", label: "HOUR OF CODE", icon: "</>", kind: "code", x: 0.5, base: 0.54, title: "Hour of Code", description: "Organize an Hour of Code event and teach coding to a community.", video: "https://www.youtube.com/watch?si=7SByUSipqJgASKSp&v=AmBuxjAVLfs&feature=youtu.be" },
        { id: "robotics", label: "ROBOTICS", icon: "▣", kind: "robot", x: 0.8, base: 0.69, title: "Robotics", description: "Program LEGO robots to achieve the defined purpose.", video: "https://youtu.be/N8QrZCqCXjY?si=Vdn9-tR2_pxFjTTo" }
      ]
    },
    {
      name: "Treasure Castle",
      caption: "The final lookout",
      sky: ["#f8d9e3", "#e1b5d0", "#b992c0"],
      hill: "#b586a9",
      platform: "#956789",
      item: "#79536f",
      platforms: [{ x: 0, y: 0.84, width: 1 }, { x: 0.1, y: 0.7, width: 0.2 }, { x: 0.4, y: 0.55, width: 0.2 }, { x: 0.72, y: 0.7, width: 0.2 }],
      stars: [{ x: 0.34, y: 0.5 }, { x: 0.67, y: 0.48 }],
      items: [
        { id: "github", label: "GITHUB", icon: "GH", kind: "social", x: 0.2, base: 0.7, title: "GitHub", description: "Visit my GitHub profile.", url: "https://github.com/nezlineee" },
        { id: "treasure-castle", label: "TREASURE", icon: "✦", kind: "castle", x: 0.5, base: 0.55, title: "Treasure Castle", description: "You reached the final level of Nazrin’s Journey. Thanks for exploring!" },
        { id: "linkedin", label: "LINKEDIN", icon: "in", kind: "social", x: 0.8, base: 0.7, title: "LinkedIn", description: "Visit my LinkedIn profile.", url: "https://www.linkedin.com/in/nazrin-azimzada-8aaa75382" }
      ]
    }
  ];

  if (!context) {
    const instructions = document.querySelector("#game-instructions");
    if (instructions) instructions.textContent = "The game could not start in this browser. Use the level links alongside it to explore the kingdom.";
  } else {
    const levelNumber = document.querySelector("#game-level-number");
    const levelLabel = document.querySelector("#game-level-label");
    const sceneLabel = document.querySelector("#game-scene-label");
    const progressTrack = document.querySelector(".game-progress-track");
    const progressFill = document.querySelector("#game-progress-fill");
    const progressCount = document.querySelector("#game-progress-count");
    const starCount = document.querySelector("#star-count");
    const startOverlay = document.querySelector("#game-start-overlay");
    const popupTitle = document.querySelector("#game-popup-title");
    const popupDescription = document.querySelector("#game-popup-description");
    const popupActions = document.querySelector("#game-popup-actions");
    const player = { x: 0, y: 0, width: 24, height: 39, vx: 0, vy: 0, grounded: false, facing: 1, walk: 0, targetX: null, targetBase: null, jumpQueued: false };
    const starPositions = [[0.08, 0.13], [0.19, 0.27], [0.38, 0.17], [0.59, 0.27], [0.84, 0.14], [0.94, 0.31]];
    let width = 0;
    let height = 0;
    let currentLevel = 0;
    let furthestLevel = -1;
    let gameStarted = false;
    let lastFrame = 0;
    let currentPopupItem = null;

    function updateStarCount() {
      starCount.textContent = `${collectedStars.size} / ${starsTotal}`;
    }

    function updateProgress() {
      const count = furthestLevel + 1;
      const percent = (count / levels.length) * 100;
      progressCount.textContent = `${count} / ${levels.length} levels`;
      progressTrack.setAttribute("aria-valuenow", String(count));
      progressFill.style.width = `${percent}%`;
      if (furthestLevel === levels.length - 1) {
        sceneLabel.textContent = "Treasure Castle reached — journey complete";
      } else {
        sceneLabel.textContent = levels[currentLevel].caption;
      }
    }

    function registerProgress(levelIndex) {
      if (levelIndex > furthestLevel) {
        furthestLevel = levelIndex;
        updateProgress();
      }
    }

    function setLevel(levelIndex, resetPosition) {
      const next = Math.max(0, Math.min(levels.length - 1, levelIndex));
      const changed = next !== currentLevel;
      currentLevel = next;
      screen.dataset.level = String(next);
      levelNumber.textContent = `LEVEL ${next + 1} / ${levels.length}`;
      levelLabel.textContent = levels[next].name;
      sceneLabel.textContent = levels[next].caption;
      registerProgress(next);

      document.querySelectorAll(".game-chapter").forEach((chapter) => {
        chapter.classList.toggle("is-active", Number(chapter.dataset.level) === next);
      });

      if (changed) {
        screen.classList.remove("is-changing");
        void screen.offsetWidth;
        screen.classList.add("is-changing");
        window.setTimeout(() => screen.classList.remove("is-changing"), 480);
        closePopup();
      }

      if (resetPosition && width && height) {
        placePlayerAtStart();
      }
    }

    function platformsForLevel() {
      return levels[currentLevel].platforms.map((platform) => ({
        x: platform.x * width,
        y: platform.y * height,
        width: platform.width * width
      }));
    }

    function placePlayerAtStart() {
      const ground = platformsForLevel()[0];
      player.x = width * 0.08;
      player.y = ground.y - player.height;
      player.vx = 0;
      player.vy = 0;
      player.grounded = true;
      player.targetX = null;
      player.targetBase = null;
      player.jumpQueued = false;
    }

    function resizeCanvas() {
      const rect = canvas.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      width = rect.width;
      height = rect.height;
      const pixelRatio = Math.min(window.devicePixelRatio || 1, 1.75);
      canvas.width = Math.round(width * pixelRatio);
      canvas.height = Math.round(height * pixelRatio);
      context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);
      if (player.y === 0 || player.y + player.height > height) {
        placePlayerAtStart();
      }
    }

    function roundedRect(x, y, w, h, radius) {
      const r = Math.min(radius, w / 2, h / 2);
      context.beginPath();
      context.moveTo(x + r, y);
      context.lineTo(x + w - r, y);
      context.quadraticCurveTo(x + w, y, x + w, y + r);
      context.lineTo(x + w, y + h - r);
      context.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
      context.lineTo(x + r, y + h);
      context.quadraticCurveTo(x, y + h, x, y + h - r);
      context.lineTo(x, y + r);
      context.quadraticCurveTo(x, y, x + r, y);
      context.closePath();
    }

    function drawCloud(x, y, scale, alpha) {
      context.save();
      context.globalAlpha = alpha;
      context.fillStyle = "#fff6fa";
      context.beginPath();
      context.ellipse(x, y, 42 * scale, 12 * scale, 0, 0, Math.PI * 2);
      context.ellipse(x - 21 * scale, y - 6 * scale, 18 * scale, 15 * scale, 0, 0, Math.PI * 2);
      context.ellipse(x + 2 * scale, y - 11 * scale, 23 * scale, 20 * scale, 0, 0, Math.PI * 2);
      context.ellipse(x + 25 * scale, y - 4 * scale, 19 * scale, 15 * scale, 0, 0, Math.PI * 2);
      context.fill();
      context.restore();
    }

    function drawStar(x, y, radius, rotation, color) {
      context.save();
      context.translate(x, y);
      context.rotate(rotation);
      context.beginPath();
      for (let point = 0; point < 10; point += 1) {
        const distance = point % 2 === 0 ? radius : radius * 0.43;
        const angle = -Math.PI / 2 + point * Math.PI / 5;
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

    function drawTower(x, base, towerWidth, towerHeight, color, roofColor) {
      context.save();
      context.fillStyle = "rgba(102, 62, 94, .16)";
      context.beginPath();
      context.ellipse(x, base + 3, towerWidth * 0.85, 6, 0, 0, Math.PI * 2);
      context.fill();
      roundedRect(x - towerWidth / 2, base - towerHeight, towerWidth, towerHeight, 5);
      context.fillStyle = color;
      context.fill();
      context.beginPath();
      context.moveTo(x - towerWidth * 0.65, base - towerHeight + 4);
      context.lineTo(x, base - towerHeight - towerWidth * 0.7);
      context.lineTo(x + towerWidth * 0.65, base - towerHeight + 4);
      context.closePath();
      context.fillStyle = roofColor;
      context.fill();
      context.fillStyle = "#ffe5ba";
      roundedRect(x - 4, base - towerHeight * 0.58, 8, 15, 4);
      context.fill();
      context.restore();
    }

    function drawLandscape(timestamp) {
      const palette = levels[currentLevel];
      const sky = context.createLinearGradient(0, 0, 0, height);
      sky.addColorStop(0, palette.sky[0]);
      sky.addColorStop(0.58, palette.sky[1]);
      sky.addColorStop(1, palette.sky[2]);
      context.fillStyle = sky;
      context.fillRect(0, 0, width, height);

      const glow = context.createRadialGradient(width * 0.72, height * 0.2, 4, width * 0.72, height * 0.2, height * 0.62);
      glow.addColorStop(0, "rgba(255, 246, 249, .78)");
      glow.addColorStop(1, "rgba(255, 245, 249, 0)");
      context.fillStyle = glow;
      context.fillRect(0, 0, width, height * 0.75);

      const moonX = width * 0.8;
      const moonY = height * 0.19;
      context.fillStyle = "rgba(255, 249, 250, .88)";
      context.shadowColor = "rgba(255, 250, 252, .9)";
      context.shadowBlur = 22;
      context.beginPath();
      context.arc(moonX, moonY, Math.max(14, width * 0.026), 0, Math.PI * 2);
      context.fill();
      context.shadowBlur = 0;

      starPositions.forEach((star, index) => {
        const twinkle = reducedMotion ? 0.8 : 0.6 + Math.sin(timestamp / 600 + index * 1.4) * 0.25;
        context.globalAlpha = twinkle;
        drawStar(star[0] * width, star[1] * height, index % 2 ? 2.4 : 3.2, 0, "#fff9fc");
      });
      context.globalAlpha = 1;

      const drift = reducedMotion ? 0 : (timestamp / 55) % (width + 160);
      drawCloud((width * 0.17 + drift) % (width + 100) - 40, height * 0.29, 0.9, 0.57);
      drawCloud((width * 0.69 - drift * 0.52 + width) % (width + 100) - 35, height * 0.41, 0.64, 0.38);

      context.fillStyle = "rgba(204, 151, 185, .54)";
      context.beginPath();
      context.moveTo(0, height * 0.61);
      context.quadraticCurveTo(width * 0.25, height * 0.43, width * 0.49, height * 0.61);
      context.quadraticCurveTo(width * 0.73, height * 0.43, width, height * 0.6);
      context.lineTo(width, height);
      context.lineTo(0, height);
      context.fill();

      context.fillStyle = palette.hill;
      context.beginPath();
      context.moveTo(0, height * 0.73);
      context.quadraticCurveTo(width * 0.23, height * 0.58, width * 0.48, height * 0.75);
      context.quadraticCurveTo(width * 0.74, height * 0.6, width, height * 0.76);
      context.lineTo(width, height);
      context.lineTo(0, height);
      context.fill();

      const scale = Math.min(1, width / 720);
      const skylineBase = height * 0.69;
      const towerColor = currentLevel === 2 ? "#c98bac" : "#b57b9c";
      const roofColor = currentLevel === 2 ? "#875d82" : "#765170";
      drawTower(width * 0.14, skylineBase, 36 * scale + 12, height * 0.18, towerColor, roofColor);
      drawTower(width * 0.48, skylineBase + 4, 48 * scale + 13, height * 0.29, "#b981a0", "#785371");
      drawTower(width * 0.86, skylineBase + 3, 39 * scale + 12, height * 0.2, towerColor, roofColor);

      if (currentLevel === 2) {
        for (let index = 0; index < 7; index += 1) {
          const x = width * (0.08 + index * 0.14);
          const y = height * (0.58 + (index % 2) * 0.07);
          drawFlower(x, y, 0.7);
        }
      }

      const platforms = platformsForLevel();
      const bridge = platforms.filter((platform) => platform.width < width * 0.5);
      context.strokeStyle = "rgba(123, 80, 115, .45)";
      context.lineWidth = Math.max(4, width * 0.008);
      context.setLineDash([6, 5]);
      for (let index = 0; index < bridge.length - 1; index += 1) {
        const start = bridge[index];
        const end = bridge[index + 1];
        context.beginPath();
        context.moveTo(start.x + start.width, start.y + 3);
        context.quadraticCurveTo((start.x + end.x) / 2, Math.max(start.y, end.y) + 22, end.x, end.y + 3);
        context.stroke();
      }
      context.setLineDash([]);

      platforms.forEach((platform, index) => {
        drawPlatform(platform, index === 0, palette);
      });
    }

    function drawFlower(x, y, scale) {
      context.save();
      context.strokeStyle = "rgba(104, 132, 105, .68)";
      context.lineWidth = 2;
      context.beginPath();
      context.moveTo(x, y + 10 * scale);
      context.lineTo(x, y - 4 * scale);
      context.stroke();
      for (let petal = 0; petal < 5; petal += 1) {
        const angle = petal * Math.PI * 2 / 5;
        context.beginPath();
        context.arc(x + Math.cos(angle) * 4 * scale, y - 7 * scale + Math.sin(angle) * 4 * scale, 2.6 * scale, 0, Math.PI * 2);
        context.fillStyle = "#fff2f7";
        context.fill();
      }
      context.restore();
    }

    function drawPlatform(platform, isGround, palette) {
      const thickness = isGround ? 18 : 13;
      context.save();
      context.fillStyle = "rgba(105, 63, 94, .14)";
      context.beginPath();
      context.ellipse(platform.x + platform.width / 2, platform.y + 12, platform.width * 0.52, 9, 0, 0, Math.PI * 2);
      context.fill();
      roundedRect(platform.x, platform.y, platform.width, thickness, 7);
      context.fillStyle = palette.platform;
      context.fill();
      roundedRect(platform.x, platform.y, platform.width, 5, 3);
      context.fillStyle = "#d9b8cb";
      context.fill();
      if (!isGround) {
        context.beginPath();
        context.moveTo(platform.x + 8, platform.y + thickness);
        context.lineTo(platform.x + platform.width - 6, platform.y + thickness);
        context.lineTo(platform.x + platform.width * 0.7, platform.y + thickness + 17);
        context.lineTo(platform.x + platform.width * 0.3, platform.y + thickness + 13);
        context.closePath();
        context.fillStyle = "rgba(124, 77, 111, .55)";
        context.fill();
        for (let flower = 0; flower < Math.max(1, Math.floor(platform.width / 60)); flower += 1) {
          const flowerX = platform.x + 14 + flower * 27;
          if (flowerX < platform.x + platform.width - 8) drawFlower(flowerX, platform.y - 2, 0.55);
        }
      }
      context.restore();
    }

    function drawLandmark(item, timestamp) {
      const x = item.x * width;
      const base = item.base * height;
      const scale = Math.max(0.55, Math.min(1, width / 700));
      const bodyWidth = 52 * scale;
      const buildingHeight = 65 * scale;
      const active = currentPopupItem === item.id;

      context.save();
      context.fillStyle = "rgba(83, 49, 77, .14)";
      context.beginPath();
      context.ellipse(x, base + 3, bodyWidth * 0.8, 5 * scale, 0, 0, Math.PI * 2);
      context.fill();

      if (item.kind === "hobby") {
        context.shadowColor = "rgba(255, 244, 250, .8)";
        context.shadowBlur = 12;
        context.fillStyle = "#fff3f8";
        context.beginPath();
        context.arc(x, base - 34 * scale, 22 * scale, 0, Math.PI * 2);
        context.fill();
        context.shadowBlur = 0;
        context.strokeStyle = "#a76d91";
        context.lineWidth = 2 * scale;
        context.beginPath();
        context.arc(x, base - 34 * scale, 22 * scale, 0, Math.PI * 2);
        context.stroke();
        context.fillStyle = levels[currentLevel].item;
        context.font = `bold ${20 * scale}px Georgia, serif`;
        context.textAlign = "center";
        context.textBaseline = "middle";
        context.fillText(item.icon, x, base - 34 * scale);
        context.fillStyle = "#a26f91";
        roundedRect(x - bodyWidth / 2, base - 10 * scale, bodyWidth, 10 * scale, 5 * scale);
        context.fill();
      } else if (item.kind === "robot") {
        roundedRect(x - bodyWidth / 2, base - buildingHeight * 0.76, bodyWidth, buildingHeight * 0.66, 10 * scale);
        context.fillStyle = "#99709a";
        context.fill();
        context.fillStyle = "#fff4f8";
        context.beginPath();
        context.arc(x - 9 * scale, base - buildingHeight * 0.49, 3.4 * scale, 0, Math.PI * 2);
        context.arc(x + 9 * scale, base - buildingHeight * 0.49, 3.4 * scale, 0, Math.PI * 2);
        context.fill();
        context.strokeStyle = "#815a7e";
        context.lineWidth = 2 * scale;
        context.beginPath();
        context.moveTo(x, base - buildingHeight * 0.77);
        context.lineTo(x, base - buildingHeight * 0.94);
        context.stroke();
        drawStar(x, base - buildingHeight * 0.98, 4 * scale, 0, "#fff2c9");
      } else if (item.kind === "circuit" || item.kind === "code") {
        context.fillStyle = "#a87597";
        roundedRect(x - bodyWidth / 2, base - buildingHeight * 0.7, bodyWidth, buildingHeight * 0.7, 7 * scale);
        context.fill();
        context.beginPath();
        context.moveTo(x - bodyWidth * 0.65, base - buildingHeight * 0.68);
        context.lineTo(x, base - buildingHeight * 1.08);
        context.lineTo(x + bodyWidth * 0.65, base - buildingHeight * 0.68);
        context.closePath();
        context.fillStyle = "#775372";
        context.fill();
        context.fillStyle = "#fff5fa";
        context.font = `bold ${11 * scale}px sans-serif`;
        context.textAlign = "center";
        context.textBaseline = "middle";
        context.fillText(item.kind === "code" ? "</>" : "∧", x, base - buildingHeight * 0.38);
      } else {
        const buildingColor = item.kind === "castle" ? "#a46d90" : "#ad7a9a";
        roundedRect(x - bodyWidth / 2, base - buildingHeight, bodyWidth, buildingHeight, 5 * scale);
        context.fillStyle = buildingColor;
        context.fill();
        context.beginPath();
        context.moveTo(x - bodyWidth * 0.68, base - buildingHeight + 3 * scale);
        context.lineTo(x, base - buildingHeight - bodyWidth * 0.42);
        context.lineTo(x + bodyWidth * 0.68, base - buildingHeight + 3 * scale);
        context.closePath();
        context.fillStyle = "#76516f";
        context.fill();
        if (item.kind === "castle") {
          drawTower(x - bodyWidth * 0.52, base - 3 * scale, bodyWidth * 0.42, buildingHeight * 0.83, "#b57d9c", "#76516f");
          drawTower(x + bodyWidth * 0.52, base - 3 * scale, bodyWidth * 0.42, buildingHeight * 0.83, "#b57d9c", "#76516f");
        }
        context.fillStyle = "#fff0c8";
        roundedRect(x - 4 * scale, base - buildingHeight * 0.56, 8 * scale, 15 * scale, 4 * scale);
        context.fill();
        if (item.kind === "social" || item.kind === "program" || item.kind === "score") {
          context.fillStyle = "#fff7fb";
          context.font = `bold ${10 * scale}px sans-serif`;
          context.textAlign = "center";
          context.textBaseline = "middle";
          context.fillText(item.icon, x, base - buildingHeight * 0.78);
        }
      }

      if (active) {
        context.strokeStyle = "#ffe6b7";
        context.lineWidth = 2;
        context.beginPath();
        context.ellipse(x, base - buildingHeight * 0.36, bodyWidth * 0.86, buildingHeight * 0.7, 0, 0, Math.PI * 2);
        context.stroke();
      }

      const pulse = reducedMotion ? 0.56 : 0.42 + Math.sin(timestamp / 450 + x) * 0.09;
      context.fillStyle = `rgba(255, 246, 250, ${pulse})`;
      roundedRect(x - 40 * scale, base + 7 * scale, 80 * scale, 16 * scale, 8 * scale);
      context.fill();
      context.fillStyle = "#654866";
      context.font = `700 ${Math.max(7, 8 * scale)}px sans-serif`;
      context.textAlign = "center";
      context.textBaseline = "middle";
      context.fillText(item.label, x, base + 15 * scale, 76 * scale);
      context.restore();
    }

    function drawPlayer(timestamp) {
      const bob = player.grounded && Math.abs(player.vx) < 1 ? Math.sin(timestamp / 390) * 1.5 : 0;
      const stride = player.grounded && Math.abs(player.vx) > 3 ? Math.sin(player.walk) * 4 : 0;
      const x = player.x;
      const y = player.y + bob;

      context.save();
      context.fillStyle = "rgba(88, 52, 82, .22)";
      context.beginPath();
      context.ellipse(x, y + player.height + 2, 13, 4, 0, 0, Math.PI * 2);
      context.fill();
      context.translate(x, y);
      context.scale(player.facing, 1);

      context.fillStyle = "#a15c81";
      context.beginPath();
      context.moveTo(-8, 19);
      context.quadraticCurveTo(-20, 28, -10, 38);
      context.lineTo(8, 38);
      context.quadraticCurveTo(18, 26, 8, 19);
      context.closePath();
      context.fill();

      roundedRect(-8, 18, 16, 16, 6);
      context.fillStyle = "#865878";
      context.fill();
      context.strokeStyle = "#4c3953";
      context.lineWidth = 3;
      context.beginPath();
      context.moveTo(-4, 32);
      context.lineTo(-5 + stride, 38);
      context.moveTo(4, 32);
      context.lineTo(5 - stride, 38);
      context.stroke();

      context.fillStyle = "#f4d0c5";
      context.beginPath();
      context.arc(0, 11, 10, 0, Math.PI * 2);
      context.fill();
      context.fillStyle = "#68445f";
      context.beginPath();
      context.arc(-1, 8, 10, Math.PI, Math.PI * 2);
      context.lineTo(9, 11);
      context.quadraticCurveTo(2, 6, -7, 13);
      context.closePath();
      context.fill();
      context.fillStyle = "#523a55";
      context.beginPath();
      context.arc(3, 12, 1.2, 0, Math.PI * 2);
      context.fill();
      context.fillStyle = "#ffe1a6";
      context.beginPath();
      context.moveTo(-5, 1);
      context.lineTo(-2, -5);
      context.lineTo(1, 1);
      context.lineTo(4, -5);
      context.lineTo(7, 1);
      context.closePath();
      context.fill();
      context.restore();
    }

    function currentPlatforms() {
      return platformsForLevel();
    }

    function jumpVelocity() {
      return -Math.sqrt(2 * gravity * height * 0.42);
    }

    function updatePlayer(delta) {
      const moveLeft = keys.has("left");
      const moveRight = keys.has("right");
      let direction = (moveRight ? 1 : 0) - (moveLeft ? 1 : 0);

      if (direction) {
        player.targetX = null;
        player.targetBase = null;
      } else if (player.targetX !== null) {
        const distance = player.targetX - player.x;
        if (Math.abs(distance) < 5) {
          player.targetX = null;
          player.targetBase = null;
        } else {
          direction = Math.sign(distance);
          if (player.grounded && player.targetBase < player.y + player.height - 18) player.jumpQueued = true;
        }
      }

      if (gameStarted) {
        player.vx = direction * 225;
        if (direction) {
          player.facing = direction;
          player.walk += delta * 12;
        }
        if (player.jumpQueued && player.grounded) {
          player.vy = jumpVelocity();
          player.grounded = false;
          player.jumpQueued = false;
        }
        player.vy += gravity * delta;
        const oldBottom = player.y + player.height;
        player.x += player.vx * delta;
        player.y += player.vy * delta;
        player.grounded = false;

        const halfWidth = player.width / 2;
        currentPlatforms().forEach((platform) => {
          const overlaps = player.x + halfWidth > platform.x && player.x - halfWidth < platform.x + platform.width;
          const newBottom = player.y + player.height;
          if (overlaps && player.vy >= 0 && oldBottom <= platform.y + 7 && newBottom >= platform.y) {
            player.y = platform.y - player.height;
            player.vy = 0;
            player.grounded = true;
          }
        });

        player.x = Math.max(14, Math.min(width - 14, player.x));
        if (player.y > height + 45) placePlayerAtStart();
        collectNearbyStars();
      } else {
        player.vx = 0;
      }
    }

    function requestJump() {
      if (!gameStarted) startAdventure(false, false);
      if (player.grounded) {
        player.vy = jumpVelocity();
        player.grounded = false;
        player.jumpQueued = false;
      } else {
        player.jumpQueued = true;
      }
    }

    function collectNearbyStars() {
      const level = levels[currentLevel];
      level.stars.forEach((star, index) => {
        const id = `${currentLevel}-${index}`;
        if (collectedStars.has(id)) return;
        const x = star.x * width;
        const y = star.y * height;
        const playerCenterY = player.y + player.height * 0.5;
        if (Math.hypot(player.x - x, playerCenterY - y) < 25) {
          collectedStars.add(id);
          updateStarCount();
        }
      });
    }

    function draw(timestamp) {
      if (!width || !height) return;
      context.clearRect(0, 0, width, height);
      drawLandscape(timestamp);

      const level = levels[currentLevel];
      level.items.forEach((item) => drawLandmark(item, timestamp));
      level.stars.forEach((star, index) => {
        if (!collectedStars.has(`${currentLevel}-${index}`)) {
          const pulse = reducedMotion ? 0 : Math.sin(timestamp / 350 + index) * 0.08;
          drawStar(star.x * width, star.y * height + pulse * height, 10, timestamp / 1400, "#ffe8a6");
        }
      });
      drawPlayer(timestamp);
    }

    function frame(timestamp) {
      if (!lastFrame) lastFrame = timestamp;
      const delta = Math.min((timestamp - lastFrame) / 1000, 0.032);
      lastFrame = timestamp;
      updatePlayer(delta);
      draw(timestamp);
      window.requestAnimationFrame(frame);
    }

    function findItem(id) {
      for (let levelIndex = 0; levelIndex < levels.length; levelIndex += 1) {
        const item = levels[levelIndex].items.find((entry) => entry.id === id);
        if (item) return { item, levelIndex };
      }
      return null;
    }

    function addPopupLink(href, text) {
      const link = document.createElement("a");
      link.href = href;
      link.target = "_blank";
      link.rel = "noopener noreferrer";
      link.textContent = `${text} ↗`;
      popupActions.append(link);
    }

    function openLocation(item, levelIndex) {
      if (levelIndex !== currentLevel) setLevel(levelIndex, true);
      if (!gameStarted) startAdventure(false, false);
      currentPopupItem = item.id;
      player.targetX = item.x * width;
      player.targetBase = item.base * height;
      popupTitle.textContent = item.title;
      popupDescription.textContent = item.description;
      popupActions.replaceChildren();

      if (item.video) addPopupLink(item.video, "Watch Project");
      if (item.url) addPopupLink(item.url, `Visit ${item.title}`);
      if (item.link) {
        const link = document.createElement("a");
        link.href = item.link;
        link.textContent = `${item.linkText} ↗`;
        popupActions.append(link);
      }

      popup.hidden = false;
    }

    function closePopup() {
      popup.hidden = true;
      currentPopupItem = null;
    }

    function openLocationById(id) {
      const found = findItem(id);
      if (found) openLocation(found.item, found.levelIndex);
    }

    function startAdventure(shouldScroll, focusCanvas = true) {
      gameStarted = true;
      startOverlay.hidden = true;
      if (shouldScroll) {
        document.querySelector("#level-welcome").scrollIntoView({ behavior: reducedMotion ? "auto" : "smooth", block: "center" });
      }
      if (focusCanvas) canvas.focus({ preventScroll: true });
    }

    function returnToStart() {
      collectedStars.clear();
      furthestLevel = -1;
      updateStarCount();
      setLevel(0, true);
      updateProgress();
      startAdventure(true);
    }

    function handleCanvasPointer(event) {
      const rect = canvas.getBoundingClientRect();
      const pointerX = event.clientX - rect.left;
      const pointerY = event.clientY - rect.top;
      const level = levels[currentLevel];
      const scale = Math.max(0.55, Math.min(1, width / 700));
      const hit = level.items.find((item) => {
        const itemX = item.x * width;
        const base = item.base * height;
        return Math.abs(pointerX - itemX) <= 43 * scale && pointerY >= base - 92 * scale && pointerY <= base + 25 * scale;
      });

      if (hit) {
        if (!gameStarted) startAdventure(false, false);
        openLocation(hit, currentLevel);
      } else {
        player.targetX = Math.max(15, Math.min(width - 15, pointerX));
        player.targetBase = pointerY;
        if (!gameStarted) startAdventure(false, false);
      }
    }

    if (screen) {
      screen.addEventListener("pointermove", (event) => {
        if (event.pointerType === "touch") return;
        const rect = canvas.getBoundingClientRect();
        const x = event.clientX - rect.left;
        const y = event.clientY - rect.top;
        const scale = Math.max(0.55, Math.min(1, width / 700));
        const overItem = levels[currentLevel].items.some((item) => Math.abs(x - item.x * width) <= 43 * scale && y >= item.base * height - 92 * scale && y <= item.base * height + 25 * scale);
        canvas.style.cursor = overItem ? "pointer" : "default";
      });
    }

    canvas.addEventListener("pointerdown", handleCanvasPointer);
    document.querySelector("#game-popup-close").addEventListener("click", closePopup);
    document.querySelectorAll("[data-start-game]").forEach((button) => {
      button.addEventListener("click", () => startAdventure(true));
    });
    document.querySelectorAll("[data-world-object]").forEach((button) => {
      button.addEventListener("click", () => openLocationById(button.dataset.worldObject));
    });
    document.querySelectorAll("[data-return-start]").forEach((button) => {
      button.addEventListener("click", returnToStart);
    });

    document.querySelectorAll("[data-game-control]").forEach((button) => {
      const control = button.dataset.gameControl;
      const release = () => {
        keys.delete(control);
        button.setAttribute("aria-pressed", "false");
      };
      button.addEventListener("pointerdown", (event) => {
        event.preventDefault();
        if (!gameStarted) startAdventure(false, false);
        keys.add(control);
        if (control === "jump") requestJump();
        button.setAttribute("aria-pressed", "true");
        button.setPointerCapture(event.pointerId);
      });
      button.addEventListener("pointerup", release);
      button.addEventListener("pointercancel", release);
      button.addEventListener("lostpointercapture", release);
    });

    window.addEventListener("keydown", (event) => {
      const focusWithinGame = gameLayout.contains(document.activeElement);
      if (!focusWithinGame) return;

      if (event.code === "ArrowLeft" || event.code === "KeyA") keys.add("left");
      if (event.code === "ArrowRight" || event.code === "KeyD") keys.add("right");
      if (event.code === "ArrowUp" || event.code === "KeyW" || event.code === "Space") {
        if (!keys.has("jump")) requestJump();
        keys.add("jump");
      }
      if (["ArrowLeft", "ArrowRight", "ArrowUp", "Space"].includes(event.code)) event.preventDefault();
      if (!gameStarted && keys.size) startAdventure(false);
    });

    window.addEventListener("keyup", (event) => {
      if (event.code === "ArrowLeft" || event.code === "KeyA") keys.delete("left");
      if (event.code === "ArrowRight" || event.code === "KeyD") keys.delete("right");
      if (event.code === "ArrowUp" || event.code === "KeyW" || event.code === "Space") keys.delete("jump");
    });

    window.addEventListener("blur", () => keys.clear());
    window.addEventListener("resize", () => {
      resizeCanvas();
      scheduleActiveChapter();
    });

    const chapters = document.querySelectorAll(".game-chapter");
    let activeLevelFrame = 0;
    function updateActiveChapter() {
      activeLevelFrame = 0;
      const layoutBounds = gameLayout.getBoundingClientRect();
      if (layoutBounds.bottom < 0 || layoutBounds.top > window.innerHeight) return;

      const viewportMiddle = window.innerHeight * 0.5;
      let closestChapter = null;
      let closestDistance = Infinity;

      chapters.forEach((chapter) => {
        const bounds = chapter.getBoundingClientRect();
        if (bounds.bottom < 0 || bounds.top > window.innerHeight) return;
        const chapterMiddle = bounds.top + bounds.height / 2;
        const distance = Math.abs(chapterMiddle - viewportMiddle);
        if (distance < closestDistance) {
          closestDistance = distance;
          closestChapter = chapter;
        }
      });

      if (closestChapter) setLevel(Number(closestChapter.dataset.level), true);
    }

    function scheduleActiveChapter() {
      if (!activeLevelFrame) activeLevelFrame = window.requestAnimationFrame(updateActiveChapter);
    }

    window.addEventListener("scroll", scheduleActiveChapter, { passive: true });

    setLevel(0, false);
    updateStarCount();
    resizeCanvas();
    placePlayerAtStart();
    scheduleActiveChapter();
    window.requestAnimationFrame(frame);
  }
}
