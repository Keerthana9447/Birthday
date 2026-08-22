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
            imgUrl: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQlhfbw5wQoW8-OM9t4Wgqb_y-csOhBXFkDh5FATon_3DO8I96mmNzLPM-e&s=10"
        },
        {
            caption: "Two stubborn moods sharing one strange orbit.",
            emoji: "🐱🧀",
            imgUrl: "https://i.pinimg.com/736x/a6/12/3d/a6123d6061916c05c1ae4c23333ec591.jpg"
        },
        {
            caption: "Sometimes far, sometimes close, always familiar.",
            emoji: "🐾✨",
            imgUrl: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSdvKlVNZa9HlK8xHbb08bdUpKy_Q0qfaF9JN91_XWrUQ&s"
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
    initBackgroundMusic();
    initSkyTint();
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
    initHeroMicroTiming();
    initConsoleEasterEgg();
    updateNavigationUI();
});

function initBackgroundMusic() {
    const music = document.getElementById("bg-music");
    const toggleButton = document.getElementById("music-toggle");
    const musicIcon = document.getElementById("music-icon");
    if (!music || !toggleButton || !musicIcon) return;

    let isPlaying = false;
    music.volume = 0.3;

    function startMusic() {
        music.play().then(() => {
            isPlaying = true;
            toggleButton.classList.add("playing");
            musicIcon.textContent = "🔊";
        }).catch(() => {
            // Browsers may require a direct user gesture before audio can play.
        });
    }

    function handleFirstInteraction() {
        if (!isPlaying) startMusic();
        document.removeEventListener("click", handleFirstInteraction);
        document.removeEventListener("touchstart", handleFirstInteraction);
    }

    document.addEventListener("click", handleFirstInteraction);
    document.addEventListener("touchstart", handleFirstInteraction);

    toggleButton.addEventListener("click", event => {
        event.stopPropagation();
        if (isPlaying) {
            music.pause();
            isPlaying = false;
            toggleButton.classList.remove("playing");
            musicIcon.textContent = "🔈";
        } else {
            startMusic();
        }
    });
}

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

    // Exposed so the hero entrance can call in one on cue, instead of
    // waiting on the random interval above.
    window.__spawnHeroShootingStar = spawnShootingStar;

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
    applySkyTint(index);

    if (index === 9) {
        triggerFinalSceneAnimation();
    } else {
        hideSecretTrigger();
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
   2A. AMBIENT SKY TINT (a slow color-temperature shift across the journey —
       cool blue early, warm gold by the finale — so the night itself seems
       to move somewhere, without an extra line of text)
   ============================================================================ */
const SKY_TINTS = [
    "rgba(56, 189, 248, 0.05)",   // 1 Hero — cool blue
    "rgba(56, 189, 248, 0.045)",  // 2 Birthday
    "rgba(96, 165, 250, 0.045)",  // 3 Timeline
    "rgba(129, 140, 248, 0.045)", // 4 Tom & Jerry
    "rgba(167, 139, 250, 0.05)",  // 5 Constellation
    "rgba(196, 160, 250, 0.045)", // 6 Memory cards
    "rgba(232, 180, 200, 0.045)", // 7 Quiet message — turning warm
    "rgba(253, 224, 71, 0.05)",   // 8 Make a wish
    "rgba(254, 240, 138, 0.06)"   // 9 Finale — warm gold
];

function initSkyTint() {
    if (document.querySelector(".sky-tint-overlay")) return;
    const overlay = document.createElement("div");
    overlay.className = "sky-tint-overlay";
    overlay.setAttribute("aria-hidden", "true");
    document.body.appendChild(overlay);
    applySkyTint(1);
}

function applySkyTint(index) {
    const overlay = document.querySelector(".sky-tint-overlay");
    if (!overlay) return;
    overlay.style.backgroundColor = SKY_TINTS[index - 1] || SKY_TINTS[0];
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
            startFinalParticles(getWishMadeFlag());
        }
    });
}

