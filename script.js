/**
 * ============================================================================
 * STARry MOON NIGHT - INTERACTIVE EXPERIENCE FOR MAHESH
 * Primary Visual Reference: night_sky.png
 * Pure Vanilla JavaScript ES6+
 * ============================================================================
 */

/* ============================================================================
   CONFIG OBJECT - EDIT YOUR PERSONAL DETAILS, MEMORIES, AND MESSAGES HERE
   ============================================================================ */
const CONFIG = {
    recipientName: "Mahesh",
    senderName: "Keerthana",
    yearsKnown: 6,

    // Section 3: Timeline Star Memories (2021 - 2026)
    timelineMemories: [
        {
            year: "2021",
            title: "A Scene I Didn't Expect",
            text: "Just a normal college day, one small glance, and a person I thought would pass by like everyone else. Life clearly had other plans."
        },
        {
            year: "2022",
            title: "The Smallest Door",
            text: "Nothing dramatic. Nothing planned. Just one tiny reason to talk, and suddenly the distance between two people became a little smaller."
        },
        {
            year: "2023",
            title: "Comfort In The Ordinary",
            text: "Some people become familiar through big moments. You became familiar through the normal ones, the everyday ones, the ones that quietly stayed."
        },
        {
            year: "2024",
            title: "The Messy Middle",
            text: "That year was not soft or simple. It had distance, ego, anger, confusion, and still a strange thread that refused to disappear."
        },
        {
            year: "2025",
            title: "The Year That Glowed",
            text: "Some years feel brighter only after they pass. This one left behind that kind of light, the kind I understood better later."
        },
        {
            year: "2026",
            title: "No Perfect Name",
            text: "Maybe not every bond needs a clear definition. Some people simply become part of the timeline in a way you cannot erase."
        }
    ],

    // Section 4: Tom & Jerry Moments Gallery
    tjGallery: [
        {
            caption: "A little chaos, but never completely meaningless.",
            emoji: "😼🐭",
            imgUrl: "https://cutiedp.com/wp-content/uploads/2026/03/Cute-Tom-And-Jerry-DP-image.jpg"
        },
        {
            caption: "Two stubborn moods sharing one strange orbit.",
            emoji: "🐱🧀",
            imgUrl: "https://i.pinimg.com/736x/a6/12/3d/a6123d6061916c05c1ae4c23333ec591.jpg"
        },
        {
            caption: "Sometimes far, sometimes close, always familiar.",
            emoji: "🐾✨",
            imgUrl: "https://i.pinimg.com/236x/ae/fc/62/aefc628aa2b9443a69ec29dec10f0ece.jpg"
        },
        {
            caption: "Not perfect, not simple, but memorable.",
            emoji: "🌙⭐",
            imgUrl: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQvJT9eKzNBKZ2WdDfXaPRxj8rSL600bwHHbsfAkcD8Nw&s=10"
        }
    ],

    // Section 5: Symbolic Constellation Points
    constellationMemories: [
        {
            year: "2021",
            title: "A Start",
            text: "Every story has one quiet point where it begins, even if nobody understands it while it is happening."
        },
        {
            year: "2022",
            title: "A Spark",
            text: "One small exchange became proof that ordinary things can open unexpected doors."
        },
        {
            year: "2023",
            title: "A Rhythm",
            text: "Some connections are built slowly, through repeated moments that start feeling natural."
        },
        {
            year: "2024",
            title: "A Storm",
            text: "Not every part of a constellation is bright. Some points are remembered because they were hard."
        },
        {
            year: "2025",
            title: "A Glow",
            text: "Some memories stay warm without needing to be explained again and again."
        },
        {
            year: "2026",
            title: "A Wish",
            text: "Tonight, the final point is simple: a genuine wish for peace, success, happiness, and reasons to smile."
        }
    ],

    // Section 6: "The Things I Remember" Cards
    rememberCards: [
        {
            year: "2021",
            title: "First Impression",
            text: "I took one look at you on that bench and thought you were probably a play boy. I am so glad that I'm right at you."
        },
        {
            year: "2022",
            title: "It Started With a Pen",
            text: "Of all the ways a six-year story could start, ours started with something as small as borrowing a pen. I still think about how random that was."
        },
        {
            year: "2023",
            title: "The Habit",
            text: "Somewhere between all the calls and random conversations, you stopped being someone I knew and became someone I was just... used to having around."
        },
        {
            year: "2024",
            title: "The Goodbyes That Didn't Stick",
            text: "Somehow, after every argument, every goodbye, and every distance, we still found our way back into the same story."
        },
        {
            year: "2025",
            title: "The Happiest One",
            text: "If you asked me to pick one year I'd want to relive, it's this one. I didn't realize how good it was while it was happening. I know now."
        },
        {
            year: "2026",
            title: "Still Here",
            text: "After everything — the fights, the silence, the times I thought it was actually done — we're still here. That has to mean something."
        }
    ],

    // Section 7: Quiet Letter Message
    quietLetter: [
        "Happy Birthday, Mahesh."
    ]
};

