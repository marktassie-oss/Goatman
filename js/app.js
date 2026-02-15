// ============================================================
// LBA 3v3 — Core App JavaScript
// Navigation, animations, and shared utilities
// ============================================================

document.addEventListener("DOMContentLoaded", () => {
    initNav();
    initFloatingBalls();
    initScrollAnimations();
});

// --- Navigation ---
function initNav() {
    const toggle = document.getElementById("navToggle");
    const links = document.getElementById("navLinks");
    const nav = document.getElementById("mainNav");

    if (toggle && links) {
        toggle.addEventListener("click", () => {
            links.classList.toggle("open");
            toggle.classList.toggle("active");
        });

        // Close menu on link click (mobile)
        links.querySelectorAll("a").forEach(link => {
            link.addEventListener("click", () => {
                links.classList.remove("open");
                toggle.classList.remove("active");
            });
        });
    }

    // Sticky nav on scroll
    if (nav) {
        window.addEventListener("scroll", () => {
            if (window.scrollY > 80) {
                nav.classList.add("scrolled");
            } else {
                nav.classList.remove("scrolled");
            }
        });
    }
}

// --- Floating Basketballs Background ---
function initFloatingBalls() {
    const container = document.getElementById("floatingBalls");
    if (!container) return;

    const balls = ["🏀", "🏀", "🏀", "🏀", "🏀"];
    balls.forEach((ball, i) => {
        const el = document.createElement("div");
        el.classList.add("floating-ball");
        el.textContent = ball;
        el.style.left = Math.random() * 100 + "%";
        el.style.animationDelay = (i * 2.5) + "s";
        el.style.animationDuration = (12 + Math.random() * 8) + "s";
        el.style.fontSize = (20 + Math.random() * 30) + "px";
        el.style.opacity = 0.08 + Math.random() * 0.07;
        container.appendChild(el);
    });
}

// --- Scroll-triggered animations ---
function initScrollAnimations() {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add("visible");
            }
        });
    }, { threshold: 0.1 });

    document.querySelectorAll(".scroll-reveal").forEach(el => {
        observer.observe(el);
    });
}

// --- Utility: Render standings table body ---
function renderStandingsBody(containerId, conferenceId) {
    const tbody = document.getElementById(containerId);
    if (!tbody) return;

    const standings = calculateStandings(conferenceId);
    tbody.innerHTML = "";

    standings.forEach((team, index) => {
        const row = document.createElement("tr");
        const playoffClass = index < 3 ? "playoff-team" : "eliminated-team";
        row.classList.add(playoffClass);

        row.innerHTML = `
            <td class="rank-cell">
                <span class="rank-number">${index + 1}</span>
                ${index < 3 ? '<span class="playoff-badge">✓</span>' : ''}
            </td>
            <td class="team-cell">
                <a href="teams/${team.id}.html" class="team-link">
                    <span class="team-emoji-sm">${team.emoji}</span>
                    <span>${team.name}</span>
                </a>
            </td>
            <td>${team.wins}</td>
            <td>${team.losses}</td>
            <td class="${team.pointDiff >= 0 ? 'positive-diff' : 'negative-diff'}">${team.pointDiff >= 0 ? '+' : ''}${team.pointDiff}</td>
        `;
        tbody.appendChild(row);
    });
}

// --- Utility: render full standings with extra columns ---
function renderFullStandings(containerId, conferenceId) {
    const tbody = document.getElementById(containerId);
    if (!tbody) return;

    const standings = calculateStandings(conferenceId);
    tbody.innerHTML = "";

    standings.forEach((team, index) => {
        const row = document.createElement("tr");
        const playoffClass = index < 3 ? "playoff-team" : "eliminated-team";
        row.classList.add(playoffClass);

        const gp = team.wins + team.losses;

        row.innerHTML = `
            <td class="rank-cell">
                <span class="rank-number">${index + 1}</span>
                ${index < 3 ? '<span class="playoff-badge">✓</span>' : ''}
            </td>
            <td class="team-cell">
                <a href="teams/${team.id}.html" class="team-link">
                    <span class="team-emoji-sm">${team.emoji}</span>
                    <span>${team.name}</span>
                </a>
            </td>
            <td>${team.wins}</td>
            <td>${team.losses}</td>
            <td>${(team.winPct * 100).toFixed(0)}%</td>
            <td>${gp}</td>
            <td>${team.pointsFor}</td>
            <td>${team.pointsAgainst}</td>
            <td class="${team.pointDiff >= 0 ? 'positive-diff' : 'negative-diff'}">${team.pointDiff >= 0 ? '+' : ''}${team.pointDiff}</td>
            <td class="streak-cell ${team.streak.startsWith('W') ? 'streak-win' : 'streak-loss'}">${team.streak}</td>
        `;
        tbody.appendChild(row);
    });
}