function getWishMadeFlag() {
    try {
        return localStorage.getItem("mahesh_wish_made") === "1";
    } catch (e) {
        return false;
    }
}

/* If a wish was actually made in section 8, the finale acknowledges it
   with one quiet extra line — timed between the two existing final-lines
   so it doesn't disturb their stagger. Absent entirely otherwise, so the
   default finale is unchanged. */
function insertWishArrivedLine(wishMade) {
    const prose = document.querySelector(".final-prose");
    if (!prose || !wishMade || prose.querySelector(".wish-arrived-line")) return;

    const line = document.createElement("p");
    line.className = "final-line wish-arrived-line";
    line.textContent = "Your wish found its way here.";

    const heading = prose.querySelector(".final-hday");
    if (heading) {
        prose.insertBefore(line, heading);
    } else {
        prose.appendChild(line);
    }
}

function showSecretTrigger() {
    if (currentSectionIndex === 9) {
        document.getElementById("secret-ending-trigger")?.classList.replace("secret-trigger-hidden", "secret-trigger-visible");
    }
}

function hideSecretTrigger() {
    document.getElementById("secret-ending-trigger")?.classList.replace("secret-trigger-visible", "secret-trigger-hidden");
}

function triggerFinalSceneAnimation() {
    const finalSection = document.getElementById("sec-9");
    if (!finalSection) return;

    const wishMade = getWishMadeFlag();
    insertWishArrivedLine(wishMade);

    if (prefersReducedMotion()) {
        finalSection.classList.add("final-sequence");
        setTimeout(showSecretTrigger, 3000);
        return;
    }

    finalSection.classList.remove("final-sequence");
    void finalSection.offsetWidth;
    finalSection.classList.add("final-sequence");
    startFinalParticles(wishMade);
    setTimeout(showSecretTrigger, 20000);
}

function startFinalParticles(wishMade = false) {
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

        // A wish made in section 8 makes these arriving stars a little
        // brighter — the same six points, just visibly "carrying" more.
        const boost = wishMade ? 1.4 : 1;
        points.forEach((point, index) => {
            const pulse = 0.75 + Math.sin(elapsed * 0.003 + index) * 0.18;
            drawGlowDot(point.x, point.y, (1.35 + pulse) * boost, Math.min(1, (0.52 + pulse * 0.18) * boost));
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

    // A faint constellation forms across these six cards as they're
    // clicked — "six years, one sky" becomes something built, not just
    // stated. Purely additive: the existing grid/cards are untouched.
    const svgNS = "http://www.w3.org/2000/svg";
    const svg = document.createElementNS(svgNS, "svg");
    svg.setAttribute("class", "timeline-constellation-svg");
    svg.setAttribute("aria-hidden", "true");
    timelineContainer.appendChild(svg);

    const visitedNodes = [];

    function anchorPoint(el) {
        const containerRect = timelineContainer.getBoundingClientRect();
        const rect = el.getBoundingClientRect();
        return {
            x: rect.left - containerRect.left + rect.width / 2,
            y: rect.top - containerRect.top + 34
        };
    }

    function redrawTimelineConstellation() {
        svg.innerHTML = "";
        if (visitedNodes.length < 1) return;

        for (let i = 0; i < visitedNodes.length - 1; i++) {
            const a = anchorPoint(visitedNodes[i]);
            const b = anchorPoint(visitedNodes[i + 1]);
            const line = document.createElementNS(svgNS, "line");
            line.setAttribute("x1", a.x);
            line.setAttribute("y1", a.y);
            line.setAttribute("x2", b.x);
            line.setAttribute("y2", b.y);
            line.setAttribute("class", "tl-line");
            svg.appendChild(line);
            requestAnimationFrame(() => line.classList.add("show"));
        }

        visitedNodes.forEach(el => {
            const p = anchorPoint(el);
            const dot = document.createElementNS(svgNS, "circle");
            dot.setAttribute("cx", p.x);
            dot.setAttribute("cy", p.y);
            dot.setAttribute("r", 3.5);
            dot.setAttribute("class", "tl-dot");
            svg.appendChild(dot);
            requestAnimationFrame(() => dot.classList.add("show"));
        });
    }

    window.addEventListener("resize", () => {
        if (visitedNodes.length) redrawTimelineConstellation();
    });

    CONFIG.timelineMemories.forEach(mem => {
        const node = document.createElement("div");
        node.className = "timeline-star-node";
        node.innerHTML = `
      <div class="star-node-icon">⭐</div>
      <div class="star-node-year">${mem.year}</div>
      <div class="star-node-title">${mem.title}</div>
    `;

        node.addEventListener("click", () => {
            openModal(mem.year, mem.title, mem.text);
            if (!visitedNodes.includes(node)) {
                visitedNodes.push(node);
                redrawTimelineConstellation();
            }
        });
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
    const wishContainer = document.querySelector(".wish-container");
    const wishItems = document.querySelectorAll("#wish-items-list li");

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
                    revealWishItems(wishItems);
                    spawnWishSparks(wishContainer);
                    try {
                        localStorage.setItem("mahesh_wish_made", "1");
                    } catch (e) { /* storage unavailable, wish still "works" this visit */ }
                }, 500);
            }
        }, 100);
    });
}