/* ============================================================================
   STATE MANAGEMENT
   ============================================================================ */
let currentSectionIndex = 1;
const totalSections = 9;
let secretStarsFound = new Set();

/* ============================================================================
   INIT & DOM CONTENT LOADED
   ============================================================================ */
document.addEventListener("DOMContentLoaded", () => {
    initStarfieldCanvas();
    initNavigation();
    initDevTerminal();
    initTimeline();
    initTJGallery();
    initConstellationCanvas();
    initMemoryCards();
    initSecretStars();
    initQuietMessage();
    initMakeAWish();
    initFinalSceneAnimation();
    updateNavigationUI();
});

/* ============================================================================
   1. BACKGROUND STARFIELD CANVAS (Inspired by night_sky.png)
   ============================================================================ */
function initStarfieldCanvas() {
    const canvas = document.getElementById("starfield-canvas");
    const ctx = canvas.getContext("2d");

    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const starCount = window.innerWidth < 600 ? 150 : 320;
    const stars = [];

    for (let i = 0; i < starCount; i++) {
        stars.push({
            x: Math.random() * width,
            y: Math.random() * height,
            radius: Math.random() * 1.5 + 0.3,
            alpha: Math.random(),
            speed: Math.random() * 0.015 + 0.005,
            twinkleDir: Math.random() > 0.5 ? 1 : -1
        });
    }

    // Shooting star state
    let shootingStar = null;

    function spawnShootingStar() {
        shootingStar = {
            x: Math.random() * width * 0.8,
            y: Math.random() * height * 0.4,
            length: Math.random() * 80 + 60,
            speed: Math.random() * 10 + 12,
            angle: Math.PI / 4, // 45 degree angle downward
            alpha: 1
        };
    }

    // Spawn shooting star every 6-10 seconds
    setInterval(() => {
        if (!shootingStar) spawnShootingStar();
    }, 8000);

    function animate() {
        ctx.clearRect(0, 0, width, height);

        // Draw Stars
        stars.forEach(star => {
            star.alpha += star.speed * star.twinkleDir;
            if (star.alpha >= 1) {
                star.alpha = 1;
                star.twinkleDir = -1;
            } else if (star.alpha <= 0.2) {
                star.alpha = 0.2;
                star.twinkleDir = 1;
            }

            ctx.beginPath();
            ctx.arc(star.x, star.y, star.radius, 0, Math.PI * 2);
            ctx.fillStyle = `rgba(248, 250, 252, ${star.alpha})`;
            ctx.fill();
        });

        // Draw Shooting Star
        if (shootingStar) {
            const endX = shootingStar.x + Math.cos(shootingStar.angle) * shootingStar.length;
            const endY = shootingStar.y + Math.sin(shootingStar.angle) * shootingStar.length;

            const grad = ctx.createLinearGradient(shootingStar.x, shootingStar.y, endX, endY);
            grad.addColorStop(0, `rgba(255, 255, 255, ${shootingStar.alpha})`);
            grad.addColorStop(1, "rgba(255, 255, 255, 0)");

            ctx.beginPath();
            ctx.moveTo(shootingStar.x, shootingStar.y);
            ctx.lineTo(endX, endY);
            ctx.strokeStyle = grad;
            ctx.lineWidth = 2;
            ctx.stroke();

            shootingStar.x += Math.cos(shootingStar.angle) * shootingStar.speed;
            shootingStar.y += Math.sin(shootingStar.angle) * shootingStar.speed;
            shootingStar.alpha -= 0.015;

            if (shootingStar.alpha <= 0 || shootingStar.x > width || shootingStar.y > height) {
                shootingStar = null;
            }
        }

        requestAnimationFrame(animate);
    }

    animate();

    window.addEventListener("resize", () => {
        width = canvas.width = window.innerWidth;
        height = canvas.height = window.innerHeight;
    });
}

