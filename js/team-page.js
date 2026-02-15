// ============================================================
// LBA 3v3 — Team Page JavaScript
// Dynamically populates team subpages from data
// ============================================================

document.addEventListener("DOMContentLoaded", () => {
    const teamId = document.body.getAttribute("data-team-id");
    if (!teamId || !LEAGUE_DATA.teams[teamId]) return;

    const team = LEAGUE_DATA.teams[teamId];
    const conf = LEAGUE_DATA.conferences[team.conference];

    // Set page title
    document.title = `${team.name} — LBA 3v3`;

    // Hero
    document.getElementById("teamEmoji").textContent = team.emoji;
    document.getElementById("teamName").textContent = team.name;
    document.getElementById("teamConf").textContent = `${conf.emoji} ${conf.name}`;
    document.getElementById("teamMotto").textContent = `"${team.motto}"`;

    // Set hero background color
    const heroEl = document.getElementById("teamHero");
    heroEl.style.background = `linear-gradient(180deg, ${team.primaryColor}40 0%, var(--bg-dark) 100%)`;

    // Stats
    const pd = team.pointsFor - team.pointsAgainst;
    document.getElementById("statWins").textContent = team.wins;
    document.getElementById("statLosses").textContent = team.losses;
    document.getElementById("statPD").textContent = (pd >= 0 ? "+" : "") + pd;
    document.getElementById("statPD").className = pd >= 0 ? "team-stat-value positive-diff" : "team-stat-value negative-diff";
    document.getElementById("statStreak").textContent = team.streak;
    document.getElementById("statStreak").className = `team-stat-value ${team.streak.startsWith('W') ? 'streak-win' : 'streak-loss'}`;

    // Tabs
    initTabs();

    // Render content
    renderOrigin(team);
    renderRoster(team);
    renderSchedule(teamId);
});

function initTabs() {
    const tabs = document.querySelectorAll(".team-tab");
    const contents = document.querySelectorAll(".team-tab-content");

    tabs.forEach(tab => {
        tab.addEventListener("click", () => {
            tabs.forEach(t => t.classList.remove("active"));
            contents.forEach(c => c.classList.remove("active"));

            tab.classList.add("active");
            const target = tab.getAttribute("data-tab");
            document.getElementById(target).classList.add("active");
        });
    });
}

function renderOrigin(team) {
    document.getElementById("teamOrigin").textContent = team.origin;
    document.getElementById("teamCulture").textContent = team.culture;
}

function renderRoster(team) {
    const container = document.getElementById("rosterGrid");
    container.innerHTML = "";

    team.roster.forEach(player => {
        const card = document.createElement("div");
        card.classList.add("player-card");

        card.innerHTML = `
            <div class="player-header" style="background: linear-gradient(135deg, ${team.primaryColor}60, ${team.secondaryColor}30);">
                <span class="player-number">#${player.number}</span>
                <div class="player-info">
                    <h4>${player.name}</h4>
                    <div class="player-meta">${player.position} · ${player.height} · ${player.grade} Grade</div>
                </div>
            </div>
            <div class="player-body">
                <p class="player-bio">${player.bio}</p>
                <div class="player-fun-fact">
                    <strong>Fun Fact</strong>
                    ${player.funFact}
                </div>
            </div>
        `;

        container.appendChild(card);
    });
}

function renderSchedule(teamId) {
    const schedule = getTeamSchedule(teamId);
    const tbody = document.getElementById("scheduleBody");
    tbody.innerHTML = "";

    schedule.forEach(game => {
        const opp = LEAGUE_DATA.teams[game.opponent];
        const row = document.createElement("tr");

        let resultHTML;
        if (game.status === "final") {
            const cls = game.result === "W" ? "result-win" : "result-loss";
            resultHTML = `<span class="${cls}">${game.result} ${game.teamScore}-${game.oppScore}</span>`;
        } else {
            resultHTML = `<span class="result-upcoming">Upcoming</span>`;
        }

        row.innerHTML = `
            <td>Wk ${game.week}</td>
            <td>${game.date}</td>
            <td>
                <a href="${game.opponent}.html" class="team-link">
                    <span class="team-emoji-sm">${opp.emoji}</span>
                    <span>${opp.name}</span>
                </a>
            </td>
            <td>${game.location}</td>
            <td>${resultHTML}</td>
        `;

        tbody.appendChild(row);
    });
}