function revealWishItems(items) {
    if (!items.length || prefersReducedMotion()) {
        items.forEach(item => item.classList.add("wish-item-visible"));
        return;
    }

    items.forEach((item, index) => {
        setTimeout(() => item.classList.add("wish-item-visible"), index * 900);
    });
}

/* A small burst of light drifting upward the moment the wish compiles —
   the wish's own visible "sent" moment, echoed later in the finale via
   insertWishArrivedLine() / the constellation boost above. */
function spawnWishSparks(container) {
    if (!container || prefersReducedMotion()) return;
    const count = 16;
    for (let i = 0; i < count; i++) {
        const spark = document.createElement("span");
        spark.className = "wish-spark";
        spark.style.left = `${10 + Math.random() * 80}%`;
        spark.style.animationDelay = `${Math.random() * 0.5}s`;
        spark.style.animationDuration = `${2 + Math.random()}s`;
        container.appendChild(spark);
        spark.addEventListener("animationend", () => spark.remove());
    }
}

/* ============================================================================
   12. HERO MICRO-TIMING (word-by-word reveal + a shooting star on cue,
       instead of the random interval, right as the text begins)
   ============================================================================ */
function initHeroMicroTiming() {
    if (prefersReducedMotion()) return;

    const heroSub = document.querySelector(".hero-sub");
    const heroTitle = document.querySelector(".hero-title");

    function revealWordByWord(el, startDelay, stepDelay) {
        if (!el) return;
        const words = el.textContent.trim().split(/\s+/);
        el.innerHTML = "";
        words.forEach((word, i) => {
            const span = document.createElement("span");
            span.textContent = word + "\u00A0";
            span.style.display = "inline-block";
            span.style.opacity = "0";
            span.style.animation = "heroWordIn 0.6s ease forwards";
            span.style.animationDelay = `${startDelay + i * stepDelay}s`;
            el.appendChild(span);
        });
    }

    revealWordByWord(heroSub, 0.3, 0.14);
    revealWordByWord(heroTitle, 1.6, 0.12);

    // A shooting star, timed to arrive right as "Hey Mahesh..." begins
    // fading in, rather than on the background's random 6-10s interval.
    setTimeout(() => {
        if (typeof window.__spawnHeroShootingStar === "function") {
            window.__spawnHeroShootingStar();
        }
    }, 450);
}

/* ============================================================================
   13. CONSOLE EASTER EGG (a small, findable thing for the CSE side of him)
   ============================================================================ */
function initConsoleEasterEgg() {
    console.log("%c🌙 under_the_same_sky", "color:#38bdf8;font-size:16px;font-weight:700;");
    console.log("%cfound the source instead of the page — that tracks.", "color:#94a3b8;font-size:12px;");
    console.log("%cbond.status = 'still_running';  loyalty = 1.0;", "color:#fef08a;font-family:monospace;font-size:12px;");
}