/* ============================================================================
   2. PAGE NAVIGATION SYSTEM
   ============================================================================ */
function initNavigation() {
    const btnEnter = document.getElementById("btn-enter");
    const btnSec2Next = document.getElementById("btn-sec-2-next");
    const btnRestart = document.getElementById("btn-restart");
    const navPrev = document.getElementById("nav-prev");
    const navNext = document.getElementById("nav-next");

    if (btnEnter) btnEnter.addEventListener("click", () => goToSection(2));
    if (btnSec2Next) btnSec2Next.addEventListener("click", () => goToSection(3));
    if (btnRestart) btnRestart.addEventListener("click", () => goToSection(1));

    if (navPrev) navPrev.addEventListener("click", () => goToSection(currentSectionIndex - 1));
    if (navNext) navNext.addEventListener("click", () => goToSection(currentSectionIndex + 1));

    // Keyboard arrow key navigation
    window.addEventListener("keydown", (e) => {
        if (e.key === "ArrowRight") goToSection(currentSectionIndex + 1);
        if (e.key === "ArrowLeft") goToSection(currentSectionIndex - 1);
    });

    // Modal close handlers
    document.getElementById("modal-close")?.addEventListener("click", closeModal);
    document.getElementById("memory-modal")?.addEventListener("click", (e) => {
        if (e.target.id === "memory-modal") closeModal();
    });
}

function goToSection(index) {
    if (index < 1 || index > totalSections) return;

    const currentSec = document.querySelector(`.section[data-index="${currentSectionIndex}"]`);
    const targetSec = document.querySelector(`.section[data-index="${index}"]`);

    if (currentSec) currentSec.classList.remove("active");
    if (targetSec) targetSec.classList.add("active");

    currentSectionIndex = index;
    updateNavigationUI();

    if (index === 9) {
        triggerFinalSceneAnimation();
    } else {
        stopFinalParticles();
    }
}

function updateNavigationUI() {
    const indicator = document.getElementById("nav-indicator");
    const navPrev = document.getElementById("nav-prev");
    const navNext = document.getElementById("nav-next");

    if (indicator) indicator.textContent = `${currentSectionIndex} / ${totalSections}`;
    if (navPrev) navPrev.style.visibility = currentSectionIndex === 1 ? "hidden" : "visible";
    if (navNext) navNext.style.visibility = currentSectionIndex === totalSections ? "hidden" : "visible";
}

/* ============================================================================
   2B. FINAL SECTION CINEMATIC SEQUENCE
   ============================================================================ */
let finalParticleAnimationFrame = null;
let finalStars = [];
let finalShootingStar = null;
let finalSceneStartedAt = 0;
let finalNextShootingStarAt = 0;

function prefersReducedMotion() {
    return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

function initFinalSceneAnimation() {
    const canvas = document.getElementById("final-particle-canvas");
    if (!canvas || prefersReducedMotion()) return;

    window.addEventListener("resize", () => {
        if (currentSectionIndex === 9) {
            startFinalParticles();
        }
    });
}

function triggerFinalSceneAnimation() {
    const finalSection = document.getElementById("sec-9");
    if (!finalSection) return;

    if (prefersReducedMotion()) {
        finalSection.classList.add("final-sequence");
        return;
    }

    finalSection.classList.remove("final-sequence");
    void finalSection.offsetWidth;
    finalSection.classList.add("final-sequence");
    startFinalParticles();
}

function startFinalParticles() {
    const canvas = document.getElementById("final-particle-canvas");
    const finalSection = document.getElementById("sec-9");
    if (!canvas || !finalSection || prefersReducedMotion()) return;

    stopFinalParticles();

    const ctx = canvas.getContext("2d");
    const rect = finalSection.getBoundingClientRect();
    const pixelRatio = window.devicePixelRatio || 1;
    const width = rect.width;
    const height = rect.height;

    canvas.width = width * pixelRatio;
    canvas.height = height * pixelRatio;
    canvas.style.width = `${width}px`;
    canvas.style.height = `${height}px`;
    ctx.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);

    const starCount = Math.min(width < 620 ? 720 : 1600, Math.floor((width * height) / 620));
    finalSceneStartedAt = performance.now();
    finalShootingStar = null;
    finalNextShootingStarAt = finalSceneStartedAt + 3500;

    finalStars = Array.from({ length: starCount }, () => {
        const depth = Math.random();
        return {
            x: Math.random() * width,
            y: Math.random() * height * 0.78,
            radius: 0.25 + depth * 1.15,
            depth,
            alpha: 0.12 + depth * 0.55,
            twinkle: Math.random() * Math.PI * 2,
            drift: 0.012 + depth * 0.028
        };
    });

    const memoryStars = [
        { sx: width * 0.12, sy: height * 0.86, ex: width * 0.31, ey: height * 0.28 },
        { sx: width * 0.25, sy: height * 0.9, ex: width * 0.39, ey: height * 0.18 },
        { sx: width * 0.42, sy: height * 0.88, ex: width * 0.5, ey: height * 0.24 },
        { sx: width * 0.58, sy: height * 0.91, ex: width * 0.58, ey: height * 0.16 },
        { sx: width * 0.74, sy: height * 0.86, ex: width * 0.67, ey: height * 0.22 },
        { sx: width * 0.88, sy: height * 0.89, ex: width * 0.75, ey: height * 0.14 }
    ];

    function easeOutCubic(value) {
        return 1 - Math.pow(1 - value, 3);
    }

    function drawGlowDot(x, y, radius, alpha) {
        const gradient = ctx.createRadialGradient(x, y, 0, x, y, radius * 7);
        gradient.addColorStop(0, `rgba(248, 250, 252, ${alpha})`);
        gradient.addColorStop(0.42, `rgba(56, 189, 248, ${alpha * 0.3})`);
        gradient.addColorStop(1, "rgba(56, 189, 248, 0)");

        ctx.beginPath();
        ctx.arc(x, y, radius * 7, 0, Math.PI * 2);
        ctx.fillStyle = gradient;
        ctx.fill();
    }

    function spawnShootingStar(now) {
        finalShootingStar = {
            x: width * (0.1 + Math.random() * 0.35),
            y: height * (0.12 + Math.random() * 0.2),
            length: width < 620 ? 92 : 150,
            speed: width < 620 ? 7 : 10,
            alpha: 0.95,
            bornAt: now
        };
    }

    function drawShootingStar(now) {
        const elapsed = now - finalSceneStartedAt;

        if (!finalShootingStar && now >= finalNextShootingStarAt) {
            spawnShootingStar(now);
        }

        if (!finalShootingStar) return;

        const star = finalShootingStar;
        const endX = star.x - star.length;
        const endY = star.y - star.length * 0.42;
        const gradient = ctx.createLinearGradient(star.x, star.y, endX, endY);

        gradient.addColorStop(0, `rgba(255, 255, 255, ${star.alpha})`);
        gradient.addColorStop(0.22, `rgba(224, 242, 254, ${star.alpha * 0.55})`);
        gradient.addColorStop(1, "rgba(56, 189, 248, 0)");

        ctx.beginPath();
        ctx.moveTo(star.x, star.y);
        ctx.lineTo(endX, endY);
        ctx.strokeStyle = gradient;
        ctx.lineWidth = 1.8;
        ctx.stroke();

        drawGlowDot(star.x, star.y, 1.5, star.alpha * 0.8);

        star.x += star.speed;
        star.y += star.speed * 0.42;
        star.alpha -= 0.012;

        if (star.alpha <= 0 || star.x > width + star.length || star.y > height * 0.72) {
            finalShootingStar = null;
            finalNextShootingStarAt = now + 6200 + Math.random() * 4200;
        }
    }

    function drawMemoryConstellation(elapsed) {
        const start = 6800;
        const progress = Math.min(Math.max((elapsed - start) / 2500, 0), 1);
        if (progress <= 0) return;

        const eased = easeOutCubic(progress);
        const points = memoryStars.map((star) => ({
            x: star.sx + (star.ex - star.sx) * eased,
            y: star.sy + (star.ey - star.sy) * eased
        }));

        if (progress > 0.72) {
            ctx.beginPath();
            points.forEach((point, index) => {
                if (index === 0) ctx.moveTo(point.x, point.y);
                else ctx.lineTo(point.x, point.y);
            });
            ctx.strokeStyle = `rgba(224, 242, 254, ${(progress - 0.72) / 0.28 * 0.34})`;
            ctx.lineWidth = 1;
            ctx.stroke();
        }

        points.forEach((point, index) => {
            const pulse = 0.75 + Math.sin(elapsed * 0.003 + index) * 0.18;
            drawGlowDot(point.x, point.y, 1.35 + pulse, 0.52 + pulse * 0.18);
        });
    }

    function drawFinalScene(now) {
        const elapsed = now - finalSceneStartedAt;
        const reveal = Math.min(elapsed / 4000, 1);

        ctx.clearRect(0, 0, width, height);

        finalStars.forEach((star) => {
            const parallax = (star.depth - 0.5) * Math.sin(elapsed * 0.00016) * 8;
            const twinkle = Math.sin(star.twinkle + elapsed * star.drift) * 0.16;
            const alpha = (star.alpha + twinkle) * reveal;
            const x = (star.x + parallax + width) % width;

            ctx.beginPath();
            ctx.arc(x, star.y, star.radius, 0, Math.PI * 2);
            ctx.fillStyle = `rgba(248, 250, 252, ${Math.max(0.03, alpha)})`;
            ctx.fill();
        });

        drawShootingStar(now);
        drawMemoryConstellation(elapsed);

        finalParticleAnimationFrame = requestAnimationFrame(drawFinalScene);
    }

    finalParticleAnimationFrame = requestAnimationFrame(drawFinalScene);
}