/* Secret ending sequence */
(function () {
    const YEARS = ["2021", "2022", "2023", "2024", "2025", "2026"];
    let canvas, context, width, height, frameId;
    let stars = [], constellationStars = [], shootingStars = [];
    let state = "IDLE", constellationProgress = 0;
    const image = new Image();
    image.src = "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTN4xmXJki38w0w8e2E7oQ8ZllYO9OmPcQjuh5Tc-MSI2eHqSAmhrbNSRA&s=10";
    const wait = ms => new Promise(resolve => setTimeout(resolve, ms));

    document.addEventListener("DOMContentLoaded", attachTrigger);

    function attachTrigger() {
        const trigger = document.getElementById("secret-ending-trigger");
        const button = document.getElementById("secret-star-btn");
        if (!trigger || !button || button.dataset.bound) return;
        button.dataset.bound = "true";
        button.addEventListener("click", launch);
    }

    async function launch() {
        const overlay = document.getElementById("secret-ending-overlay");
        if (!overlay || state !== "IDLE") return;
        overlay.classList.remove("hidden");
        setTimeout(() => overlay.classList.add("active"), 50);
        initCanvas();
        window.addEventListener("resize", resize);
        state = "BLACK";
        await wait(2000);
        const lines = ["narrative-line-1", "narrative-line-2", "narrative-line-3"].map(id => document.getElementById(id));
        for (const [index, line] of lines.entries()) {
            line?.classList.add("show");
            await wait(index === 2 ? 2500 : 1800);
            line?.classList.remove("show");
            await wait(index === 2 ? 1500 : 800);
        }
        state = "CONSTELLATION";
        setupConstellation();
        animate();
        showLine(".c-1", 0); showLine(".c-2", 1200); showLine(".c-3", 2400);
        await wait(3600);
        [".c-1", ".c-2", ".c-3"].forEach(hideLine);
        await runTerminal();
    }

    function showLine(selector, delay) { setTimeout(() => document.querySelector(`#secret-ending-overlay ${selector}`)?.classList.add("show"), delay); }
    function hideLine(selector) { document.querySelector(`#secret-ending-overlay ${selector}`)?.classList.remove("show"); }

    async function runTerminal() {
        state = "TERMINAL";
        const terminal = document.getElementById("secret-terminal");
        const body = document.getElementById("terminal-content");
        const enter = document.getElementById("terminal-enter-btn");
        document.getElementById("secret-text-container")?.classList.add("hidden");
        terminal?.classList.remove("hidden");
        setTimeout(() => terminal?.classList.add("show"), 50);
        if (!body || !enter) return;
        body.replaceChildren();
        const line = text => { const item = document.createElement("div"); item.className = "terminal-line"; item.innerHTML = text; body.appendChild(item); };
        await wait(600);
        line("> compiling memories...");
        await wait(800);
        for (const year of YEARS) {
            line(`${year} <span class="terminal-success">&#10003;</span>`);
            await wait(400);
        }
        await wait(600);
        line('> relationship.status = <span class="terminal-highlight">"still_running"</span>');
        await wait(800);
        line("> birthday.exe");
        await wait(600);
        enter.classList.remove("hidden"); enter.classList.add("show"); enter.onclick = execute;
    }

    async function execute() {
        state = "FINAL";
        document.getElementById("secret-terminal")?.classList.remove("show");
        await wait(800);
        document.getElementById("secret-terminal")?.classList.add("hidden");
        document.getElementById("secret-text-container")?.classList.remove("hidden");
        createShootingStar();
        [".c-1", ".c-2", ".c-3", ".c-4", ".c-5", ".c-6", ".c-7"].forEach(hideLine);
        [[".c-1", 500], [".c-2", 1500], [".c-3", 2500], [".c-4", 4500], [".c-5", 6000], [".c-6", 7500]].forEach(([selector, delay]) => showLine(selector, delay));
    }

    function initCanvas() { canvas = document.getElementById("secret-sky-canvas"); context = canvas?.getContext("2d"); resize(); stars = Array.from({ length: innerWidth < 480 ? 120 : 250 }, () => ({ x: Math.random() * width, y: Math.random() * height, radius: Math.random() * 1.5, alpha: Math.random(), speed: .005 + Math.random() * .01 })); }
    function resize() { width = innerWidth; height = innerHeight; if (canvas) { canvas.width = width; canvas.height = height; } }
    function setupConstellation() { constellationStars = []; constellationProgress = 0; }
    function createShootingStar() { shootingStars.push({ x: Math.random() * width * .5, y: Math.random() * height * .3, length: 120, speed: 12, angle: Math.PI / 4, alpha: 1 }); }

    function animate() {
        if (!context) return;
        context.clearRect(0, 0, width, height);
        if (state !== "BLACK") {
            const gradient = context.createLinearGradient(0, 0, 0, height); gradient.addColorStop(0, "#020617"); gradient.addColorStop(.6, "#0b132b"); gradient.addColorStop(1, "#1c2541"); context.fillStyle = gradient; context.fillRect(0, 0, width, height);
            stars.forEach(star => { star.alpha += star.speed; if (star.alpha > 1 || star.alpha < 0) star.speed = -star.speed; context.fillStyle = `rgba(255,255,255,${Math.abs(star.alpha)})`; context.beginPath(); context.arc(star.x, star.y, star.radius, 0, Math.PI * 2); context.fill(); });
            drawMoon();
            if (state === "CONSTELLATION" || state === "TERMINAL" || state === "FINAL") drawConstellation();
            shootingStars.forEach((star, index) => { star.x += Math.cos(star.angle) * star.speed; star.y += Math.sin(star.angle) * star.speed; star.alpha -= .01; if (star.alpha <= 0) shootingStars.splice(index, 1); else { context.strokeStyle = `rgba(255,255,255,${star.alpha})`; context.beginPath(); context.moveTo(star.x, star.y); context.lineTo(star.x - Math.cos(star.angle) * star.length, star.y - Math.sin(star.angle) * star.length); context.stroke(); } });
            if (state === "FINAL") {
                context.fillStyle = "#020617";
                context.beginPath();
                context.ellipse(width * .5, height + 100, width * .7, 200, 0, 0, Math.PI * 2);
                context.fill();
                if (image.complete && image.naturalWidth > 0) {
                    const imageWidth = Math.min(width * .35, 140);
                    const imageHeight = imageWidth * (image.height / image.width);
                    context.drawImage(image, width * .72, height * .88 - imageHeight + 20, imageWidth, imageHeight);
                }
            }
        }
        frameId = requestAnimationFrame(animate);
    }

    function drawMoon() { const x = width * .82, y = height * .18, radius = Math.min(width, height) * .08; const glow = context.createRadialGradient(x, y, radius * .8, x, y, radius * 2.5); glow.addColorStop(0, "rgba(255,255,255,.8)"); glow.addColorStop(1, "rgba(0,0,0,0)"); context.fillStyle = glow; context.beginPath(); context.arc(x, y, radius * 2.5, 0, Math.PI * 2); context.fill(); context.fillStyle = "#f8fafc"; context.beginPath(); context.arc(x, y, radius, 0, Math.PI * 2); context.fill(); }
    function drawConstellation() { if (constellationProgress < 1) constellationProgress += .0035; const word = "MAHESH"; const visibleLetters = word.slice(0, Math.floor(constellationProgress * word.length)); const fontSize = Math.min(88, Math.max(40, width * .1)); context.save(); context.textAlign = "center"; context.textBaseline = "middle"; context.font = `700 ${fontSize}px Cinzel, serif`; context.fillStyle = "#f8fafc"; context.shadowColor = "rgba(0,240,255,.75)"; context.shadowBlur = 24; context.fillText(visibleLetters, width * .5, height * .32); context.restore(); }
})();