function stopFinalParticles() {
    if (finalParticleAnimationFrame) {
        cancelAnimationFrame(finalParticleAnimationFrame);
        finalParticleAnimationFrame = null;
    }

    const canvas = document.getElementById("final-particle-canvas");
    const ctx = canvas?.getContext("2d");
    if (canvas && ctx) {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
    }
}

/* ============================================================================
   3. DEVELOPER TERMINAL MODAL (Subtle CSE/AIML Easter Egg)
   ============================================================================ */
function initDevTerminal() {
    const trigger = document.getElementById("dev-terminal-trigger");
    const modal = document.getElementById("terminal-modal");
    const closeBtn = document.getElementById("terminal-close");

    trigger?.addEventListener("click", () => modal?.classList.add("open"));
    closeBtn?.addEventListener("click", () => modal?.classList.remove("open"));
}

/* ============================================================================
   4. SECTION 3: TIMELINE POPULATION & MODAL
   ============================================================================ */
function initTimeline() {
    const timelineContainer = document.getElementById("star-timeline");
    if (!timelineContainer) return;

    timelineContainer.innerHTML = "";

    CONFIG.timelineMemories.forEach(mem => {
        const node = document.createElement("div");
        node.className = "timeline-star-node";
        node.innerHTML = `
      <div class="star-node-icon">⭐</div>
      <div class="star-node-year">${mem.year}</div>
      <div class="star-node-title">${mem.title}</div>
    `;

        node.addEventListener("click", () => openModal(mem.year, mem.title, mem.text));
        timelineContainer.appendChild(node);
    });
}

function openModal(year, title, text) {
    const modal = document.getElementById("memory-modal");
    document.getElementById("modal-year").textContent = year;
    document.getElementById("modal-title").textContent = title;
    document.getElementById("modal-text").textContent = text;
    modal?.classList.remove("hidden");
}

function closeModal() {
    document.getElementById("memory-modal")?.classList.add("hidden");
}

/* ============================================================================
   5. SECTION 4: TOM & JERRY GALLERY
   ============================================================================ */
function initTJGallery() {
    const gallery = document.getElementById("tj-gallery");
    if (!gallery) return;

    gallery.innerHTML = "";

    CONFIG.tjGallery.forEach(item => {
        const card = document.createElement("div");
        card.className = "gallery-card";

        let imgContent = item.imgUrl
            ? `<img src="${item.imgUrl}" alt="Tom and Jerry memory" onerror="this.onerror=null; this.parentElement.innerHTML='<span class=\\'fallback-emoji\\'>${item.emoji}</span>';" />`
            : `<span class="fallback-emoji">${item.emoji}</span>`;

        card.innerHTML = `
      <div class="gallery-img-placeholder">${imgContent}</div>
      <p class="gallery-caption">"${item.caption}"</p>
    `;

        gallery.appendChild(card);
    });
}

/* ============================================================================
   6. SECTION 5: CONSTELLATION CANVAS INTERACTION
   ============================================================================ */
function initConstellationCanvas() {
    const canvas = document.getElementById("constellation-canvas");
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    let width = (canvas.width = canvas.parentElement.clientWidth);
    let height = (canvas.height = canvas.parentElement.clientHeight);

    const constellationPoints = CONFIG.constellationMemories || CONFIG.timelineMemories;

    const nodes = constellationPoints.map((mem, i) => ({
        x: (width / (constellationPoints.length + 1)) * (i + 1),
        y: height * 0.3 + (i % 2 === 0 ? 30 : -30),
        year: mem.year,
        title: mem.title,
        text: mem.text,
        active: false
    }));

    canvas.addEventListener("click", (e) => {
        const rect = canvas.getBoundingClientRect();
        const clickX = e.clientX - rect.left;
        const clickY = e.clientY - rect.top;

        nodes.forEach(node => {
            const dist = Math.hypot(node.x - clickX, node.y - clickY);
            if (dist < 25) {
                node.active = true;
                openModal(node.year, node.title, node.text);
            }
        });
    });

    function draw() {
        ctx.clearRect(0, 0, width, height);

        // Draw connection lines
        ctx.beginPath();
        let started = false;
        nodes.forEach(node => {
            if (node.active) {
                if (!started) {
                    ctx.moveTo(node.x, node.y);
                    started = true;
                } else {
                    ctx.lineTo(node.x, node.y);
                }
            }
        });
        ctx.strokeStyle = "rgba(56, 189, 248, 0.6)";
        ctx.lineWidth = 1.5;
        ctx.setLineDash([4, 4]);
        ctx.stroke();
        ctx.setLineDash([]);

        // Draw Nodes
        nodes.forEach(node => {
            ctx.beginPath();
            ctx.arc(node.x, node.y, node.active ? 8 : 5, 0, Math.PI * 2);
            ctx.fillStyle = node.active ? "#38bdf8" : "#94a3b8";
            ctx.shadowColor = node.active ? "#38bdf8" : "transparent";
            ctx.shadowBlur = node.active ? 12 : 0;
            ctx.fill();

            // Label
            ctx.fillStyle = "#f1f5f9";
            ctx.font = "12px sans-serif";
            ctx.textAlign = "center";
            ctx.fillText(node.year, node.x, node.y + 22);
        });

        requestAnimationFrame(draw);
    }

    draw();
}

/* ============================================================================
   7. SECTION 6: MEMORY CARDS POPULATION
   ============================================================================ */
function initMemoryCards() {
    const container = document.getElementById("memory-cards-grid");
    if (!container) return;

    container.innerHTML = "";

    CONFIG.rememberCards.forEach(card => {
        const div = document.createElement("div");
        div.className = "memory-card";
        div.innerHTML = `
      <div class="memory-card-year">${card.year}</div>
      <div class="memory-card-title">${card.title}</div>
      <div class="memory-card-text">${card.text}</div>
    `;
        container.appendChild(div);
    });
}

/* ============================================================================
   8. SECTION 7: INTERACTIVE TOM & JERRY PHYSICS
   ============================================================================ */
function initTJInteractive() {
    const box = document.getElementById("tj-interactive-box");
    const tom = document.getElementById("tom-actor");
    const jerry = document.getElementById("jerry-actor");

    if (!box || !tom || !jerry) return;

    let tomPos = { x: 50, y: 80 };
    let jerryPos = { x: 250, y: 80 };

    tom.style.left = `${tomPos.x}px`;
    tom.style.top = `${tomPos.y}px`;
    jerry.style.left = `${jerryPos.x}px`;
    jerry.style.top = `${jerryPos.y}px`;

    box.addEventListener("mousemove", (e) => {
        const rect = box.getBoundingClientRect();
        const targetX = e.clientX - rect.left;
        const targetY = e.clientY - rect.top;

        // Tom moves towards target
        tomPos.x += (targetX - tomPos.x) * 0.08;
        tomPos.y += (targetY - tomPos.y) * 0.08;

        // Jerry moves away if Tom gets too close
        const dist = Math.hypot(tomPos.x - jerryPos.x, tomPos.y - jerryPos.y);
        if (dist < 80) {
            jerryPos.x += (jerryPos.x - tomPos.x) * 0.2;
            jerryPos.y += (jerryPos.y - tomPos.y) * 0.2;

            // Keep Jerry inside box bounds
            jerryPos.x = Math.max(20, Math.min(rect.width - 40, jerryPos.x));
            jerryPos.y = Math.max(20, Math.min(rect.height - 40, jerryPos.y));
        }

        tom.style.left = `${tomPos.x}px`;
        tom.style.top = `${tomPos.y}px`;
        jerry.style.left = `${jerryPos.x}px`;
        jerry.style.top = `${jerryPos.y}px`;
    });
}

/* ============================================================================
   9. SECTION 8: SECRET STARS EASTER EGG & MAHESH CONSTELLATION
   ============================================================================ */
function initSecretStars() {
    const stars = document.querySelectorAll(".secret-star-item");
    const countDisplay = document.getElementById("secret-count");

    // Load from localStorage safely
    try {
        const saved = localStorage.getItem("mahesh_secret_stars");
        if (saved) {
            JSON.parse(saved).forEach(id => secretStarsFound.add(Number(id)));
        }
    } catch (e) {
        console.warn("LocalStorage unavailable, state held in memory.");
    }

    stars.forEach(star => {
        const id = Number(star.getAttribute("data-star-id"));
        if (secretStarsFound.has(id)) {
            star.classList.add("found");
        }

        star.addEventListener("click", () => {
            secretStarsFound.add(id);
            star.classList.add("found");
            if (countDisplay) countDisplay.textContent = secretStarsFound.size;

            try {
                localStorage.setItem("mahesh_secret_stars", JSON.stringify(Array.from(secretStarsFound)));
            } catch (e) { }

            if (secretStarsFound.size === 6) {
                triggerMaheshConstellation();
            }
        });
    });

    if (countDisplay) countDisplay.textContent = secretStarsFound.size;
    if (secretStarsFound.size === 6) triggerMaheshConstellation();
}

function triggerMaheshConstellation() {
    const statusText = document.getElementById("secret-status-text");
    if (statusText) statusText.textContent = "✨ All 6 Secret Stars Discovered! Constellation Unlocked: ✨";

    const canvas = document.getElementById("mahesh-constellation-canvas");
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    const width = (canvas.width = canvas.parentElement.clientWidth);
    const height = (canvas.height = canvas.parentElement.clientHeight);

    // M-A-H-E-S-H Star Node Coordinates
    const namePoints = [
        { x: width * 0.15, y: height * 0.7 }, { x: width * 0.18, y: height * 0.3 }, { x: width * 0.22, y: height * 0.5 }, { x: width * 0.26, y: height * 0.3 }, { x: width * 0.29, y: height * 0.7 }, // M
        { x: width * 0.38, y: height * 0.7 }, { x: width * 0.42, y: height * 0.3 }, { x: width * 0.46, y: height * 0.7 }, // A
        { x: width * 0.54, y: height * 0.3 }, { x: width * 0.54, y: height * 0.7 }, { x: width * 0.62, y: height * 0.3 }, { x: width * 0.62, y: height * 0.7 }, // H
        { x: width * 0.70, y: height * 0.3 }, { x: width * 0.70, y: height * 0.7 }, // E
        { x: width * 0.80, y: height * 0.3 }, { x: width * 0.80, y: height * 0.7 }, // S
        { x: width * 0.90, y: height * 0.3 }, { x: width * 0.90, y: height * 0.7 }  // H
    ];

    ctx.clearRect(0, 0, width, height);

    // Connect lines
    ctx.beginPath();
    namePoints.forEach((pt, i) => {
        if (i === 0) ctx.moveTo(pt.x, pt.y);
        else ctx.lineTo(pt.x, pt.y);
    });
    ctx.strokeStyle = "#38bdf8";
    ctx.lineWidth = 2;
    ctx.stroke();

    // Draw star points
    namePoints.forEach(pt => {
        ctx.beginPath();
        ctx.arc(pt.x, pt.y, 4, 0, Math.PI * 2);
        ctx.fillStyle = "#fef08a";
        ctx.shadowColor = "#38bdf8";
        ctx.shadowBlur = 10;
        ctx.fill();
    });
}

/* ============================================================================
   10. SECTION 9: QUIET MESSAGE POPULATION
   ============================================================================ */
function initQuietMessage() {
    const container = document.getElementById("quiet-letter-body");
    if (!container) return;

    container.innerHTML = "";

    CONFIG.quietLetter.forEach((line) => {
        const p = document.createElement("p");
        p.textContent = line;
        if (line.includes("Happy Birthday")) {
            p.className = "quiet-highlight";
        }
        container.appendChild(p);
    });

    const sig = document.createElement("p");
    sig.className = "quiet-signature";
    sig.textContent = `— ${CONFIG.senderName}`;
    container.appendChild(sig);
}

/* ============================================================================
   11. SECTION 10: MAKE A WISH COMPILATION
   ============================================================================ */
function initMakeAWish() {
    const btn = document.getElementById("wish-trigger-btn");
    const progressBox = document.getElementById("wish-progress-box");
    const barFill = document.getElementById("wish-bar-fill");
    const percentText = document.getElementById("wish-percent");
    const resultsBox = document.getElementById("wish-results-box");

    if (!btn) return;

    btn.addEventListener("click", () => {
        btn.classList.add("hidden");
        progressBox?.classList.remove("hidden");

        let progress = 0;
        const interval = setInterval(() => {
            progress += 5;
            if (barFill) barFill.style.width = `${progress}%`;
            if (percentText) percentText.textContent = `${progress}%`;

            if (progress >= 100) {
                clearInterval(interval);
                setTimeout(() => {
                    progressBox?.classList.add("hidden");
                    resultsBox?.classList.remove("hidden");
                }, 500);
            }
        }, 100);
    });
}
